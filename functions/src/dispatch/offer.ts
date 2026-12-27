

// // // import {
// // //   FieldValue,
// // //   getFirestore,
// // //   Timestamp,
// // // } from "firebase-admin/firestore";
// // // import {COLLECTIONS, OFFER_TIMEOUT_SECONDS} from "../config";
// // // import {offerId} from "../utils/ids";
// // // import type {Coordinates} from "../utils/geo";
// // // import type {ServiceType} from "../config";

// // // export interface OfferDoc {
// // //   offerId: string;
// // //   orderId: string;
// // //   captainId: string;
// // //   serviceType: ServiceType;
// // //   status: "PENDING" | "ACCEPTED" | "REJECTED" | "EXPIRED" | "CANCELLED";
// // //   pickup: Coordinates & { address?: string };
// // //   drop: Coordinates & { address?: string };
// // //   totalPaise: number;
// // //   distanceMeters: number;
// // //   expiresAt: Timestamp;
// // //   createdAt: Timestamp;
// // //   respondedAt: Timestamp | null;
// // // }

// // // export async function createOffer(
// // //   orderId: string,
// // //   captainId: string,
// // //   orderData: any,
// // //   distanceMeters: number,
// // //   serviceType: ServiceType
// // // ): Promise<string> {
// // //   const db = getFirestore();
// // //   const id = offerId();
// // //   const now = Timestamp.now();
// // //   const timeout = Math.max(10, OFFER_TIMEOUT_SECONDS.value());

// // //   const offer: OfferDoc = {
// // //     offerId: id,
// // //     orderId,
// // //     captainId,
// // //     serviceType,
// // //     status: "PENDING",
// // //     pickup: orderData.pickup,
// // //     drop: orderData.drop,
// // //     totalPaise: orderData.totalPaise,
// // //     distanceMeters,
// // //     expiresAt: Timestamp.fromMillis(now.toMillis() + timeout * 1000),
// // //     createdAt: now,
// // //     respondedAt: null,
// // //   };

// // //   const batch = db.batch();
// // //   batch.set(db.collection(COLLECTIONS.offers).doc(id), offer);
// // //   batch.set(
// // //     db.collection(COLLECTIONS.captains).doc(captainId).collection("incomingOffers").doc(id),
// // //     offer
// // //   );
// // //   await batch.commit();

// // //   // Schedule expiry via Cloud Task (or use a scheduled function that scans)
// // //   // For now we rely on the scheduled function below.

// // //   return id;
// // // }

// // // export async function expireOffer(id: string): Promise<void> {
// // //   const db = getFirestore();
// // //   const ref = db.collection(COLLECTIONS.offers).doc(id);

// // //   await db.runTransaction(async (tx) => {
// // //     const snap = await tx.get(ref);
// // //     if (!snap.exists) return;
// // //     const offer = snap.data() as OfferDoc;
// // //     if (offer.status !== "PENDING") return;
// // //     if (offer.expiresAt.toMillis() > Date.now()) return;

// // //     tx.update(ref, {
// // //       status: "EXPIRED",
// // //       respondedAt: FieldValue.serverTimestamp(),
// // //     });
// // //     tx.delete(
// // //       db.collection(COLLECTIONS.captains).doc(offer.captainId).collection("incomingOffers").doc(id)
// // //     );
// // //   });
// // // }


// // import {
// //   FieldValue,
// //   getFirestore,
// //   Timestamp,
// // } from "firebase-admin/firestore";
// // import {
// //   COLLECTIONS,
// //   OFFER_TIMEOUT_SECONDS,
// //   SERVICE_LABEL,
// //   VEHICLE_LABEL,
// //   ServiceType,
// //   VehicleType,
// // } from "../config";
// // import {offerId} from "../utils/ids";
// // import type {Coordinates} from "../utils/geo";
// // import {sendPushToCaptain} from "../notifications/send";

// // export interface OfferDoc {
// //   offerId: string;
// //   orderId: string;
// //   captainId: string;
// //   serviceType: ServiceType;
// //   vehicleType: VehicleType | null;
// //   status: "PENDING" | "ACCEPTED" | "REJECTED" | "EXPIRED" | "CANCELLED";
// //   pickup: Coordinates & {address?: string};
// //   drop: Coordinates & {address?: string};
// //   totalPaise: number;
// //   distanceMeters: number;
// //   expiresAt: Timestamp;
// //   createdAt: Timestamp;
// //   respondedAt: Timestamp | null;
// // }

// // export async function createOffer(
// //   orderId: string,
// //   captainId: string,
// //   orderData: any,
// //   distanceMeters: number,
// //   serviceType: ServiceType,
// //   vehicleType: VehicleType | null = null,
// // ): Promise<string> {
// //   const db = getFirestore();
// //   const id = offerId();
// //   const now = Timestamp.now();
// //   const timeout = Math.max(10, OFFER_TIMEOUT_SECONDS.value());

