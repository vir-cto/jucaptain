// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { randomInt } from "crypto";
// import {
//   COL, CartCategory, ErpCity, ErpPricing, FareSnapshot, MAX_VENDOR_STOPS, OrderDoc, OrderPayment, PaymentMethod,
//   PaymentStage, REGION, RateCard, SPLIT_FIRST_PERCENT, SPLIT_PAYMENT_SERVICES, Service, Stop, TruckType, VehicleClass,
//   db, getErpConfig, haversineKm, normalizeService, parcelClassForWeight,
// } from "../config";
// import { computeSurge, pickTruck, type SurgeResult } from "./pricing";
// import { customerOf, isAccepted, isCaptainModule, prescriptionOk, readyAtMs, storeIdOf, vendorPortionPaise } from "../integrations/vendorContract";

// export interface CreateOrderInput {
//   service: string;
//   category?: CartCategory;
//   cityId: string;
//   vehicleClass?: VehicleClass;
//   ladyCaptain?: boolean;
//   truckType?: string;
//   stops: Array<{ name: string; address: string; lat: number; lng: number; vendorOrderRef?: string }>;
//   paymentMethod: PaymentMethod;
//   cashfreeOrderId?: string;
//   customerName?: string;
//   customerPhone?: string;
//   weightKg?: number;
//   packageCount?: number;
//   declaredValuePaise?: number;
//   rental?: { mode: "WITH_DRIVER" | "SELF_DRIVE"; packageId: string };
//   packers?: { scope: "LOCAL" | "INTERCITY"; goods: Array<{ name: string; qty: number }>; floorFrom?: number; floorTo?: number; liftFrom?: boolean; liftTo?: boolean; packingMaterial?: boolean; estimatedWeightKg?: number };
//   scheduleAtMs?: number;
//   outstation?: { roundTrip: boolean; returnAtMs?: number };
//   helpers?: { count: number; loading?: boolean; unloading?: boolean };
//   idempotencyKey?: string;
//   cartGroupId?: string;
//   expectedTotalPaise?: number;
//   dryRun?: boolean;
// }

// const bad = (m: string) => new HttpsError("invalid-argument", m);
// const precond = (m: string) => new HttpsError("failed-precondition", m);
// const isCoord = (s: { lat: number; lng: number }) => Number.isFinite(s?.lat) && Number.isFinite(s?.lng) && Math.abs(s.lat) <= 90 && Math.abs(s.lng) <= 180;
// const DAY = 86_400_000;
// const SCHEDULABLE: Service[] = ["JURIDE", "JUPARCEL", "JULOGISTICS", "JUPACKERS"];
// const HELPER_SERVICES: Service[] = ["JULOGISTICS", "JUPACKERS"];

// function rateKeyFor(service: Service, vc: VehicleClass, input: CreateOrderInput): string {
//   switch (service) {
//     case "JURIDE": return input.outstation ? "OUTSTATION_CAR" : `RIDE_${vc}`;
//     case "JUCART": return input.category ? `CART_${input.category}` : "CART_BIKE";
//     case "JUPARCEL": return `PARCEL_${vc}`;
//     case "JULOGISTICS": return `LOGISTICS_${vc}`;
//     case "JURENTALS": return `RENTALS_${vc}`;
//     case "JUPACKERS": return `PACKERS_${input.packers?.scope ?? "LOCAL"}`;
//   }
// }

// interface Parts {
//   distanceKm: number; baseDistanceKm: number; baseChargePaise: number; extraKm: number; extraKmChargePaise: number;
//   helperChargePaise?: number; scheduleFeePaise?: number; outstationDays?: number; surge?: SurgeResult | null;
// }

// /** Surge is applied to the distance charge only. Fees, GST, helpers and waiting are never surged. */
// export function buildSnapshot(rate: RateCard, p: Parts, gstPercent: number, ctx: { cityId: string; isMetro: boolean; rateKey: string; version: number }): FareSnapshot {
//   const helper = p.helperChargePaise ?? 0, sched = p.scheduleFeePaise ?? 0;
//   const distanceCharge = p.baseChargePaise + p.extraKmChargePaise;
//   const surgePaise = p.surge ? Math.round((distanceCharge * (p.surge.multiplierPct - 100)) / 100) : 0;
//   const farePaise = distanceCharge + helper + surgePaise;
//   const platformFeePaise = rate.platformFeePaise + sched;
//   const gstPaise = Math.round((platformFeePaise * gstPercent) / 100);
//   return {
//     cityId: ctx.cityId, isMetro: ctx.isMetro, rateKey: ctx.rateKey,
//     distanceKm: Math.round(p.distanceKm * 100) / 100, baseDistanceKm: p.baseDistanceKm,
//     baseChargePaise: p.baseChargePaise, extraKm: p.extraKm, extraKmChargePaise: p.extraKmChargePaise,
//     helperChargePaise: helper, scheduleFeePaise: sched,
//     ...(p.outstationDays ? { outstationDays: p.outstationDays } : {}),
//     ...(p.surge ? { surge: { multiplierPct: p.surge.multiplierPct, reason: p.surge.reason, label: p.surge.label, surgePaise } } : {}),
//     farePaise, platformFeePaise, gstPercent, gstPaise, totalPaise: farePaise + platformFeePaise + gstPaise,
//     commissionPercent: rate.commissionPercent,
//     waitFreeMinutes: rate.waitFreeMinutes, waitPerMinutePaise: rate.waitPerMinutePaise, cancelFeePaise: rate.cancelFeePaise,
//     pricingVersion: ctx.version, createdAtMs: Date.now(),
//   };
// }

