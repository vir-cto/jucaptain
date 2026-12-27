// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";

// /**
//  * Aligns with Cloud Functions tripLifecycle:
//  * ASSIGNED → ARRIVED_PICKUP → OTP_VERIFIED → IN_TRANSIT → DELIVERED → COMPLETED
//  * Also tolerates legacy / dual-written values.
//  */
// export type ActiveTripStatus =
//   | "NONE"
//   | "SEARCHING_CAPTAIN"
//   | "ASSIGNED"
//   | "ARRIVED_PICKUP"
//   | "OTP_VERIFIED"
//   | "IN_TRANSIT"
//   | "ARRIVED_DROP"
//   | "DELIVERED"
//   | "COMPLETED"
//   | "CANCELLED"
//   | "PAYMENT_FAILED"
//   // Legacy aliases still accepted when reading stored trips
//   | "CREATED"
//   | "PAYMENT_PENDING"
//   | "PAID"
//   | "ACCEPTED"
//   | "PREPARING"
//   | "READY"
//   | "PICKED_UP"
//   | "OUT_FOR_DELIVERY"
//   | "SETTLED";

// export interface ActiveTripLocation {
//   latitude: number;
//   longitude: number;
//   address?: string;
// }

// export interface ActiveTripCustomer {
//   customerId?: string;
//   name?: string;
//   phone?: string;
//   imageUrl?: string;
// }

// export interface ActiveTripItem {
//   itemId: string;
//   name: string;
//   quantity: number;
//   unitPricePaise?: number;
//   totalPricePaise?: number;
//   imageUrl?: string;
//   variant?: string;
// }

// export interface ActiveTrip {
//   orderId: string;
//   deliveryId?: string;
//   vendorId?: string;
//   /** Canonical field from backend (orderStatus ?? status) */
//   status: ActiveTripStatus;
//   assignedCaptainId?: string;
//   captainId?: string;
//   customer?: ActiveTripCustomer;
//   pickup?: ActiveTripLocation;
//   drop?: ActiveTripLocation;
//   items?: ActiveTripItem[];
//   distanceKm?: number;
//   estimatedDurationMinutes?: number;
//   captainDeliveryEarningPaise?: number;
//   totalPaise?: number;
//   serviceType?: string;
//   createdAt?: unknown;
//   updatedAt?: unknown;
// }

// export interface UseActiveTripOptions {
//   initialTrip?: ActiveTrip | null;
//   enabled?: boolean;
//   onTripChange?: (trip: ActiveTrip | null) => void;
// }

// export interface UseActiveTripResult {
//   activeTrip: ActiveTrip | null;
//   hasActiveTrip: boolean;
//   isLoading: boolean;
//   error: string | null;
//   setActiveTrip: (trip: ActiveTrip | null) => void;
//   updateActiveTrip: (updates: Partial<ActiveTrip>) => void;
//   clearActiveTrip: () => void;
//   refreshActiveTrip: () => Promise<void>;
// }

// const ACTIVE_TRIP_STORAGE_KEY = "juone_active_trip";

// const ACTIVE_TRIP_STATUSES: ActiveTripStatus[] = [
//   "SEARCHING_CAPTAIN",
//   "ASSIGNED",
//   "ARRIVED_PICKUP",
//   "OTP_VERIFIED",
//   "IN_TRANSIT",
//   "ARRIVED_DROP",
//   // Legacy
//   "CREATED",
//   "PAYMENT_PENDING",
//   "PAID",
//   "ACCEPTED",
//   "PREPARING",
//   "READY",
//   "PICKED_UP",
//   "OUT_FOR_DELIVERY",
// ];

// const TERMINAL_STATUSES: ActiveTripStatus[] = [
//   "DELIVERED",
//   "COMPLETED",
//   "CANCELLED",
//   "SETTLED",
//   "PAYMENT_FAILED",
// ];

// const isActiveTripStatus = (status: ActiveTripStatus): boolean =>
//   ACTIVE_TRIP_STATUSES.includes(status);

// const isTerminalStatus = (status: ActiveTripStatus): boolean =>
//   TERMINAL_STATUSES.includes(status);

