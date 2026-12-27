// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { FieldValue } from "firebase-admin/firestore";
// import { randomInt, timingSafeEqual } from "crypto";
// import {
//   COL, ErpConfig, OrderDoc, OrderExtras, PIN_MAX_ATTEMPTS, PaymentMethod, REGION, SPLIT_PAYMENT_SERVICES, Service, Stop,
//   db, getErpConfig, haversineKm,
// } from "../config";
// import { settleOrder } from "./settleOrder";
// import { VENDOR, isCancelled, isHandedOver, isVendorReady } from "../integrations/vendorContract";
// import { advanceBatch } from "../dispatch/batch";
// import { penalizeCancel } from "../captains/performance";
// import { getExtraCfg } from "../extraConfig";


// type P = Record<string, any>;
// interface Effect {
//   order: Record<string, unknown>;
//   captain?: Record<string, unknown>;
//   ledger?: Record<string, unknown>;
//   erpCharge?: Record<string, unknown>;
//   vendorOrder?: { id: string; data: Record<string, unknown> };
//   handoverCode?: { vendorOrderId: string; code: string };
// }
// type Handler = (o: OrderDoc, p: P, now: number, cfg: ErpConfig) => Effect;

// function need(ok: unknown, msg: string): asserts ok {
//   if (!ok) throw new HttpsError("failed-precondition", msg);
// }

// /** Customer PIN is needed at these stops. Packers use a start PIN (loading) and an end PIN (unloading). */
// const PIN_AT: Record<Service, Array<Stop["type"]>> = {
//   JURIDE: ["PICKUP"], JURENTALS: ["PICKUP"], JUCART: ["DROP"], JUPARCEL: ["DROP"], JULOGISTICS: ["DROP"], JUPACKERS: ["PICKUP", "DROP"],
// };
// const PROOF_AT: Partial<Record<Service, Array<Stop["type"]>>> = {
//   JUPARCEL: ["PICKUP"], JULOGISTICS: ["PICKUP", "DROP"], JUPACKERS: ["PICKUP", "DROP"],
// };
// const CONFIRM_CALL_SERVICES: Service[] = ["JULOGISTICS", "JUPACKERS"];
// const CANCEL_REASONS = ["CUSTOMER_NO_SHOW", "VEHICLE_PROBLEM", "PERSONAL_EMERGENCY", "WRONG_ADDRESS", "OTHER"];

// const cur = (o: OrderDoc) => o.stops[o.currentStopIndex];
// const cloneStops = (o: OrderDoc): Stop[] => o.stops.map((s) => ({ ...s }));
// const money = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));
// const urls = (v: unknown, max = 12): string[] =>
//   (Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.startsWith("https://")).slice(0, max) : []);
// const waited = (s: Stop, now: number) =>
//   (s.arrivedAtMs ? Math.max(0, Math.ceil((now - s.arrivedAtMs) / 60000)) : 0);
// const baseExtras = (o: OrderDoc): OrderExtras =>
//   ({ waitingMinutes: 0, waitingPaise: 0, tollPaise: 0, parkingPaise: 0, ...o.extras });

// /** Waiting is priced from the ERP snapshot, never from the client. Cart waits are charged at the customer stop only. */
// function withWaiting(o: OrderDoc, s: Stop, now: number): OrderExtras {
//   const ex = baseExtras(o);
//   if (s.type === "VENDOR" || s.type === "RETURN") return ex;
//   const billable = Math.max(0, waited(s, now) - o.fareSnapshot.waitFreeMinutes);
//   const minutes = ex.waitingMinutes + billable;
//   return { ...ex, waitingMinutes: minutes, waitingPaise: minutes * o.fareSnapshot.waitPerMinutePaise };
// }

// /** Exported so the ERP reassign action can reuse it. */
// export const resetStops = (o: OrderDoc): Stop[] =>
//   o.stops
//     .filter((s) => s.type !== "RETURN")
//     .map((s) => ({
//       type: s.type,
//       name: s.name,
//       address: s.address,
//       lat: s.lat,
//       lng: s.lng,
//       vendorId: s.vendorId,
//       vendorOrderRef: s.vendorOrderRef,
//       status: "PENDING" as const,
//     }));

// const HANDLERS: Record<string, Handler> = {
//     ARRIVE(o, p, now, cfg) {
//     need(["ASSIGNED", "IN_TRANSIT", "RETURNING_TO_STORE"].includes(o.status), "You can only arrive while heading to a stop");
//     const i = o.currentStopIndex;
//     if (i === 0 && CONFIRM_CALL_SERVICES.includes(o.service)) {
//       need(o.confirmationCallAtMs, "Call the customer to confirm before you start");
//     }
//     if (cfg.geofenceEnabled !== false) {
//       const here = { lat: Number(p.lat), lng: Number(p.lng) };
//       need(Number.isFinite(here.lat) && Number.isFinite(here.lng), "Turn on location to mark arrival");
//       const radius = cfg.arriveRadiusM ?? 150;
//       const slack = Number.isFinite(Number(p.accuracyM)) ? Math.min(Number(p.accuracyM), 50) : 0;
//       const away = haversineKm(here, o.stops[i]) * 1000;
//       need(away <= radius + slack, `You are ${Math.round(away)} m from the stop. Get within ${radius} m to mark arrival.`);
//       const t = p.__loc as { lat: number; lng: number; updatedAtMs?: number } | null | undefined;
//       if (t && now - Number(t.updatedAtMs ?? 0) < 90_000) {
//         need(haversineKm(t, here) * 1000 < 500, "Your location does not match. Reopen the app and try again.");
//       }
//     }
//     const stops = cloneStops(o);
//     stops[i].status = "ARRIVED";
//     stops[i].arrivedAtMs = now;
//     if (stops[i].type === "VENDOR") {
//       const code = String(randomInt(1000, 10000));
//       stops[i].handoverCode = code;
//       return {
//         order: { stops, status: "AT_STOP" },
//         vendorOrder: { id: String(stops[i].vendorOrderRef), data: { captainArrivedAtMs: now } },
//         handoverCode: { vendorOrderId: String(stops[i].vendorOrderRef), code },
//       };
//     }
//     return { order: { stops, status: "AT_STOP" } };
//   },

//   /** Restaurant / store stop: order-ID cross-check, then move on. */
//   PICK_ORDER(o, p, now) {
//     const i = o.currentStopIndex;
//     const stops = cloneStops(o);
//     const s = stops[i];
//     need(o.status === "AT_STOP" && s.type === "VENDOR" && s.status === "ARRIVED", "Arrive at the store first");

//     const ref = String(p.vendorOrderRef ?? "").trim().toUpperCase();
//     if (ref && ref !== String(s.vendorOrderRef).toUpperCase()) {
//       throw new HttpsError("invalid-argument", "Order ID does not match this store's order");
//     }
//     need(p.__vendorCancelled !== true, "The store cancelled this order");
//     need(p.__vendorReady !== false, "The store has not marked this order ready yet");
//     need(p.__handedOver === true, "The store has not confirmed your 4-digit code yet");
//     s.status = "DONE";
//     s.doneAtMs = now;

//     return {
//       order: {
//         stops,
//         currentStopIndex: i + 1,
//         status: "IN_TRANSIT",
//         pickedUpAtMs: o.pickedUpAtMs ?? now,
//         batchOpen: false,
//       },
//       vendorOrder: {
//         id: String(s.vendorOrderRef),
//         data: { status: VENDOR.status.PICKED_UP, orderStatus: VENDOR.status.PICKED_UP, pickedUpAtMs: now },
//       },
//     };
//   },

//   COMPLETE_STOP(o, p, now) {
//     need(o.status === "AT_STOP", "Arrive at the stop first");

//     const i = o.currentStopIndex;
//     const stops = cloneStops(o);
//     const s = stops[i];
//     need(s.status === "ARRIVED", "Arrive at the stop first");
//     need(s.type !== "VENDOR" && s.type !== "RETURN", "Use PICK ORDER at stores");
//     if (PIN_AT[o.service].includes(s.type)) need(s.pinVerified, "Verify the customer PIN first");