// export async function createOrderCore(input: CreateOrderInput, customerId: string): Promise<{ orderId: string; fare?: FareSnapshot; itemsTotalPaise?: number }> {
//   const service = normalizeService(input.service);
//   if (!service) throw bad("Unsupported service");
//   if (service === "JUCART" && !["FOOD", "MART", "PHARMACY"].includes(String(input.category))) throw bad("Cart orders need category FOOD, MART or PHARMACY");
//   if (!["CASH", "CASHFREE", "PHONEPE_PERSONAL"].includes(input.paymentMethod)) throw bad("Unsupported payment method");

//   const [citySnap, priceSnap, cfg, userSnap] = await Promise.all([
//     db.collection(COL.erpCities).doc(String(input.cityId)).get(),
//     db.collection(COL.erpPricing).doc(String(input.cityId)).get(),
//     getErpConfig(),
//     db.collection(COL.users).doc(customerId).get(),
//   ]);
//   const city = citySnap.data() as ErpCity | undefined;
//   if (!city?.active) throw bad("This city is not served yet");
//   if (!priceSnap.exists) throw precond("ERP pricing is not configured for this city");
//   const pricing = priceSnap.data() as ErpPricing;
//   const user = userSnap.data() ?? {};

//   const now = Date.now();
//   const selfDrive = service === "JURENTALS" && input.rental?.mode === "SELF_DRIVE";
//   const outstation = service === "JURIDE" && !!input.outstation;
//   const raw = Array.isArray(input.stops) ? input.stops : [];
//   if (raw.some((s) => !isCoord(s))) throw bad("Every stop needs valid coordinates");

//   let schedule: OrderDoc["schedule"];
//   if (input.scheduleAtMs !== undefined) {
//     if (!SCHEDULABLE.includes(service)) throw bad("This service cannot be scheduled");
//     const at = Number(input.scheduleAtMs);
//     const minMs = (cfg.scheduleMinAdvanceMinutes ?? 30) * 60_000;
//     const maxMs = (cfg.scheduleMaxAdvanceDays ?? 7) * DAY;
//     if (!(at >= now + minMs && at <= now + maxMs)) throw bad("Choose a pickup time within the allowed booking window");
//     schedule = { pickupAtMs: at, dispatchAtMs: at - (cfg.scheduleLeadMinutes ?? 30) * 60_000 };
//   }

//   let stops: Stop[] = [];
//   let itemsTotalPaise = 0;
//   let readyMs = 0;
//   if (service === "JUCART") {
//     const vendors = raw.slice(0, -1);
//     const drop = raw[raw.length - 1];
//     if (vendors.length < 1 || vendors.length > MAX_VENDOR_STOPS || !drop) throw bad("A cart order needs 1 to 3 vendor stops and a customer drop");
//     for (const v of vendors) {
//       if (input.dryRun) {
//         stops.push({ type: "VENDOR", name: v.name, address: v.address, lat: v.lat, lng: v.lng, status: "PENDING" });
//         continue;
//       }
//       const vs = await db.collection(COL.vendorOrders).doc(String(v.vendorOrderRef ?? "_")).get();
//       const vo = vs.data();
//       if (!vo || customerOf(vo) !== customerId || !isCaptainModule(vo) || !isAccepted(vo)) throw precond(`Vendor has not accepted order ${v.vendorOrderRef}`);
//       if (!prescriptionOk(vo)) throw precond(`Prescription for order ${v.vendorOrderRef} is not approved yet`);
//       itemsTotalPaise += vendorPortionPaise(vo);
//       const eta = readyAtMs(vo);
//       if (eta !== null) readyMs = Math.max(readyMs, eta);
//       stops.push({ type: "VENDOR", name: String(vo.vendorName ?? v.name), address: String(vo.vendorAddress ?? v.address), lat: Number(vo.vendorLat ?? v.lat), lng: Number(vo.vendorLng ?? v.lng), vendorId: storeIdOf(vo), vendorOrderRef: vs.id, status: "PENDING" });
//     }
//     stops.push({ type: "DROP", name: drop.name, address: drop.address, lat: drop.lat, lng: drop.lng, status: "PENDING" });
//   } else {
//     const max = service === "JULOGISTICS" ? 6 : 2;
//     const min = selfDrive ? 1 : 2;
//     if (raw.length < min || raw.length > max) throw bad(`This service needs ${min === max ? min : `${min} to ${max}`} stops`);
//     stops = raw.map((s, i) => ({
//       type: i === 0 ? "PICKUP" : i === raw.length - 1 ? "DROP" : "EXTRA",
//       name: s.name, address: s.address, lat: s.lat, lng: s.lng, status: "PENDING",
//     }));
//   }

//   const RIDE = ["BIKE", "BIKE_LITE", "AUTO", "AUTO_LITE", "CAB_NON_AC", "CAB_NON_AC_LITE", "CAB_AC", "CAB_AC_LITE"];
//   let vehicleClass: VehicleClass;
//   if (service === "JURIDE") {
//     if (input.ladyCaptain && input.vehicleClass !== "BIKE" && input.vehicleClass !== "BIKE_LITE") throw bad("Lady captain is a bike ride");
//     if (outstation && input.vehicleClass !== "CAB_AC" && input.vehicleClass !== "CAB_NON_AC" && input.vehicleClass !== "CAB_AC_LITE" && input.vehicleClass !== "CAB_NON_AC_LITE") {
//       throw bad("Outstation uses a cab");
//     }
//     if (!RIDE.includes(String(input.vehicleClass))) throw bad("Choose a ride vehicle");
//     vehicleClass = input.vehicleClass as VehicleClass;
//   } else if (service === "JUCART") {
//     vehicleClass = input.vehicleClass === "BIKE_LITE" ? "BIKE_LITE" : "BIKE";
//   } else if (service === "JUPARCEL") {
//     if (!(Number(input.weightKg) > 0)) throw bad("Parcel weight is required");
//     vehicleClass = parcelClassForWeight(Number(input.weightKg));
//   } else if (service === "JURENTALS") {
//     if (![...RIDE, "TRUCK"].includes(String(input.vehicleClass))) throw bad("Choose a vehicle class");
//     vehicleClass = input.vehicleClass as VehicleClass;
//   } else vehicleClass = "TRUCK";