// /** Prefer orderStatus (canonical) then status (dual-write / legacy). */
// export function resolveOrderStatus(data: {
//   orderStatus?: string;
//   status?: string;
// }): ActiveTripStatus {
//   const raw = (data.orderStatus ?? data.status ?? "NONE") as ActiveTripStatus;
//   return raw;
// }

// const loadStoredTrip = (): ActiveTrip | null => {
//   if (typeof window === "undefined") return null;
//   try {
//     const storedTrip = window.localStorage.getItem(ACTIVE_TRIP_STORAGE_KEY);
//     if (!storedTrip) return null;
//     const parsedTrip = JSON.parse(storedTrip) as ActiveTrip;
//     if (!parsedTrip?.orderId) return null;
//     if (!isActiveTripStatus(parsedTrip.status)) return null;
//     return parsedTrip;
//   } catch {
//     return null;
//   }
// };

// const saveStoredTrip = (trip: ActiveTrip | null) => {
//   if (typeof window === "undefined") return;
//   try {
//     if (!trip) {
//       window.localStorage.removeItem(ACTIVE_TRIP_STORAGE_KEY);
//       return;
//     }
//     window.localStorage.setItem(
//       ACTIVE_TRIP_STORAGE_KEY,
//       JSON.stringify(trip),
//     );
//   } catch {
//     // non-fatal
//   }
// };

// const useActiveTrip = (
//   options: UseActiveTripOptions = {},
// ): UseActiveTripResult => {
//   const { initialTrip = null, enabled = true, onTripChange } = options;

//   const [activeTrip, setActiveTripState] = useState<ActiveTrip | null>(() => {
//     if (initialTrip) return initialTrip;
//     return loadStoredTrip();
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const setActiveTrip = useCallback(
//     (trip: ActiveTrip | null) => {
//       setError(null);
//       if (trip && isTerminalStatus(trip.status)) {
//         setActiveTripState(null);
//         saveStoredTrip(null);
//         onTripChange?.(null);
//         return;
//       }
//       setActiveTripState(trip);
//       saveStoredTrip(trip);
//       onTripChange?.(trip);
//     },
//     [onTripChange],
//   );

//   const updateActiveTrip = useCallback(
//     (updates: Partial<ActiveTrip>) => {
//       setActiveTripState((currentTrip) => {
//         if (!currentTrip) return currentTrip;
//         const updatedTrip: ActiveTrip = { ...currentTrip, ...updates };
//         if (isTerminalStatus(updatedTrip.status)) {
//           saveStoredTrip(null);
//           onTripChange?.(null);
//           return null;
//         }
//         saveStoredTrip(updatedTrip);
//         onTripChange?.(updatedTrip);
//         return updatedTrip;
//       });
//     },
//     [onTripChange],
//   );

//   const clearActiveTrip = useCallback(() => {
//     setError(null);
//     setActiveTripState(null);
//     saveStoredTrip(null);
//     onTripChange?.(null);
//   }, [onTripChange]);

//   const refreshActiveTrip = useCallback(async () => {
//     if (!enabled) return;
//     setIsLoading(true);
//     setError(null);
//     try {
//       // Wire to a realtime orders/{orderId} listener when the active order id is known.
//       const storedTrip = loadStoredTrip();
//       if (storedTrip) setActiveTripState(storedTrip);
//     } catch (refreshError) {
//       setError(
//         refreshError instanceof Error
//           ? refreshError.message
//           : "Unable to refresh active trip.",
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   }, [enabled]);

//   useEffect(() => {
//     if (!enabled) return;
//     const storedTrip = loadStoredTrip();
//     if (storedTrip && !activeTrip) {
//       setActiveTripState(storedTrip);
//     }
//   }, [enabled, activeTrip]);

//   useEffect(() => {
//     if (!enabled) return;
//     const handleStorageChange = (event: StorageEvent) => {
//       if (event.key !== ACTIVE_TRIP_STORAGE_KEY) return;
//       const updatedTrip = loadStoredTrip();
//       setActiveTripState(updatedTrip);
//       onTripChange?.(updatedTrip);
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, [enabled, onTripChange]);

//   const hasActiveTrip = useMemo(() => {
//     if (!activeTrip) return false;
//     return isActiveTripStatus(activeTrip.status);
//   }, [activeTrip]);

