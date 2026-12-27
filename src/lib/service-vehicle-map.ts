
// /** Canonical codes used by Cloud Functions (createOrder + dispatch engine). */
// export type BackendServiceType =
//   | "JURIDE"
//   | "JUCART"
//   | "JUPARCEL"
//   | "JURENTALS"
//   | "JUPACKERS"
//   | "JULOGISTICS"
//   | "JUFOOD";

// export type BackendVehicleType = "BIKE" | "AUTO" | "CAR" | "TRUCK";

// /** Map registration UI keys → backend ServiceType. */
// export function toBackendService(key: string): BackendServiceType | null {
//   const map: Record<string, BackendServiceType> = {
//     JURIDE: "JURIDE",
//     JUCART: "JUCART",
//     JUPARCEL: "JUPARCEL",
//     JU_RENTALS: "JURENTALS",
//     JU_PACKERS_MOVERS: "JUPACKERS",
//     JU_LOGISTICS: "JULOGISTICS",
//     JUFOOD: "JUFOOD",
//     JURENTALS: "JURENTALS",
//     JUPACKERS: "JUPACKERS",
//     JULOGISTICS: "JULOGISTICS",
//   };
//   return map[key.trim().toUpperCase().replace(/[\s-]+/g, "_")] ?? null;
// }

// /** Map UI vehicle → backend VehicleType. */
// export function toBackendVehicle(
//   value: string | null | undefined,
// ): BackendVehicleType | null {
//   if (!value) return null;
//   const v = value.trim().toLowerCase().replace(/[\s-]+/g, "_");
//   const map: Record<string, BackendVehicleType> = {
//     bike: "BIKE",
//     scooter: "BIKE",
//     "2w": "BIKE",
//     motorcycle: "BIKE",
//     auto: "AUTO",
//     car: "CAR",
//     luxury_car: "CAR",
//     luxury: "CAR",
//     van: "TRUCK",
//     mini_truck: "TRUCK",
//     "3w": "TRUCK",
//     truck_3w: "TRUCK",
//     truck: "TRUCK",
//     truck_1t: "TRUCK",
//     "4w": "TRUCK",
//     truck_4w: "TRUCK",
//     truck_2t: "TRUCK",
//     heavy: "TRUCK",
//     container: "TRUCK",
//     truck_container: "TRUCK",
//   };
//   return map[v] ?? null;
// }

// /** Build allowedServices array for captains/{id}. */
// export function buildAllowedServices(selected: readonly string[]): BackendServiceType[] {
//   const set = new Set<BackendServiceType>();
//   for (const s of selected) {
//     const mapped = toBackendService(s);
//     if (mapped) set.add(mapped);
//   }
//   return Array.from(set);
// }

// /**
//  * JuCart category check: Food, Grocery/Mart, Pharmacy, and Parcel deliveries
//  * under JuCart strictly require vehicleType === "BIKE".
//  */
// export function isJuCartService(serviceType: string, subcategory?: string): boolean {
//   const s = (serviceType || "").toUpperCase();
//   const sub = (subcategory || "").toUpperCase();
//   return (
//     s === "JUFOOD" ||
//     s === "JUCART" ||
//     sub.includes("FOOD") ||
//     sub.includes("GROCERY") ||
//     sub.includes("PHARMACY") ||
//     sub.includes("MART") ||
//     sub.includes("PARCEL_BIKE")
//   );
// }

// export function isVehicleEligibleForJuCart(vehicleType?: string | null): boolean {
//   if (!vehicleType) return false;
//   const v = vehicleType.trim().toUpperCase();
//   return v === "BIKE" || v === "2W" || v === "SCOOTER";
// }

// export type VehicleClass =
//   | "BIKE" | "BIKE_LITE" | "BIKE_LADY"
//   | "AUTO" | "AUTO_LITE"
//   | "CAB_NON_AC" | "CAB_NON_AC_LITE" | "CAB_AC" | "CAB_AC_LITE"
//   | "TRUCK";
// export type Service = "JURIDE" | "JUCART" | "JUPARCEL" | "JULOGISTICS" | "JURENTALS" | "JUPACKERS";
// export type OnboardingMode = "VEHICLE" | "RENTALS" | "PACKERS_MOVERS";
// export type CartCategory = "FOOD" | "MART" | "PHARMACY";
// export type StopType = "PICKUP" | "VENDOR" | "EXTRA" | "DROP" | "RETURN";