// //   const resolvedVehicle =
// //     vehicleType ??
// //     (orderData.vehicleType as VehicleType | null) ??
// //     null;

// //   const offer: OfferDoc = {
// //     offerId: id,
// //     orderId,
// //     captainId,
// //     serviceType,
// //     vehicleType: resolvedVehicle,
// //     status: "PENDING",
// //     pickup: orderData.pickup,
// //     drop: orderData.drop,
// //     totalPaise: orderData.totalPaise,
// //     distanceMeters,
// //     expiresAt: Timestamp.fromMillis(now.toMillis() + timeout * 1000),
// //     createdAt: now,
// //     respondedAt: null,
// //   };

// //   const batch = db.batch();
// //   batch.set(db.collection(COLLECTIONS.offers).doc(id), offer);
// //   batch.set(
// //     db
// //       .collection(COLLECTIONS.captains)
// //       .doc(captainId)
// //       .collection("incomingOffers")
// //       .doc(id),
// //     offer,
// //   );
// //   await batch.commit();

// //   // Push notification: service + vehicle
// //   const serviceLabel = SERVICE_LABEL[serviceType] ?? serviceType;
// //   const vehicleLabel = resolvedVehicle ?
// //     VEHICLE_LABEL[resolvedVehicle] ?? resolvedVehicle :
// //     null;

// //   const title = vehicleLabel ?
// //     `New ${serviceLabel} · ${vehicleLabel}` :
// //     `New ${serviceLabel} offer`;

// //   const distanceKm = (distanceMeters / 1000).toFixed(1);
// //   const amountRupees = Math.round(Number(orderData.totalPaise || 0) / 100);
// //   const body = vehicleLabel ?
// //     `${vehicleLabel} · ${distanceKm} km away · ₹${amountRupees}` :
// //     `${distanceKm} km away · ₹${amountRupees}`;

// //   try {
// //     await sendPushToCaptain(captainId, title, body, {
// //       type: "OFFER",
// //       offerId: id,
// //       orderId,
// //       serviceType,
// //       vehicleType: resolvedVehicle ?? "",
// //       distanceMeters: String(Math.round(distanceMeters)),
// //     });
// //   } catch (err) {
// //     // Notification failure must not break offer creation
// //     console.error("Failed to send offer push", {captainId, offerId: id, err});
// //   }

// //   return id;
// // }

// // export async function expireOffer(id: string): Promise<void> {
// //   const db = getFirestore();
// //   const ref = db.collection(COLLECTIONS.offers).doc(id);

// //   await db.runTransaction(async (tx) => {
// //     const snap = await tx.get(ref);
// //     if (!snap.exists) return;
// //     const offer = snap.data() as OfferDoc;
// //     if (offer.status !== "PENDING") return;
// //     if (offer.expiresAt.toMillis() > Date.now()) return;

// //     tx.update(ref, {
// //       status: "EXPIRED",
// //       respondedAt: FieldValue.serverTimestamp(),
// //     });
// //     tx.delete(
// //       db
// //         .collection(COLLECTIONS.captains)
// //         .doc(offer.captainId)
// //         .collection("incomingOffers")
// //         .doc(id),
// //     );
// //   });
// // }
















// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { FieldValue } from "firebase-admin/firestore";
// import { COL, OFFER_TTL_SECONDS, OrderDoc, REGION, db } from "../config";
// import { assertCaptainNotBlocked } from "../captains/walletBlock";

// export async function createOffer(order: OrderDoc, captainId: string, distanceToPickupKm: number) {
//   const first = order.stops[0];
//   const last = order.stops[order.stops.length - 1];
//   const id = `${order.id}_${captainId}`;
//   const cash = order.payment.method !== "CASHFREE";
//   await db.collection(COL.offers).doc(id).set({
//     id, orderId: order.id, captainId, service: order.service, category: order.category ?? null, vehicleClass: order.vehicleClass,
//     status: "PENDING",
//     // restaurant / pickup details are copied onto the offer
//     pickup: { name: first.name, lat: first.lat, lng: first.lng, address: first.address },
//     drop: { name: last.name, lat: last.lat, lng: last.lng, address: last.address },
//     stopCount: order.stops.length,
//     vendorNames: order.stops.filter((s) => s.type === "VENDOR").map((s) => s.name),
//     distanceToPickupKm, fareSnapshot: order.fareSnapshot,
//     paymentMethod: order.payment.method,
//     cashToCollectPaise: cash ? Object.values(order.payment.stages).reduce((n, s) => n + s.amountPaise, 0) : 0,
//     rentalMode: order.rental?.mode ?? null, packers: order.packers ? { scope: order.packers.scope, goods: order.packers.goods } : null,
//     expiresAtMs: Date.now() + OFFER_TTL_SECONDS * 1000, createdAtMs: Date.now(),
//   });
//   await db.collection(COL.notifications).add({ toCaptainId: captainId, type: "NEW_OFFER", orderId: order.id, createdAtMs: Date.now() });
// }