//   return {
//     activeTrip,
//     hasActiveTrip,
//     isLoading,
//     error,
//     setActiveTrip,
//     updateActiveTrip,
//     clearActiveTrip,
//     refreshActiveTrip,
//   };
// };

// export default useActiveTrip;
















// "use client";
// import { useCallback, useEffect, useMemo, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";
// import { auth, db, functions } from "@/lib/firebase";
// import { useActiveTripStore, useStoreHydrated, type NavTarget, type TargetRole } from "@/store/activeTripStore";
// import type { CartCategory, Service, StopType, VehicleClass } from "@/lib/service-vehicle-map";

// export interface FareSnapshot {
//   cityId: string; isMetro: boolean; rateKey: string;
//   distanceKm: number; baseDistanceKm: number; baseChargePaise: number;
//   extraKm: number; extraKmChargePaise: number;
//   farePaise: number; platformFeePaise: number; gstPercent: number; gstPaise: number;
//   totalPaise: number; commissionPercent: number;
//   waitFreeMinutes: number; waitPerMinutePaise: number; cancelFeePaise: number;
//   pricingVersion: number; createdAtMs: number;
// }

// export interface TripStop {
//   type: StopType; name: string; address: string; lat: number; lng: number;
//   vendorId?: string; vendorOrderRef?: string;
//   status: "PENDING" | "ARRIVED" | "DONE";
//   arrivedAtMs?: number; doneAtMs?: number; pinVerified?: boolean;
// }

// export interface PaymentStage { amountPaise: number; method: string; status: "PENDING" | "COLLECTED" | "PAID"; collectedAtMs?: number }

// export type OrderStatus =
//   | "SEARCHING_CAPTAIN" | "ASSIGNED" | "AT_STOP" | "IN_TRANSIT" | "AWAITING_PAYMENT"
//   | "RETURNING_TO_STORE" | "RETURNED_TO_STORE" | "VEHICLE_RESERVED" | "RENTAL_ACTIVE"
//   | "RENTAL_RETURNED" | "COMPLETED" | "CANCELLED" | "NO_CAPTAIN_FOUND";

// export const TERMINAL: string[] = ["COMPLETED", "CANCELLED", "RETURNED_TO_STORE", "NO_CAPTAIN_FOUND"];

// export interface ActiveOrder {
//   id: string;
//   service: Service; category?: CartCategory; vehicleClass: VehicleClass;
//   customerName: string; customerId: string; captainId: string | null;
//   cityId: string; districtId: string;
//   status: OrderStatus;
//   stops: TripStop[]; currentStopIndex: number;
//   fareSnapshot: FareSnapshot; itemsTotalPaise: number;
//   payment: { method: string; stages: Record<string, PaymentStage> };
//   extras?: { waitingMinutes: number; waitingPaise: number; tollPaise: number; parkingPaise: number; receiptUrl?: string };
//   assignment?: { vehicleId?: string; vehicleReg?: string; driverName?: string; crewCount?: number };
//   rental?: {
//     mode: "WITH_DRIVER" | "SELF_DRIVE"; packageId: string;
//     package: { label: string; hours: number; includedKm: number; extraKmPaise: number; extraHourPaise: number };
//     dueBackMs?: number;
//     handover?: { photoUrls: string[]; odometerStart: number; fuelStartPercent: number; notes?: string; atMs: number };
//     returnInspection?: { odometerEnd: number; fuelEndPercent: number; damagePaise: number; extraKm: number; extraKmPaise: number; lateHours: number; latePaise: number; atMs: number };
//   };
//   deposit?: { amountPaise: number; status: "PENDING" | "HELD" | "REFUND_PENDING_ERP"; refundPaise?: number; method?: string };
//   packers?: {
//     scope: "LOCAL" | "INTERCITY"; goods: Array<{ name: string; qty: number }>;
//     estimatedWeightKg?: number; floorFrom?: number; floorTo?: number; liftFrom?: boolean; liftTo?: boolean; packingMaterial?: boolean;
//   };
//   parcel?: { weightKg?: number; packageCount?: number; declaredValuePaise?: number; insured?: boolean };
//   confirmationCallAtMs?: number; callAttempts?: number;
//   settlement?: { done: boolean; creditPaise: number; duePaise: number; commissionPaise: number; platformFeePaise: number; gstPaise: number; atMs: number };
//   cancel?: { by: string; reason: string; feePaise: number; chargedTo: string; atMs: number };
//   captainRating?: { stars: number; atMs: number };
//   createdAtMs: number; completedAtMs?: number;
// }

