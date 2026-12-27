// import { useCallback, useEffect, useRef, useState } from "react";

// export type IncomingPingStatus =
//   | "PENDING"
//   | "ACCEPTED"
//   | "REJECTED"
//   | "EXPIRED"
//   | "CANCELLED";

// export interface IncomingPingLocation {
//   latitude: number;
//   longitude: number;
//   address?: string;
// }

// export interface IncomingPing {
//   pingId: string;
//   captainId: string;

//   orderId?: string;
//   bookingId?: string;
//   rideId?: string;
//   deliveryId?: string;

//   pickup?: IncomingPingLocation;
//   drop?: IncomingPingLocation;

//   distanceKm?: number;
//   estimatedDurationMinutes?: number;

//   /**
//    * Backend-provided earning amount.
//    * The hook never calculates this value.
//    */
//   earningPaise?: number;

//   status: IncomingPingStatus;

//   /**
//    * Time at which the ping expires.
//    */
//   expiresAt?: number | Date;

//   createdAt?: number | Date;

//   /**
//    * Optional backend-provided metadata.
//    */
//   serviceType?: string;
//   moduleId?: string;
//   customerName?: string;
// }

// export interface UseIncomingPingsOptions {
//   captainId?: string;

//   enabled?: boolean;

//   /**
//    * Realtime subscription supplied by the actual
//    * Firebase/backend service.
//    */
//   subscribeToPings?: (
//     captainId: string,
//     onPing: (ping: IncomingPing) => void,
//     onRemove?: (pingId: string) => void,
//     onError?: (error: Error) => void
//   ) => (() => void) | void;

//   /**
//    * Backend operation for accepting a ping.
//    */
//   onAcceptPing?: (
//     ping: IncomingPing
//   ) => Promise<void>;

//   /**
//    * Backend operation for rejecting a ping.
//    */
//   onRejectPing?: (
//     ping: IncomingPing
//   ) => Promise<void>;

//   /**
//    * Called whenever an incoming ping is received.
//    */
//   onPingReceived?: (
//     ping: IncomingPing
//   ) => void;

//   /**
//    * Called when an error occurs.
//    */
//   onError?: (
//     error: Error
//   ) => void;

//   /**
//    * Maximum number of pings kept in memory.
//    */
//   maxPings?: number;
// }

// export interface UseIncomingPingsResult {
//   pings: IncomingPing[];

//   currentPing: IncomingPing | null;

//   hasPings: boolean;

//   isListening: boolean;

//   isProcessing: boolean;

//   error: string | null;

//   acceptPing: (
//     ping: IncomingPing
//   ) => Promise<boolean>;

//   rejectPing: (
//     ping: IncomingPing
//   ) => Promise<boolean>;

//   removePing: (
//     pingId: string
//   ) => void;

//   clearPings: () => void;

//   clearError: () => void;

//   refreshCurrentPing: () => void;
// }

// const DEFAULT_MAX_PINGS = 20;

// const isValidPing = (
//   ping: IncomingPing
// ): boolean => {
//   return Boolean(
//     ping &&
//       typeof ping.pingId === "string" &&
//       ping.pingId.trim() &&
//       typeof ping.captainId === "string" &&
//       ping.captainId.trim() &&
//       typeof ping.status === "string"
//   );
// };

// const isExpired = (
//   ping: IncomingPing
// ): boolean => {
//   if (!ping.expiresAt) {
//     return false;
//   }

//   const expiry =
//     ping.expiresAt instanceof Date
//       ? ping.expiresAt.getTime()
//       : ping.expiresAt;

//   return (
//     Number.isFinite(expiry) &&
//     Date.now() >= expiry
//   );
// };

// const normalizePing = (
//   ping: IncomingPing
// ): IncomingPing => {
//   if (
//     ping.expiresAt instanceof Date
//   ) {
//     return {
//       ...ping,
//       expiresAt:
//         ping.expiresAt.getTime(),
//     };
//   }