// export async function expireStaleOffers() {
//   const snap = await db.collection(COL.offers).where("status", "==", "PENDING").where("expiresAtMs", "<", Date.now()).get();
//   if (snap.empty) return;
//   const batch = db.batch();
//   snap.docs.forEach((d) => batch.update(d.ref, { status: "EXPIRED" }));
//   await batch.commit();
// }

// export const acceptOffer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const assign = (req.data?.assignment ?? {}) as { vehicleId?: string; crewCount?: number };
//   await assertCaptainNotBlocked(uid);

//   const offerRef = db.collection(COL.offers).doc(`${orderId}_${uid}`);
//   const orderRef = db.collection(COL.orders).doc(orderId);
//   const capRef = db.collection(COL.captains).doc(uid);

//   const order = await db.runTransaction(async (tx) => {
//     const [offerS, orderS, capS] = await Promise.all([tx.get(offerRef), tx.get(orderRef), tx.get(capRef)]);
//     const offer = offerS.data(), o = orderS.data() as OrderDoc | undefined, c = capS.data();
//     if (!offer || offer.status !== "PENDING" || offer.expiresAtMs < Date.now()) throw new HttpsError("failed-precondition", "This offer has expired");
//     if (!o || o.status !== "SEARCHING_CAPTAIN") throw new HttpsError("failed-precondition", "Another captain took this order");
//     if (!c || c.verificationStatus !== "ACTIVE" || c.availabilityStatus !== "AVAILABLE") throw new HttpsError("failed-precondition", "You are not available");

//     let assignment: Record<string, unknown> | undefined;
//     if (o.service === "JUPACKERS") {
//       const vS = await tx.get(db.collection(COL.captainVehicles).doc(String(assign.vehicleId ?? "_")));
//       const v = vS.data();
//       const crew = Number(assign.crewCount);
//       if (!v || v.captainId !== uid || v.reviewStatus !== "APPROVED") throw new HttpsError("invalid-argument", "Choose one of your approved trucks");
//       if (o.packers?.estimatedWeightKg && Number(v.capacityKg) < o.packers.estimatedWeightKg) throw new HttpsError("invalid-argument", "This truck is too small for the load");
//       const maxCrew = Number(c.packers?.crewSize ?? 0) + Number(c.packers?.helperCount ?? 0);
//       if (!(crew >= 1) || crew > maxCrew) throw new HttpsError("invalid-argument", `Crew must be between 1 and ${maxCrew}`);
//       assignment = { vehicleId: vS.id, vehicleReg: v.registrationNumber, driverName: v.driverName, crewCount: crew };
//     }
//     const now = Date.now();
//     tx.update(orderRef, { status: "ASSIGNED", captainId: uid, currentStopIndex: 0, assignedAtMs: now, ...(assignment ? { assignment } : {}), updatedAtMs: now });
//     tx.update(capRef, { availabilityStatus: "BUSY", activeOrderId: orderId });
//     tx.update(offerRef, { status: "ACCEPTED", acceptedAtMs: now });
//     return o;
//   });

//   // Close the other offers for this order.
//   const others = await db.collection(COL.offers).where("orderId", "==", orderId).where("status", "==", "PENDING").get();
//   const batch = db.batch();
//   others.docs.forEach((d) => batch.update(d.ref, { status: "CANCELLED" }));

//   // ASSIGNED is the vendor's signal to start packing.
//   for (const s of order.stops.filter((x) => x.type === "VENDOR")) {
//     batch.set(db.collection(COL.notifications).doc(), { toVendorId: s.vendorId, type: "START_PREPARING", orderId, vendorOrderRef: s.vendorOrderRef, createdAtMs: Date.now() });
//     batch.update(db.collection(COL.vendorOrders).doc(String(s.vendorOrderRef)), { captainAssigned: true, captainId: uid, assignedAtMs: Date.now() });
//   }
//   await batch.commit();
//   return { ok: true, service: order.service };
// });

// export const declineOffer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const batch = db.batch();
//   batch.update(db.collection(COL.offers).doc(`${orderId}_${uid}`), { status: "DECLINED" });
//   batch.update(db.collection(COL.orders).doc(orderId), { declinedBy: FieldValue.arrayUnion(uid) });
//   await batch.commit();
//   return { ok: true };
// });
















// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { FieldValue } from "firebase-admin/firestore";
// import { COL, OFFER_TTL_SECONDS, OrderDoc, REGION, db, getErpConfig } from "../config";
// import { assertCaptainNotBlocked } from "../captains/walletBlock";
// import { recordDecline, recordMissedOffers, resetMissStreak } from "../captains/performance";

// export async function createOffer(
//   order: OrderDoc,
//   captainId: string,
//   distanceToPickupKm: number,
//   opts: { batchAddTo?: string; batchSize?: number } = {},
// ) {
//   const first = order.stops[0];
//   const last = order.stops[order.stops.length - 1];
//   const id = `${order.id}_${captainId}`;
//   const cash = order.payment.method !== "CASHFREE";

