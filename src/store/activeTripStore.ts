// // src/store/activeTripStore.ts

// /**
//  * JuCaptain Active Trip Store
//  *
//  * MSD_VERSION: 1.0.0
//  * CONTRACT_VERSION: 1.0.0
//  * APP_ID: JuCaptain
//  *
//  * Purpose:
//  * - Maintain the currently displayed active ride/trip state in JuCaptain.
//  * - Support dashboard -> jobs -> active-trip -> navigation screens.
//  * - Keep realtime ride information available to UI components.
//  * - Provide a single client-side state container.
//  *
//  * Important MSD rules:
//  * - Firestore/backend remains authoritative.
//  * - This store must NOT invent or redefine ride states.
//  * - State-changing business transitions must be validated server-side.
//  * - Fare/financial calculations are not performed here.
//  * - Captain assignment is not performed here.
//  * - Dispatch eligibility is not performed here.
//  */

// import type { Unsubscribe } from "firebase/firestore";

// /* -------------------------------------------------------------------------- */
// /* CONTRACT CONSTANTS                                                         */
// /* -------------------------------------------------------------------------- */

// export const MSD_VERSION = "1.0.0" as const;

// export const CONTRACT_VERSION = "1.0.0" as const;

// export const APP_ID = "JuCaptain" as const;

// /* -------------------------------------------------------------------------- */
// /* CANONICAL RIDE STATUS                                                      */
// /* -------------------------------------------------------------------------- */

// export const RIDE_STATUSES = [
//   "REQUESTED",
//   "SEARCHING_CAPTAIN",
//   "ASSIGNED",
//   "ACCEPTED",
//   "ARRIVING",
//   "ARRIVED",
//   "STARTED",
//   "COMPLETED",
//   "CANCELLED",
// ] as const;

// export type RideStatus =
//   (typeof RIDE_STATUSES)[number];

// /* -------------------------------------------------------------------------- */
// /* SERVICE IDS                                                                */
// /* -------------------------------------------------------------------------- */

// export const RIDE_SERVICE_IDS = [
//   "RIDE",
//   "RENTALS",
// ] as const;

// export type RideServiceId =
//   (typeof RIDE_SERVICE_IDS)[number];

// /* -------------------------------------------------------------------------- */
// /* COORDINATES                                                                */
// /* -------------------------------------------------------------------------- */

// export interface TripLocation {
//   latitude: number;
//   longitude: number;

//   address?: string;

//   label?: string;
// }

// /* -------------------------------------------------------------------------- */
// /* FINANCIAL SNAPSHOT                                                         */
// /* -------------------------------------------------------------------------- */

// /**
//  * The MSD requires financial snapshots to be authoritative and reproducible.
//  *
//  * The store only carries the snapshot when supplied by the backend.
//  * It does not calculate or modify financial values.
//  */
// export interface TripFinancialSnapshot {
//   grossOrderValuePaise?: number;

//   vendorCommissionPaise?: number;

//   captainDeliveryEarningPaise?: number;

//   captainDeductionPaise?: number;

//   platformFeePaise?: number;

//   juoneExtraAmountPaise?: number;

//   gatewayFeePaise?: number;

//   vendorPayoutPaise?: number;

//   captainPayoutPaise?: number;

//   platformMarginPaise?: number;

//   taxPaise?: number;

//   discountPaise?: number;

//   calculationVersion?: string;

//   calculatedAt?: unknown;
// }

// /* -------------------------------------------------------------------------- */
// /* ACTIVE TRIP MODEL                                                          */
// /* -------------------------------------------------------------------------- */

// export interface ActiveTrip {
//   rideId: string;

//   userId: string;

//   captainId: string;

//   serviceId: string;

//   status: RideStatus;

//   pickup: TripLocation;

//   drop: TripLocation;

//   financialSnapshot?: TripFinancialSnapshot;

//   /**
//    * Server-provided customer verification state.
//    *
//    * OTP/PIN values must never be logged.
//    */
//   verificationRequired?: boolean;

//   /**
//    * Do not store plaintext OTP/PIN values here.
//    */
//   verificationCompleted?: boolean;

//   createdAt?: unknown;

//   updatedAt?: unknown;

//   assignedAt?: unknown;