// /** One map. Keep identical to functions/src/config.ts. Food, mart and pharmacy (JUCART) stay bike-only. */
// export const SERVICE_VEHICLE_MAP: Record<VehicleClass, Service[]> = {
//   BIKE: ["JURIDE", "JUCART", "JUPARCEL"],
//   BIKE_LITE: ["JURIDE", "JUCART", "JUPARCEL"],
//   BIKE_LADY: ["JURIDE"],
//   AUTO: ["JURIDE", "JUPARCEL"],
//   AUTO_LITE: ["JURIDE"],
//   CAB_NON_AC: ["JURIDE"],
//   CAB_NON_AC_LITE: ["JURIDE"],
//   CAB_AC: ["JURIDE"],
//   CAB_AC_LITE: ["JURIDE"],
//   TRUCK: ["JULOGISTICS", "JUPARCEL"],
// };

// export const VEHICLE_LABEL: Record<string, string> = {
//   BIKE: "Bike",
//   BIKE_LITE: "Bike lite",
//   BIKE_LADY: "Bike lady",
//   AUTO: "Auto",
//   AUTO_LITE: "Auto lite",
//   CAB_NON_AC: "Cab, non-AC",
//   CAB_NON_AC_LITE: "Cab lite, non-AC",
//   CAB_AC: "Cab, AC",
//   CAB_AC_LITE: "Cab lite, AC",
//   TRUCK: "Truck",
// };

// export const SERVICE_LABEL: Record<Service, string> = {
//   JURIDE: "Ju Ride",
//   JUCART: "Ju Cart (Food · Mart · Pharmacy)",
//   JUPARCEL: "Ju Parcel",
//   JULOGISTICS: "Ju Logistics",
//   JURENTALS: "Ju Rentals",
//   JUPACKERS: "Ju Packers & Movers",
// };

// export const CART_CATEGORY_LABEL: Record<CartCategory, string> = {
//   FOOD: "Food",
//   MART: "Grocery",
//   PHARMACY: "Pharmacy",
// };

// export const SERVICE_HOME: Record<Service, string> = {
//   JURIDE: "/captain/ride",
//   JUCART: "/captain/ride",
//   JUPARCEL: "/captain/ride",
//   JULOGISTICS: "/captain/logistics",
//   JURENTALS: "/captain/rentals",
//   JUPACKERS: "/captain/packers",
// };

// /** Which active-trip screen handles an order. Rental with-driver reuses the ride screen. */
// export function activePathFor(service: Service, rentalMode?: string): string {
//   if (service === "JULOGISTICS") return "/captain/logistics/active";
//   if (service === "JUPACKERS") return "/captain/packers/active";
//   if (service === "JURENTALS" && rentalMode === "SELF_DRIVE") return "/captain/rentals/active";
//   return "/captain/ride/active";
// }

// export function normalizeService(raw: string): Service | null {
//   const s = raw.toUpperCase();
//   if (s === "JUFOOD") return "JUCART";
//   return (Object.keys(SERVICE_LABEL) as Service[]).includes(s as Service) ? (s as Service) : null;
// }

// export const servicesForVehicle = (v: VehicleClass): Service[] => SERVICE_VEHICLE_MAP[v] ?? [];

// export function servicesForMode(mode: OnboardingMode, v?: VehicleClass | null): Service[] {
//   if (mode === "RENTALS") return ["JURENTALS"];
//   if (mode === "PACKERS_MOVERS") return ["JUPACKERS"];
//   return v ? servicesForVehicle(v) : [];
// }

// export function isServiceAllowed(
//   c: { onboardingMode?: OnboardingMode; vehicleClass?: VehicleClass | null },
//   s: Service,
// ): boolean {
//   if (!c.onboardingMode) return false;
//   return servicesForMode(c.onboardingMode, c.vehicleClass).includes(s);
// }

// /** Mirrors the server: where the customer PIN / photo proof is needed. */
// export const PIN_AT: Record<Service, StopType[]> = {
//   JURIDE: ["PICKUP"],
//   JURENTALS: ["PICKUP"],
//   JUCART: ["DROP"],
//   JUPARCEL: ["DROP"],
//   JULOGISTICS: ["DROP"],
//   JUPACKERS: ["PICKUP", "DROP"],
// };