//   if (
//     ping.createdAt instanceof Date
//   ) {
//     return {
//       ...ping,
//       createdAt:
//         ping.createdAt.getTime(),
//     };
//   }

//   return ping;
// };

// const useIncomingPings = (
//   options: UseIncomingPingsOptions = {}
// ): UseIncomingPingsResult => {
//   const {
//     captainId,
//     enabled = true,
//     subscribeToPings,
//     onAcceptPing,
//     onRejectPing,
//     onPingReceived,
//     onError,
//     maxPings = DEFAULT_MAX_PINGS,
//   } = options;

//   const [pings, setPings] =
//     useState<IncomingPing[]>([]);

//   const [isListening, setIsListening] =
//     useState(false);

//   const [isProcessing, setIsProcessing] =
//     useState(false);

//   const [error, setError] =
//     useState<string | null>(null);

//   const mountedRef =
//     useRef(true);

//   const subscriptionRef =
//     useRef<(() => void) | null>(null);

//   useEffect(() => {
//     mountedRef.current = true;

//     return () => {
//       mountedRef.current = false;

//       if (subscriptionRef.current) {
//         subscriptionRef.current();
//         subscriptionRef.current = null;
//       }
//     };
//   }, []);

//   const handleError = useCallback(
//     (incomingError: unknown) => {
//       const normalizedError =
//         incomingError instanceof Error
//           ? incomingError
//           : new Error(
//               "Unable to process incoming ping."
//             );

//       if (mountedRef.current) {
//         setError(
//           normalizedError.message
//         );
//       }

//       onError?.(normalizedError);
//     },
//     [onError]
//   );

//   const handlePing = useCallback(
//     (incomingPing: IncomingPing) => {
//       if (!mountedRef.current) {
//         return;
//       }

//       if (!isValidPing(incomingPing)) {
//         handleError(
//           new Error(
//             "Received an invalid incoming ping."
//           )
//         );

//         return;
//       }

//       if (
//         captainId &&
//         incomingPing.captainId !== captainId
//       ) {
//         return;
//       }

//       const normalizedPing =
//         normalizePing(incomingPing);

//       if (
//         normalizedPing.status !==
//         "PENDING"
//       ) {
//         return;
//       }

//       if (
//         isExpired(normalizedPing)
//       ) {
//         return;
//       }

//       setError(null);

//       setPings((currentPings) => {
//         const existingIndex =
//           currentPings.findIndex(
//             (item) =>
//               item.pingId ===
//               normalizedPing.pingId
//           );

//         if (existingIndex >= 0) {
//           const updated =
//             [...currentPings];

//           updated[existingIndex] =
//             normalizedPing;

//           return updated;
//         }

//         return [
//           normalizedPing,
//           ...currentPings,
//         ].slice(0, maxPings);
//       });

//       onPingReceived?.(
//         normalizedPing
//       );
//     },
//     [
//       captainId,
//       handleError,
//       maxPings,
//       onPingReceived,
//     ]
//   );

//   const handleRemovePing =
//     useCallback(
//       (pingId: string) => {
//         if (!mountedRef.current) {
//           return;
//         }

//         setPings((currentPings) =>
//           currentPings.filter(
//             (ping) =>
//               ping.pingId !== pingId
//           )
//         );
//       },
//       []
//     );

//   const handleSubscriptionError =
//     useCallback(
//       (subscriptionError: Error) => {
//         if (mountedRef.current) {
//           setIsListening(false);
//         }

//         handleError(
//           subscriptionError
//         );
//       },
//       [handleError]
//     );

//   useEffect(() => {
//     if (
//       !enabled ||
//       !captainId ||
//       !subscribeToPings
//     ) {
//       setIsListening(false);
//       return;
//     }

//     setIsListening(true);
//     setError(null);

//     let unsubscribe:
//       | (() => void)
//       | void;

//     try {
//       unsubscribe =
//         subscribeToPings(
//           captainId,
//           handlePing,
//           handleRemovePing,
//           handleSubscriptionError
//         );

