import { onCall, HttpsError } from "firebase-functions/v2/https";
import { COL, DISPATCH_RADIUS_KM, OrderDoc, REGION, TERMINAL_STATUSES, db, getErpConfig, haversineKm } from "../config";
import { assertCaptainNotBlocked, releaseCaptain } from "../captains/walletBlock";
import { createOffer, notifyVendorsAssigned } from "./offer";
import { dispatchBlockReason } from "../captains/performance";

export interface RouteStep { orderId: string; stopIndex: number }
type Pt = { lat: number; lng: number };

/** All stores first (nearest next), then drops. Each order's own stops stay in their stored order. */
export function buildRoute(orders: OrderDoc[], start: Pt): RouteStep[] {
  const next = new Map(orders.map((o) => [o.id, 0]));
  const route: RouteStep[] = [];
  let cur: Pt = start;
  for (;;) {
    const frontier = orders.map((o) => ({ o, i: next.get(o.id)! })).filter((x) => x.i < x.o.stops.length);
    if (!frontier.length) break;
    const vendors = frontier.filter((x) => x.o.stops[x.i].type === "VENDOR");
    const pool = vendors.length ? vendors : frontier;
    let best = pool[0], bd = Infinity;
    for (const x of pool) { const d = haversineKm(cur, x.o.stops[x.i]); if (d < bd) { bd = d; best = x; } }
    route.push({ orderId: best.o.id, stopIndex: best.i });
    next.set(best.o.id, best.i + 1);
    cur = best.o.stops[best.i];
  }
  return route;
}

/** Offers a new cart order to a captain who is still heading to the first store of a nearby cart order. */
export async function offerBatchAdds(order: OrderDoc): Promise<number> {
  if (order.service !== "JUCART") return 0;
  const cfg = await getErpConfig();
  const b = cfg.batching;
  if (!b?.enabled) return 0;
  const maxOrders = b.maxOrders ?? 3, pickGap = b.maxPickupGapKm ?? 1.5, dropGap = b.maxDropGapKm ?? 3;
  const hosts = await db.collection(COL.orders)
    .where("service", "==", "JUCART").where("status", "==", "ASSIGNED").where("batchOpen", "==", true).where("cityId", "==", order.cityId)
    .limit(30).get();
  const declined = new Set(order.declinedBy ?? []);
  const seen = new Set<string>();
  let sent = 0;
  for (const h of hosts.docs) {
    if (sent >= 2) break;
    const host = { id: h.id, ...h.data() } as OrderDoc;
    const captainId = host.captainId;
    if (!captainId || declined.has(captainId) || seen.has(captainId)) continue;
    seen.add(captainId);
    let size = 1;
    if (host.batchId) size = ((await db.collection(COL.batches).doc(host.batchId).get()).data()?.orderIds as string[] | undefined)?.length ?? 1;
    if (size >= maxOrders) continue;
    if (haversineKm(host.stops[0], order.stops[0]) > pickGap) continue;
    if (haversineKm(host.stops[host.stops.length - 1], order.stops[order.stops.length - 1]) > dropGap) continue;
    const cap = (await db.collection(COL.captains).doc(captainId).get()).data();
    if (!cap || cap.verificationStatus !== "ACTIVE" || cap.onlineStatus !== "ONLINE" || cap.accountBlockStatus === "BLOCKED_DUE" || dispatchBlockReason(cap)) continue;
    if (!cap.location || Date.now() - Number(cap.location.updatedAtMs ?? 0) > (cfg.locationMaxAgeMs ?? 120_000)) continue;
    const km = haversineKm(cap.location, order.stops[0]);
    if (km > (cfg.dispatchRadiusKm ?? DISPATCH_RADIUS_KM)) continue;
    await createOffer(order, captainId, Math.round(km * 100) / 100, { batchAddTo: host.id, batchSize: size + 1 });
    sent++;
  }
  return sent;
}