//   acceptedAt?: unknown;

//   startedAt?: unknown;

//   completedAt?: unknown;

//   cancelledAt?: unknown;
// }

// /* -------------------------------------------------------------------------- */
// /* ACTIVE TRIP UI STATE                                                       */
// /* -------------------------------------------------------------------------- */

// export type ActiveTripView =
//   | "NONE"
//   | "JOB"
//   | "ACCEPTED"
//   | "ARRIVING"
//   | "ARRIVED"
//   | "STARTED"
//   | "COMPLETED"
//   | "CANCELLED";

// /* -------------------------------------------------------------------------- */
// /* STORE STATE                                                                */
// /* -------------------------------------------------------------------------- */

// export interface ActiveTripStoreState {
//   activeTrip: ActiveTrip | null;

//   view: ActiveTripView;

//   isLoading: boolean;

//   isConnected: boolean;

//   error: string | null;

//   lastUpdatedAt: number | null;

//   rideListener:
//     | Unsubscribe
//     | null;
// }

// /* -------------------------------------------------------------------------- */
// /* INITIAL STATE                                                              */
// /* -------------------------------------------------------------------------- */

// const initialState: ActiveTripStoreState = {
//   activeTrip: null,

//   view: "NONE",

//   isLoading: false,

//   isConnected: false,

//   error: null,

//   lastUpdatedAt: null,

//   rideListener: null,
// };

// /* -------------------------------------------------------------------------- */
// /* INTERNAL STATE                                                             */
// /* -------------------------------------------------------------------------- */

// let state: ActiveTripStoreState = {
//   ...initialState,
// };

// /* -------------------------------------------------------------------------- */
// /* SUBSCRIBERS                                                                */
// /* -------------------------------------------------------------------------- */

// type StoreListener =
//   (
//     state: ActiveTripStoreState,
//   ) => void;

// const listeners =
//   new Set<StoreListener>();

// function notify(): void {
//   const snapshot =
//     getActiveTripStoreState();

//   listeners.forEach(
//     (listener) => {
//       try {
//         listener(snapshot);
//       } catch {
//         // Store listeners must not break state updates.
//       }
//     },
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* SNAPSHOT                                                                    */
// /* -------------------------------------------------------------------------- */

// export function getActiveTripStoreState():
//   ActiveTripStoreState {
//   return {
//     ...state,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* SUBSCRIBE                                                                   */
// /* -------------------------------------------------------------------------- */

// export function subscribeToActiveTripStore(
//   listener: StoreListener,
// ): () => void {
//   listeners.add(listener);

//   listener(
//     getActiveTripStoreState(),
//   );

//   return () => {
//     listeners.delete(listener);
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* STATUS → VIEW                                                              */
// /* -------------------------------------------------------------------------- */

// function getViewFromRideStatus(
//   status: RideStatus,
// ): ActiveTripView {
//   switch (status) {
//     case "REQUESTED":
//     case "SEARCHING_CAPTAIN":
//     case "ASSIGNED":
//       return "JOB";

//     case "ACCEPTED":
//       return "ACCEPTED";

//     case "ARRIVING":
//       return "ARRIVING";

//     case "ARRIVED":
//       return "ARRIVED";

//     case "STARTED":
//       return "STARTED";

//     case "COMPLETED":
//       return "COMPLETED";

//     case "CANCELLED":
//       return "CANCELLED";

//     default:
//       return "NONE";
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* VALIDATE RIDE STATUS                                                       */
// /* -------------------------------------------------------------------------- */

// export function isRideStatus(
//   value: unknown,
// ): value is RideStatus {
//   return (
//     typeof value === "string" &&
//     (
//       RIDE_STATUSES as readonly string[]
//     ).includes(value)
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* ACTIVE STATUS                                                              */
// /* -------------------------------------------------------------------------- */

// export function isActiveRideStatus(
//   status: RideStatus,
// ): boolean {
//   return (
//     status !== "COMPLETED" &&
//     status !== "CANCELLED"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* ACTIVE TRIP CHECK                                                          */
// /* -------------------------------------------------------------------------- */

// export function hasActiveTrip(): boolean {
//   return (
//     state.activeTrip !== null &&
//     isActiveRideStatus(
//       state.activeTrip.status,
//     )
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* SET LOADING                                                                */
// /* -------------------------------------------------------------------------- */