//     // Helper confirmation
//     if (o.helpers?.loading && s.type === "PICKUP") {
//       need(p.helpersDone === true, "Confirm the helpers loaded the goods");
//     }
//     if (o.helpers?.unloading && s.type === "DROP") {
//       need(p.helpersDone === true, "Confirm the helpers unloaded the goods");
//     }

//     const proof = {
//       photoUrls: urls(p.photoUrls),
//       signatureUrl:
//         typeof p.signatureUrl === "string" && p.signatureUrl.startsWith("https://")
//           ? p.signatureUrl
//           : undefined,
//       packageCount: Number(p.packageCount) > 0 ? Math.round(Number(p.packageCount)) : undefined,
//       damageNotes: typeof p.damageNotes === "string" ? p.damageNotes.slice(0, 500) : undefined,
//       goodsChecked: p.goodsChecked === true,
//       helpersDone: p.helpersDone === true ? true : undefined,
//     };

//     if (PROOF_AT[o.service]?.includes(s.type)) need(proof.photoUrls.length > 0, "Add at least one photo");
//     if (o.service === "JULOGISTICS" && s.type === "PICKUP") need(proof.packageCount, "Enter the package count");
//     if (o.service === "JULOGISTICS" && s.type === "DROP") need(proof.signatureUrl, "Collect the receiver's signature");
//     if (o.service === "JUPACKERS" && s.type === "DROP") need(proof.goodsChecked, "Cross-check the goods with the customer");
//     if (SPLIT_PAYMENT_SERVICES.includes(o.service) && (s.type === "PICKUP" || s.type === "DROP")) {
//       const st = o.payment.stages[s.type];
//       need(st && st.status !== "PENDING", "Collect the 50% payment for this stage first");
//     }

//     const extras = withWaiting(o, s, now);
//     s.proof = proof;
//     s.status = "DONE";
//     s.doneAtMs = now;

//     const last = i === stops.length - 1;
//     return {
//       order: {
//         stops,
//         extras,
//         currentStopIndex: last ? i : i + 1,
//         status: last ? "AWAITING_PAYMENT" : "IN_TRANSIT",
//         ...(last ? { deliveredAtMs: now } : { pickedUpAtMs: o.pickedUpAtMs ?? now }),
//       },
//     };
//   },

//   COLLECT_PAYMENT(o, p, now) {
//     const key = String(p.stage ?? "");
//     const st = o.payment.stages[key];
//     need(st, "Unknown payment stage");
//     need(st.status === "PENDING", "This payment is already collected");
//     const method = String(p.method) as PaymentMethod;
//     if (method === "CASHFREE") {
//       throw new HttpsError(
//         "failed-precondition",
//         "Online payments are confirmed by the gateway. Ask the customer to finish paying in the app.",
//       );
//     }
//     need(method === "CASH" || method === "PHONEPE_PERSONAL", "Choose cash or PhonePe");
//     const s = cur(o);
//     const due =
//       key === "PICKUP"
//         ? o.stops[0].status !== "PENDING"
//         : o.status === "AWAITING_PAYMENT" ||
//           o.status === "RENTAL_RETURNED" ||
//           (s.type === "DROP" && s.status === "ARRIVED");
//     need(due, "This payment is not due yet");
//     return {
//       order: {
//         [`payment.stages.${key}.status`]: "COLLECTED",
//         [`payment.stages.${key}.method`]: method,
//         [`payment.stages.${key}.collectedAtMs`]: now,
//       },
//     };
//   },

//   /** Self-drive: provider records the security deposit (cash or personal PhonePe) before handover. */
//   COLLECT_DEPOSIT(o, p, now) {
//     need(
//       o.service === "JURENTALS" && o.rental?.mode === "SELF_DRIVE" && o.status === "VEHICLE_RESERVED",
//       "No deposit is due",
//     );
//     need(o.deposit?.status === "PENDING", "Deposit already received");
//     const method = String(p.method ?? "");
//     need(method === "CASH" || method === "PHONEPE_PERSONAL", "Choose cash or PhonePe");
//     return {
//       order: {
//         deposit: { ...o.deposit!, status: "HELD", method, collectedAtMs: now },
//       },
//     };
//   },

//   UPDATE_EXTRAS(o, p, _now, cfg) {
//     need(["AT_STOP", "IN_TRANSIT", "AWAITING_PAYMENT"].includes(o.status), "Extras can only be added during the trip");
//     const toll = money(p.tollPaise);
//     const parking = money(p.parkingPaise);
//     if (cfg.maxExtraPaise) {
//       need(toll <= cfg.maxExtraPaise && parking <= cfg.maxExtraPaise, "Amount is above the ERP limit");
//     }
//     const receiptUrl = urls(p.receiptUrl ? [p.receiptUrl] : [], 1)[0];
//     return {
//       order: {
//         extras: {
//           ...baseExtras(o),
//           tollPaise: toll,
//           parkingPaise: parking,
//           ...(receiptUrl ? { receiptUrl } : {}),
//         },
//       },
//     };
//   },

//   CANCEL(o, p, now) {
//     const reason = String(p.reason ?? "");
//     need(CANCEL_REASONS.includes(reason), "Choose a cancel reason");
//     need(
//       ["ASSIGNED", "AT_STOP"].includes(o.status) &&
//         o.currentStopIndex === 0 &&
//         o.stops[0].status !== "DONE",
//       "This trip has already started. Contact support to cancel.",
//     );
//     const f = o.fareSnapshot;
//     const first = o.stops[0];
//     const arrived = first.status === "ARRIVED";

//     if (reason === "CUSTOMER_NO_SHOW") {
//       need(arrived && waited(first, now) >= f.waitFreeMinutes, "Wait for the free waiting time to finish");
//       return {
//         order: {
//           status: "CANCELLED",
//           cancel: { by: "CAPTAIN", reason, feePaise: f.cancelFeePaise, chargedTo: "CUSTOMER", atMs: now },
//           completedAtMs: now,
//         },
//         captain: {
//           activeOrderId: null,
//           availabilityStatus: "AVAILABLE",
//           walletBalancePaise: FieldValue.increment(f.cancelFeePaise),
//         },
//         ledger: { type: "CANCEL_FEE_CREDIT", creditPaise: f.cancelFeePaise, duePaise: 0 },
//       };
//     }

//     // Captain-side cancel: order goes back to dispatch. A fee is charged only after arriving.
//     const fee = arrived ? f.cancelFeePaise : 0;
//     return {
//       order: {
//         status: "SEARCHING_CAPTAIN",
//         captainId: null,
//         assignment: FieldValue.delete(),
//         confirmationCallAtMs: FieldValue.delete(),
//         stops: resetStops(o),
//         currentStopIndex: 0,
//         declinedBy: FieldValue.arrayUnion(String(o.captainId)),
//         dispatchRound: (o.dispatchRound ?? 0) + 1,
//         lastCaptainCancel: { captainId: o.captainId, reason, atMs: now },
//       },
//       captain: {
//         activeOrderId: null,
//         availabilityStatus: "AVAILABLE",
//         duePaise: FieldValue.increment(fee),
//         cancelCount: FieldValue.increment(1),
//       },
//       ledger: fee ? { type: "CANCEL_FEE_DUE", creditPaise: 0, duePaise: fee } : undefined,
//     };
//   },

//   /** Cart only: customer did not answer. Go back to the first store. */
//   RETURN_TO_STORE(o, p, now) {
//     need(o.service === "JUCART", "Only cart orders can go back to the store");
//     const s = cur(o);
//     need(o.status === "AT_STOP" && s.type === "DROP" && s.status === "ARRIVED", "Arrive at the customer first");
//     need((o.callAttempts ?? 0) >= 1, "Try calling the customer first");
//     need(waited(s, now) >= o.fareSnapshot.waitFreeMinutes, "Wait for the free waiting time to finish");
//     const v = o.stops.find((x) => x.type === "VENDOR")!;
//     const stops: Stop[] = [
//       ...cloneStops(o),
//       {
//         type: "RETURN",
//         name: v.name,
//         address: v.address,
//         lat: v.lat,
//         lng: v.lng,
//         vendorId: v.vendorId,
//         vendorOrderRef: v.vendorOrderRef,
//         status: "PENDING",
//       },
//     ];
//     return {
//       order: {
//         stops,
//         currentStopIndex: stops.length - 1,
//         status: "RETURNING_TO_STORE",
//         returnReason: String(p.reason ?? "CUSTOMER_UNREACHABLE").slice(0, 100),
//       },
//     };
//   },