export const acceptBatchOffer = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const orderId = String(req.data?.orderId ?? "");
  await assertCaptainNotBlocked(uid);
  const maxOrders = (await getErpConfig()).batching?.maxOrders ?? 3;
  const offerRef = db.collection(COL.offers).doc(`${orderId}_${uid}`);
  const orderRef = db.collection(COL.orders).doc(orderId);
  const capRef = db.collection(COL.captains).doc(uid);

  const { batchId, order } = await db.runTransaction(async (tx) => {
    const [offerS, orderS, capS] = await Promise.all([tx.get(offerRef), tx.get(orderRef), tx.get(capRef)]);
    const offer = offerS.data(), o = orderS.data() as OrderDoc | undefined, c = capS.data();
    if (!offer || offer.status !== "OFFERED" || offer.expiresAtMs < Date.now() || !offer.batchAddTo) throw new HttpsError("failed-precondition", "This offer has expired");
    if (!o || o.status !== "SEARCHING_CAPTAIN") throw new HttpsError("failed-precondition", "Another captain took this order");
    if (!c || c.verificationStatus !== "ACTIVE") throw new HttpsError("failed-precondition", "You are not available");
    const hostS = await tx.get(db.collection(COL.orders).doc(String(offer.batchAddTo)));
    const host = hostS.data() as OrderDoc | undefined;
    if (!host || host.captainId !== uid || !host.batchOpen) throw new HttpsError("failed-precondition", "Your current delivery can't take another order now");
    const bref = host.batchId ? db.collection(COL.batches).doc(host.batchId) : db.collection(COL.batches).doc();
    let ids = [hostS.id];
    if (host.batchId) ids = ((await tx.get(bref)).data()?.orderIds as string[]) ?? ids;
    if (ids.length >= maxOrders) throw new HttpsError("failed-precondition", "Batch is full");
    const members = (await tx.getAll(...ids.map((id) => db.collection(COL.orders).doc(id)))).map((m) => ({ id: m.id, ...m.data() }) as OrderDoc);
    if (members.some((m) => m.pickedUpAtMs || !["ASSIGNED", "AT_STOP"].includes(m.status))) throw new HttpsError("failed-precondition", "Pickup has already started");

    const now = Date.now();
    const route = buildRoute([...members, { ...o, id: orderId }], c.location ?? members[0].stops[0]);
    tx.set(bref, { captainId: uid, cityId: o.cityId, orderIds: [...ids, orderId], route, status: "ACTIVE", updatedAtMs: now, ...(host.batchId ? {} : { createdAtMs: now }) }, { merge: true });
    members.forEach((m) => { if (!m.batchId) tx.update(db.collection(COL.orders).doc(m.id), { batchId: bref.id }); });
    tx.update(orderRef, { status: "ASSIGNED", captainId: uid, currentStopIndex: 0, assignedAtMs: now, updatedAtMs: now, batchId: bref.id, batchOpen: true });
    tx.update(capRef, { activeBatchId: bref.id });
    tx.update(offerRef, { status: "ACCEPTED", acceptedAtMs: now });
    return { batchId: bref.id, order: { ...o, id: orderId } as OrderDoc };
  });

  const others = await db.collection(COL.offers).where("orderId", "==", orderId).where("status", "==", "OFFERED").get();
  const wb = db.batch();
  others.docs.forEach((d) => wb.update(d.ref, { status: "CANCELLED" }));
  await wb.commit();
  await notifyVendorsAssigned(order, uid);
  await advanceBatch(batchId);
  return { ok: true, batchId };
});

/** Run after every trip action. Points captains.activeOrderId at the order that needs action next. */
export async function advanceBatch(batchId: string): Promise<void> {
  const bref = db.collection(COL.batches).doc(batchId);
  const b = (await bref.get()).data();
  if (!b || b.status === "DONE") return;
  const snaps = await db.getAll(...(b.orderIds as string[]).map((id) => db.collection(COL.orders).doc(id)));
  const orders = snaps.map((s) => ({ id: s.id, ...s.data() }) as OrderDoc);
  const open = orders.filter((o) => !TERMINAL_STATUSES.includes(o.status));
  if (!open.length) {
    await bref.update({ status: "DONE", doneAtMs: Date.now() });
    await releaseCaptain(b.captainId, { clearBatch: true });
    return;
  }
  if (open.some((o) => o.pickedUpAtMs)) { // first pickup closes the batch to new orders
    const wb = db.batch();
    open.filter((o) => o.batchOpen).forEach((o) => wb.update(db.collection(COL.orders).doc(o.id), { batchOpen: false }));
    await wb.commit();
  }
  // Collect cash first, then whoever the captain is standing at, then the next stop on the route.
  const pointer =
    open.find((o) => o.status === "AWAITING_PAYMENT") ??
    open.find((o) => o.status === "AT_STOP") ??
    ((b.route as RouteStep[]).map((st) => ({ st, o: open.find((x) => x.id === st.orderId) })).find((x) => x.o && x.o.stops[x.st.stopIndex]?.status !== "DONE")?.o) ??
    open[0];
  await db.collection(COL.captains).doc(b.captainId).update({ activeOrderId: pointer.id, activeBatchId: batchId });
}