//       if (typeof unsubscribe === "function") {
//         subscriptionRef.current =
//           unsubscribe;
//       }
//     } catch (subscriptionError) {
//       setIsListening(false);

//       handleError(
//         subscriptionError
//       );
//     }

//     return () => {
//       if (
//         typeof unsubscribe ===
//         "function"
//       ) {
//         unsubscribe();
//       }

//       if (
//         subscriptionRef.current ===
//         unsubscribe
//       ) {
//         subscriptionRef.current =
//           null;
//       }

//       if (mountedRef.current) {
//         setIsListening(false);
//       }
//     };
//   }, [
//     captainId,
//     enabled,
//     handleError,
//     handlePing,
//     handleRemovePing,
//     handleSubscriptionError,
//     subscribeToPings,
//   ]);

//   const acceptPing = useCallback(
//     async (
//       ping: IncomingPing
//     ): Promise<boolean> => {
//       if (!ping) {
//         return false;
//       }

//       if (
//         ping.status !== "PENDING"
//       ) {
//         return false;
//       }

//       if (isExpired(ping)) {
//         setPings((currentPings) =>
//           currentPings.map(
//             (currentPing) =>
//               currentPing.pingId ===
//               ping.pingId
//                 ? {
//                     ...currentPing,
//                     status:
//                       "EXPIRED",
//                   }
//                 : currentPing
//           )
//         );

//         return false;
//       }

//       if (!onAcceptPing) {
//         const missingHandlerError =
//           new Error(
//             "Accept ping handler is not configured."
//           );

//         handleError(
//           missingHandlerError
//         );

//         return false;
//       }

//       setIsProcessing(true);
//       setError(null);

//       try {
//         /*
//          * The actual backend must validate:
//          * - Captain eligibility
//          * - current ping state
//          * - dispatch ownership
//          * - duplicate acceptance
//          * - relevant service rules
//          *
//          * This hook only calls the backend handler.
//          */
//         await onAcceptPing(ping);

//         if (mountedRef.current) {
//           setPings(
//             (currentPings) =>
//               currentPings.map(
//                 (currentPing) =>
//                   currentPing.pingId ===
//                   ping.pingId
//                     ? {
//                         ...currentPing,
//                         status:
//                           "ACCEPTED",
//                       }
//                     : currentPing
//               )
//           );
//         }

//         return true;
//       } catch (acceptError) {
//         handleError(
//           acceptError
//         );

//         return false;
//       } finally {
//         if (mountedRef.current) {
//           setIsProcessing(false);
//         }
//       }
//     },
//     [
//       handleError,
//       onAcceptPing,
//     ]
//   );

//   const rejectPing = useCallback(
//     async (
//       ping: IncomingPing
//     ): Promise<boolean> => {
//       if (!ping) {
//         return false;
//       }

//       if (
//         ping.status !== "PENDING"
//       ) {
//         return false;
//       }

//       if (!onRejectPing) {
//         const missingHandlerError =
//           new Error(
//             "Reject ping handler is not configured."
//           );

//         handleError(
//           missingHandlerError
//         );

//         return false;
//       }

//       setIsProcessing(true);
//       setError(null);

//       try {
//         /*
//          * Rejection is sent to the backend.
//          * The backend remains authoritative for
//          * dispatch and assignment state.
//          */
//         await onRejectPing(ping);

//         if (mountedRef.current) {
//           setPings(
//             (currentPings) =>
//               currentPings.map(
//                 (currentPing) =>
//                   currentPing.pingId ===
//                   ping.pingId
//                     ? {
//                         ...currentPing,
//                         status:
//                           "REJECTED",
//                       }
//                     : currentPing
//               )
//           );
//         }

//         return true;
//       } catch (rejectError) {
//         handleError(
//           rejectError
//         );

//         return false;
//       } finally {
//         if (mountedRef.current) {
//           setIsProcessing(false);
//         }
//       }
//     },
//     [
//       handleError,
//       onRejectPing,
//     ]
//   );