//   CONFIRM_RETURN(o, p, now) {
//     const i = o.currentStopIndex;
//     const stops = cloneStops(o);
//     const s = stops[i];
//     need(o.status === "AT_STOP" && s.type === "RETURN" && s.status === "ARRIVED", "Arrive at the store first");
//     if (String(p.vendorOrderRef ?? "").trim().toUpperCase() !== String(s.vendorOrderRef).toUpperCase()) {
//       throw new HttpsError("invalid-argument", "Order ID does not match");
//     }
//     s.status = "DONE";
//     s.doneAtMs = now;
//     return { order: { stops, status: "RETURNED_TO_STORE", completedAtMs: now } };
//   },

//   /** Self-drive: customer PIN (verified earlier) + captain-side photos, odometer and fuel. */
//   RENTAL_HANDOVER(o, p, now) {
//     need(
//       o.service === "JURENTALS" && o.rental?.mode === "SELF_DRIVE" && o.status === "VEHICLE_RESERVED",
//       "No vehicle is waiting for handover",
//     );
//     need(o.deposit?.status === "HELD", "Security deposit has not been received");
//     need(o.stops[0].pinVerified, "Verify the customer PIN first");
//     const photoUrls = urls(p.photoUrls);
//     need(photoUrls.length >= 4, "Add photos from all four sides");
//     const odo = Number(p.odometerStart);
//     const fuel = Number(p.fuelStartPercent);
//     need(Number.isFinite(odo) && odo >= 0, "Enter the odometer reading");
//     need(Number.isFinite(fuel) && fuel >= 0 && fuel <= 100, "Enter the fuel level (0-100)");
//     const rental = {
//       ...o.rental!,
//       dueBackMs: now + o.rental!.package.hours * 3_600_000,
//       handover: {
//         photoUrls,
//         odometerStart: odo,
//         fuelStartPercent: fuel,
//         notes: String(p.notes ?? "").slice(0, 500),
//         atMs: now,
//       },
//     };
//     return { order: { status: "RENTAL_ACTIVE", rental } };
//   },

//   /** Return inspection. Late, extra-km and damage charges go to the ERP, and the deposit refund is computed. */
//   RENTAL_RETURN(o, p, now) {
//     need(o.rental?.mode === "SELF_DRIVE" && o.status === "RENTAL_ACTIVE", "This rental is not active");
//     const h = o.rental!.handover as { odometerStart: number } | undefined;
//     need(h, "Handover was not recorded");
//     const odoEnd = Number(p.odometerEnd);
//     const fuelEnd = Number(p.fuelEndPercent);
//     const damage = money(p.damagePaise);
//     need(Number.isFinite(odoEnd) && odoEnd >= h!.odometerStart, "Odometer must be at least the start reading");
//     need(Number.isFinite(fuelEnd) && fuelEnd >= 0 && fuelEnd <= 100, "Enter the fuel level (0-100)");
//     const photoUrls = urls(p.photoUrls);
//     need(photoUrls.length >= 1, "Add return photos");
//     if (damage > 0) need(String(p.damageNotes ?? "").trim(), "Describe the damage");

//     const pkg = o.rental!.package;
//     const extraKm = Math.max(0, odoEnd - h!.odometerStart - pkg.includedKm);
//     const extraKmPaise = extraKm * pkg.extraKmPaise;
//     const lateHours = Math.max(0, Math.ceil((now - Number(o.rental!.dueBackMs)) / 3_600_000));
//     const latePaise = lateHours * pkg.extraHourPaise;
//     const deductions = extraKmPaise + latePaise + damage;
//     const deposit = o.deposit?.amountPaise ?? 0;

//     const rental = {
//       ...o.rental!,
//       returnInspection: {
//         odometerEnd: odoEnd,
//         fuelEndPercent: fuelEnd,
//         photoUrls,
//         damagePaise: damage,
//         damageNotes: String(p.damageNotes ?? "").slice(0, 500),
//         extraKm,
//         extraKmPaise,
//         lateHours,
//         latePaise,
//         atMs: now,
//       },
//     };

//     return {
//       order: {
//         status: "RENTAL_RETURNED",
//         rental,
//         deposit: {
//           ...o.deposit,
//           status: "REFUND_PENDING_ERP",
//           refundPaise: Math.max(0, deposit - deductions),
//         },
//       },
//       erpCharge: {
//         type: "RENTAL_RETURN",
//         extraKm,
//         extraKmPaise,
//         lateHours,
//         latePaise,
//         damagePaise: damage,
//         deductionsPaise: deductions,
//         shortfallPaise: Math.max(0, deductions - deposit),
//         depositPaise: deposit,
//         status: "PENDING_ERP",
//         cityId: o.cityId,
//         districtId: o.districtId,
//       },
//     };
//   },
//     EXTEND_RENTAL(o, p) {
//     need(o.service === "JURENTALS" && o.status === "RENTAL_ACTIVE", "Only an active rental can be extended");
//     const hours = Math.round(Number(p.hours));
//     need(hours >= 1 && hours <= 72, "Choose 1 to 72 extra hours");
//     const ex = baseExtras(o);
//     const rental = {
//       ...o.rental!,
//       dueBackMs: Number(o.rental!.dueBackMs) + hours * 3_600_000,
//       extendedHours: (o.rental!.extendedHours ?? 0) + hours,
//     };
//     return {
//       order: {
//         rental,
//         extras: { ...ex, extensionPaise: (ex.extensionPaise ?? 0) + hours * o.rental!.package.extraHourPaise },
//       },
//     };
//   },

//   COMPLETE_TRIP: () => ({ order: {} }), // settlement runs after every action when the order is ready
// };

// async function applyEffect(orderId: string, uid: string, fn: (o: OrderDoc) => Effect) {
//   const oref = db.collection(COL.orders).doc(orderId);
//   await db.runTransaction(async (tx) => {
//     const s = await tx.get(oref);
//     if (!s.exists) throw new HttpsError("not-found", "Order not found");
//     const o = { id: s.id, ...s.data() } as OrderDoc;
//     if (o.captainId !== uid) {
//       throw new HttpsError("permission-denied", "This trip is not assigned to you");
//     }

//     const fx = fn(o);
//     const now = Date.now();

//     // Always clear any stuck flag on a successful action
//         tx.update(oref, { ...fx.order, updatedAtMs: now });

//     if (fx.captain) {
//       tx.update(db.collection(COL.captains).doc(uid), fx.captain);
//     }
//     if (fx.ledger) {
//       tx.set(db.collection(COL.ledger).doc(), {
//         captainId: uid,
//         orderId,
//         createdAtMs: now,
//         ...fx.ledger,
//       });
//     }
//     if (fx.erpCharge) {
//       tx.set(db.collection(COL.erpCharges).doc(orderId), {
//         orderId,
//         captainId: uid,
//         createdAtMs: now,
//         ...fx.erpCharge,
//       });
//     }
//     if (fx.vendorOrder) {
//       tx.update(db.collection(COL.vendorOrders).doc(fx.vendorOrder.id), fx.vendorOrder.data);
//     }
//     if (fx.handoverCode) {
//       tx.set(
//         db.collection(COL.vendorOrders).doc(fx.handoverCode.vendorOrderId).collection("secrets").doc("handoverOtp"),
//         { otp: fx.handoverCode.code, source: "RIDER", createdAtMs: now },
//         { merge: true },
//       );
//     }
//   });
// }

// function safeEqual(a: string, b: string) {
//   const x = Buffer.from(a);
//   const y = Buffer.from(b);
//   return x.length === y.length && timingSafeEqual(x, y);
// }