//   let truckType: TruckType | undefined;
//   if ((service === "JULOGISTICS" || service === "JUPARCEL") && vehicleClass === "TRUCK") {
//     if (!(Number(input.weightKg) > 0)) throw bad("Load weight is required");
//     truckType = pickTruck(Number(input.weightKg), input.truckType, cfg);
//   }
//   const baseKey = rateKeyFor(service, vehicleClass, input);
//   const truckKey = truckType ? `${baseKey}_${truckType}` : baseKey;
//   const rates = city.isMetro ? pricing.metro : pricing.nonMetro;
//   const rate = rates?.[truckKey] ?? rates?.[baseKey] ?? (service === "JUCART" ? rates?.CART_BIKE : undefined);
//   if (!rate) throw precond(`ERP has no ${city.isMetro ? "metro" : "non-metro"} rate card for ${truckKey}`);
//   const rateKey = rates?.[truckKey] ? truckKey : rates?.[baseKey] ? baseKey : "CART_BIKE";
//   if (service === "JUCART" && !input.dryRun && rate.minItemPaise && itemsTotalPaise < rate.minItemPaise) {
//     throw precond("Order value is below the minimum set by the ERP for delivery");
//   }
//   const distanceKm = selfDrive ? 0 : stops.slice(1).reduce((km, s, i) => km + haversineKm(stops[i], s), 0) * (cfg.routeFactor ?? 1.25);
//   const ctx = { cityId: input.cityId, isMetro: city.isMetro, rateKey, version: pricing.version ?? 1 };
//   const scheduleFeePaise = schedule ? rate.scheduleFeePaise ?? 0 : 0;

//   let fare: FareSnapshot;
//   let rentalInfo: OrderDoc["rental"];
//   let deposit: OrderDoc["deposit"];
//   let outstationInfo: OrderDoc["outstation"];
//   let helpers: OrderDoc["helpers"];

//   if (service === "JURENTALS") {
//     const pkg = rate.rental?.packages?.[String(input.rental?.packageId)];
//     if (!pkg || !input.rental) throw bad("Choose a rental package");
//     fare = buildSnapshot(rate, { distanceKm: 0, baseDistanceKm: 0, baseChargePaise: pkg.pricePaise, extraKm: 0, extraKmChargePaise: 0 }, pricing.gstPercent, ctx);
//     const { pricePaise: _unusedPricePaise, ...pkgPublic } = pkg;
//     void _unusedPricePaise;
//     rentalInfo = { mode: input.rental.mode, packageId: input.rental.packageId, package: pkgPublic };
//     if (selfDrive) deposit = { amountPaise: rate.rental?.depositPaise ?? 0, status: "PENDING" };
//   } else {
//     let parts: Parts;
//     if (outstation) {
//       const o = rate.outstation;
//       if (!o) throw precond("ERP has no outstation rates for this city");
//       const roundTrip = !!input.outstation!.roundTrip;
//       const startMs = schedule?.pickupAtMs ?? now;
//       const ret = Number(input.outstation!.returnAtMs);
//       if (roundTrip && !(ret > startMs)) throw bad("Return time must be after pickup");
//       const days = roundTrip ? Math.min(30, Math.max(1, Math.ceil((ret - startMs) / DAY))) : 1;
//       const oneWay = Math.ceil(distanceKm);
//       const billedKm = roundTrip ? Math.max(oneWay * 2, o.minKmPerDay * days) : Math.max(oneWay, o.minKmPerDay);
//       parts = { distanceKm, baseDistanceKm: 0, baseChargePaise: o.driverAllowancePerDayPaise * days, extraKm: billedKm, extraKmChargePaise: billedKm * o.perKmPaise, outstationDays: days };
//       outstationInfo = { roundTrip, ...(roundTrip ? { returnAtMs: ret } : {}), days, destinationName: stops[stops.length - 1].name };
//     } else {
//       const extraKm = Math.max(0, Math.ceil(distanceKm - rate.baseDistanceKm));
//       parts = { distanceKm, baseDistanceKm: rate.baseDistanceKm, baseChargePaise: rate.baseChargePaise, extraKm, extraKmChargePaise: extraKm * rate.perKmPaise };
//     }
//     let helperChargePaise = 0;
//     if (input.helpers && Number(input.helpers.count) > 0) {
//       if (!HELPER_SERVICES.includes(service)) throw bad("Helpers are available for Logistics and Packers & Movers");
//       if (!rate.helperPerPersonPaise) throw precond("Helpers are not offered in this city");
//       const n = Math.round(Number(input.helpers.count));
//       if (n < 1 || n > (rate.helperMax ?? 4)) throw bad(`Choose 1 to ${rate.helperMax ?? 4} helpers`);
//       const both = input.helpers.loading === undefined && input.helpers.unloading === undefined;
//       helperChargePaise = n * rate.helperPerPersonPaise;
//       helpers = { count: n, loading: both || !!input.helpers.loading, unloading: both || !!input.helpers.unloading, chargePaise: helperChargePaise };
//     }
//     const surge = outstation ? null : await computeSurge(pricing.surge, { cityId: input.cityId, service, vehicleClass, atMs: schedule?.pickupAtMs ?? now, useDemand: !schedule });
//     fare = buildSnapshot(rate, { ...parts, helperChargePaise, scheduleFeePaise, surge }, pricing.gstPercent, ctx);
//   }