// export type RunFn = (action: string, payload?: Record<string, unknown>) => Promise<boolean>;

// export function errMsg(e: unknown): string {
//   const m = e instanceof Error ? e.message : "";
//   return m.replace(/^functions\//, "") || "Something went wrong. Try again.";
// }

// export function useCaptainUid(): string | null {
//   const [uid, setUid] = useState<string | null>(null);
//   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null)), []);
//   return uid;
// }

// export const roleOf = (t: StopType): TargetRole => (t === "VENDOR" ? "RESTAURANT" : t === "RETURN" ? "STORE_RETURN" : "CUSTOMER");

// export function targetFor(o: ActiveOrder): NavTarget | null {
//   const s = o.stops[o.currentStopIndex];
//   if (!s) return null;
//   return { key: `${o.id}:${o.currentStopIndex}`, orderId: o.id, stopIndex: o.currentStopIndex, role: roleOf(s.type), name: s.name, address: s.address, lat: s.lat, lng: s.lng };
// }

// /**
//  * The captain's current trip. The order is found through captains/{uid}.activeOrderId.
//  * After settlement that field clears, so the last order id is kept in the store until the captain taps "Done"
//  * (that is how the summary and the rating screen stay up).
//  */
// export function useActiveTrip() {
//   const uid = useCaptainUid();
//   const hydrated = useStoreHydrated();
//   const storeOrderId = useActiveTripStore((s) => s.orderId);
//   const saved = useActiveTripStore((s) => s.target);
//   const setOrderId = useActiveTripStore((s) => s.setOrderId);
//   const setTarget = useActiveTripStore((s) => s.setTarget);
//   const clear = useActiveTripStore((s) => s.clear);

//   const [activeId, setActiveId] = useState<string | null | undefined>(undefined);
//   const [order, setOrder] = useState<ActiveOrder | null>(null);
//   const [orderLoaded, setOrderLoaded] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!uid) return;
//     return onSnapshot(
//       doc(db, "captains", uid),
//       (s) => {
//         const id = (s.data()?.activeOrderId as string | null | undefined) ?? null;
//         setActiveId(id);
//         if (id) setOrderId(id);
//       },
//       (e) => { setError(e.message); setActiveId(null); },
//     );
//   }, [uid, setOrderId]);

//   const orderId = activeId ?? (hydrated ? storeOrderId : null);

//   useEffect(() => {
//     setOrderLoaded(false);
//     if (!uid || activeId === undefined || !hydrated) return;
//     if (!orderId) { setOrder(null); setOrderLoaded(true); return; }
//     return onSnapshot(
//       doc(db, "orders", orderId),
//       (s) => {
//         const d = s.data();
//         if (!d || d.captainId !== uid) { setOrder(null); if (!activeId) clear(); } // e.g. cancelled back into dispatch
//         else setOrder({ id: s.id, ...(d as Omit<ActiveOrder, "id">) });
//         setOrderLoaded(true);
//       },
//       (e) => { setError(e.message); setOrder(null); setOrderLoaded(true); if (!activeId) clear(); },
//     );
//   }, [uid, activeId, orderId, hydrated, clear]);

//   const computed = useMemo(() => (order && !TERMINAL.includes(order.status) ? targetFor(order) : null), [order]);
//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   useEffect(() => { if (computed) setTarget(computed); }, [computed?.key]);

//   const target = computed ?? (saved && saved.orderId === orderId ? saved : null);
//   const stop = order ? order.stops[order.currentStopIndex] ?? null : null;
//   const dismiss = useCallback(() => { clear(); setOrder(null); }, [clear]);
//   const loading = !uid || activeId === undefined || !hydrated || !orderLoaded;

//   return { uid, order, stop, target, loading, error, dismiss };
// }