// async function verifyPin(orderId: string, uid: string, p: P) {
//   const oref = db.collection(COL.orders).doc(orderId);
//   const s = await oref.get();
//   if (!s.exists) throw new HttpsError("not-found", "Order not found");
//   const o = { id: s.id, ...s.data() } as OrderDoc;
//   if (o.captainId !== uid) {
//     throw new HttpsError("permission-denied", "This trip is not assigned to you");
//   }

//   const i = o.currentStopIndex;
//   const stop = o.stops[i];
//   const selfDrive = o.rental?.mode === "SELF_DRIVE";

//   need(selfDrive ? o.status === "VEHICLE_RESERVED" : stop.status === "ARRIVED", "Arrive at the stop first");
//   need(selfDrive || PIN_AT[o.service].includes(stop.type), "No PIN is needed at this stop");

//   const pin = String(p.pin ?? "").trim();
//   need(/^\d{4,6}$/.test(pin), "Enter the PIN");

//   const privRef = db.collection(COL.ordersPrivate).doc(orderId);
//   const priv = (await privRef.get()).data() ?? {};
//   if (Number(priv.pinAttempts ?? 0) >= PIN_MAX_ATTEMPTS) {
//     throw new HttpsError("resource-exhausted", "Too many wrong PINs. Contact support.");
//   }

//   let expected = "";
//   if (o.service === "JUPACKERS") {
//     expected = String(priv.pins?.[stop.type === "PICKUP" ? "START" : "END"] ?? "");
//   } else {
//     expected = String(
//       (await db.collection(COL.users).doc(o.customerId).get()).data()?.permanentPin ?? "",
//     );
//   }

//   if (!expected || !safeEqual(expected, pin)) {
//     await privRef.set({ pinAttempts: FieldValue.increment(1) }, { merge: true });
//     throw new HttpsError("permission-denied", "Wrong PIN");
//   }

//   const stops = cloneStops(o);
//   stops[i].pinVerified = true;
//   await oref.update({ stops, updatedAtMs: Date.now() });
//   await privRef.set({ pinAttempts: 0 }, { merge: true });
// }

// export const tripAction = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

//   const { orderId, action, payload } = (req.data ?? {}) as {
//     orderId?: string;
//     action?: string;
//     payload?: P;
//   };

//   if (typeof orderId !== "string" || typeof action !== "string") {
//     throw new HttpsError("invalid-argument", "orderId and action are required");
//   }

//   const p = payload ?? {};

//   if (action === "VERIFY_PIN") {
//     await verifyPin(orderId, uid, p);
//   } else {
//     const handler = HANDLERS[action];
//     if (!handler) throw new HttpsError("invalid-argument", `Unknown action ${action}`);

//     const cfg = await getErpConfig();
//     const extra: P = {};
//         if (action === "ARRIVE") {
//       extra.__loc = (await db.collection(COL.captains).doc(uid).get()).data()?.location ?? null;
//     }

//     // Server-set flag – client cannot fake vendor readiness
//     if (action === "PICK_ORDER") {
//       const jobOrder = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
//       const ref = jobOrder?.stops[jobOrder.currentStopIndex]?.vendorOrderRef;
//       const vo = ref ? (await db.collection(COL.vendorOrders).doc(ref).get()).data() : undefined;
//       extra.__vendorReady = cfg.requireVendorReady ? isVendorReady(vo) : true;
//       extra.__handedOver = isHandedOver(vo);
//       extra.__vendorCancelled = isCancelled(vo);
//     }

//     let wasArrived = false;
//     if (action === "CANCEL") {
//       const pre = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
//       wasArrived = pre?.stops?.[0]?.status === "ARRIVED";
//     }
//     if (action === "ARRIVE" && p.mocked === true && (await getExtraCfg()).gps.enabled) {
//       throw new HttpsError("failed-precondition", "Mock location detected. Turn it off and try again.");
//     }
//     await applyEffect(orderId, uid, (o) => handler(o, { ...p, ...extra }, Date.now(), cfg));
//     if (action === "CANCEL") {
//       await penalizeCancel(orderId, uid, String(p.reason ?? ""), wasArrived).catch(() => undefined);
//     }
//   }

//   const settled = await settleOrder(orderId); // null unless every stop and payment is done

//   // Advance the batch if this order belongs to one
//   const batchId = ((await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined)
//     ?.batchId;
//   if (batchId) await advanceBatch(batchId);

//   return { ok: true, settled: !!settled };
// });

// /** Masked call through the telecom gateway. The captain never sees the customer's number. */
// export const requestMaskedCall = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const purpose = req.data?.purpose === "CONFIRMATION" ? "CONFIRMATION" : "GENERAL";
//   const oref = db.collection(COL.orders).doc(orderId);
//   const o = (await oref.get()).data() as OrderDoc | undefined;
//   if (!o || o.captainId !== uid) {
//     throw new HttpsError("permission-denied", "This trip is not assigned to you");
//   }
//   need(
//     !["COMPLETED", "CANCELLED", "RETURNED_TO_STORE", "SEARCHING_CAPTAIN"].includes(o.status),
//     "This trip is no longer active",
//   );
//   const [priv, cap] = await Promise.all([
//     db.collection(COL.ordersPrivate).doc(orderId).get(),
//     db.collection(COL.captains).doc(uid).get(),
//   ]);
//   const url = process.env.TELECOM_GATEWAY_URL;
//   const key = process.env.TELECOM_GATEWAY_KEY;
//   if (!url || !key) throw new HttpsError("failed-precondition", "Calling is not configured yet");
//   const res = await fetch(url, {
//     method: "POST",
//     headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
//     body: JSON.stringify({
//       from: cap.data()?.mobile,
//       to: priv.data()?.customerPhone,
//       correlationId: `${orderId}:${Date.now()}`,
//     }),
//   });
//   if (!res.ok) throw new HttpsError("unavailable", "The call could not be placed. Try again.");
//   await oref.update({
//     callAttempts: FieldValue.increment(1),
//     ...(purpose === "CONFIRMATION" ? { confirmationCallAtMs: Date.now() } : {}),
//   });
//   await db.collection(COL.callRequests).add({
//     orderId,
//     captainId: uid,
//     purpose,
//     atMs: Date.now(),
//   });
//   return { ok: true };
// });

// export const sendTripMessage = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const text = String(req.data?.text ?? "").trim().slice(0, 500);
//   if (!text) throw new HttpsError("invalid-argument", "Message is empty");
//   const o = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
//   if (!o || o.captainId !== uid) {
//     throw new HttpsError("permission-denied", "This trip is not assigned to you");
//   }
//   await db
//     .collection(COL.orders)
//     .doc(orderId)
//     .collection("messages")
//     .add({ from: "CAPTAIN", text, atMs: Date.now() });
//   return { ok: true };
// });

// export const rateCustomer = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const stars = Math.round(Number(req.data?.stars));
//   if (!(stars >= 1 && stars <= 5)) {
//     throw new HttpsError("invalid-argument", "Rating must be 1 to 5");
//   }
//   const ref = db.collection(COL.orders).doc(orderId);
//   await db.runTransaction(async (tx) => {
//     const o = (await tx.get(ref)).data() as (OrderDoc & { captainRating?: unknown }) | undefined;
//     if (!o || o.captainId !== uid) {
//       throw new HttpsError("permission-denied", "This trip is not yours");
//     }
//     need(o.status === "COMPLETED", "You can rate after the drop");
//     need(!o.captainRating, "You already rated this trip");
//     tx.update(ref, {
//       captainRating: {
//         stars,
//         comment: String(req.data?.comment ?? "").slice(0, 200),
//         atMs: Date.now(),
//       },
//     });
//   });
//   return { ok: true };
// });