//   if (input.expectedTotalPaise !== undefined && fare.totalPaise > Math.round(Number(input.expectedTotalPaise))) {
//     throw new HttpsError("failed-precondition", "FARE_CHANGED", { totalPaise: fare.totalPaise, surge: fare.surge ?? null });
//   }
//   if (input.dryRun) return { orderId: "", fare, itemsTotalPaise };

//   const mainTotal = itemsTotalPaise + fare.totalPaise;
//   let paidPaise = 0;
//   if (input.paymentMethod === "CASHFREE") {
//     const pay = await db.collection(COL.payments).doc(String(input.cashfreeOrderId ?? "_")).get();
//     if (!pay.exists) throw bad("Cashfree order not found");
//     if (pay.data()?.customerId && pay.data()?.customerId !== customerId) throw bad("This payment belongs to someone else");
//     if (pay.data()?.status === "PAID") paidPaise = Number(pay.data()?.amountPaise) || 0;
//   }
//   if ((service === "JUCART" || selfDrive) && input.paymentMethod === "CASHFREE" && paidPaise < mainTotal) {
//     throw precond("Online payment has not covered the order total");
//   }
//   const stage = (amountPaise: number, covered: boolean): PaymentStage => ({ amountPaise, method: input.paymentMethod, status: covered ? "PAID" : "PENDING" });
//   const split = SPLIT_PAYMENT_SERVICES.includes(service);
//   const first = Math.round((mainTotal * SPLIT_FIRST_PERCENT) / 100);
//   const payment: OrderPayment = {
//     method: input.paymentMethod, cashfreeOrderId: input.cashfreeOrderId,
//     stages: split
//       ? { PICKUP: stage(first, paidPaise >= first), DROP: stage(mainTotal - first, paidPaise >= mainTotal) }
//       : { FINAL: stage(mainTotal, paidPaise >= mainTotal) },
//   };

//   const key = input.idempotencyKey?.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 100);
//   const ref = key ? db.collection(COL.orders).doc(key) : db.collection(COL.orders).doc();
//   const order: Omit<OrderDoc, "id"> & Record<string, unknown> = {
//     service, category: input.category, vehicleClass, ...(truckType ? { truckType } : {}), tripType: outstation ? "OUTSTATION" : "LOCAL",
//     customerId, customerName: String(user.name ?? input.customerName ?? "Customer"),
//     cityId: input.cityId, districtId: city.districtId, stateId: city.stateId, isMetro: city.isMetro,
//     status: schedule ? "SCHEDULED" : "SEARCHING_CAPTAIN", captainId: null, stops, currentStopIndex: 0,
//     fareSnapshot: fare, itemsTotalPaise, payment, dispatchRound: 0, declinedBy: [], createdAtMs: now, updatedAtMs: now,
//   };
//   if (schedule) order.schedule = schedule;
//   if (service === "JUCART") {
//     if (input.cartGroupId) order.cartGroupId = input.cartGroupId;
//     order.vendorOrderRefs = stops.filter((s) => s.type === "VENDOR").map((s) => s.vendorOrderRef);
//     if (readyMs) order.estimatedReadyAtMs = readyMs;
//   }
//   if (outstationInfo) order.outstation = outstationInfo;
//   if (helpers) order.helpers = helpers;
//   if (rentalInfo) order.rental = rentalInfo;
//   if (deposit) order.deposit = deposit;
//   if (service === "JUPARCEL" || service === "JULOGISTICS") {
//     order.parcel = { weightKg: input.weightKg, packageCount: input.packageCount, declaredValuePaise: input.declaredValuePaise, insured: Number(input.declaredValuePaise) > 0 };
//   }
//   if (service === "JUPACKERS") order.packers = { ...input.packers, scope: input.packers?.scope ?? "LOCAL", goods: input.packers?.goods ?? [] };

//   const priv: Record<string, unknown> = { customerId, customerPhone: String(user.phone ?? input.customerPhone ?? ""), pinAttempts: 0 };
//   if (service === "JUPACKERS") priv.pins = { START: String(randomInt(1000, 10000)), END: String(randomInt(1000, 10000)) };

//   const batch = db.batch();
//   batch.create(ref, order);
//   batch.create(db.collection(COL.ordersPrivate).doc(ref.id), priv);
//   try { await batch.commit(); }
//   catch (e) { if ((e as { code?: number }).code === 6) return { orderId: ref.id }; throw e; }
//   return { orderId: ref.id, fare, itemsTotalPaise };
// }

// export const createOrder = onCall({ region: REGION }, async (req) => {
//   if (!req.auth) throw new HttpsError("unauthenticated", "Sign in first");
//   return createOrderCore(req.data as CreateOrderInput, req.auth.uid);
// });

// /** Price preview for the user app. Same rules as booking, nothing is written. */
// export const quoteFare = onCall({ region: REGION }, async (req) => {
//   if (!req.auth) throw new HttpsError("unauthenticated", "Sign in first");
//   const r = await createOrderCore({ ...(req.data as CreateOrderInput), dryRun: true }, req.auth.uid);
//   return { fare: r.fare, itemsTotalPaise: r.itemsTotalPaise };
// });