//   await db.collection(COL.offers).doc(id).set({
//     id,
//     orderId: order.id,
//     captainId,
//     service: order.service,
//     category: order.category ?? null,
//     vehicleClass: order.vehicleClass,
//     status: "PENDING",
//     // restaurant / pickup details are copied onto the offer
//     pickup: {
//       name: first.name,
//       lat: first.lat,
//       lng: first.lng,
//       address: first.address,
//     },
//     drop: {
//       name: last.name,
//       lat: last.lat,
//       lng: last.lng,
//       address: last.address,
//     },
//     stopCount: order.stops.length,
//     vendorNames: order.stops.filter((s) => s.type === "VENDOR").map((s) => s.name),
//     distanceToPickupKm,
//     fareSnapshot: order.fareSnapshot,
//     paymentMethod: order.payment.method,
//     cashToCollectPaise: cash
//       ? Object.values(order.payment.stages).reduce((n, s) => n + s.amountPaise, 0)
//       : 0,
//     rentalMode: order.rental?.mode ?? null,
//     packers: order.packers
//       ? { scope: order.packers.scope, goods: order.packers.goods }
//       : null,
//     // new fields
//     tripType: order.tripType ?? "LOCAL",
//     scheduledAtMs: order.schedule?.pickupAtMs ?? null,
//     outstation: order.outstation ?? null,
//     helperCount: order.helpers?.count ?? 0,
//     batchAddTo: opts.batchAddTo ?? null,
//     batchSize: opts.batchSize ?? null,
//     expiresAtMs: Date.now() + ((await getErpConfig()).offerTtlSeconds ?? OFFER_TTL_SECONDS) * 1000,
//     createdAtMs: Date.now(),
//   });

//   await db.collection(COL.notifications).add({
//     toCaptainId: captainId,
//     type: "NEW_OFFER",
//     orderId: order.id,
//     createdAtMs: Date.now(),
//   });
// }

// export async function expireStaleOffers() {
//   const snap = await db
//     .collection(COL.offers)
//     .where("status", "==", "PENDING")
//     .where("expiresAtMs", "<", Date.now())
//     .get();

//   if (snap.empty) return;

//   const batch = db.batch();
//   snap.docs.forEach((d) => batch.update(d.ref, { status: "EXPIRED" }));
//   await batch.commit();
//   await recordMissedOffers(snap.docs.map((d) => String(d.data().captainId))).catch(() => undefined);
// }

// /** ASSIGNED is the vendors' signal to start packing. */
// export async function notifyVendorsAssigned(order: OrderDoc, captainId: string) {
//   const vendors = order.stops.filter((s) => s.type === "VENDOR");
//   if (!vendors.length) return;

//   const batch = db.batch();
//   const now = Date.now();

//   for (const s of vendors) {
//     batch.set(db.collection(COL.notifications).doc(), {
//       toVendorId: s.vendorId,
//       type: "START_PREPARING",
//       orderId: order.id,
//       vendorOrderRef: s.vendorOrderRef,
//       createdAtMs: now,
//     });
//     batch.update(db.collection(COL.vendorOrders).doc(String(s.vendorOrderRef)), {
//       captainAssigned: true,
//       captainId,
//       assignedAtMs: now,
//     });
//   }

//   await batch.commit();
// }

// export const acceptOffer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

//   const orderId = String(req.data?.orderId ?? "");
//   const assign = (req.data?.assignment ?? {}) as {
//     vehicleId?: string;
//     crewCount?: number;
//   };

//   await assertCaptainNotBlocked(uid);

//   const offerRef = db.collection(COL.offers).doc(`${orderId}_${uid}`);
//   const orderRef = db.collection(COL.orders).doc(orderId);
//   const capRef = db.collection(COL.captains).doc(uid);

//   const order = await db.runTransaction(async (tx) => {
//     const [offerS, orderS, capS] = await Promise.all([
//       tx.get(offerRef),
//       tx.get(orderRef),
//       tx.get(capRef),
//     ]);

//     const offer = offerS.data();
//     const o = orderS.data() as OrderDoc | undefined;
//     const c = capS.data();

//     if (!offer || offer.status !== "PENDING" || offer.expiresAtMs < Date.now()) {
//       throw new HttpsError("failed-precondition", "This offer has expired");
//     }
//     if (!o || o.status !== "SEARCHING_CAPTAIN") {
//       throw new HttpsError("failed-precondition", "Another captain took this order");
//     }
//     if (!c || c.verificationStatus !== "ACTIVE" || c.availabilityStatus !== "AVAILABLE") {
//       throw new HttpsError("failed-precondition", "You are not available");
//     }

//     let assignment: Record<string, unknown> | undefined;