// export function setActiveTripLoading(
//   loading: boolean,
// ): void {
//   state = {
//     ...state,

//     isLoading: loading,

//     error:
//       loading
//         ? null
//         : state.error,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* SET CONNECTION                                                             */
// /* -------------------------------------------------------------------------- */

// export function setActiveTripConnection(
//   connected: boolean,
// ): void {
//   state = {
//     ...state,

//     isConnected: connected,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* SET ERROR                                                                  */
// /* -------------------------------------------------------------------------- */

// export function setActiveTripError(
//   error: string | null,
// ): void {
//   state = {
//     ...state,

//     error,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* SET ACTIVE TRIP                                                            */
// /* -------------------------------------------------------------------------- */

// export function setActiveTrip(
//   trip: ActiveTrip | null,
// ): void {
//   if (!trip) {
//     state = {
//       ...state,

//       activeTrip: null,

//       view: "NONE",

//       lastUpdatedAt:
//         Date.now(),

//       error: null,
//     };

//     notify();

//     return;
//   }

//   if (
//     !trip.rideId ||
//     !trip.captainId ||
//     !trip.userId
//   ) {
//     throw new Error(
//       "Active trip requires rideId, userId and captainId.",
//     );
//   }

//   if (
//     !isRideStatus(
//       trip.status,
//     )
//   ) {
//     throw new Error(
//       `Unsupported ride status: ${String(
//         trip.status,
//       )}`,
//     );
//   }

//   state = {
//     ...state,

//     activeTrip: {
//       ...trip,
//     },

//     view:
//       getViewFromRideStatus(
//         trip.status,
//       ),

//     lastUpdatedAt:
//       Date.now(),

//     error: null,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* UPDATE ACTIVE TRIP FROM REALTIME DATA                                     */
// /* -------------------------------------------------------------------------- */

// export function updateActiveTrip(
//   patch: Partial<ActiveTrip>,
// ): void {
//   if (
//     !state.activeTrip
//   ) {
//     return;
//   }

//   const nextTrip: ActiveTrip = {
//     ...state.activeTrip,

//     ...patch,
//   };

//   if (
//     !isRideStatus(
//       nextTrip.status,
//     )
//   ) {
//     setActiveTripError(
//       "Realtime ride update contains an unsupported ride status.",
//     );

//     return;
//   }

//   state = {
//     ...state,

//     activeTrip: nextTrip,

//     view:
//       getViewFromRideStatus(
//         nextTrip.status,
//       ),

//     lastUpdatedAt:
//       Date.now(),

//     error: null,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* UPDATE RIDE STATUS                                                         */
// /* -------------------------------------------------------------------------- */

// /**
//  * This updates only the local UI state.
//  *
//  * It does NOT write the transition to Firestore.
//  *
//  * The actual business transition must be performed by
//  * the trusted backend/Cloud Function and then reflected here
//  * through realtime synchronization.
//  */
// export function updateActiveTripStatus(
//   status: RideStatus,
// ): void {
//   if (
//     !state.activeTrip
//   ) {
//     return;
//   }

//   updateActiveTrip({
//     status,
//   });
// }

// /* -------------------------------------------------------------------------- */
// /* SET ACTIVE RIDE                                                            */
// /* -------------------------------------------------------------------------- */

// export function setActiveRide(
//   trip: ActiveTrip,
// ): void {
//   setActiveTrip(
//     trip,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET ACTIVE TRIP                                                            */
// /* -------------------------------------------------------------------------- */

// export function getActiveTrip():
//   ActiveTrip | null {
//   return state.activeTrip;
// }

// /* -------------------------------------------------------------------------- */
// /* GET RIDE ID                                                                */
// /* -------------------------------------------------------------------------- */

// export function getActiveRideId():
//   string | null {
//   return (
//     state.activeTrip?.rideId ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET RIDE STATUS                                                             */
// /* -------------------------------------------------------------------------- */

// export function getActiveRideStatus():
//   RideStatus | null {
//   return (
//     state.activeTrip?.status ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET CAPTAIN ID                                                              */
// /* -------------------------------------------------------------------------- */