import { onCall, HttpsError } from "firebase-functions/v2/https";
import { FieldValue } from "firebase-admin/firestore";
import { randomInt, timingSafeEqual } from "crypto";
import {
  COL, ErpConfig, OrderDoc, OrderExtras, PIN_MAX_ATTEMPTS, PaymentMethod, REGION, SPLIT_PAYMENT_SERVICES, Service, Stop,
  db, getErpConfig, haversineKm,
} from "../config";
import { settleOrder } from "./settleOrder";
import { VENDOR, isCancelled, isHandedOver, isVendorReady } from "../integrations/vendorContract";
import { advanceBatch } from "../dispatch/batch";
import { penalizeCancel } from "../captains/performance";
import { getExtraCfg } from "../extraConfig";

type P = Record<string, any>;
interface Effect {
  order: Record<string, unknown>;
  captain?: Record<string, unknown>;
  ledger?: Record<string, unknown>;
  erpCharge?: Record<string, unknown>;
  vendorOrder?: { id: string; data: Record<string, unknown> };
  handoverCode?: { vendorOrderId: string; code: string };
}
type Handler = (o: OrderDoc, p: P, now: number, cfg: ErpConfig) => Effect;

function need(ok: unknown, msg: string): asserts ok {
  if (!ok) throw new HttpsError("failed-precondition", msg);
}

/** Customer PIN is needed at these stops. Packers use a start PIN (loading) and an end PIN (unloading). */
const PIN_AT: Record<Service, Array<Stop["type"]>> = {
  JURIDE: ["PICKUP"], JURENTALS: ["PICKUP"], JUCART: ["DROP"], JUPARCEL: ["DROP"], JULOGISTICS: ["DROP"], JUPACKERS: ["PICKUP", "DROP"],
};
const PROOF_AT: Partial<Record<Service, Array<Stop["type"]>>> = {
  JUPARCEL: ["PICKUP"], JULOGISTICS: ["PICKUP", "DROP"], JUPACKERS: ["PICKUP", "DROP"],
};
const CONFIRM_CALL_SERVICES: Service[] = ["JULOGISTICS", "JUPACKERS"];
const CANCEL_REASONS = ["CUSTOMER_NO_SHOW", "VEHICLE_PROBLEM", "PERSONAL_EMERGENCY", "WRONG_ADDRESS", "OTHER"];

const cur = (o: OrderDoc) => o.stops[o.currentStopIndex];
const cloneStops = (o: OrderDoc): Stop[] => o.stops.map((s) => ({ ...s }));
const money = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));
const urls = (v: unknown, max = 12): string[] =>
  (Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.startsWith("https://")).slice(0, max) : []);
const waited = (s: Stop, now: number) =>
  (s.arrivedAtMs ? Math.max(0, Math.ceil((now - s.arrivedAtMs) / 60000)) : 0);
const baseExtras = (o: OrderDoc): OrderExtras =>
  ({ waitingMinutes: 0, waitingPaise: 0, tollPaise: 0, parkingPaise: 0, ...o.extras });

/** Waiting is priced from the ERP snapshot, never from the client. Cart waits are charged at the customer stop only. */
function withWaiting(o: OrderDoc, s: Stop, now: number): OrderExtras {
  const ex = baseExtras(o);
  if (s.type === "VENDOR" || s.type === "RETURN") return ex;
  const billable = Math.max(0, waited(s, now) - o.fareSnapshot.waitFreeMinutes);
  const minutes = ex.waitingMinutes + billable;
  return { ...ex, waitingMinutes: minutes, waitingPaise: minutes * o.fareSnapshot.waitPerMinutePaise };
}

/** Exported so the ERP reassign action can reuse it. */
export const resetStops = (o: OrderDoc): Stop[] =>
  o.stops
    .filter((s) => s.type !== "RETURN")
    .map((s) => ({
      type: s.type,
      name: s.name,
      address: s.address,
      lat: s.lat,
      lng: s.lng,
      vendorId: s.vendorId,
      vendorOrderRef: s.vendorOrderRef,
      status: "PENDING" as const,
    }));