//     if (o.service === "JUPACKERS") {
//       const vS = await tx.get(
//         db.collection(COL.captainVehicles).doc(String(assign.vehicleId ?? "_")),
//       );
//       const v = vS.data();
//       const crew = Number(assign.crewCount);

//       if (!v || v.captainId !== uid || v.reviewStatus !== "APPROVED") {
//         throw new HttpsError("invalid-argument", "Choose one of your approved trucks");
//       }
//       if (o.packers?.estimatedWeightKg && Number(v.capacityKg) < o.packers.estimatedWeightKg) {
//         throw new HttpsError("invalid-argument", "This truck is too small for the load");
//       }

//       const maxCrew =
//         Number(c.packers?.crewSize ?? 0) + Number(c.packers?.helperCount ?? 0);
//       if (!(crew >= 1) || crew > maxCrew) {
//         throw new HttpsError("invalid-argument", `Crew must be between 1 and ${maxCrew}`);
//       }

//       assignment = {
//         vehicleId: vS.id,
//         vehicleReg: v.registrationNumber,
//         driverName: v.driverName,
//         crewCount: crew,
//       };
//     }

//     const now = Date.now();

//     tx.update(orderRef, {
//       status: "ASSIGNED",
//       captainId: uid,
//       currentStopIndex: 0,
//       assignedAtMs: now,
//       ...(assignment ? { assignment } : {}),
//       updatedAtMs: now,
//     });

//     tx.update(capRef, {
//       availabilityStatus: "BUSY",
//       activeOrderId: orderId,
//     });

//     tx.update(offerRef, {
//       status: "ACCEPTED",
//       acceptedAtMs: now,
//     });

//     return o;
//   });

//   // Close the other offers for this order
//   const others = await db
//     .collection(COL.offers)
//     .where("orderId", "==", orderId)
//     .where("status", "==", "PENDING")
//     .get();

//   const wb = db.batch();
//   others.docs.forEach((d) => wb.update(d.ref, { status: "CANCELLED" }));
//   await wb.commit();

//   // Notify vendors to start preparing
//   await notifyVendorsAssigned(order, uid);
//   await resetMissStreak(uid).catch(() => undefined);
//   return { ok: true, service: order.service };
// });

// export const declineOffer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

//   const orderId = String(req.data?.orderId ?? "");
//   const orderRef = db.collection(COL.orders).doc(orderId);

//   const batch = db.batch();
//   batch.update(db.collection(COL.offers).doc(`${orderId}_${uid}`), {
//     status: "DECLINED",
//   });
//   batch.update(orderRef, {
//     declinedBy: FieldValue.arrayUnion(uid),
//   });
//   await batch.commit();

//   // If no pending offers remain and the order is still searching, bump the dispatch round
//   const pending = await db
//     .collection(COL.offers)
//     .where("orderId", "==", orderId)
//     .where("status", "==", "PENDING")
//     .limit(1)
//     .get();

//   await recordDecline(uid).catch(() => undefined);
//   if (pending.empty) {
//     const orderSnap = await orderRef.get();
//     if (orderSnap.data()?.status === "SEARCHING_CAPTAIN") {
//       await orderRef.update({
//         dispatchRound: FieldValue.increment(1),
//       });
//     }
//   }

//   return { ok: true };
// });






















// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { FieldValue } from "firebase-admin/firestore";
// import { COL, OFFER_TTL_SECONDS, OrderDoc, REGION, db, getErpConfig } from "../config";
// import { assertCaptainNotBlocked } from "../captains/walletBlock";
// import { recordDecline, recordMissedOffers, resetMissStreak } from "../captains/performance";

// export async function createOffer(
//   order: OrderDoc,
//   captainId: string,
//   distanceToPickupKm: number,
//   opts: { batchAddTo?: string; batchSize?: number } = {},
// ) {
//   const first = order.stops[0];
//   const last = order.stops[order.stops.length - 1];
//   const id = `${order.id}_${captainId}`;
//   const cash = order.payment.method !== "CASHFREE";

//   await db.collection(COL.offers).doc(id).set({
//     id,
//     orderId: order.id,
//     captainId,
//     service: order.service,
//     category: order.category ?? null,
//     vehicleClass: order.vehicleClass,
//     status: "OFFERED",
//     pickup: {
//       name: first.name,
//       lat: first.lat,
//       lng: first.lng,
//       address: first.address,
//     },
//     drop: {
//       name: last.name,
//       lat: last.lat,
//       lng: last.lng,
//       address: last.address,
//     },
//     stopCount: order.stops.length,
//     vendorNames: order.stops.filter((s) => s.type === "VENDOR").map((s) => s.name),
//     distanceToPickupKm,
//     fareSnapshot: order.fareSnapshot,
//     paymentMethod: order.payment.method,
//     cashToCollectPaise: cash
//       ? Object.values(order.payment.stages).reduce((n, s) => n + s.amountPaise, 0)
//       : 0,
//     rentalMode: order.rental?.mode ?? null,
//     packers: order.packers
//       ? { scope: order.packers.scope, goods: order.packers.goods }
//       : null,
//     tripType: order.tripType ?? "LOCAL",
//     scheduledAtMs: order.schedule?.pickupAtMs ?? null,
//     outstation: order.outstation ?? null,
//     helperCount: order.helpers?.count ?? 0,
//     batchAddTo: opts.batchAddTo ?? null,
//     batchSize: opts.batchSize ?? null,
//     expiresAtMs: Date.now() + ((await getErpConfig()).offerTtlSeconds ?? OFFER_TTL_SECONDS) * 1000,
//     createdAtMs: Date.now(),
//   });