// /** Every trip action goes through the tripAction callable. The server decides if it is allowed. */
// export function useTripAction(orderId?: string | null) {
//   const [busy, setBusy] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const run: RunFn = useCallback(
//     async (action, payload = {}) => {
//       if (!orderId) return false;
//       setBusy(action);
//       setError(null);
//       try {
//         await httpsCallable(functions, "tripAction")({ orderId, action, payload });
//         return true;
//       } catch (e) {
//         setError(errMsg(e));
//         return false;
//       } finally {
//         setBusy(null);
//       }
//     },
//     [orderId],
//   );
//   return { run, busy, error, clearError: () => setError(null) };
// }

// /** Self-drive rentals have no captain offer. The provider sees every vehicle that is reserved, out, or just returned. */
// export function useRentalJobs() {
//   const uid = useCaptainUid();
//   const [jobs, setJobs] = useState<ActiveOrder[] | null>(null);
//   useEffect(() => {
//     if (!uid) return;
//     const q = query(collection(db, "orders"), where("captainId", "==", uid), where("status", "in", ["VEHICLE_RESERVED", "RENTAL_ACTIVE", "RENTAL_RETURNED"]));
//     return onSnapshot(
//       q,
//       (s) =>
//         setJobs(
//           s.docs
//             .map((d) => ({ id: d.id, ...d.data() }) as ActiveOrder)
//             .filter((o) => o.service === "JURENTALS" && o.rental?.mode === "SELF_DRIVE")
//             .sort((a, b) => b.createdAtMs - a.createdAtMs),
//         ),
//       () => setJobs([]),
//     );
//   }, [uid]);
//   return { uid, jobs };
// }




















"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { auth, db, functions } from "@/lib/firebase";
import { setTrackedOrderId } from "@/services/firebase/firestore";
import { useActiveTripStore, useStoreHydrated, type NavTarget, type TargetRole } from "@/store/activeTripStore";
import type { CartCategory, Service, StopType, VehicleClass } from "@/lib/service-vehicle-map";

export interface FareSnapshot {
  cityId: string;
  isMetro: boolean;
  rateKey: string;
  distanceKm: number;
  baseDistanceKm: number;
  baseChargePaise: number;
  extraKm: number;
  extraKmChargePaise: number;
  farePaise: number;
  platformFeePaise: number;
  gstPercent: number;
  gstPaise: number;
  totalPaise: number;
  commissionPercent: number;
  waitFreeMinutes: number;
  waitPerMinutePaise: number;
  cancelFeePaise: number;
  pricingVersion: number;
  createdAtMs: number;
  // new
  helperChargePaise?: number;
  scheduleFeePaise?: number;
  outstationDays?: number;
  surge?: { multiplierPct: number; reason: string; label: string; surgePaise: number };
}

export interface TripStop {
  type: StopType;
  name: string;
  address: string;
  lat: number;
  lng: number;
  vendorId?: string;
  vendorOrderRef?: string;
  status: "PENDING" | "ARRIVED" | "DONE";
  arrivedAtMs?: number;
  doneAtMs?: number;
  pinVerified?: boolean;
  handoverCode?: string;
  skipped?: boolean;
}

export interface PaymentStage {
  amountPaise: number;
  method: string;
  status: "PENDING" | "COLLECTED" | "PAID";
  collectedAtMs?: number;
}

export type OrderStatus =
  | "SCHEDULED"
  | "SEARCHING_CAPTAIN"
  | "ASSIGNED"
  | "AT_STOP"
  | "IN_TRANSIT"
  | "AWAITING_PAYMENT"
  | "RETURNING_TO_STORE"
  | "RETURNED_TO_STORE"
  | "VEHICLE_RESERVED"
  | "RENTAL_ACTIVE"
  | "RENTAL_RETURNED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_CAPTAIN_FOUND";

export const TERMINAL: string[] = [
  "COMPLETED",
  "CANCELLED",
  "RETURNED_TO_STORE",
  "NO_CAPTAIN_FOUND",
];

