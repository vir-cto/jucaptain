// import { HttpsError } from "firebase-functions/v2/https";
// import { COL, ErpConfig, Service, SurgeConfig, SurgeRule, TRUCK_ORDER, TruckType, VehicleClass, db } from "../config";

// export interface CreateOrderInput {
//   ladyCaptain?: boolean;
//   outstation?: boolean;
//   vehicleClass?: VehicleClass;
//   [key: string]: unknown;
// }

// export function rateKeyForRide(input: CreateOrderInput, vc: string): string {
//   if (input.ladyCaptain) return "RIDE_BIKE_LADY";
//   if (input.outstation) {
//     return vc === "CAB_AC" || vc === "CAB_AC_LITE"
//       ? "OUTSTATION_CAB_AC"
//       : "OUTSTATION_CAB_NON_AC";
//   }
//   return `RIDE_${vc}`;
// }
// export interface SurgeResult {
//   multiplierPct: number;
//   reason: "NIGHT" | "PEAK" | "DEMAND";
//   label: string;
// }

// const IST_MS = 330 * 60_000;
// const DEMAND_DEFAULT: Service[] = ["JURIDE", "JUCART", "JUPARCEL"];

// const clock = (ms: number) => {
//   const d = new Date(ms + IST_MS);
//   return { hour: d.getUTCHours() + d.getUTCMinutes() / 60, day: d.getUTCDay() };
// };

// /** A window like 22 to 5 crosses midnight. */
// const inWindow = (h: number, s: number, e: number) => (s <= e ? h >= s && h < e : h >= s || h < e);

// function active(r: SurgeRule | undefined, c: { hour: number; day: number }, service: Service): r is SurgeRule {
//   if (!r || r.enabled === false || !(r.multiplierPct > 100)) return false;
//   if (r.services && !r.services.includes(service)) return false;
//   if (r.days && !r.days.includes(c.day)) return false;
//   return inWindow(c.hour, Number(r.startHour ?? 0), Number(r.endHour ?? 24));
// }

// /** Highest multiplier wins. Night, peak and demand do not stack. Capped by the ERP max. */
// export async function computeSurge(
//   surge: SurgeConfig | undefined,
//   ctx: { cityId: string; service: Service; vehicleClass: VehicleClass; atMs: number; useDemand: boolean },
// ): Promise<SurgeResult | null> {
//   if (!surge) return null;
//   const c = clock(ctx.atMs);
//   const found: SurgeResult[] = [];
//   if (active(surge.night, c, ctx.service)) {
//     found.push({ multiplierPct: surge.night.multiplierPct, reason: "NIGHT", label: surge.night.label ?? "Night fare" });
//   }
//   for (const r of surge.peaks ?? []) {
//     if (active(r, c, ctx.service)) found.push({ multiplierPct: r.multiplierPct, reason: "PEAK", label: r.label ?? "Peak hours" });
//   }
//   const d = surge.demand;
//   if (ctx.useDemand && d?.enabled && (d.services ?? DEMAND_DEFAULT).includes(ctx.service)) {
//     const [open, supply] = await Promise.all([
//       db.collection(COL.orders).where("cityId", "==", ctx.cityId).where("service", "==", ctx.service).where("status", "==", "SEARCHING_CAPTAIN").count().get(),
//       db.collection(COL.captains).where("liveCityId", "==", ctx.cityId).where("onlineStatus", "==", "ONLINE").where("availabilityStatus", "==", "AVAILABLE").where("vehicleClass", "==", ctx.vehicleClass).count().get(),
//     ]);
//     const demand = open.data().count + 1;
//     if (demand >= (d.minOpenOrders ?? 3)) {
//       const ratio = demand / Math.max(1, supply.data().count);
//       const tier = [...(d.tiers ?? [])].sort((a, b) => b.minRatio - a.minRatio).find((t) => ratio >= t.minRatio);
//       if (tier && tier.multiplierPct > 100) found.push({ multiplierPct: tier.multiplierPct, reason: "DEMAND", label: "High demand" });
//     }
//   }
//   if (!found.length) return null;
//   const best = found.reduce((a, b) => (b.multiplierPct > a.multiplierPct ? b : a));
//   return { ...best, multiplierPct: Math.min(best.multiplierPct, surge.maxMultiplierPct ?? 200) };
// }

// /** Smallest truck that can carry the load, or the one the customer asked for if it fits. Sizes come from ERP. */
// export function pickTruck(weightKg: number, requested: string | undefined, cfg: ErpConfig): TruckType {
//   const types = cfg.truckTypes;
//   if (!types) throw new HttpsError("failed-precondition", "ERP has not set truck sizes");
//   const fits = TRUCK_ORDER.filter((t) => types[t] && types[t].maxKg >= weightKg);
//   if (!fits.length) throw new HttpsError("invalid-argument", "This load is heavier than our largest truck");
//   if (!requested) return fits[0];
//   if (!fits.includes(requested as TruckType)) throw new HttpsError("invalid-argument", `A ${requested} truck cannot carry ${weightKg} kg`);
//   return requested as TruckType;
// }

// /** A captain's truck can take the job when it is the same size, or larger if ERP allows it. */
// export function truckAllowed(have: string | undefined, need: TruckType, allowLarger: boolean): boolean {
//   if (!have) return false;
//   if (have === need) return true;
//   return allowLarger && TRUCK_ORDER.indexOf(have as TruckType) > TRUCK_ORDER.indexOf(need);
// }