//   await db.collection(COL.notifications).add({
//     toCaptainId: captainId,
//     type: "NEW_OFFER",
//     orderId: order.id,
//     createdAtMs: Date.now(),
//   });
// }

// export async function expireStaleOffers() {
//   const snap = await db
//     .collection(COL.offers)
//     .where("status", "==", "OFFERED")
//     .where("expiresAtMs", "<", Date.now())
//     .get();

//   if (snap.empty) return;

//   const batch = db.batch();
//   snap.docs.forEach((d) => batch.update(d.ref, { status: "EXPIRED" }));
//   await batch.commit();
//   await recordMissedOffers(snap.docs.map((d) => String(d.data().captainId))).catch(() => undefined);
// }

// export async function notifyVendorsAssigned(order: OrderDoc, captainId: string) {
//   const vendors = order.stops.filter((s) => s.type === "VENDOR");
//   if (!vendors.length) return;

//   const batch = db.batch();
//   const now = Date.now();

//   for (const s of vendors) {
//     batch.set(db.collection(COL.notifications).doc(), {
//       toVendorId: s.vendorId,
//       type: "START_PREPARING",
//       orderId: order.id,
//       vendorOrderRef: s.vendorOrderRef,
//       createdAtMs: now,
//     });
//     batch.update(db.collection(COL.vendorOrders).doc(String(s.vendorOrderRef)), {
//       captainAssigned: true,
//       captainId,
//       assignedAtMs: now,
//     });
//   }

//   await batch.commit();
// }

// export const acceptOffer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

//   const orderId = String(req.data?.orderId ?? "");
//   const assign = (req.data?.assignment ?? {}) as {
//     vehicleId?: string;
//     crewCount?: number;
//   };

//   await assertCaptainNotBlocked(uid);

//   const offerRef = db.collection(COL.offers).doc(`${orderId}_${uid}`);
//   const orderRef = db.collection(COL.orders).doc(orderId);
//   const capRef = db.collection(COL.captains).doc(uid);

//   const order = await db.runTransaction(async (tx) => {
//     const [offerS, orderS, capS] = await Promise.all([
//       tx.get(offerRef),
//       tx.get(orderRef),
//       tx.get(capRef),
//     ]);

//     const offer = offerS.data();
//     const o = orderS.data() as OrderDoc | undefined;
//     const c = capS.data();

//     if (!offer || offer.status !== "PENDING" || offer.expiresAtMs < Date.now()) {
//       throw new HttpsError("failed-precondition", "This offer has expired");
//     }
//     if (!o || o.status !== "SEARCHING_CAPTAIN") {
//       throw new HttpsError("failed-precondition", "Another captain took this order");
//     }
//     if (!c || c.verificationStatus !== "ACTIVE" || c.availabilityStatus !== "AVAILABLE") {
//       throw new HttpsError("failed-precondition", "You are not available");
//     }

//     let assignment: Record<string, unknown> | undefined;

//     if (o.service === "JUPACKERS") {
//       const vS = await tx.get(
//         db.collection(COL.captainVehicles).doc(String(assign.vehicleId ?? "_")),
//       );
//       const v = vS.data();
//       const crew = Number(assign.crewCount);

//       if (!v || v.captainId !== uid || v.reviewStatus !== "APPROVED") {
//         throw new HttpsError("invalid-argument", "Choose one of your approved trucks");
//       }
//       if (o.packers?.estimatedWeightKg && Number(v.capacityKg) < o.packers.estimatedWeightKg) {
//         throw new HttpsError("invalid-argument", "This truck is too small for the load");
//       }

//       const maxCrew =
//         Number(c.packers?.crewSize ?? 0) + Number(c.packers?.helperCount ?? 0);
//       if (!(crew >= 1) || crew > maxCrew) {
//         throw new HttpsError("invalid-argument", `Crew must be between 1 and ${maxCrew}`);
//       }

//       assignment = {
//         vehicleId: vS.id,
//         vehicleReg: v.registrationNumber,
//         driverName: v.driverName,
//         crewCount: crew,
//       };
//     }

//     const now = Date.now();

//     tx.update(orderRef, {
//       status: "ASSIGNED",
//       captainId: uid,
//       currentStopIndex: 0,
//       assignedAtMs: now,
//       ...(assignment ? { assignment } : {}),
//       updatedAtMs: now,
//     });