//   const removePing = useCallback(
//     (pingId: string) => {
//       if (!pingId) {
//         return;
//       }

//       setPings((currentPings) =>
//         currentPings.filter(
//           (ping) =>
//             ping.pingId !== pingId
//         )
//       );
//     },
//     []
//   );

//   const clearPings = useCallback(() => {
//     setPings([]);
//   }, []);

//   const clearError = useCallback(() => {
//     setError(null);
//   }, []);

//   const refreshCurrentPing =
//     useCallback(() => {
//       setPings((currentPings) => {
//         const validPings =
//           currentPings.filter(
//             (ping) =>
//               ping.status ===
//                 "PENDING" &&
//               !isExpired(ping)
//           );

//         return validPings;
//       });
//     }, []);

//   useEffect(() => {
//     const interval =
//       window.setInterval(() => {
//         if (!mountedRef.current) {
//           return;
//         }

//         setPings((currentPings) => {
//           let changed = false;

//           const updated =
//             currentPings.map((ping) => {
//               if (
//                 ping.status ===
//                   "PENDING" &&
//                 isExpired(ping)
//               ) {
//                 changed = true;

//                 return {
//                   ...ping,
//                   status:
//                     "EXPIRED" as IncomingPingStatus,
//                 };
//               }

//               return ping;
//             });

//           return changed
//             ? updated
//             : currentPings;
//         });
//       }, 1000);

//     return () => {
//       window.clearInterval(
//         interval
//       );
//     };
//   }, []);

//   const currentPing =
//     pings.find(
//       (ping) =>
//         ping.status === "PENDING" &&
//         !isExpired(ping)
//     ) || null;

//   const hasPings =
//     currentPing !== null;

//   return {
//     pings,
//     currentPing,
//     hasPings,
//     isListening,
//     isProcessing,
//     error,
//     acceptPing,
//     rejectPing,
//     removePing,
//     clearPings,
//     clearError,
//     refreshCurrentPing,
//   };
// };

// export default useIncomingPings;













// "use client";
// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";
// import { db, functions } from "@/lib/firebase";
// import { errMsg, useCaptainUid, type FareSnapshot } from "@/hooks/useActiveTrip";
// import { useActiveTripStore } from "@/store/activeTripStore";
// import { normalizeService, type CartCategory, type Service, type VehicleClass } from "@/lib/service-vehicle-map";

// export interface PingPoint { name: string; address: string; lat: number; lng: number }

// /** One offer. Pickup, drop and fareSnapshot come straight from the offer document; nothing is recalculated. */
// export interface Ping {
//   id: string;
//   orderId: string;
//   service: Service;
//   category: CartCategory | null;
//   vehicleClass: VehicleClass;
//   pickup: PingPoint;
//   drop: PingPoint;
//   stopCount: number;
//   vendorNames: string[];
//   distanceToPickupKm: number;
//   fareSnapshot: FareSnapshot;
//   paymentMethod: string;
//   cashToCollectPaise: number;
//   rentalMode: string | null;
//   packers: { scope: string; goods: Array<{ name: string; qty: number }> } | null;
//   createdAtMs: number;
//   expiresAtMs: number;
// }

// export interface PackersAssignment { vehicleId: string; crewCount: number }

// export function useIncomingPings() {
//   const uid = useCaptainUid();
//   const soundOn = useActiveTripStore((s) => s.requestSoundEnabled);
//   const [raw, setRaw] = useState<Ping[]>([]);
//   const [now, setNow] = useState(() => Date.now());
//   const [busy, setBusy] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const heard = useRef<Set<string>>(new Set());

//   useEffect(() => {
//     if (!uid) return;
//     const q = query(collection(db, "offers"), where("captainId", "==", uid), where("status", "==", "PENDING"));
//     return onSnapshot(
//       q,
//       (s) =>
//         setRaw(
//           s.docs
//             .map((d) => {
//               const o = d.data();
//               const service = normalizeService(String(o.service));
//               if (!service) return null;
//               return { ...o, id: d.id, service } as Ping;
//             })
//             .filter((p): p is Ping => !!p),
//         ),
//       () => setRaw([]),
//     );
//   }, [uid]);

