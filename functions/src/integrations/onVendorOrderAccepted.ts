// functions/src/integrations/onVendorOrderAccepted.ts
import { onDocumentWritten } from "firebase-functions/v2/firestore";
import { FieldValue } from "firebase-admin/firestore";
import { COL, CartCategory, MAX_VENDOR_STOPS, OrderDoc, REGION, Stop, TERMINAL_STATUSES, db, getErpConfig } from "../config";
import { createOrderCore, type CreateOrderInput } from "../orders/createOrder";
import { releaseCaptain } from "../captains/walletBlock";
import { advanceBatch } from "../dispatch/batch";
import {
  customerOf, dropOf, isAccepted, isCancelled, isCaptainModule, loadStore, moduleOf, paymentOf,
  prescriptionOk, statusOf, vendorPortionPaise,
} from "./vendorContract";

type Snap = FirebaseFirestore.DocumentSnapshot;

async function flagError(docs: Snap[], message: string) {
  await Promise.all(
    docs
      .filter((d) => d.data()?.orderCreateError !== message)
      .map((d) => d.ref.update({ orderCreateError: message })),
  );
}

async function createCaptainJob(trigger: Snap) {
  const t = trigger.data();
  if (!t) return;
  const cfg = await getErpConfig();
  const groupId = String(t.cartGroupId ?? trigger.id);
  const all: Snap[] = t.cartGroupId
    ? (await db.collection(COL.vendorOrders).where("cartGroupId", "==", groupId).get()).docs
    : [trigger];
  const live = all.filter((d) => isCaptainModule(d.data()) && !isCancelled(d.data()));
  if (!live.length) return;
  const max = cfg.maxVendorStops ?? MAX_VENDOR_STOPS;
  if (live.length > max) {
    await flagError(live, `A cart can have at most ${max} stores`);
    return;
  }
  if (live.some((d) => !isAccepted(d.data()) || !prescriptionOk(d.data()))) return;
  const stores = await Promise.all(live.map((d) => loadStore(d.data())));
  if (stores.some((s) => !s)) {
    await flagError(live, "Store location is missing");
    return;
  }
  const first = live[0].data()!;
  const drop = dropOf(first);
  const pay = paymentOf(first);
  const input: CreateOrderInput = {
    service: "JUCART",
    category: moduleOf(first) as CartCategory,
    cityId: String(first.cityId ?? stores[0]!.cityId ?? ""),
    paymentMethod: pay.method,
    cashfreeOrderId: pay.cashfreeOrderId,
    cartGroupId: groupId,
    stops: [
      ...live.map((g, i) => ({
        name: stores[i]!.name,
        address: stores[i]!.address,
        lat: stores[i]!.lat,
        lng: stores[i]!.lng,
        vendorOrderRef: g.id,
      })),
      { name: drop.name, address: drop.address, lat: drop.lat, lng: drop.lng },
    ],
    idempotencyKey: `cart_${groupId}`,
  };
  try {
    const { orderId } = await createOrderCore(input, customerOf(first));
    await Promise.all(
      live.map((g) => g.ref.update({ captainOrderId: orderId, orderCreateError: FieldValue.delete() })),
    );
  } catch (e) {
    await flagError(live, e instanceof Error ? e.message : "Could not create the captain job");
  }
}

async function syncItemTotal(jobId: string) {
  const ref = db.collection(COL.orders).doc(jobId);
  const pre = (await ref.get()).data() as OrderDoc | undefined;
  if (!pre || TERMINAL_STATUSES.includes(pre.status) || pre.settlement?.done) return;
  const refs = pre.stops.filter((s) => s.type === "VENDOR" && !s.skipped).map((s) => String(s.vendorOrderRef));
  if (!refs.length) return;
  const vos = (await db.getAll(...refs.map((id) => db.collection(COL.vendorOrders).doc(id)))).map((d) => d.data());
  const items = vos.reduce((n, v) => n + (v && !isCancelled(v) ? vendorPortionPaise(v) : 0), 0);
  await db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    const o = s.data() as OrderDoc | undefined;
    if (!o || TERMINAL_STATUSES.includes(o.status) || o.settlement?.done) return;
    if (o.itemsTotalPaise === items) return;
    const upd: Record<string, unknown> = { itemsTotalPaise: items, updatedAtMs: Date.now() };
    const finalStage = o.payment.stages.FINAL;
    if (finalStage && finalStage.status !== "COLLECTED") {
      upd["payment.stages.FINAL.amountPaise"] = items + o.fareSnapshot.totalPaise;
    }
    if (o.payment.method === "CASHFREE" && items < o.itemsTotalPaise) {
      upd.refundStatus = "REQUIRED";
      upd.refundPaise = FieldValue.increment(o.itemsTotalPaise - items);
    }
    tx.update(ref, upd);
  });
}