//     tx.update(capRef, {
//       availabilityStatus: "BUSY",
//       activeOrderId: orderId,
//     });

//     tx.update(offerRef, {
//       status: "ACCEPTED",
//       acceptedAtMs: now,
//     });

//     return o;
//   });

//   const others = await db
//     .collection(COL.offers)
//     .where("orderId", "==", orderId)
//     .where("status", "==", "OFFERED")
//     .get();

//   const wb = db.batch();
//   others.docs.forEach((d) => wb.update(d.ref, { status: "CANCELLED" }));
//   await wb.commit();

//   await notifyVendorsAssigned(order, uid);
//   await resetMissStreak(uid).catch(() => undefined);
//   return { ok: true, service: order.service };
// });

// export const declineOffer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

//   const orderId = String(req.data?.orderId ?? "");
//   const orderRef = db.collection(COL.orders).doc(orderId);

//   const batch = db.batch();
//   batch.update(db.collection(COL.offers).doc(`${orderId}_${uid}`), {
//     status: "DECLINED",
//   });
//   batch.update(orderRef, {
//     declinedBy: FieldValue.arrayUnion(uid),
//   });
//   await batch.commit();

//   const pending = await db
//     .collection(COL.offers)
//     .where("orderId", "==", orderId)
//     .where("status", "==", "PENDING")
//     .limit(1)
//     .get();

//   await recordDecline(uid).catch(() => undefined);
//   if (pending.empty) {
//     const orderSnap = await orderRef.get();
//     if (orderSnap.data()?.status === "SEARCHING_CAPTAIN") {
//       await orderRef.update({
//         dispatchRound: FieldValue.increment(1),
//       });
//     }
//   }

//   return { ok: true };
// });













import { onCall, HttpsError } from "firebase-functions/v2/https";
import { FieldValue } from "firebase-admin/firestore";
import { COL, OFFER_TTL_SECONDS, OrderDoc, REGION, db, getErpConfig } from "../config";
import { assertCaptainNotBlocked } from "../captains/walletBlock";
import { recordDecline, recordMissedOffers, resetMissStreak } from "../captains/performance";

export async function createOffer(
  order: OrderDoc,
  captainId: string,
  distanceToPickupKm: number,
  opts: { batchAddTo?: string; batchSize?: number } = {},
) {
  const first = order.stops[0];
  const last = order.stops[order.stops.length - 1];
  const id = `${order.id}_${captainId}`;
  const cash = order.payment.method !== "CASHFREE";
  const now = Date.now();
  const ttlSeconds = (await getErpConfig()).offerTtlSeconds ?? OFFER_TTL_SECONDS;

  await db.collection(COL.offers).doc(id).set({
    id,
    orderId: order.id,
    captainId,
    service: order.service,
    category: order.category ?? null,
    vehicleClass: order.vehicleClass,
    status: "OFFERED",
    pickup: {
      name: first.name,
      lat: first.lat,
      lng: first.lng,
      address: first.address,
    },
    drop: {
      name: last.name,
      lat: last.lat,
      lng: last.lng,
      address: last.address,
    },
    stopCount: order.stops.length,
    vendorNames: order.stops.filter((s) => s.type === "VENDOR").map((s) => s.name),
    distanceToPickupKm,
    fareSnapshot: order.fareSnapshot,
    paymentMethod: order.payment.method,
    cashToCollectPaise: cash
      ? Object.values(order.payment.stages).reduce((n, s) => n + s.amountPaise, 0)
      : 0,
    rentalMode: order.rental?.mode ?? null,
    packers: order.packers
      ? { scope: order.packers.scope, goods: order.packers.goods }
      : null,
    tripType: order.tripType ?? "LOCAL",
    scheduledAtMs: order.schedule?.pickupAtMs ?? null,
    outstation: order.outstation ?? null,
    helperCount: order.helpers?.count ?? 0,
    batchAddTo: opts.batchAddTo ?? null,
    batchSize: opts.batchSize ?? null,
    expiresAtMs: now + ttlSeconds * 1000,
    createdAtMs: now,
  });

  await db.collection(COL.notifications).add({
    toCaptainId: captainId,
    type: "NEW_OFFER",
    orderId: order.id,
    createdAtMs: now,
  });
}

export async function expireStaleOffers() {
  const snap = await db
    .collection(COL.offers)
    .where("status", "==", "OFFERED")
    .where("expiresAtMs", "<=", Date.now())
    .limit(100)
    .get();

  if (snap.empty) return;

  const batch = db.batch();
  snap.docs.forEach((d) => batch.update(d.ref, { status: "EXPIRED" }));
  await batch.commit();
  await recordMissedOffers(snap.docs.map((d) => String(d.data().captainId))).catch(() => undefined);
}