// export function getActiveCaptainId():
//   string | null {
//   return (
//     state.activeTrip?.captainId ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET SERVICE ID                                                              */
// /* -------------------------------------------------------------------------- */

// export function getActiveServiceId():
//   string | null {
//   return (
//     state.activeTrip?.serviceId ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET PICKUP                                                                  */
// /* -------------------------------------------------------------------------- */

// export function getActivePickup():
//   TripLocation | null {
//   return (
//     state.activeTrip?.pickup ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET DROP                                                                    */
// /* -------------------------------------------------------------------------- */

// export function getActiveDrop():
//   TripLocation | null {
//   return (
//     state.activeTrip?.drop ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GET CURRENT VIEW                                                            */
// /* -------------------------------------------------------------------------- */

// export function getActiveTripView():
//   ActiveTripView {
//   return state.view;
// }

// /* -------------------------------------------------------------------------- */
// /* SET REALTIME LISTENER                                                       */
// /* -------------------------------------------------------------------------- */

// export function setActiveTripListener(
//   unsubscribe: Unsubscribe | null,
// ): void {
//   /*
//    * Clean up the previous listener before replacing it.
//    */
//   if (
//     state.rideListener &&
//     state.rideListener !==
//       unsubscribe
//   ) {
//     try {
//       state.rideListener();
//     } catch {
//       // Ignore listener cleanup errors.
//     }
//   }

//   state = {
//     ...state,

//     rideListener:
//       unsubscribe,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* CLEAR REALTIME LISTENER                                                     */
// /* -------------------------------------------------------------------------- */

// export function clearActiveTripListener(): void {
//   if (
//     state.rideListener
//   ) {
//     try {
//       state.rideListener();
//     } catch {
//       // Ignore cleanup errors.
//     }
//   }

//   state = {
//     ...state,

//     rideListener: null,

//     isConnected: false,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* CLEAR ACTIVE TRIP                                                          */
// /* -------------------------------------------------------------------------- */

// export function clearActiveTrip(): void {
//   clearActiveTripListener();

//   state = {
//     ...initialState,

//     lastUpdatedAt:
//       Date.now(),
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* COMPLETE TRIP UI STATE                                                     */
// /* -------------------------------------------------------------------------- */

// export function markActiveTripCompleted(): void {
//   if (
//     !state.activeTrip
//   ) {
//     return;
//   }

//   /*
//    * This is only a local projection.
//    * The backend must have already accepted the
//    * ride.completed transition.
//    */
//   updateActiveTrip({
//     status: "COMPLETED",
//   });
// }

// /* -------------------------------------------------------------------------- */
// /* CANCELLED TRIP UI STATE                                                    */
// /* -------------------------------------------------------------------------- */

// export function markActiveTripCancelled(): void {
//   if (
//     !state.activeTrip
//   ) {
//     return;
//   }

//   /*
//    * This is only a local projection.
//    * Cancellation authorization/state transition
//    * remains backend/ERP controlled.
//    */
//   updateActiveTrip({
//     status: "CANCELLED",
//   });
// }

// /* -------------------------------------------------------------------------- */
// /* TRIP OWNERSHIP                                                             */
// /* -------------------------------------------------------------------------- */

// export function isTripOwnedByCaptain(
//   captainId: string,
// ): boolean {
//   return (
//     state.activeTrip?.captainId ===
//     captainId
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* SERVICE CHECK                                                              */
// /* -------------------------------------------------------------------------- */

// export function isRideServiceTrip(): boolean {
//   return (
//     state.activeTrip?.serviceId ===
//     "RIDE"
//   );
// }

// export function isRentalServiceTrip(): boolean {
//   return (
//     state.activeTrip?.serviceId ===
//     "RENTALS"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* NAVIGATION DATA                                                            */
// /* -------------------------------------------------------------------------- */

// export interface ActiveTripNavigationData {
//   rideId: string;

//   pickup: TripLocation;

//   drop: TripLocation;

//   status: RideStatus;
// }

// export function getActiveTripNavigationData():
//   | ActiveTripNavigationData
//   | null {
//   if (
//     !state.activeTrip
//   ) {
//     return null;
//   }

//   return {
//     rideId:
//       state.activeTrip.rideId,

