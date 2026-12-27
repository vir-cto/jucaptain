// import { onDocumentWritten } from "firebase-functions/v2/firestore";
// import { onSchedule } from "firebase-functions/v2/scheduler";
// import { FieldValue } from "firebase-admin/firestore";
// import {
//   COL, DISPATCH_RADIUS_KM, ErpConfig, MAX_DISPATCH_ROUNDS, MAX_OFFERS_PER_ROUND, OrderDoc, REGION, SERVICE_VEHICLE_MAP,
//   db, getErpConfig, haversineKm,
// } from "../config";
// import { createOffer, expireStaleOffers } from "./offer";
// import { offerBatchAdds } from "./batch";
// import { truckAllowed } from "../orders/pricing";
// import { dispatchBlockReason } from "../captains/performance";
// import { isReady, readyAtMs } from "../integrations/vendorContract";

// const DEFAULT_LOCATION_MAX_AGE_MS = 120_000;
// const round2 = (n: number) => Math.round(n * 100) / 100;

// function scopeOk(have?: string, want?: string) {
//   return have === "BOTH" || have === want;
// }

// function matches(c: FirebaseFirestore.DocumentData, o: OrderDoc & { ladyCaptain?: boolean }, cfg: ErpConfig): boolean {
//   if (!c.approvedServices?.includes(o.service)) return false;
//   if (o.tripType === "OUTSTATION" && !c.outstationOptIn) return false;
//   switch (o.service) {
//     case "JURENTALS":
//       return c.onboardingMode === "RENTALS" && !!c.rental?.modes?.includes("WITH_DRIVER") && !!c.rental?.fleetClasses?.includes(o.vehicleClass);
//     case "JUPACKERS":
//       return c.onboardingMode === "PACKERS_MOVERS" && scopeOk(c.packers?.scope, o.packers?.scope) && Number(c.packers?.maxCapacityKg ?? 0) >= Number(o.packers?.estimatedWeightKg ?? 0);
//     default:
//       if (c.onboardingMode !== "VEHICLE" || c.vehicleClass !== o.vehicleClass || !SERVICE_VEHICLE_MAP[c.vehicleClass as keyof typeof SERVICE_VEHICLE_MAP]?.includes(o.service)) return false;
//       if (o.vehicleClass === "TRUCK" && o.truckType) return truckAllowed(c.truckType, o.truckType, !!cfg.allowLargerTruck);
//       if (o.ladyCaptain && c.gender !== "FEMALE") return false;
//       if (o.ladyCaptain && c.vehicleClass !== "BIKE" && c.vehicleClass !== "BIKE_LITE") return false;
//       return true;
//   }
// }

// /** The 10 km radius is measured from the first stop (the restaurant / store for cart orders). */
// export async function findCandidates(order: OrderDoc) {
//   const cfg = await getErpConfig();
//   const pickup = order.stops[0];
//   const snap = await db.collection(COL.captains)
//     .where("verificationStatus", "==", "ACTIVE")
//     .where("onlineStatus", "==", "ONLINE")
//     .where("availabilityStatus", "==", "AVAILABLE")
//     .where("approvedServices", "array-contains", order.service)
//     .get();
//   const declined = new Set(order.declinedBy ?? []);
//   const now = Date.now();
//   const maxAgeMs = cfg.locationMaxAgeMs ?? DEFAULT_LOCATION_MAX_AGE_MS;
//   const radiusKm = cfg.dispatchRadiusKmByService?.[order.service] ?? cfg.dispatchRadiusKm ?? DISPATCH_RADIUS_KM;
//   const out: Array<{ id: string; distanceKm: number }> = [];
//   for (const d of snap.docs) {
//     const c = d.data();
//     if (declined.has(d.id) || dispatchBlockReason(c) || !matches(c, order, cfg)) continue;
//     if (c.liveCityId && c.liveCityActive === false) continue;
//     const loc = c.location;
//     if (!loc || now - Number(loc.updatedAtMs ?? 0) > maxAgeMs) continue;
//     const km = haversineKm(loc, pickup);
//     if (km <= radiusKm) out.push({ id: d.id, distanceKm: round2(km) });
//   }
//   return out.sort((a, b) => a.distanceKm - b.distanceKm);
// }