export interface ActiveOrder {
  id: string;
  service: Service;
  category?: CartCategory;
  vehicleClass: VehicleClass;
  customerName: string;
  customerId: string;
  captainId: string | null;
  cityId: string;
  districtId: string;
  status: OrderStatus;
  stops: TripStop[];
  currentStopIndex: number;
  fareSnapshot: FareSnapshot;
  itemsTotalPaise: number;
  payment: { method: string; stages: Record<string, PaymentStage> };
  extras?: {
    waitingMinutes: number;
    waitingPaise: number;
    tollPaise: number;
    parkingPaise: number;
    receiptUrl?: string;
  };
  assignment?: {
    vehicleId?: string;
    vehicleReg?: string;
    driverName?: string;
    crewCount?: number;
  };
  rental?: {
    mode: "WITH_DRIVER" | "SELF_DRIVE";
    packageId: string;
    package: {
      label: string;
      hours: number;
      includedKm: number;
      extraKmPaise: number;
      extraHourPaise: number;
    };
    dueBackMs?: number;
    handover?: {
      photoUrls: string[];
      odometerStart: number;
      fuelStartPercent: number;
      notes?: string;
      atMs: number;
    };
    returnInspection?: {
      odometerEnd: number;
      fuelEndPercent: number;
      damagePaise: number;
      extraKm: number;
      extraKmPaise: number;
      lateHours: number;
      latePaise: number;
      atMs: number;
    };
  };
  deposit?: {
    amountPaise: number;
    status: "PENDING" | "HELD" | "REFUND_PENDING_ERP";
    refundPaise?: number;
    method?: string;
  };
  packers?: {
    scope: "LOCAL" | "INTERCITY";
    goods: Array<{ name: string; qty: number }>;
    estimatedWeightKg?: number;
    floorFrom?: number;
    floorTo?: number;
    liftFrom?: boolean;
    liftTo?: boolean;
    packingMaterial?: boolean;
  };
  parcel?: {
    weightKg?: number;
    packageCount?: number;
    declaredValuePaise?: number;
    insured?: boolean;
  };
  confirmationCallAtMs?: number;
  callAttempts?: number;
  settlement?: {
    done: boolean;
    creditPaise: number;
    duePaise: number;
    commissionPaise: number;
    platformFeePaise: number;
    gstPaise: number;
    atMs: number;
  };
  cancel?: {
    by: string;
    reason: string;
    feePaise: number;
    chargedTo: string;
    atMs: number;
  };
  captainRating?: { stars: number; atMs: number };
  createdAtMs: number;
  completedAtMs?: number;

  // ── New fields ──────────────────────────────────────────────
  tripType?: "LOCAL" | "OUTSTATION";
  schedule?: { pickupAtMs: number; dispatchAtMs: number };
  outstation?: {
    roundTrip: boolean;
    returnAtMs?: number;
    days: number;
    destinationName: string;
  };
  helpers?: {
    count: number;
    loading: boolean;
    unloading: boolean;
    chargePaise: number;
  };
  batchId?: string;
  cartGroupId?: string;
  estimatedReadyAtMs?: number;
  refundStatus?: string;
  sos?: { active: boolean; alertId: string; atMs: number };
}

export type RunFn = (action: string, payload?: Record<string, unknown>) => Promise<boolean>;

export function errMsg(e: unknown): string {
  const m = e instanceof Error ? e.message : "";
  return m.replace(/^functions\//, "") || "Something went wrong. Try again.";
}

export function useCaptainUid(): string | null {
  const [uid, setUid] = useState<string | null>(null);
  useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null)), []);
  return uid;
}

export const roleOf = (t: StopType): TargetRole =>
  t === "VENDOR" ? "RESTAURANT" : t === "RETURN" ? "STORE_RETURN" : "CUSTOMER";

export function targetFor(o: ActiveOrder): NavTarget | null {
  const s = o.stops[o.currentStopIndex];
  if (!s) return null;
  return {
    key: `${o.id}:${o.currentStopIndex}`,
    orderId: o.id,
    stopIndex: o.currentStopIndex,
    role: roleOf(s.type),
    name: s.name,
    address: s.address,
    lat: s.lat,
    lng: s.lng,
  };
}

/**
 * The captain's current trip. The order is found through captains/{uid}.activeOrderId.
 * After settlement that field clears, so the last order id is kept in the store until the captain taps "Done"
 * (that is how the summary and the rating screen stay up).
 */