//   // Tick only while an offer is on screen.
//   useEffect(() => {
//     if (!raw.length) return;
//     const t = setInterval(() => setNow(Date.now()), 500);
//     return () => clearInterval(t);
//   }, [raw.length]);

//   const pings = useMemo(() => raw.filter((p) => p.expiresAtMs > now).sort((a, b) => a.distanceToPickupKm - b.distanceToPickupKm), [raw, now]);

//   // One sound per new offer. Put a short clip at /public/sounds/new-order.mp3
//   useEffect(() => {
//     if (!soundOn) return;
//     for (const p of pings) {
//       if (heard.current.has(p.id)) continue;
//       heard.current.add(p.id);
//       try { void new Audio("/sounds/new-order.mp3").play().catch(() => undefined); } catch { /* autoplay blocked */ }
//     }
//   }, [pings, soundOn]);

//   const accept = useCallback(async (p: Ping, assignment?: PackersAssignment) => {
//     setBusy(p.id);
//     setError(null);
//     try {
//       await httpsCallable(functions, "acceptOffer")({ orderId: p.orderId, assignment });
//       useActiveTripStore.getState().setOrderId(p.orderId);
//       return true;
//     } catch (e) {
//       setError(errMsg(e));
//       return false;
//     } finally {
//       setBusy(null);
//     }
//   }, []);

//   const decline = useCallback(async (p: Ping) => {
//     setBusy(p.id);
//     setError(null);
//     try {
//       await httpsCallable(functions, "declineOffer")({ orderId: p.orderId });
//       return true;
//     } catch (e) {
//       setError(errMsg(e));
//       return false;
//     } finally {
//       setBusy(null);
//     }
//   }, []);

//   return { pings, now, accept, decline, busy, error, clearError: () => setError(null) };
// }

// /** Approved trucks and the crew limit. Only needed to accept a Packers & Movers offer. */
// export function useCrewResources(enabled: boolean) {
//   const uid = useCaptainUid();
//   const [trucks, setTrucks] = useState<Array<{ id: string; registrationNumber: string; capacityKg: number; driverName: string }>>([]);
//   const [maxCrew, setMaxCrew] = useState(0);
//   useEffect(() => {
//     if (!uid || !enabled) return;
//     const offTrucks = onSnapshot(
//       query(collection(db, "captain_vehicles"), where("captainId", "==", uid), where("reviewStatus", "==", "APPROVED")),
//       (s) => setTrucks(s.docs.map((d) => ({ id: d.id, ...(d.data() as { registrationNumber: string; capacityKg: number; driverName: string }) }))),
//       () => setTrucks([]),
//     );
//     const offCap = onSnapshot(doc(db, "captains", uid), (s) => {
//       const p = s.data()?.packers;
//       setMaxCrew(Number(p?.crewSize ?? 0) + Number(p?.helperCount ?? 0));
//     });
//     return () => { offTrucks(); offCap(); };
//   }, [uid, enabled]);
//   return { trucks, maxCrew };
// }










"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { db, functions } from "@/lib/firebase";
import { errMsg, useCaptainUid, type FareSnapshot } from "@/hooks/useActiveTrip";
import { useActiveTripStore } from "@/store/activeTripStore";
import { normalizeService, type CartCategory, type Service, type VehicleClass } from "@/lib/service-vehicle-map";

export interface PingPoint { name: string; address: string; lat: number; lng: number }

/** One offer. Pickup, drop and fareSnapshot come straight from the offer document; nothing is recalculated. */
export interface Ping {
  id: string;
  orderId: string;
  service: Service;
  category: CartCategory | null;
  vehicleClass: VehicleClass;
  pickup: PingPoint;
  drop: PingPoint;
  stopCount: number;
  vendorNames: string[];
  distanceToPickupKm: number;
  fareSnapshot: FareSnapshot;
  paymentMethod: string;
  cashToCollectPaise: number;
  rentalMode: string | null;
  packers: { scope: string; goods: Array<{ name: string; qty: number }> } | null;
  batchAddTo?: string | null;
  batchSize?: number | null;
  tripType?: "LOCAL" | "OUTSTATION";
  scheduledAtMs?: number | null;
  helperCount?: number;
  outstation?: { days: number; roundTrip: boolean; destinationName: string } | null;
  createdAtMs: number;
  expiresAtMs: number;
}