async function releaseOnVendorCancel(jobId: string, vendorOrderId: string) {
  const ref = db.collection(COL.orders).doc(jobId);
  const out = await db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) return null;
    const o = { id: s.id, ...s.data() } as OrderDoc;
    if (TERMINAL_STATUSES.includes(o.status)) return null;
    const idx = o.stops.findIndex((x) => x.type === "VENDOR" && x.vendorOrderRef === vendorOrderId);
    if (idx < 0 || o.stops[idx].skipped || o.stops[idx].status === "DONE") return null;
    const now = Date.now();
    const prepaid = o.payment.method === "CASHFREE";
    const othersLive = o.stops.some((x, i) => i !== idx && x.type === "VENDOR" && !x.skipped);
    if (!othersLive) {
      tx.update(ref, {
        status: "CANCELLED",
        cancel: { by: "VENDOR", reason: "VENDOR_CANCELLED", feePaise: 0, chargedTo: "NONE", atMs: now },
        completedAtMs: now,
        updatedAtMs: now,
        ...(prepaid ? { refundStatus: "REQUIRED" } : {}),
      });
      return { whole: true, prepaid, captainId: o.captainId, batchId: o.batchId ?? null };
    }
    const stops: Stop[] = o.stops.map((x) => ({ ...x }));
    stops[idx] = { ...stops[idx], status: "DONE", skipped: true, doneAtMs: now };
    const upd: Record<string, unknown> = { stops, updatedAtMs: now };
    if (o.currentStopIndex === idx) {
      const next = stops.findIndex((x) => x.status !== "DONE");
      if (next >= 0) upd.currentStopIndex = next;
      if (o.status === "AT_STOP") upd.status = "IN_TRANSIT";
    }
    tx.update(ref, upd);
    return { whole: false, prepaid, captainId: o.captainId, batchId: null as string | null };
  });
  if (!out) return;
  if (out.prepaid) {
    await db.collection(COL.vendorOrders).doc(vendorOrderId).update({ refundStatus: "REQUIRED" }).catch(() => undefined);
  }
  if (!out.whole) {
    await syncItemTotal(jobId);
    return;
  }
  const pending = await db.collection(COL.offers).where("orderId", "==", jobId).where("status", "==", "OFFERED").get();
  if (!pending.empty) {
    const wb = db.batch();
    pending.docs.forEach((d) => wb.update(d.ref, { status: "CANCELLED" }));
    await wb.commit();
  }
  if (!out.captainId) return;
  await db.collection(COL.notifications).add({
    toCaptainId: out.captainId,
    type: "ORDER_CANCELLED",
    orderId: jobId,
    createdAtMs: Date.now(),
  });
  if (out.batchId) {
    await advanceBatch(out.batchId);
    return;
  }
  const cap = (await db.collection(COL.captains).doc(out.captainId).get()).data();
  if (cap?.activeOrderId === jobId) await releaseCaptain(out.captainId);
}

export const onVendorOrderAccepted = onDocumentWritten(
  { document: `${COL.vendorOrders}/{id}`, region: REGION },
  async (event) => {
    const snap = event.data?.after;
    const after = snap?.data();
    const before = event.data?.before.data();
    if (!snap || !after || !isCaptainModule(after)) return;
    const jobId = after.captainOrderId ? String(after.captainOrderId) : "";
    if (jobId) {
      if (isCancelled(after)) {
        await releaseOnVendorCancel(jobId, snap.id);
        return;
      }
      if (vendorPortionPaise(after) !== vendorPortionPaise(before)) await syncItemTotal(jobId);
      return;
    }
    if (isCancelled(after) || !isAccepted(after) || !prescriptionOk(after)) return;
    if (after.orderCreateError && statusOf(before) === statusOf(after)) return;
    await createCaptainJob(snap);
  },
);