export function useActiveTrip() {
  const uid = useCaptainUid();
  const hydrated = useStoreHydrated();
  const storeOrderId = useActiveTripStore((s) => s.orderId);
  const saved = useActiveTripStore((s) => s.target);
  const setOrderId = useActiveTripStore((s) => s.setOrderId);
  const setTarget = useActiveTripStore((s) => s.setTarget);
  const clear = useActiveTripStore((s) => s.clear);

  const [activeId, setActiveId] = useState<string | null | undefined>(undefined);
  const [order, setOrder] = useState<ActiveOrder | null>(null);
  const [orderLoaded, setOrderLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) return;
    return onSnapshot(
      doc(db, "captains", uid),
      (s) => {
        const id = (s.data()?.activeOrderId as string | null | undefined) ?? null;
        setActiveId(id);
        if (id) setOrderId(id);
      },
      (e) => {
        setError(e.message);
        setActiveId(null);
      },
    );
  }, [uid, setOrderId]);

  const orderId = activeId ?? (hydrated ? storeOrderId : null);

  useEffect(() => {
    setOrderLoaded(false);
    if (!uid || activeId === undefined || !hydrated) return;
    if (!orderId) {
      setOrder(null);
      setOrderLoaded(true);
      return;
    }
    return onSnapshot(
      doc(db, "orders", orderId),
      (s) => {
        const d = s.data();
        if (!d || d.captainId !== uid) {
          setOrder(null);
          if (!activeId) clear(); // e.g. cancelled back into dispatch
        } else {
          setOrder({ id: s.id, ...(d as Omit<ActiveOrder, "id">) });
        }
        setOrderLoaded(true);
      },
      (e) => {
        setError(e.message);
        setOrder(null);
        setOrderLoaded(true);
        if (!activeId) clear();
      },
    );
  }, [uid, activeId, orderId, hydrated, clear]);

  const computed = useMemo(
    () => (order && !TERMINAL.includes(order.status) ? targetFor(order) : null),
    [order],
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (computed) setTarget(computed);
  }, [computed?.key]);

  const target = computed ?? (saved && saved.orderId === orderId ? saved : null);
  useEffect(() => {
    setTrackedOrderId(order && !TERMINAL.includes(order.status) ? order.id : null);
    return () => setTrackedOrderId(null);
  }, [order?.id, order?.status]);
  const stop = order ? order.stops[order.currentStopIndex] ?? null : null;
  const dismiss = useCallback(() => {
    clear();
    setOrder(null);
  }, [clear]);
  const loading = !uid || activeId === undefined || !hydrated || !orderLoaded;

  return { uid, order, stop, target, loading, error, dismiss };
}

/** Every trip action goes through the tripAction callable. The server decides if it is allowed. */
export function useTripAction(orderId?: string | null) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const run: RunFn = useCallback(
    async (action, payload = {}) => {
      if (!orderId) return false;
      setBusy(action);
      setError(null);
      try {
        await httpsCallable(functions, "tripAction")({ orderId, action, payload });
        return true;
      } catch (e) {
        setError(errMsg(e));
        return false;
      } finally {
        setBusy(null);
      }
    },
    [orderId],
  );
  return { run, busy, error, clearError: () => setError(null) };
}

/** Self-drive rentals have no captain offer. The provider sees every vehicle that is reserved, out, or just returned. */
export function useRentalJobs() {
  const uid = useCaptainUid();
  const [jobs, setJobs] = useState<ActiveOrder[] | null>(null);
  useEffect(() => {
    if (!uid) return;
    const q = query(
      collection(db, "orders"),
      where("captainId", "==", uid),
      where("status", "in", ["VEHICLE_RESERVED", "RENTAL_ACTIVE", "RENTAL_RETURNED"]),
    );
    return onSnapshot(
      q,
      (s) =>
        setJobs(
          s.docs
            .map((d) => ({ id: d.id, ...d.data() }) as ActiveOrder)
            .filter((o) => o.service === "JURENTALS" && o.rental?.mode === "SELF_DRIVE")
            .sort((a, b) => b.createdAtMs - a.createdAtMs),
        ),
      () => setJobs([]),
    );
  }, [uid]);
  return { uid, jobs };
}