const HANDLERS: Record<string, Handler> = {
  ARRIVE(o, p, now, cfg) {
    need(["ASSIGNED", "IN_TRANSIT", "RETURNING_TO_STORE"].includes(o.status), "You can only arrive while heading to a stop");
    const i = o.currentStopIndex;
    if (i === 0 && CONFIRM_CALL_SERVICES.includes(o.service)) {
      need(o.confirmationCallAtMs, "Call the customer to confirm before you start");
    }
    if (cfg.geofenceEnabled !== false) {
      const here = { lat: Number(p.lat), lng: Number(p.lng) };
      need(Number.isFinite(here.lat) && Number.isFinite(here.lng), "Turn on location to mark arrival");
      const radius = cfg.arriveRadiusM ?? 150;
      const slack = Number.isFinite(Number(p.accuracyM)) ? Math.min(Number(p.accuracyM), 50) : 0;
      const away = haversineKm(here, o.stops[i]) * 1000;
      need(away <= radius + slack, `You are ${Math.round(away)} m from the stop. Get within ${radius} m to mark arrival.`);
      const t = p.__loc as { lat: number; lng: number; updatedAtMs?: number } | null | undefined;
      if (t && now - Number(t.updatedAtMs ?? 0) < 90_000) {
        need(haversineKm(t, here) * 1000 < 500, "Your location does not match. Reopen the app and try again.");
      }
    }
    const stops = cloneStops(o);
    stops[i].status = "ARRIVED";
    stops[i].arrivedAtMs = now;
    if (stops[i].type === "VENDOR") {
      const code = String(randomInt(1000, 10000));
      stops[i].handoverCode = code;
      return {
        order: { stops, status: "AT_STOP" },
        vendorOrder: { id: String(stops[i].vendorOrderRef), data: { captainArrivedAtMs: now } },
        handoverCode: { vendorOrderId: String(stops[i].vendorOrderRef), code },
      };
    }
    return { order: { stops, status: "AT_STOP" } };
  },

  /** Restaurant / store stop: order-ID cross-check, then move on. */
  PICK_ORDER(o, p, now) {
    const i = o.currentStopIndex;
    const stops = cloneStops(o);
    const s = stops[i];
    need(o.status === "AT_STOP" && s.type === "VENDOR" && s.status === "ARRIVED", "Arrive at the store first");

    const ref = String(p.vendorOrderRef ?? "").trim().toUpperCase();
    if (ref && ref !== String(s.vendorOrderRef).toUpperCase()) {
      throw new HttpsError("invalid-argument", "Order ID does not match this store's order");
    }
    need(p.__vendorCancelled !== true, "The store cancelled this order");
    need(p.__vendorReady !== false, "The store has not marked this order ready yet");
    need(p.__handedOver === true, "The store has not confirmed your 4-digit code yet");
    s.status = "DONE";
    s.doneAtMs = now;

    return {
      order: {
        stops,
        currentStopIndex: i + 1,
        status: "IN_TRANSIT",
        pickedUpAtMs: o.pickedUpAtMs ?? now,
        batchOpen: false,
      },
      vendorOrder: {
        id: String(s.vendorOrderRef),
        data: { status: VENDOR.status.PICKED_UP, orderStatus: VENDOR.status.PICKED_UP, pickedUpAtMs: now },
      },
    };
  },

  COMPLETE_STOP(o, p, now) {
    need(o.status === "AT_STOP", "Arrive at the stop first");

    const i = o.currentStopIndex;
    const stops = cloneStops(o);
    const s = stops[i];
    need(s.status === "ARRIVED", "Arrive at the stop first");
    need(s.type !== "VENDOR" && s.type !== "RETURN", "Use PICK ORDER at stores");
    if (PIN_AT[o.service].includes(s.type)) need(s.pinVerified, "Verify the customer PIN first");

    // Helper confirmation
    if (o.helpers?.loading && s.type === "PICKUP") {
      need(p.helpersDone === true, "Confirm the helpers loaded the goods");
    }
    if (o.helpers?.unloading && s.type === "DROP") {
      need(p.helpersDone === true, "Confirm the helpers unloaded the goods");
    }

    const proof = {
      photoUrls: urls(p.photoUrls),
      signatureUrl:
        typeof p.signatureUrl === "string" && p.signatureUrl.startsWith("https://")
          ? p.signatureUrl
          : undefined,
      packageCount: Number(p.packageCount) > 0 ? Math.round(Number(p.packageCount)) : undefined,
      damageNotes: typeof p.damageNotes === "string" ? p.damageNotes.slice(0, 500) : undefined,
      goodsChecked: p.goodsChecked === true,
      helpersDone: p.helpersDone === true ? true : undefined,
    };

    if (PROOF_AT[o.service]?.includes(s.type)) need(proof.photoUrls.length > 0, "Add at least one photo");
    if (o.service === "JULOGISTICS" && s.type === "PICKUP") need(proof.packageCount, "Enter the package count");
    if (o.service === "JULOGISTICS" && s.type === "DROP") need(proof.signatureUrl, "Collect the receiver's signature");
    if (o.service === "JUPACKERS" && s.type === "DROP") need(proof.goodsChecked, "Cross-check the goods with the customer");
    if (SPLIT_PAYMENT_SERVICES.includes(o.service) && (s.type === "PICKUP" || s.type === "DROP")) {
      const st = o.payment.stages[s.type];
      need(st && st.status !== "PENDING", "Collect the 50% payment for this stage first");
    }

    const extras = withWaiting(o, s, now);
    s.proof = proof;
    s.status = "DONE";
    s.doneAtMs = now;

    const last = i === stops.length - 1;
    return {
      order: {
        stops,
        extras,
        currentStopIndex: last ? i : i + 1,
        status: last ? "AWAITING_PAYMENT" : "IN_TRANSIT",
        ...(last ? { deliveredAtMs: now } : { pickedUpAtMs: o.pickedUpAtMs ?? now }),
      },
    };
  },

  COLLECT_PAYMENT(o, p, now) {
    const key = String(p.stage ?? "");
    const st = o.payment.stages[key];
    need(st, "Unknown payment stage");
    need(st.status === "PENDING", "This payment is already collected");
    const method = String(p.method) as PaymentMethod;
    if (method === "CASHFREE") {
      throw new HttpsError(
        "failed-precondition",
        "Online payments are confirmed by the gateway. Ask the customer to finish paying in the app.",
      );
    }
    need(method === "CASH" || method === "PHONEPE_PERSONAL", "Choose cash or PhonePe");
    const s = cur(o);
    const due =
      key === "PICKUP"
        ? o.stops[0].status !== "PENDING"
        : o.status === "AWAITING_PAYMENT" ||
          o.status === "RENTAL_RETURNED" ||
          (s.type === "DROP" && s.status === "ARRIVED");
    need(due, "This payment is not due yet");
        return {
      order: {
        [`payment.stages.${key}.status`]: "COLLECTED",
        [`payment.stages.${key}.method`]: method,
        [`payment.stages.${key}.collectedAtMs`]: now,
      },
    };
  },

  /** Self-drive: provider records the security deposit (cash or personal PhonePe) before handover. */
  COLLECT_DEPOSIT(o, p, now) {
    need(
      o.service === "JURENTALS" && o.rental?.mode === "SELF_DRIVE" && o.status === "VEHICLE_RESERVED",
      "No deposit is due",
    );
    need(o.deposit?.status === "PENDING", "Deposit already received");
    const method = String(p.method ?? "");
    need(method === "CASH" || method === "PHONEPE_PERSONAL", "Choose cash or PhonePe");
    return {
      order: {
        deposit: { ...o.deposit!, status: "HELD", method, collectedAtMs: now },
      },
    };
  },

  UPDATE_EXTRAS(o, p, _now, cfg) {
    need(["AT_STOP", "IN_TRANSIT", "AWAITING_PAYMENT"].includes(o.status), "Extras can only be added during the trip");
    const toll = money(p.tollPaise);
    const parking = money(p.parkingPaise);
    if (cfg.maxExtraPaise) {
      need(toll <= cfg.maxExtraPaise && parking <= cfg.maxExtraPaise, "Amount is above the ERP limit");
    }
    const receiptUrl = urls(p.receiptUrl ? [p.receiptUrl] : [], 1)[0];
    return {
      order: {
        extras: {
          ...baseExtras(o),
          tollPaise: toll,
          parkingPaise: parking,
          ...(receiptUrl ? { receiptUrl } : {}),
        },
      },
    };
  },

  CANCEL(o, p, now) {
    const reason = String(p.reason ?? "");
    need(CANCEL_REASONS.includes(reason), "Choose a cancel reason");
    need(
      ["ASSIGNED", "AT_STOP"].includes(o.status) &&
        o.currentStopIndex === 0 &&
        o.stops[0].status !== "DONE",
      "This trip has already started. Contact support to cancel.",
    );
    const f = o.fareSnapshot;
    const first = o.stops[0];
    const arrived = first.status === "ARRIVED";

    if (reason === "CUSTOMER_NO_SHOW") {
      need(arrived && waited(first, now) >= f.waitFreeMinutes, "Wait for the free waiting time to finish");
      return {
        order: {
          status: "CANCELLED",
          cancel: { by: "CAPTAIN", reason, feePaise: f.cancelFeePaise, chargedTo: "CUSTOMER", atMs: now },
          completedAtMs: now,
        },
        captain: {
          activeOrderId: null,
          availabilityStatus: "AVAILABLE",
          walletBalancePaise: FieldValue.increment(f.cancelFeePaise),
        },
        ledger: { type: "CANCEL_FEE_CREDIT", creditPaise: f.cancelFeePaise, duePaise: 0 },
      };
    }

    // Captain-side cancel: order goes back to dispatch. A fee is charged only after arriving.
    const fee = arrived ? f.cancelFeePaise : 0;
    return {
      order: {
        status: "SEARCHING_CAPTAIN",
        captainId: null,
        assignment: FieldValue.delete(),
        confirmationCallAtMs: FieldValue.delete(),
        stops: resetStops(o),
        currentStopIndex: 0,
        declinedBy: FieldValue.arrayUnion(String(o.captainId)),
        dispatchRound: (o.dispatchRound ?? 0) + 1,
        lastCaptainCancel: { captainId: o.captainId, reason, atMs: now },
      },
      captain: {
        activeOrderId: null,
        availabilityStatus: "AVAILABLE",
        duePaise: FieldValue.increment(fee),
        cancelCount: FieldValue.increment(1),
      },
      ledger: fee ? { type: "CANCEL_FEE_DUE", creditPaise: 0, duePaise: fee } : undefined,
    };
  },

  /** Cart only: customer did not answer. Go back to the first store. */
  RETURN_TO_STORE(o, p, now) {
    need(o.service === "JUCART", "Only cart orders can go back to the store");
    const s = cur(o);
    need(o.status === "AT_STOP" && s.type === "DROP" && s.status === "ARRIVED", "Arrive at the customer first");
    need((o.callAttempts ?? 0) >= 1, "Try calling the customer first");
    need(waited(s, now) >= o.fareSnapshot.waitFreeMinutes, "Wait for the free waiting time to finish");
    const v = o.stops.find((x) => x.type === "VENDOR")!;
    const stops: Stop[] = [
      ...cloneStops(o),
      {
        type: "RETURN",
        name: v.name,
        address: v.address,
        lat: v.lat,
        lng: v.lng,
        vendorId: v.vendorId,
        vendorOrderRef: v.vendorOrderRef,
        status: "PENDING",
      },
    ];
    return {
      order: {
        stops,
        currentStopIndex: stops.length - 1,
        status: "RETURNING_TO_STORE",
        returnReason: String(p.reason ?? "CUSTOMER_UNREACHABLE").slice(0, 100),
      },
    };
  },

  CONFIRM_RETURN(o, p, now) {
    const i = o.currentStopIndex;
    const stops = cloneStops(o);
    const s = stops[i];
    need(o.status === "AT_STOP" && s.type === "RETURN" && s.status === "ARRIVED", "Arrive at the store first");
    if (String(p.vendorOrderRef ?? "").trim().toUpperCase() !== String(s.vendorOrderRef).toUpperCase()) {
      throw new HttpsError("invalid-argument", "Order ID does not match");
    }
    s.status = "DONE";
    s.doneAtMs = now;
    return { order: { stops, status: "RETURNED_TO_STORE", completedAtMs: now } };
  },

  /** Self-drive: customer PIN (verified earlier) + captain-side photos, odometer and fuel. */
  RENTAL_HANDOVER(o, p, now) {
    need(
      o.service === "JURENTALS" && o.rental?.mode === "SELF_DRIVE" && o.status === "VEHICLE_RESERVED",
      "No vehicle is waiting for handover",
    );
    need(o.deposit?.status === "HELD", "Security deposit has not been received");
    need(o.stops[0].pinVerified, "Verify the customer PIN first");
    const photoUrls = urls(p.photoUrls);
    need(photoUrls.length >= 4, "Add photos from all four sides");
    const odo = Number(p.odometerStart);
    const fuel = Number(p.fuelStartPercent);
    need(Number.isFinite(odo) && odo >= 0, "Enter the odometer reading");
    need(Number.isFinite(fuel) && fuel >= 0 && fuel <= 100, "Enter the fuel level (0-100)");
    const rental = {
      ...o.rental!,
      dueBackMs: now + o.rental!.package.hours * 3_600_000,
      handover: {
        photoUrls,
        odometerStart: odo,
        fuelStartPercent: fuel,
        notes: String(p.notes ?? "").slice(0, 500),
        atMs: now,
      },
    };
    return { order: { status: "RENTAL_ACTIVE", rental } };
  },

  /** Return inspection. Late, extra-km and damage charges go to the ERP, and the deposit refund is computed. */
  RENTAL_RETURN(o, p, now) {
    need(o.rental?.mode === "SELF_DRIVE" && o.status === "RENTAL_ACTIVE", "This rental is not active");
    const h = o.rental!.handover as { odometerStart: number } | undefined;
    need(h, "Handover was not recorded");
    const odoEnd = Number(p.odometerEnd);
    const fuelEnd = Number(p.fuelEndPercent);
    const damage = money(p.damagePaise);
    need(Number.isFinite(odoEnd) && odoEnd >= h!.odometerStart, "Odometer must be at least the start reading");
    need(Number.isFinite(fuelEnd) && fuelEnd >= 0 && fuelEnd <= 100, "Enter the fuel level (0-100)");
    const photoUrls = urls(p.photoUrls);
    need(photoUrls.length >= 1, "Add return photos");
    if (damage > 0) need(String(p.damageNotes ?? "").trim(), "Describe the damage");

    const pkg = o.rental!.package;
    const extraKm = Math.max(0, odoEnd - h!.odometerStart - pkg.includedKm);
    const extraKmPaise = extraKm * pkg.extraKmPaise;
    const lateHours = Math.max(0, Math.ceil((now - Number(o.rental!.dueBackMs)) / 3_600_000));
    const latePaise = lateHours * pkg.extraHourPaise;
    const deductions = extraKmPaise + latePaise + damage;
    const deposit = o.deposit?.amountPaise ?? 0;

    const rental = {
      ...o.rental!,
      returnInspection: {
        odometerEnd: odoEnd,
        fuelEndPercent: fuelEnd,
        photoUrls,
        damagePaise: damage,
        damageNotes: String(p.damageNotes ?? "").slice(0, 500),
        extraKm,
        extraKmPaise,
        lateHours,
        latePaise,
        atMs: now,
      },
    };

    return {
      order: {
        status: "RENTAL_RETURNED",
        rental,
        deposit: {
          ...o.deposit,
          status: "REFUND_PENDING_ERP",
          refundPaise: Math.max(0, deposit - deductions),
        },
      },
      erpCharge: {
        type: "RENTAL_RETURN",
        extraKm,
        extraKmPaise,
        lateHours,
        latePaise,
        damagePaise: damage,
        deductionsPaise: deductions,
        shortfallPaise: Math.max(0, deductions - deposit),
        depositPaise: deposit,
        status: "PENDING_ERP",
        cityId: o.cityId,
        districtId: o.districtId,
      },
    };
  },

  EXTEND_RENTAL(o, p) {
    need(o.service === "JURENTALS" && o.status === "RENTAL_ACTIVE", "Only an active rental can be extended");
    const hours = Math.round(Number(p.hours));
    need(hours >= 1 && hours <= 72, "Choose 1 to 72 extra hours");
    const ex = baseExtras(o);
    const rental = {
      ...o.rental!,
      dueBackMs: Number(o.rental!.dueBackMs) + hours * 3_600_000,
      extendedHours: (o.rental!.extendedHours ?? 0) + hours,
    };
    return {
      order: {
        rental,
        extras: { ...ex, extensionPaise: (ex.extensionPaise ?? 0) + hours * o.rental!.package.extraHourPaise },
      },
    };
  },

  COMPLETE_TRIP: () => ({ order: {} }), // settlement runs after every action when the order is ready
};