// /** Self-drive: the provider must name a real vehicle. No offer is sent. */
// async function reserveSelfDriveVehicle(order: OrderDoc) {
//   const vs = await db.collection(COL.captainVehicles)
//     .where("cityId", "==", order.cityId).where("ownerMode", "==", "RENTALS").where("selfDrive", "==", true)
//     .where("vehicleClass", "==", order.vehicleClass).where("availability", "==", "AVAILABLE").where("reviewStatus", "==", "APPROVED")
//     .get();
//   const caps = vs.empty ? [] : await db.getAll(...[...new Set(vs.docs.map((v) => v.data().captainId as string))].map((id) => db.collection(COL.captains).doc(id)));
//   const capMap = new Map(caps.map((c) => [c.id, c.data()]));
//   const ranked = vs.docs
//     .map((v) => ({ v, loc: capMap.get(v.data().captainId)?.location }))
//     .filter((x) => x.loc && capMap.get(x.v.data().captainId)?.verificationStatus === "ACTIVE" && haversineKm(x.loc, order.stops[0]) <= DISPATCH_RADIUS_KM)
//     .sort((a, b) => haversineKm(a.loc, order.stops[0]) - haversineKm(b.loc, order.stops[0]));

//   for (const { v } of ranked) {
//     const done = await db.runTransaction(async (tx) => {
//       const [vS, oS] = await Promise.all([tx.get(v.ref), tx.get(db.collection(COL.orders).doc(order.id))]);
//       if (vS.data()?.availability !== "AVAILABLE" || oS.data()?.status !== "SEARCHING_CAPTAIN") return false;
//       const vd = vS.data()!;
//       tx.update(v.ref, { availability: "RESERVED", orderId: order.id });
//       tx.update(oS.ref, {
//         status: "VEHICLE_RESERVED", captainId: vd.captainId,
//         assignment: { vehicleId: vS.id, vehicleReg: vd.registrationNumber }, assignedAtMs: Date.now(), updatedAtMs: Date.now(),
//       });
//       return true;
//     });
//     if (done) return;
//   }
//   await db.collection(COL.orders).doc(order.id).update({ status: "NO_CAPTAIN_FOUND", noCaptainAtMs: Date.now() });
// }

// async function cartHeld(order: OrderDoc, cfg: ErpConfig): Promise<boolean> {
//   if (order.service !== "JUCART") return false;
//   const mode = cfg.cartDispatchMode ?? "ON_ACCEPT";
//   if (mode === "ON_ACCEPT") return false;
//   const refs = order.stops.filter((s) => s.type === "VENDOR" && !s.skipped).map((s) => String(s.vendorOrderRef));
//   if (!refs.length) return false;
//   const vos = (await db.getAll(...refs.map((id) => db.collection(COL.vendorOrders).doc(id)))).map((s) => s.data());
//   if (vos.every((v) => isReady(v))) return false;
//   if (mode === "ON_READY") return true;
//   const etas = vos.map((v) => readyAtMs(v)).filter((x): x is number => x !== null);
//   if (!etas.length) return false;
//   const leadMs = (cfg.cartDispatchLeadMinutes ?? 5) * 60_000;
//   return Date.now() < Math.max(...etas) - leadMs;
// }
// export async function dispatchOrder(orderId: string) {
//   const snap = await db.collection(COL.orders).doc(orderId).get();
//   if (!snap.exists) return;
//   const order = { id: snap.id, ...snap.data() } as OrderDoc;
//   if (order.status !== "SEARCHING_CAPTAIN") return;
//   if (order.service === "JURENTALS" && order.rental?.mode === "SELF_DRIVE") return reserveSelfDriveVehicle(order);
//   const cfg = await getErpConfig();
//   if (await cartHeld(order, cfg)) {
//     if (!snap.data()?.dispatchHeld) await snap.ref.update({ dispatchHeld: true });
//     return;
//   }
//   const candidates = await findCandidates(order);
//   await Promise.all(candidates.slice(0, cfg.offersPerRound ?? MAX_OFFERS_PER_ROUND).map((c) => createOffer(order, c.id, c.distanceKm)));
//   await offerBatchAdds(order);
// }