export async function notifyVendorsAssigned(order: OrderDoc, captainId: string) {
  const vendors = order.stops.filter((s) => s.type === "VENDOR");
  if (!vendors.length) return;

  const batch = db.batch();
  const now = Date.now();

  for (const s of vendors) {
    batch.set(db.collection(COL.notifications).doc(), {
      toVendorId: s.vendorId,
      type: "START_PREPARING",
      orderId: order.id,
      vendorOrderRef: s.vendorOrderRef,
      createdAtMs: now,
    });
    batch.update(db.collection(COL.vendorOrders).doc(String(s.vendorOrderRef)), {
      captainAssigned: true,
      captainId,
      assignedAtMs: now,
    });
  }

  await batch.commit();
}

export const acceptOffer = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

  const orderId = String(req.data?.orderId ?? "");
  const assign = (req.data?.assignment ?? {}) as {
    vehicleId?: string;
    crewCount?: number;
  };

  await assertCaptainNotBlocked(uid);

  const offerRef = db.collection(COL.offers).doc(`${orderId}_${uid}`);
  const orderRef = db.collection(COL.orders).doc(orderId);
  const capRef = db.collection(COL.captains).doc(uid);

  const order = await db.runTransaction(async (tx) => {
    const [offerS, orderS, capS] = await Promise.all([
      tx.get(offerRef),
      tx.get(orderRef),
      tx.get(capRef),
    ]);

    const offer = offerS.data();
    const o = orderS.data() as OrderDoc | undefined;
    const c = capS.data();

    if (!offer || offer.status !== "OFFERED" || Number(offer.expiresAtMs ?? 0) < Date.now()) {
      throw new HttpsError("failed-precondition", "This offer has expired");
    }
    if (!o || o.status !== "SEARCHING_CAPTAIN") {
      throw new HttpsError("failed-precondition", "Another captain took this order");
    }
    if (!c || c.verificationStatus !== "ACTIVE" || c.availabilityStatus !== "AVAILABLE") {
      throw new HttpsError("failed-precondition", "You are not available");
    }

    let assignment: Record<string, unknown> | undefined;

    if (o.service === "JUPACKERS") {
      const vS = await tx.get(
        db.collection(COL.captainVehicles).doc(String(assign.vehicleId ?? "_")),
      );
      const v = vS.data();
      const crew = Number(assign.crewCount);

      if (!v || v.captainId !== uid || v.reviewStatus !== "APPROVED") {
        throw new HttpsError("invalid-argument", "Choose one of your approved trucks");
      }
      if (o.packers?.estimatedWeightKg && Number(v.capacityKg) < o.packers.estimatedWeightKg) {
        throw new HttpsError("invalid-argument", "This truck is too small for the load");
      }

      const maxCrew =
        Number(c.packers?.crewSize ?? 0) + Number(c.packers?.helperCount ?? 0);
      if (!(crew >= 1) || crew > maxCrew) {
        throw new HttpsError("invalid-argument", `Crew must be between 1 and ${maxCrew}`);
      }

      assignment = {
        vehicleId: vS.id,
        vehicleReg: v.registrationNumber,
        driverName: v.driverName,
        crewCount: crew,
      };
    }

    const now = Date.now();

    tx.update(orderRef, {
      status: "ASSIGNED",
      captainId: uid,
      currentStopIndex: 0,
      assignedAtMs: now,
      ...(assignment ? { assignment } : {}),
      updatedAtMs: now,
    });

    tx.update(capRef, {
      availabilityStatus: "BUSY",
      activeOrderId: orderId,
    });

    tx.update(offerRef, {
      status: "ACCEPTED",
      acceptedAtMs: now,
    });

    return o;
  });

  const others = await db
    .collection(COL.offers)
    .where("orderId", "==", orderId)
    .where("status", "==", "OFFERED")
    .get();

  const wb = db.batch();
  others.docs.forEach((d) => wb.update(d.ref, { status: "CANCELLED" }));
  await wb.commit();

  await notifyVendorsAssigned(order, uid);
  await resetMissStreak(uid).catch(() => undefined);
  return { ok: true, service: order.service };
});

export const declineOffer = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

  const orderId = String(req.data?.orderId ?? "");
  const orderRef = db.collection(COL.orders).doc(orderId);

  const batch = db.batch();
  batch.update(db.collection(COL.offers).doc(`${orderId}_${uid}`), {
    status: "DECLINED",
  });
  batch.update(orderRef, {
    declinedBy: FieldValue.arrayUnion(uid),
  });
  await batch.commit();

  const remaining = await db
    .collection(COL.offers)
    .where("orderId", "==", orderId)
    .where("status", "==", "OFFERED")
    .limit(1)
    .get();

  await recordDecline(uid).catch(() => undefined);
  if (remaining.empty) {
    const orderSnap = await orderRef.get();
    if (orderSnap.data()?.status === "SEARCHING_CAPTAIN") {
      await orderRef.update({
        dispatchRound: FieldValue.increment(1),
      });
    }
  }

  return { ok: true };
});