// export const PROOF_AT: Partial<Record<Service, StopType[]>> = {
//   JUPARCEL: ["PICKUP"],
//   JULOGISTICS: ["PICKUP", "DROP"],
//   JUPACKERS: ["PICKUP", "DROP"],
// };

// export const needsPin = (s: Service, t: StopType) => PIN_AT[s]?.includes(t) ?? false;
// export const needsPhoto = (s: Service, t: StopType) => PROOF_AT[s]?.includes(t) ?? false;









export type BackendServiceType =
  | "JURIDE" | "JUCART" | "JUPARCEL" | "JURENTALS" | "JUPACKERS" | "JULOGISTICS" | "JUFOOD";

export type BackendVehicleType =
  | "BIKE" | "BIKE_LITE" | "AUTO" | "AUTO_LITE"
  | "CAB_NON_AC" | "CAB_NON_AC_LITE" | "CAB_AC" | "CAB_AC_LITE" | "TRUCK";

export function toBackendService(key: string): BackendServiceType | null {
  const map: Record<string, BackendServiceType> = {
    JURIDE: "JURIDE", JUCART: "JUCART", JUPARCEL: "JUPARCEL",
    JU_RENTALS: "JURENTALS", JU_PACKERS_MOVERS: "JUPACKERS", JU_LOGISTICS: "JULOGISTICS",
    JUFOOD: "JUFOOD", JURENTALS: "JURENTALS", JUPACKERS: "JUPACKERS", JULOGISTICS: "JULOGISTICS",
  };
  return map[key.trim().toUpperCase().replace(/[\s-]+/g, "_")] ?? null;
}

export function toBackendVehicle(value: string | null | undefined): BackendVehicleType | null {
  if (!value) return null;
  const v = value.trim().toLowerCase().replace(/[\s-]+/g, "_");
  const map: Record<string, BackendVehicleType> = {
    bike: "BIKE", scooter: "BIKE", "2w": "BIKE", motorcycle: "BIKE",
    bike_lite: "BIKE_LITE", auto: "AUTO", auto_lite: "AUTO_LITE",
    car: "CAB_NON_AC", luxury_car: "CAB_AC", luxury: "CAB_AC",
    cab_non_ac: "CAB_NON_AC", cab_ac: "CAB_AC",
    cab_non_ac_lite: "CAB_NON_AC_LITE", cab_ac_lite: "CAB_AC_LITE",
    van: "TRUCK", mini_truck: "TRUCK", "3w": "TRUCK", truck: "TRUCK",
    truck_1t: "TRUCK", "4w": "TRUCK", truck_2t: "TRUCK", container: "TRUCK",
  };
  return map[v] ?? null;
}

export function buildAllowedServices(selected: readonly string[]): BackendServiceType[] {
  const set = new Set<BackendServiceType>();
  for (const s of selected) {
    const mapped = toBackendService(s);
    if (mapped) set.add(mapped);
  }
  return Array.from(set);
}

export function isJuCartService(serviceType: string, subcategory?: string): boolean {
  const s = (serviceType || "").toUpperCase();
  const sub = (subcategory || "").toUpperCase();
  return s === "JUFOOD" || s === "JUCART" || sub.includes("FOOD") || sub.includes("GROCERY") || sub.includes("PHARMACY") || sub.includes("MART");
}

export function isVehicleEligibleForJuCart(vehicleType?: string | null): boolean {
  const v = (vehicleType || "").trim().toUpperCase();
  return v === "BIKE" || v === "BIKE_LITE" || v === "2W" || v === "SCOOTER";
}

export type VehicleClass =
  | "BIKE" | "BIKE_LITE" | "AUTO" | "AUTO_LITE"
  | "CAB_NON_AC" | "CAB_NON_AC_LITE" | "CAB_AC" | "CAB_AC_LITE" | "TRUCK";
export type Service = "JURIDE" | "JUCART" | "JUPARCEL" | "JULOGISTICS" | "JURENTALS" | "JUPACKERS";
export type OnboardingMode = "VEHICLE" | "RENTALS" | "LOGISTICS" | "PACKERS_MOVERS";
export type CartCategory = "FOOD" | "MART" | "PHARMACY";
export type StopType = "PICKUP" | "VENDOR" | "EXTRA" | "DROP" | "RETURN";