// export const onOrderStatusChange = onDocumentWritten({ document: `${COL.orders}/{orderId}`, region: REGION }, async (event) => {
//   const after = event.data?.after.data();
//   const before = event.data?.before.data();
//   if (!after || after.status !== "SEARCHING_CAPTAIN") return;
//   if (before?.status === "SEARCHING_CAPTAIN" && before.dispatchRound === after.dispatchRound) return;
//   await dispatchOrder(event.params.orderId);
// });

// /** Every minute: expire stale offers, then start the next dispatch round or give up. */
// export const retryDispatch = onSchedule({ schedule: "every 1 minutes", region: REGION }, async () => {
//   await expireStaleOffers();
//   const cfg = await getErpConfig();
//   const maxRounds = cfg.maxDispatchRounds ?? MAX_DISPATCH_ROUNDS;
//   const snap = await db.collection(COL.orders).where("status", "==", "SEARCHING_CAPTAIN").get();
//   for (const d of snap.docs) {
//     const heldOrder = { id: d.id, ...d.data() } as OrderDoc;
//     if (await cartHeld(heldOrder, cfg)) continue;
//     if (d.data().dispatchHeld) {
//       await d.ref.update({ dispatchHeld: FieldValue.delete(), dispatchRound: FieldValue.increment(1) });
//       continue;
//     }
//     const live = await db.collection(COL.offers).where("orderId", "==", d.id).where("status", "==", "OFFERED").limit(1).get();
//     if (!live.empty) continue;
//     if (Number(d.data().dispatchRound ?? 0) + 1 >= maxRounds) await d.ref.update({ status: "NO_CAPTAIN_FOUND", noCaptainAtMs: Date.now() });
//     else await d.ref.update({ dispatchRound: FieldValue.increment(1) });
//   }
// });









import { onDocumentWritten } from "firebase-functions/v2/firestore";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { FieldValue } from "firebase-admin/firestore";
import {
  COL, DISPATCH_RADIUS_KM, ErpConfig, MAX_DISPATCH_ROUNDS, MAX_OFFERS_PER_ROUND, OrderDoc, REGION, SERVICE_VEHICLE_MAP,
  db, getErpConfig, haversineKm,
} from "../config";
import { createOffer, expireStaleOffers } from "./offer";
import { offerBatchAdds } from "./batch";
import { truckAllowed } from "../orders/pricing";
import { dispatchBlockReason } from "../captains/performance";
import { isReady, readyAtMs } from "../integrations/vendorContract";

const DEFAULT_LOCATION_MAX_AGE_MS = 120_000;
const round2 = (n: number) => Math.round(n * 100) / 100;

function scopeOk(have?: string, want?: string) {
  return have === "BOTH" || have === want;
}

function matches(c: FirebaseFirestore.DocumentData, o: OrderDoc & { ladyCaptain?: boolean }, cfg: ErpConfig): boolean {
  if (!c.approvedServices?.includes(o.service)) return false;
  if (o.tripType === "OUTSTATION" && !c.outstationOptIn) return false;
  switch (o.service) {
    case "JURENTALS":
      return c.onboardingMode === "RENTALS" && !!c.rental?.modes?.includes("WITH_DRIVER") && !!c.rental?.fleetClasses?.includes(o.vehicleClass);
    case "JULOGISTICS":
      return c.onboardingMode === "LOGISTICS" && Number(c.logistics?.maxCapacityKg ?? 0) >= Number(o.parcel?.weightKg ?? 0);
    case "JUPACKERS":
      return c.onboardingMode === "PACKERS_MOVERS" && scopeOk(c.packers?.scope, o.packers?.scope) && Number(c.packers?.maxCapacityKg ?? 0) >= Number(o.packers?.estimatedWeightKg ?? 0);
    default: {
      if (
        c.onboardingMode !== "VEHICLE" ||
        c.vehicleClass !== o.vehicleClass ||
        !SERVICE_VEHICLE_MAP[c.vehicleClass as keyof typeof SERVICE_VEHICLE_MAP]?.includes(o.service)
      ) {
        return false;
      }
      if (o.ladyCaptain && c.gender !== "FEMALE") return false;
      if (o.ladyCaptain && c.vehicleClass !== "BIKE" && c.vehicleClass !== "BIKE_LITE") return false;
      if (o.vehicleClass === "TRUCK" && o.truckType) {
        return truckAllowed(c.truckType, o.truckType, !!cfg.allowLargerTruck);
      }
      return true;
    }
  }
}