async function applyEffect(orderId: string, uid: string, fn: (o: OrderDoc) => Effect) {
  const oref = db.collection(COL.orders).doc(orderId);
  await db.runTransaction(async (tx) => {
    const s = await tx.get(oref);
    if (!s.exists) throw new HttpsError("not-found", "Order not found");
    const o = { id: s.id, ...s.data() } as OrderDoc;
    if (o.captainId !== uid) {
      throw new HttpsError("permission-denied", "This trip is not assigned to you");
    }

    const fx = fn(o);
    const now = Date.now();

    // Always clear any stuck flag on a successful action
    tx.update(oref, { ...fx.order, updatedAtMs: now });

    if (fx.captain) {
      tx.update(db.collection(COL.captains).doc(uid), fx.captain);
    }
    if (fx.ledger) {
      tx.set(db.collection(COL.ledger).doc(), {
        captainId: uid,
        orderId,
        createdAtMs: now,
        ...fx.ledger,
      });
    }
    if (fx.erpCharge) {
      tx.set(db.collection(COL.erpCharges).doc(orderId), {
        orderId,
        captainId: uid,
        createdAtMs: now,
        ...fx.erpCharge,
      });
    }
    if (fx.vendorOrder) {
      tx.update(db.collection(COL.vendorOrders).doc(fx.vendorOrder.id), fx.vendorOrder.data);
    }
    if (fx.handoverCode) {
      tx.set(
        db.collection(COL.vendorOrders).doc(fx.handoverCode.vendorOrderId).collection("secrets").doc("handoverOtp"),
        { otp: fx.handoverCode.code, source: "RIDER", createdAtMs: now },
        { merge: true },
      );
    }
  });
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

async function verifyPin(orderId: string, uid: string, p: P) {
  const oref = db.collection(COL.orders).doc(orderId);
  const s = await oref.get();
  if (!s.exists) throw new HttpsError("not-found", "Order not found");
  const o = { id: s.id, ...s.data() } as OrderDoc;
  if (o.captainId !== uid) {
    throw new HttpsError("permission-denied", "This trip is not assigned to you");
  }

  const i = o.currentStopIndex;
  const stop = o.stops[i];
  const selfDrive = o.rental?.mode === "SELF_DRIVE";

  need(stop, "Stop not found");
  need(selfDrive ? o.status === "VEHICLE_RESERVED" : stop.status === "ARRIVED", "Arrive at the stop first");
  need(selfDrive || PIN_AT[o.service].includes(stop.type), "No PIN is needed at this stop");

  const pin = String(p.pin ?? "").trim();
  need(/^\d{4,6}$/.test(pin), "Enter the PIN");

  const privRef = db.collection(COL.ordersPrivate).doc(orderId);
  const priv = (await privRef.get()).data() ?? {};
  if (Number(priv.pinAttempts ?? 0) >= PIN_MAX_ATTEMPTS) {
    throw new HttpsError("resource-exhausted", "Too many wrong PINs. Contact support.");
  }

  let expected = "";
  if (o.service === "JURIDE" || o.service === "JURENTALS" || o.service === "JUPACKERS") {
    expected = String(priv.pins?.[stop.type === "PICKUP" ? "START" : "END"] ?? "");
  } else {
    expected = String((await db.collection(COL.users).doc(o.customerId).get()).data()?.permanentPin ?? "");
  }

  if (!expected || !safeEqual(expected, pin)) {
    await privRef.set({ pinAttempts: FieldValue.increment(1) }, { merge: true });
    throw new HttpsError("permission-denied", "Wrong PIN");
  }

  const stops = cloneStops(o);
  stops[i].pinVerified = true;
  await oref.update({ stops, updatedAtMs: Date.now() });
  await privRef.set({ pinAttempts: 0 }, { merge: true });
}

export const tripAction = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");

  const { orderId, action, payload } = (req.data ?? {}) as {
    orderId?: string;
    action?: string;
    payload?: P;
  };

  if (typeof orderId !== "string" || typeof action !== "string") {
    throw new HttpsError("invalid-argument", "orderId and action are required");
  }

  const p = payload ?? {};

  if (action === "VERIFY_PIN") {
    await verifyPin(orderId, uid, p);
  } else {
    const handler = HANDLERS[action];
    if (!handler) throw new HttpsError("invalid-argument", `Unknown action ${action}`);

    const cfg = await getErpConfig();
    const extra: P = {};
    if (action === "ARRIVE") {
      extra.__loc = (await db.collection(COL.captains).doc(uid).get()).data()?.location ?? null;
    }

    // Server-set flag – client cannot fake vendor readiness
    if (action === "PICK_ORDER") {
      const jobOrder = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
      const ref = jobOrder?.stops[jobOrder.currentStopIndex]?.vendorOrderRef;
      const vo = ref ? (await db.collection(COL.vendorOrders).doc(ref).get()).data() : undefined;
      extra.__vendorReady = cfg.requireVendorReady ? isVendorReady(vo) : true;
      extra.__handedOver = isHandedOver(vo);
      extra.__vendorCancelled = isCancelled(vo);
    }

    let wasArrived = false;
    if (action === "CANCEL") {
      const pre = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
      wasArrived = pre?.stops?.[0]?.status === "ARRIVED";
    }
    if (action === "ARRIVE" && p.mocked === true && (await getExtraCfg()).gps.enabled) {
      throw new HttpsError("failed-precondition", "Mock location detected. Turn it off and try again.");
    }
    await applyEffect(orderId, uid, (o) => handler(o, { ...p, ...extra }, Date.now(), cfg));
    if (action === "CANCEL") {
      await penalizeCancel(orderId, uid, String(p.reason ?? ""), wasArrived).catch(() => undefined);
    }
  }

  const settled = await settleOrder(orderId); // null unless every stop and payment is done

  // Advance the batch if this order belongs to one
  const batchId = ((await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined)
    ?.batchId;
  if (batchId) await advanceBatch(batchId);

  return { ok: true, settled: !!settled };
});