export const SERVICE_VEHICLE_MAP: Record<VehicleClass, Service[]> = {
  BIKE: ["JURIDE", "JUCART", "JUPARCEL"],
  BIKE_LITE: ["JURIDE", "JUCART", "JUPARCEL"],
  AUTO: ["JURIDE"],
  AUTO_LITE: ["JURIDE"],
  CAB_NON_AC: ["JURIDE"],
  CAB_NON_AC_LITE: ["JURIDE"],
  CAB_AC: ["JURIDE"],
  CAB_AC_LITE: ["JURIDE"],
  TRUCK: ["JULOGISTICS", "JUPARCEL"],
};

export const VEHICLE_LABEL: Record<VehicleClass, string> = {
  BIKE: "Bike", BIKE_LITE: "Bike lite", AUTO: "Auto", AUTO_LITE: "Auto lite",
  CAB_NON_AC: "Cab, non-AC", CAB_NON_AC_LITE: "Cab lite, non-AC",
  CAB_AC: "Cab, AC", CAB_AC_LITE: "Cab lite, AC", TRUCK: "Truck",
};
export const RIDE_CLASSES: VehicleClass[] = ["BIKE", "BIKE_LITE", "AUTO", "AUTO_LITE", "CAB_NON_AC", "CAB_NON_AC_LITE", "CAB_AC", "CAB_AC_LITE"];
export const SERVICE_LABEL: Record<Service, string> = {
  JURIDE: "Ju Ride", JUCART: "Ju Cart (Food, Mart, Pharmacy)", JUPARCEL: "Ju Parcel",
  JULOGISTICS: "Ju Logistics", JURENTALS: "Ju Rentals", JUPACKERS: "Ju Packers & Movers",
};
export const CART_CATEGORY_LABEL: Record<CartCategory, string> = { FOOD: "Food", MART: "Grocery", PHARMACY: "Pharmacy" };
export const SERVICE_HOME: Record<Service, string> = {
  JURIDE: "/captain/ride", JUCART: "/captain/ride", JUPARCEL: "/captain/ride",
  JULOGISTICS: "/captain/logistics", JURENTALS: "/captain/rentals", JUPACKERS: "/captain/packers",
};
export function activePathFor(service: Service, rentalMode?: string): string {
  if (service === "JULOGISTICS") return "/captain/logistics/active";
  if (service === "JUPACKERS") return "/captain/packers/active";
  if (service === "JURENTALS" && rentalMode === "SELF_DRIVE") return "/captain/rentals/active";
  return "/captain/ride/active";
}
export function normalizeService(raw: string): Service | null {
  const s = raw.toUpperCase();
  if (s === "JUFOOD") return "JUCART";
  return (Object.keys(SERVICE_LABEL) as Service[]).includes(s as Service) ? (s as Service) : null;
}
export const servicesForVehicle = (v: VehicleClass): Service[] => SERVICE_VEHICLE_MAP[v] ?? [];
export function servicesForMode(mode: OnboardingMode, v?: VehicleClass | null): Service[] {
  if (mode === "RENTALS") return ["JURENTALS"];
  if (mode === "LOGISTICS") return ["JULOGISTICS"];
  if (mode === "PACKERS_MOVERS") return ["JUPACKERS"];
  return v ? servicesForVehicle(v) : [];
}
export function isServiceAllowed(c: { onboardingMode?: OnboardingMode; vehicleClass?: VehicleClass | null }, s: Service): boolean {
  if (!c.onboardingMode) return false;
  return servicesForMode(c.onboardingMode, c.vehicleClass).includes(s);
}
export const PIN_AT: Record<Service, StopType[]> = {
  JURIDE: ["PICKUP"], JURENTALS: ["PICKUP"], JUCART: ["DROP"], JUPARCEL: ["DROP"], JULOGISTICS: ["DROP"], JUPACKERS: ["PICKUP", "DROP"],
};
export const PROOF_AT: Partial<Record<Service, StopType[]>> = {
  JUPARCEL: ["PICKUP"], JULOGISTICS: ["PICKUP", "DROP"], JUPACKERS: ["PICKUP", "DROP"],
};
export const needsPin = (s: Service, t: StopType) => PIN_AT[s]?.includes(t) ?? false;
export const needsPhoto = (s: Service, t: StopType) => PROOF_AT[s]?.includes(t) ?? false;