/** The 10 km radius is measured from the first stop (the restaurant / store for cart orders). */
export async function findCandidates(order: OrderDoc) {
  const pickup = order.stops?.[0];
  if (!pickup) return [];

  const cfg = await getErpConfig();
  const snap = await db.collection(COL.captains)
    .where("verificationStatus", "==", "ACTIVE")
    .where("onlineStatus", "==", "ONLINE")
    .where("availabilityStatus", "==", "AVAILABLE")
    .where("approvedServices", "array-contains", order.service)
    .get();
  const declined = new Set(order.declinedBy ?? []);
  const now = Date.now();
  const maxAgeMs = cfg.locationMaxAgeMs ?? DEFAULT_LOCATION_MAX_AGE_MS;
  const radiusKm = cfg.dispatchRadiusKmByService?.[order.service] ?? cfg.dispatchRadiusKm ?? DISPATCH_RADIUS_KM;
  const out: Array<{ id: string; distanceKm: number }> = [];
  for (const d of snap.docs) {
    const c = d.data();
    if (declined.has(d.id) || dispatchBlockReason(c) || !matches(c, order, cfg)) continue;
    if (c.liveCityId && c.liveCityActive === false) continue;
    const fresh = c.location?.lat != null && now - Number(c.location.updatedAtMs ?? 0) <= maxAgeMs ? c.location : null;
    const yard = c.yardLat != null && c.yardLng != null ? { lat: Number(c.yardLat), lng: Number(c.yardLng) } : null;
    const point = fresh ?? (c.onboardingMode !== "VEHICLE" ? yard : null);
    if (!point) continue;
    const km = haversineKm(point, pickup);
    if (km <= radiusKm) out.push({ id: d.id, distanceKm: round2(km) });
  }
  return out.sort((a, b) => a.distanceKm - b.distanceKm);
}

/** Self-drive: the provider must name a real vehicle. No offer is sent. */
async function reserveSelfDriveVehicle(order: OrderDoc) {
  const pickup = order.stops?.[0];
  if (!pickup) {
    await db.collection(COL.orders).doc(order.id).update({ status: "NO_CAPTAIN_FOUND", noCaptainAtMs: Date.now() });
    return;
  }
  const vs = await db.collection(COL.captainVehicles)
    .where("cityId", "==", order.cityId).where("ownerMode", "==", "RENTALS").where("selfDrive", "==", true)
    .where("vehicleClass", "==", order.vehicleClass).where("availability", "==", "AVAILABLE").where("reviewStatus", "==", "APPROVED")
    .get();
  const caps = vs.empty ? [] : await db.getAll(...[...new Set(vs.docs.map((v) => v.data().captainId as string))].map((id) => db.collection(COL.captains).doc(id)));
  const capMap = new Map(caps.map((c) => [c.id, c.data()]));
  const ranked = vs.docs
    .map((v) => {
      const cap = capMap.get(v.data().captainId);
      const loc = cap?.location?.lat != null ? cap.location : (cap?.yardLat != null ? { lat: Number(cap.yardLat), lng: Number(cap.yardLng) } : null);
      return { v, loc };
    })
    .filter((x) => x.loc && capMap.get(x.v.data().captainId)?.verificationStatus === "ACTIVE" && haversineKm(x.loc, pickup) <= DISPATCH_RADIUS_KM)
    .sort((a, b) => haversineKm(a.loc, pickup) - haversineKm(b.loc, pickup));

  for (const { v } of ranked) {
    const done = await db.runTransaction(async (tx) => {
      const [vS, oS] = await Promise.all([tx.get(v.ref), tx.get(db.collection(COL.orders).doc(order.id))]);
      if (vS.data()?.availability !== "AVAILABLE" || oS.data()?.status !== "SEARCHING_CAPTAIN") return false;
      const vd = vS.data()!;
      tx.update(v.ref, { availability: "RESERVED", orderId: order.id });
      tx.update(oS.ref, {
        status: "VEHICLE_RESERVED", captainId: vd.captainId,
        assignment: { vehicleId: vS.id, vehicleReg: vd.registrationNumber }, assignedAtMs: Date.now(), updatedAtMs: Date.now(),
      });
      return true;
    });
    if (done) return;
  }
  await db.collection(COL.orders).doc(order.id).update({ status: "NO_CAPTAIN_FOUND", noCaptainAtMs: Date.now() });
}