import { onCall, HttpsError } from "firebase-functions/v2/https";
import { randomInt } from "crypto";
import {
  COL, CartCategory, ErpCity, ErpPricing, FareSnapshot, MAX_VENDOR_STOPS, OrderDoc, OrderPayment, PaymentMethod,
  PaymentStage, REGION, RateCard, SPLIT_FIRST_PERCENT, SPLIT_PAYMENT_SERVICES, Service, Stop, TruckType, VehicleClass,
  db, getErpConfig, haversineKm, normalizeService, parcelClassForWeight,
} from "../config";
import { computeSurge, pickTruck, type SurgeResult } from "./pricing";
import { customerOf, isAccepted, isCaptainModule, prescriptionOk, readyAtMs, storeIdOf, vendorPortionPaise } from "../integrations/vendorContract";

export interface CreateOrderInput {
  service: string;
  category?: CartCategory;
  cityId: string;
  vehicleClass?: VehicleClass;
  ladyCaptain?: boolean;
  truckType?: string;
  stops: Array<{ name: string; address: string; lat: number; lng: number; vendorOrderRef?: string }>;
  paymentMethod: PaymentMethod;
  cashfreeOrderId?: string;
  customerName?: string;
  customerPhone?: string;
  weightKg?: number;
  packageCount?: number;
  declaredValuePaise?: number;
  rental?: { mode: "WITH_DRIVER" | "SELF_DRIVE"; packageId: string };
  packers?: { scope: "LOCAL" | "INTERCITY"; goods: Array<{ name: string; qty: number }>; floorFrom?: number; floorTo?: number; liftFrom?: boolean; liftTo?: boolean; packingMaterial?: boolean; estimatedWeightKg?: number };
  scheduleAtMs?: number;
  outstation?: { roundTrip: boolean; returnAtMs?: number };
  helpers?: { count: number; loading?: boolean; unloading?: boolean };
  idempotencyKey?: string;
  cartGroupId?: string;
  expectedTotalPaise?: number;
  dryRun?: boolean;
}

const bad = (m: string) => new HttpsError("invalid-argument", m);
const precond = (m: string) => new HttpsError("failed-precondition", m);
const isCoord = (s: { lat: number; lng: number }) => Number.isFinite(s?.lat) && Number.isFinite(s?.lng) && Math.abs(s.lat) <= 90 && Math.abs(s.lng) <= 180;
const DAY = 86_400_000;
const SCHEDULABLE: Service[] = ["JURIDE", "JUPARCEL", "JULOGISTICS", "JUPACKERS"];
const HELPER_SERVICES: Service[] = ["JULOGISTICS", "JUPACKERS"];

function rateKeyFor(service: Service, vc: VehicleClass, input: CreateOrderInput): string {
  switch (service) {
    case "JURIDE": return input.outstation ? "OUTSTATION_CAR" : `RIDE_${vc}`;
    case "JUCART": return input.category ? `CART_${input.category}` : "CART_BIKE";
    case "JUPARCEL": return `PARCEL_${vc}`;
    case "JULOGISTICS": return `LOGISTICS_${vc}`;
    case "JURENTALS": return `RENTALS_${vc}`;
    case "JUPACKERS": return `PACKERS_${input.packers?.scope ?? "LOCAL"}`;
  }
}

interface Parts {
  distanceKm: number; baseDistanceKm: number; baseChargePaise: number; extraKm: number; extraKmChargePaise: number;
  helperChargePaise?: number; scheduleFeePaise?: number; outstationDays?: number; surge?: SurgeResult | null;
}

/** Surge is applied to the distance charge only. Fees, GST, helpers and waiting are never surged. */
export function buildSnapshot(rate: RateCard, p: Parts, gstPercent: number, ctx: { cityId: string; isMetro: boolean; rateKey: string; version: number }): FareSnapshot {
  const helper = p.helperChargePaise ?? 0, sched = p.scheduleFeePaise ?? 0;
  const distanceCharge = p.baseChargePaise + p.extraKmChargePaise;
  const surgePaise = p.surge ? Math.round((distanceCharge * (p.surge.multiplierPct - 100)) / 100) : 0;
  const farePaise = distanceCharge + helper + surgePaise;
  const platformFeePaise = rate.platformFeePaise + sched;
  const gstPaise = Math.round((platformFeePaise * gstPercent) / 100);
  return {
    cityId: ctx.cityId, isMetro: ctx.isMetro, rateKey: ctx.rateKey,
    distanceKm: Math.round(p.distanceKm * 100) / 100, baseDistanceKm: p.baseDistanceKm,
    baseChargePaise: p.baseChargePaise, extraKm: p.extraKm, extraKmChargePaise: p.extraKmChargePaise,
    helperChargePaise: helper, scheduleFeePaise: sched,
    ...(p.outstationDays ? { outstationDays: p.outstationDays } : {}),
    ...(p.surge ? { surge: { multiplierPct: p.surge.multiplierPct, reason: p.surge.reason, label: p.surge.label, surgePaise } } : {}),
    farePaise, platformFeePaise, gstPercent, gstPaise, totalPaise: farePaise + platformFeePaise + gstPaise,
    commissionPercent: rate.commissionPercent,
    waitFreeMinutes: rate.waitFreeMinutes, waitPerMinutePaise: rate.waitPerMinutePaise, cancelFeePaise: rate.cancelFeePaise,
    pricingVersion: ctx.version, createdAtMs: Date.now(),
  };
}