import { HttpsError } from "firebase-functions/v2/https";
import { COL, ErpConfig, Service, SurgeConfig, SurgeRule, TRUCK_ORDER, TruckType, VehicleClass, db } from "../config";

export interface CreateOrderInput {
  ladyCaptain?: boolean;
  outstation?: boolean;
  vehicleClass?: VehicleClass;
  [key: string]: unknown;
}

export function rateKeyForRide(input: CreateOrderInput, vc: string): string {
  if (input.ladyCaptain) return "RIDE_BIKE_LADY";
  if (input.outstation) {
    return vc === "CAB_AC" || vc === "CAB_AC_LITE"
      ? "OUTSTATION_CAB_AC"
      : "OUTSTATION_CAB_NON_AC";
  }
  return `RIDE_${vc}`;
}

export interface SurgeResult {
  multiplierPct: number;
  reason: "NIGHT" | "PEAK" | "DEMAND";
  label: string;
}

const IST_MS = 330 * 60_000;
const DEMAND_DEFAULT: Service[] = ["JURIDE", "JUCART", "JUPARCEL"];

const clock = (ms: number) => {
  const d = new Date(ms + IST_MS);
  return { hour: d.getUTCHours() + d.getUTCMinutes() / 60, day: d.getUTCDay() };
};

/** A window like 22 to 5 crosses midnight. */
const inWindow = (h: number, s: number, e: number) => (s <= e ? h >= s && h < e : h >= s || h < e);

function active(r: SurgeRule | undefined, c: { hour: number; day: number }, service: Service): r is SurgeRule {
  if (!r || r.enabled === false || !(r.multiplierPct > 100)) return false;
  if (r.services && !r.services.includes(service)) return false;
  if (r.days && !r.days.includes(c.day)) return false;
  return inWindow(c.hour, Number(r.startHour ?? 0), Number(r.endHour ?? 24));
}

/** Highest multiplier wins. Night, peak and demand do not stack. Capped by the ERP max. */
export async function computeSurge(
  surge: SurgeConfig | undefined,
  ctx: { cityId: string; service: Service; vehicleClass: VehicleClass; atMs: number; useDemand: boolean },
): Promise<SurgeResult | null> {
  if (!surge) return null;
  const c = clock(ctx.atMs);
  const found: SurgeResult[] = [];
  if (active(surge.night, c, ctx.service)) {
    found.push({ multiplierPct: surge.night.multiplierPct, reason: "NIGHT", label: surge.night.label ?? "Night fare" });
  }
  for (const r of surge.peaks ?? []) {
    if (active(r, c, ctx.service)) found.push({ multiplierPct: r.multiplierPct, reason: "PEAK", label: r.label ?? "Peak hours" });
  }
  const d = surge.demand;
  if (ctx.useDemand && d?.enabled && (d.services ?? DEMAND_DEFAULT).includes(ctx.service)) {
    const [open, supply] = await Promise.all([
      db.collection(COL.orders).where("cityId", "==", ctx.cityId).where("service", "==", ctx.service).where("status", "==", "SEARCHING_CAPTAIN").count().get(),
      db.collection(COL.captains).where("liveCityId", "==", ctx.cityId).where("onlineStatus", "==", "ONLINE").where("availabilityStatus", "==", "AVAILABLE").where("vehicleClass", "==", ctx.vehicleClass).count().get(),
    ]);
    const demand = open.data().count + 1;
    if (demand >= (d.minOpenOrders ?? 3)) {
      const ratio = demand / Math.max(1, supply.data().count);
      const tier = [...(d.tiers ?? [])].sort((a, b) => b.minRatio - a.minRatio).find((t) => ratio >= t.minRatio);
      if (tier && tier.multiplierPct > 100) found.push({ multiplierPct: tier.multiplierPct, reason: "DEMAND", label: "High demand" });
    }
  }
  if (!found.length) return null;
  const best = found.reduce((a, b) => (b.multiplierPct > a.multiplierPct ? b : a));
  return { ...best, multiplierPct: Math.min(best.multiplierPct, surge.maxMultiplierPct ?? 200) };
}

/** Smallest truck that can carry the load, or the one the customer asked for if it fits. Sizes come from ERP. */
export function pickTruck(weightKg: number, requested: string | undefined, cfg: ErpConfig): TruckType {
  const types = cfg.truckTypes;
  if (!types) throw new HttpsError("failed-precondition", "ERP has not set truck sizes");
  const fits = TRUCK_ORDER.filter((t) => types[t] && types[t].maxKg >= weightKg);
  if (!fits.length) throw new HttpsError("invalid-argument", "This load is heavier than our largest truck");
  if (!requested) return fits[0];
  if (!fits.includes(requested as TruckType)) throw new HttpsError("invalid-argument", `A ${requested} truck cannot carry ${weightKg} kg`);
  return requested as TruckType;
}

/** A captain's truck can take the job when it is the same size, or larger if ERP allows it. */
export function truckAllowed(have: string | undefined, need: TruckType, allowLarger: boolean): boolean {
  if (!have) return false;
  if (have === need) return true;
  return allowLarger && TRUCK_ORDER.indexOf(have as TruckType) > TRUCK_ORDER.indexOf(need);
}