// /** Masked call through the telecom gateway. The captain never sees the customer's number. */
// export const requestMaskedCall = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const purpose = req.data?.purpose === "CONFIRMATION" ? "CONFIRMATION" : "GENERAL";
//   const oref = db.collection(COL.orders).doc(orderId);
//   const o = (await oref.get()).data() as OrderDoc | undefined;
//   if (!o || o.captainId !== uid) {
//     throw new HttpsError("permission-denied", "This trip is not assigned to you");
//   }
//   need(
//     !["COMPLETED", "CANCELLED", "RETURNED_TO_STORE", "SEARCHING_CAPTAIN"].includes(o.status),
//     "This trip is no longer active",
//   );
//   const [priv, cap] = await Promise.all([
//     db.collection(COL.ordersPrivate).doc(orderId).get(),
//     db.collection(COL.captains).doc(uid).get(),
//   ]);
//   const url = process.env.TELECOM_GATEWAY_URL;
//   const key = process.env.TELECOM_GATEWAY_KEY;
//   if (!url || !key) throw new HttpsError("failed-precondition", "Calling is not configured yet");
//   const res = await fetch(url, {
//     method: "POST",
//     headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
//     body: JSON.stringify({
//       from: cap.data()?.mobile,
//       to: priv.data()?.customerPhone,
//       correlationId: `${orderId}:${Date.now()}`,
//     }),
//   });
//   if (!res.ok) throw new HttpsError("unavailable", "The call could not be placed. Try again.");
//   await oref.update({
//     callAttempts: FieldValue.increment(1),
//     ...(purpose === "CONFIRMATION" ? { confirmationCallAtMs: Date.now() } : {}),
//   });
//   await db.collection(COL.callRequests).add({
//     orderId,
//     captainId: uid,
//     purpose,
//     atMs: Date.now(),
//   });
//   return { ok: true };
// });
function e164(raw: unknown): string {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return digits ? `+${digits}` : "";
}

/** Masked call through Exotel. The captain never sees the customer's number. */
export const requestMaskedCall = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const orderId = String(req.data?.orderId ?? "");
  const purpose = req.data?.purpose === "CONFIRMATION" ? "CONFIRMATION" : "GENERAL";
  const oref = db.collection(COL.orders).doc(orderId);
  const o = (await oref.get()).data() as OrderDoc | undefined;
  if (!o || o.captainId !== uid) {
    throw new HttpsError("permission-denied", "This trip is not assigned to you");
  }
  need(
    !["COMPLETED", "CANCELLED", "RETURNED_TO_STORE", "SEARCHING_CAPTAIN"].includes(o.status),
    "This trip is no longer active",
  );
  const [priv, cap] = await Promise.all([
    db.collection(COL.ordersPrivate).doc(orderId).get(),
    db.collection(COL.captains).doc(uid).get(),
  ]);
  const url = process.env.TELECOM_GATEWAY_URL;
  const key = process.env.TELECOM_GATEWAY_KEY;
  const callerId = process.env.EXOTEL_CALLER_ID;
  const from = e164(cap.data()?.mobile);
  const to = e164(priv.data()?.customerPhone);
  if (!url || !key || !callerId) {
    throw new HttpsError("failed-precondition", "Calling is not configured yet");
  }
  if (!from || !to) {
    throw new HttpsError("failed-precondition", "Captain or customer phone is missing");
  }
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(key).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      From: from,
      To: to,
      CallerId: callerId,
      CallType: "trans",
      CustomField: `${orderId}:${purpose}`,
    }),
  });
  if (!res.ok) throw new HttpsError("unavailable", "The call could not be placed. Try again.");
  await oref.update({
    callAttempts: FieldValue.increment(1),
    ...(purpose === "CONFIRMATION" ? { confirmationCallAtMs: Date.now() } : {}),
  });
  await db.collection(COL.callRequests).add({
    orderId,
    captainId: uid,
    purpose,
    atMs: Date.now(),
  });
  return { ok: true };
});

export const sendTripMessage = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const orderId = String(req.data?.orderId ?? "");
  const text = String(req.data?.text ?? "").trim().slice(0, 500);
  if (!text) throw new HttpsError("invalid-argument", "Message is empty");
  const o = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
  if (!o || o.captainId !== uid) {
    throw new HttpsError("permission-denied", "This trip is not assigned to you");
  }
  await db
    .collection(COL.orders)
    .doc(orderId)
    .collection("messages")
    .add({ from: "CAPTAIN", text, atMs: Date.now() });
  return { ok: true };
});

export const rateCustomer = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const orderId = String(req.data?.orderId ?? "");
  const stars = Math.round(Number(req.data?.stars));
  if (!(stars >= 1 && stars <= 5)) {
    throw new HttpsError("invalid-argument", "Rating must be 1 to 5");
  }
  const ref = db.collection(COL.orders).doc(orderId);
  await db.runTransaction(async (tx) => {
    const o = (await tx.get(ref)).data() as (OrderDoc & { captainRating?: unknown }) | undefined;
    if (!o || o.captainId !== uid) {
      throw new HttpsError("permission-denied", "This trip is not yours");
    }
    need(o.status === "COMPLETED", "You can rate after the drop");
    need(!o.captainRating, "You already rated this trip");
    tx.update(ref, {
      captainRating: {
        stars,
        comment: String(req.data?.comment ?? "").slice(0, 200),
        atMs: Date.now(),
      },
    });
  });
  return { ok: true };
});