async function cartHeld(order: OrderDoc, cfg: ErpConfig): Promise<boolean> {
  if (order.service !== "JUCART") return false;
  const mode = cfg.cartDispatchMode ?? "ON_ACCEPT";
  if (mode === "ON_ACCEPT") return false;
  const refs = (order.stops ?? [])
    .filter((s) => s.type === "VENDOR" && !s.skipped && s.vendorOrderRef)
    .map((s) => String(s.vendorOrderRef));
  if (!refs.length) return false;
  const vos = (await db.getAll(...refs.map((id) => db.collection(COL.vendorOrders).doc(id)))).map((s) => s.data());
  if (vos.every((v) => isReady(v))) return false;
  if (mode === "ON_READY") return true;
  const etas = vos.map((v) => readyAtMs(v)).filter((x): x is number => x !== null);
  if (!etas.length) return false;
  const leadMs = (cfg.cartDispatchLeadMinutes ?? 5) * 60_000;
  return Date.now() < Math.max(...etas) - leadMs;
}

export async function dispatchOrder(orderId: string) {
  const snap = await db.collection(COL.orders).doc(orderId).get();
  if (!snap.exists) return;
  const order = { id: snap.id, ...snap.data() } as OrderDoc;
  if (order.status !== "SEARCHING_CAPTAIN") return;
  if (order.service === "JURENTALS" && order.rental?.mode === "SELF_DRIVE") return reserveSelfDriveVehicle(order);
  const cfg = await getErpConfig();
  if (await cartHeld(order, cfg)) {
    if (!snap.data()?.dispatchHeld) await snap.ref.update({ dispatchHeld: true });
    return;
  }
  const candidates = await findCandidates(order);
  await Promise.all(candidates.slice(0, cfg.offersPerRound ?? MAX_OFFERS_PER_ROUND).map((c) => createOffer(order, c.id, c.distanceKm)));
  await offerBatchAdds(order);
}

export const onOrderStatusChange = onDocumentWritten({ document: `${COL.orders}/{orderId}`, region: REGION }, async (event) => {
  const after = event.data?.after.data();
  const before = event.data?.before.data();
  if (!after || after.status !== "SEARCHING_CAPTAIN") return;
  if (before?.status === "SEARCHING_CAPTAIN" && before.dispatchRound === after.dispatchRound) return;
  await dispatchOrder(event.params.orderId);
});

/** Every minute: expire stale offers, then start the next dispatch round or give up. */
export const retryDispatch = onSchedule({ schedule: "every 1 minutes", region: REGION }, async () => {
  await expireStaleOffers();
  const cfg = await getErpConfig();
  const maxRounds = cfg.maxDispatchRounds ?? MAX_DISPATCH_ROUNDS;
  const snap = await db.collection(COL.orders).where("status", "==", "SEARCHING_CAPTAIN").get();
  for (const d of snap.docs) {
    const heldOrder = { id: d.id, ...d.data() } as OrderDoc;
    if (await cartHeld(heldOrder, cfg)) continue;
    if (d.data().dispatchHeld) {
      await d.ref.update({ dispatchHeld: FieldValue.delete(), dispatchRound: FieldValue.increment(1) });
      continue;
    }
    const live = await db.collection(COL.offers).where("orderId", "==", d.id).where("status", "==", "OFFERED").limit(1).get();
    if (!live.empty) continue;
    if (Number(d.data().dispatchRound ?? 0) + 1 >= maxRounds) await d.ref.update({ status: "NO_CAPTAIN_FOUND", noCaptainAtMs: Date.now() });
    else await d.ref.update({ dispatchRound: FieldValue.increment(1) });
  }
});