export async function createOrderCore(input: CreateOrderInput, customerId: string): Promise<{ orderId: string; fare?: FareSnapshot; itemsTotalPaise?: number }> {
  const service = normalizeService(input.service);
  if (!service) throw bad("Unsupported service");
  if (service === "JUCART" && !["FOOD", "MART", "PHARMACY"].includes(String(input.category))) throw bad("Cart orders need category FOOD, MART or PHARMACY");
  if (!["CASH", "CASHFREE", "PHONEPE_PERSONAL"].includes(input.paymentMethod)) throw bad("Unsupported payment method");

  const [citySnap, priceSnap, cfg, userSnap] = await Promise.all([
    db.collection(COL.erpCities).doc(String(input.cityId)).get(),
    db.collection(COL.erpPricing).doc(String(input.cityId)).get(),
    getErpConfig(),
    db.collection(COL.users).doc(customerId).get(),
  ]);
  const city = citySnap.data() as ErpCity | undefined;
  if (!city?.active) throw bad("This city is not served yet");
  if (!priceSnap.exists) throw precond("ERP pricing is not configured for this city");
  const pricing = priceSnap.data() as ErpPricing;
  const user = userSnap.data() ?? {};
  if (service === "JUCART" || service === "JUPARCEL" || service === "JULOGISTICS") {
    const pin = String(user.permanentPin ?? "");
    if (!/^\d{4}$/.test(pin)) throw bad("Set a 4-digit delivery PIN on the user before this order");
  }

  const now = Date.now();
  const selfDrive = service === "JURENTALS" && input.rental?.mode === "SELF_DRIVE";
  const outstation = service === "JURIDE" && !!input.outstation;
  const raw = Array.isArray(input.stops) ? input.stops : [];
  if (raw.some((s) => !isCoord(s))) throw bad("Every stop needs valid coordinates");

  let schedule: OrderDoc["schedule"];
  if (input.scheduleAtMs !== undefined) {
    if (!SCHEDULABLE.includes(service)) throw bad("This service cannot be scheduled");
    const at = Number(input.scheduleAtMs);
    const minMs = (cfg.scheduleMinAdvanceMinutes ?? 30) * 60_000;
    const maxMs = (cfg.scheduleMaxAdvanceDays ?? 7) * DAY;
    if (!(at >= now + minMs && at <= now + maxMs)) throw bad("Choose a pickup time within the allowed booking window");
    schedule = { pickupAtMs: at, dispatchAtMs: at - (cfg.scheduleLeadMinutes ?? 30) * 60_000 };
  }

  let stops: Stop[] = [];
  let itemsTotalPaise = 0;
  let readyMs = 0;
  if (service === "JUCART") {
    const vendors = raw.slice(0, -1);
    const drop = raw[raw.length - 1];
    if (vendors.length < 1 || vendors.length > MAX_VENDOR_STOPS || !drop) throw bad("A cart order needs 1 to 3 vendor stops and a customer drop");
    for (const v of vendors) {
      if (input.dryRun) {
        stops.push({ type: "VENDOR", name: v.name, address: v.address, lat: v.lat, lng: v.lng, status: "PENDING" });
        continue;
      }
      const vs = await db.collection(COL.vendorOrders).doc(String(v.vendorOrderRef ?? "_")).get();
      const vo = vs.data();
      if (!vo || customerOf(vo) !== customerId || !isCaptainModule(vo) || !isAccepted(vo)) throw precond(`Vendor has not accepted order ${v.vendorOrderRef}`);
      if (!prescriptionOk(vo)) throw precond(`Prescription for order ${v.vendorOrderRef} is not approved yet`);
      itemsTotalPaise += vendorPortionPaise(vo);
      const eta = readyAtMs(vo);
      if (eta !== null) readyMs = Math.max(readyMs, eta);
      stops.push({ type: "VENDOR", name: String(vo.vendorName ?? v.name), address: String(vo.vendorAddress ?? v.address), lat: Number(vo.vendorLat ?? v.lat), lng: Number(vo.vendorLng ?? v.lng), vendorId: storeIdOf(vo), vendorOrderRef: vs.id, status: "PENDING" });
    }
    stops.push({ type: "DROP", name: drop.name, address: drop.address, lat: drop.lat, lng: drop.lng, status: "PENDING" });
  } else {
    const max = service === "JULOGISTICS" ? 6 : 2;
    const min = selfDrive ? 1 : 2;
    if (raw.length < min || raw.length > max) throw bad(`This service needs ${min === max ? min : `${min} to ${max}`} stops`);
    stops = raw.map((s, i) => ({
      type: i === 0 ? "PICKUP" : i === raw.length - 1 ? "DROP" : "EXTRA",
      name: s.name, address: s.address, lat: s.lat, lng: s.lng, status: "PENDING",
    }));
  }

  const RIDE = ["BIKE", "BIKE_LITE", "AUTO", "AUTO_LITE", "CAB_NON_AC", "CAB_NON_AC_LITE", "CAB_AC", "CAB_AC_LITE"];
  let vehicleClass: VehicleClass;
  if (service === "JURIDE") {
    if (input.ladyCaptain && input.vehicleClass !== "BIKE" && input.vehicleClass !== "BIKE_LITE") throw bad("Lady captain is a bike ride");
    if (outstation && input.vehicleClass !== "CAB_AC" && input.vehicleClass !== "CAB_NON_AC" && input.vehicleClass !== "CAB_AC_LITE" && input.vehicleClass !== "CAB_NON_AC_LITE") {
      throw bad("Outstation uses a cab");
    }
    if (!RIDE.includes(String(input.vehicleClass))) throw bad("Choose a ride vehicle");
    vehicleClass = input.vehicleClass as VehicleClass;
  } else if (service === "JUCART") {
    vehicleClass = input.vehicleClass === "BIKE_LITE" ? "BIKE_LITE" : "BIKE";
  } else if (service === "JUPARCEL") {
    if (!(Number(input.weightKg) > 0)) throw bad("Parcel weight is required");
    if (Number(input.weightKg) > 10) throw bad("This load is logistics");
    vehicleClass = parcelClassForWeight(Number(input.weightKg));
  } else if (service === "JURENTALS") {
    if (![...RIDE, "TRUCK"].includes(String(input.vehicleClass))) throw bad("Choose a vehicle class");
    vehicleClass = input.vehicleClass as VehicleClass;
  } else vehicleClass = "TRUCK";

  let truckType: TruckType | undefined;
  if ((service === "JULOGISTICS" || service === "JUPARCEL") && vehicleClass === "TRUCK") {
    if (!(Number(input.weightKg) > 0)) throw bad("Load weight is required");
    truckType = pickTruck(Number(input.weightKg), input.truckType, cfg);
  }
  const baseKey = rateKeyFor(service, vehicleClass, input);
  const truckKey = truckType ? `${baseKey}_${truckType}` : baseKey;
  const rates = city.isMetro ? pricing.metro : pricing.nonMetro;
  const rate = rates?.[truckKey] ?? rates?.[baseKey] ?? (service === "JUCART" ? rates?.CART_BIKE : undefined);
  if (!rate) throw precond(`ERP has no ${city.isMetro ? "metro" : "non-metro"} rate card for ${truckKey}`);
  const rateKey = rates?.[truckKey] ? truckKey : rates?.[baseKey] ? baseKey : "CART_BIKE";
  if (service === "JUCART" && !input.dryRun && rate.minItemPaise && itemsTotalPaise < rate.minItemPaise) {
    throw precond("Order value is below the minimum set by the ERP for delivery");
  }
  const distanceKm = selfDrive ? 0 : stops.slice(1).reduce((km, s, i) => km + haversineKm(stops[i], s), 0) * (cfg.routeFactor ?? 1.25);
  const ctx = { cityId: input.cityId, isMetro: city.isMetro, rateKey, version: pricing.version ?? 1 };
  const scheduleFeePaise = schedule ? rate.scheduleFeePaise ?? 0 : 0;

  let fare: FareSnapshot;
  let rentalInfo: OrderDoc["rental"];
  let deposit: OrderDoc["deposit"];
  let outstationInfo: OrderDoc["outstation"];
  let helpers: OrderDoc["helpers"];

  if (service === "JURENTALS") {
    const pkg = rate.rental?.packages?.[String(input.rental?.packageId)];
    if (!pkg || !input.rental) throw bad("Choose a rental package");
    fare = buildSnapshot(rate, { distanceKm: 0, baseDistanceKm: 0, baseChargePaise: pkg.pricePaise, extraKm: 0, extraKmChargePaise: 0 }, pricing.gstPercent, ctx);
    const { pricePaise: _unusedPricePaise, ...pkgPublic } = pkg;
    void _unusedPricePaise;
    rentalInfo = { mode: input.rental.mode, packageId: input.rental.packageId, package: pkgPublic };
    if (selfDrive) deposit = { amountPaise: rate.rental?.depositPaise ?? 0, status: "PENDING" };
  } else {
    let parts: Parts;
    if (outstation) {
      const o = rate.outstation;
      if (!o) throw precond("ERP has no outstation rates for this city");
      const roundTrip = !!input.outstation!.roundTrip;
      const startMs = schedule?.pickupAtMs ?? now;
      const ret = Number(input.outstation!.returnAtMs);
      if (roundTrip && !(ret > startMs)) throw bad("Return time must be after pickup");
      const days = roundTrip ? Math.min(30, Math.max(1, Math.ceil((ret - startMs) / DAY))) : 1;
      const oneWay = Math.ceil(distanceKm);
      const billedKm = roundTrip ? Math.max(oneWay * 2, o.minKmPerDay * days) : Math.max(oneWay, o.minKmPerDay);
      parts = { distanceKm, baseDistanceKm: 0, baseChargePaise: o.driverAllowancePerDayPaise * days, extraKm: billedKm, extraKmChargePaise: billedKm * o.perKmPaise, outstationDays: days };
      outstationInfo = { roundTrip, ...(roundTrip ? { returnAtMs: ret } : {}), days, destinationName: stops[stops.length - 1].name };
    } else {
      const extraKm = Math.max(0, Math.ceil(distanceKm - rate.baseDistanceKm));
      parts = { distanceKm, baseDistanceKm: rate.baseDistanceKm, baseChargePaise: rate.baseChargePaise, extraKm, extraKmChargePaise: extraKm * rate.perKmPaise };
    }
    let helperChargePaise = 0;
    if (input.helpers && Number(input.helpers.count) > 0) {
      if (!HELPER_SERVICES.includes(service)) throw bad("Helpers are available for Logistics and Packers & Movers");
      if (!rate.helperPerPersonPaise) throw precond("Helpers are not offered in this city");
      const n = Math.round(Number(input.helpers.count));
      if (n < 1 || n > (rate.helperMax ?? 4)) throw bad(`Choose 1 to ${rate.helperMax ?? 4} helpers`);
      const both = input.helpers.loading === undefined && input.helpers.unloading === undefined;
      helperChargePaise = n * rate.helperPerPersonPaise;
      helpers = { count: n, loading: both || !!input.helpers.loading, unloading: both || !!input.helpers.unloading, chargePaise: helperChargePaise };
    }
    const surge = outstation ? null : await computeSurge(pricing.surge, { cityId: input.cityId, service, vehicleClass, atMs: schedule?.pickupAtMs ?? now, useDemand: !schedule });
    fare = buildSnapshot(rate, { ...parts, helperChargePaise, scheduleFeePaise, surge }, pricing.gstPercent, ctx);
  }

  if (input.expectedTotalPaise !== undefined && fare.totalPaise > Math.round(Number(input.expectedTotalPaise))) {
    throw new HttpsError("failed-precondition", "FARE_CHANGED", { totalPaise: fare.totalPaise, surge: fare.surge ?? null });
  }
  if (input.dryRun) return { orderId: "", fare, itemsTotalPaise };

  const mainTotal = itemsTotalPaise + fare.totalPaise;
  let paidPaise = 0;
  if (input.paymentMethod === "CASHFREE") {
    const pay = await db.collection(COL.payments).doc(String(input.cashfreeOrderId ?? "_")).get();
    if (!pay.exists) throw bad("Cashfree order not found");
    if (pay.data()?.customerId && pay.data()?.customerId !== customerId) throw bad("This payment belongs to someone else");
    if (pay.data()?.status === "PAID") paidPaise = Number(pay.data()?.amountPaise) || 0;
  }
  if ((service === "JUCART" || selfDrive) && input.paymentMethod === "CASHFREE" && paidPaise < mainTotal) {
    throw precond("Online payment has not covered the order total");
  }
  const stage = (amountPaise: number, covered: boolean): PaymentStage => ({ amountPaise, method: input.paymentMethod, status: covered ? "PAID" : "PENDING" });
  const split = SPLIT_PAYMENT_SERVICES.includes(service);
  const first = Math.round((mainTotal * SPLIT_FIRST_PERCENT) / 100);
  const payment: OrderPayment = {
    method: input.paymentMethod, cashfreeOrderId: input.cashfreeOrderId,
    stages: split
      ? { PICKUP: stage(first, paidPaise >= first), DROP: stage(mainTotal - first, paidPaise >= mainTotal) }
      : { FINAL: stage(mainTotal, paidPaise >= mainTotal) },
  };

  const key = input.idempotencyKey?.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 100);
  const ref = key ? db.collection(COL.orders).doc(key) : db.collection(COL.orders).doc();
  const order: Omit<OrderDoc, "id"> & Record<string, unknown> = {
    service, category: input.category, vehicleClass, ...(truckType ? { truckType } : {}), tripType: outstation ? "OUTSTATION" : "LOCAL",
    customerId, customerName: String(user.name ?? input.customerName ?? "Customer"),
    cityId: input.cityId, districtId: city.districtId, stateId: city.stateId, isMetro: city.isMetro,
    status: schedule ? "SCHEDULED" : "SEARCHING_CAPTAIN", captainId: null, stops, currentStopIndex: 0,
    fareSnapshot: fare, itemsTotalPaise, payment, dispatchRound: 0, declinedBy: [], createdAtMs: now, updatedAtMs: now,
  };
  if (schedule) order.schedule = schedule;
  if (service === "JUCART") {
    if (input.cartGroupId) order.cartGroupId = input.cartGroupId;
    order.vendorOrderRefs = stops.filter((s) => s.type === "VENDOR").map((s) => s.vendorOrderRef);
    if (readyMs) order.estimatedReadyAtMs = readyMs;
  }
  if (outstationInfo) order.outstation = outstationInfo;
  if (helpers) order.helpers = helpers;
  if (rentalInfo) order.rental = rentalInfo;
  if (deposit) order.deposit = deposit;
  if (service === "JUPARCEL" || service === "JULOGISTICS") {
    order.parcel = { weightKg: input.weightKg, packageCount: input.packageCount, declaredValuePaise: input.declaredValuePaise, insured: Number(input.declaredValuePaise) > 0 };
  }
  if (service === "JUPACKERS") order.packers = { ...input.packers, scope: input.packers?.scope ?? "LOCAL", goods: input.packers?.goods ?? [] };

  const priv: Record<string, unknown> = { customerId, customerPhone: String(user.phone ?? input.customerPhone ?? ""), pinAttempts: 0 };
  if (service === "JURIDE" || service === "JURENTALS" || service === "JUPACKERS") {
    priv.pins = { START: String(randomInt(1000, 10000)), END: String(randomInt(1000, 10000)) };
  }

  const batch = db.batch();
  batch.create(ref, order);
  batch.create(db.collection(COL.ordersPrivate).doc(ref.id), priv);
  try { await batch.commit(); }
  catch (e) { if ((e as { code?: number }).code === 6) return { orderId: ref.id }; throw e; }
  return { orderId: ref.id, fare, itemsTotalPaise };
}

export const createOrder = onCall({ region: REGION }, async (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Sign in first");
  return createOrderCore(req.data as CreateOrderInput, req.auth.uid);
});

/** Price preview for the user app. Same rules as booking, nothing is written. */
export const quoteFare = onCall({ region: REGION }, async (req) => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Sign in first");
  const r = await createOrderCore({ ...(req.data as CreateOrderInput), dryRun: true }, req.auth.uid);
  return { fare: r.fare, itemsTotalPaise: r.itemsTotalPaise };
});