export interface PackersAssignment { vehicleId: string; crewCount: number }

export function useIncomingPings() {
  const uid = useCaptainUid();
  const soundOn = useActiveTripStore((s) => s.requestSoundEnabled);
  const [raw, setRaw] = useState<Ping[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const heard = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "offers"), where("captainId", "==", uid), where("status", "==", "OFFERED"));
    return onSnapshot(
      q,
      (s) =>
        setRaw(
          s.docs
            .map((d) => {
              const o = d.data();
              const service = normalizeService(String(o.service));
              if (!service) return null;
              return { ...o, id: d.id, service } as Ping;
            })
            .filter((p): p is Ping => !!p),
        ),
      () => setRaw([]),
    );
  }, [uid]);

  // Tick only while an offer is on screen.
  useEffect(() => {
    if (!raw.length) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [raw.length]);

  const pings = useMemo(() => raw.filter((p) => p.expiresAtMs > now).sort((a, b) => a.distanceToPickupKm - b.distanceToPickupKm), [raw, now]);

  // One sound per new offer. Put a short clip at /public/sounds/new-order.mp3
  useEffect(() => {
    if (!soundOn) return;
    for (const p of pings) {
      if (heard.current.has(p.id)) continue;
      heard.current.add(p.id);
      try { void new Audio("/sounds/new-order.mp3").play().catch(() => undefined); } catch { /* autoplay blocked */ }
    }
  }, [pings, soundOn]);

  const accept = useCallback(async (p: Ping, assignment?: PackersAssignment) => {
    setBusy(p.id);
    setError(null);
    try {
      const callableName = p.batchAddTo ? "acceptBatchOffer" : "acceptOffer";
      await httpsCallable(functions, callableName)({ orderId: p.orderId, assignment });
      useActiveTripStore.getState().setOrderId(p.orderId);
      return true;
    } catch (e) {
      setError(errMsg(e));
      return false;
    } finally {
      setBusy(null);
    }
  }, []);

  const decline = useCallback(async (p: Ping) => {
    setBusy(p.id);
    setError(null);
    try {
      await httpsCallable(functions, "declineOffer")({ orderId: p.orderId });
      return true;
    } catch (e) {
      setError(errMsg(e));
      return false;
    } finally {
      setBusy(null);
    }
  }, []);

  return { pings, now, accept, decline, busy, error, clearError: () => setError(null) };
}

/** Approved trucks and the crew limit. Only needed to accept a Packers & Movers offer. */
export function useCrewResources(enabled: boolean) {
  const uid = useCaptainUid();
  const [trucks, setTrucks] = useState<Array<{ id: string; registrationNumber: string; capacityKg: number; driverName: string }>>([]);
  const [maxCrew, setMaxCrew] = useState(0);
  useEffect(() => {
    if (!uid || !enabled) return;
    const offTrucks = onSnapshot(
      query(collection(db, "captain_vehicles"), where("captainId", "==", uid), where("reviewStatus", "==", "APPROVED")),
      (s) => setTrucks(s.docs.map((d) => ({ id: d.id, ...(d.data() as { registrationNumber: string; capacityKg: number; driverName: string }) }))),
      () => setTrucks([]),
    );
    const offCap = onSnapshot(doc(db, "captains", uid), (s) => {
      const p = s.data()?.packers;
      setMaxCrew(Number(p?.crewSize ?? 0) + Number(p?.helperCount ?? 0));
    });
    return () => { offTrucks(); offCap(); };
  }, [uid, enabled]);
  return { trucks, maxCrew };
}