//     pickup:
//       state.activeTrip.pickup,

//     drop:
//       state.activeTrip.drop,

//     status:
//       state.activeTrip.status,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* CUSTOMER VERIFICATION                                                      */
// /* -------------------------------------------------------------------------- */

// export function isVerificationRequired(): boolean {
//   return (
//     state.activeTrip
//       ?.verificationRequired ===
//     true
//   );
// }

// export function isVerificationCompleted(): boolean {
//   return (
//     state.activeTrip
//       ?.verificationCompleted ===
//     true
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* RESET ERROR                                                                */
// /* -------------------------------------------------------------------------- */

// export function clearActiveTripError(): void {
//   state = {
//     ...state,

//     error: null,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* STORE RESET                                                                */
// /* -------------------------------------------------------------------------- */

// export function resetActiveTripStore(): void {
//   clearActiveTripListener();

//   state = {
//     ...initialState,
//   };

//   notify();
// }

// /* -------------------------------------------------------------------------- */
// /* DEFAULT STORE API                                                           */
// /* -------------------------------------------------------------------------- */

// const activeTripStore = {
//   getState:
//     getActiveTripStoreState,

//   subscribe:
//     subscribeToActiveTripStore,

//   set:
//     setActiveTrip,

//   setActiveRide,

//   update:
//     updateActiveTrip,

//   updateStatus:
//     updateActiveTripStatus,

//   get:
//     getActiveTrip,

//   getRideId:
//     getActiveRideId,

//   getRideStatus:
//     getActiveRideStatus,

//   getCaptainId:
//     getActiveCaptainId,

//   getServiceId:
//     getActiveServiceId,

//   getPickup:
//     getActivePickup,

//   getDrop:
//     getActiveDrop,

//   getView:
//     getActiveTripView,

//   getNavigationData:
//     getActiveTripNavigationData,

//   hasActiveTrip,

//   isRideServiceTrip,

//   isRentalServiceTrip,

//   isVerificationRequired,

//   isVerificationCompleted,

//   setLoading:
//     setActiveTripLoading,

//   setConnection:
//     setActiveTripConnection,

//   setError:
//     setActiveTripError,

//   clearError:
//     clearActiveTripError,

//   setListener:
//     setActiveTripListener,

//   clearListener:
//     clearActiveTripListener,

//   markCompleted:
//     markActiveTripCompleted,

//   markCancelled:
//     markActiveTripCancelled,

//   clear:
//     clearActiveTrip,

//   reset:
//     resetActiveTripStore,
// };

// export default activeTripStore;












"use client";
import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type TargetRole = "RESTAURANT" | "CUSTOMER" | "STORE_RETURN";

/** Where the captain is heading right now. Survives a refresh. */
export interface NavTarget {
  key: string; // `${orderId}:${stopIndex}`
  orderId: string;
  stopIndex: number;
  role: TargetRole;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

interface State {
  orderId: string | null; // last order the captain worked on, kept until "Done"
  target: NavTarget | null;
  requestSoundEnabled: boolean;
  setOrderId: (id: string | null) => void;
  setTarget: (t: NavTarget | null) => void;
  setRequestSound: (on: boolean) => void;
  clear: () => void;
}

export const useActiveTripStore = create<State>()(
  persist(
    (set) => ({
      orderId: null,
      target: null,
      requestSoundEnabled: true,
      setOrderId: (orderId) => set({ orderId }),
      setTarget: (target) => set({ target }),
      setRequestSound: (requestSoundEnabled) => set({ requestSoundEnabled }),
      clear: () => set({ orderId: null, target: null }),
    }),
    {
      name: "ju-captain-active-trip",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true, // hydrated in useStoreHydrated() so SSR markup matches
      partialize: (s) => ({ orderId: s.orderId, target: s.target, requestSoundEnabled: s.requestSoundEnabled }),
    },
  ),
);

export function useStoreHydrated(): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const p = useActiveTripStore.persist;
    if (p.hasHydrated()) { setOk(true); return; }
    const off = p.onFinishHydration(() => setOk(true));
    Promise.resolve(p.rehydrate()).catch(() => undefined).finally(() => setOk(true));
    return off;
  }, []);
  return ok;
}