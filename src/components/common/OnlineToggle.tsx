// // // // // // "use client";

// // // // // // import { useState } from "react";
// // // // // // import { doc, updateDoc } from "firebase/firestore";
// // // // // // import { db } from "@/lib/firebase";
// // // // // // import { useCaptainAuthStore } from "@/store/captainAuthStore";
// // // // // // import { useDutyStore } from "@/store/dutyStore"; // if you have one

// // // // // // export function OnlineToggle() {
// // // // // //   const captainId = useCaptainAuthStore((s) => s.captain?.uid);
// // // // // //   const isOnline = useDutyStore((s) => s.isOnline);
// // // // // //   const setOnline = useDutyStore((s) => s.setOnline);
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   async function toggle() {
// // // // // //     if (!captainId) return;
// // // // // //     setLoading(true);
// // // // // //     try {
// // // // // //       const next = !isOnline;
// // // // // //       await updateDoc(doc(db, "captains", captainId), {
// // // // // //         onlineStatus: next ? "ONLINE" : "OFFLINE",
// // // // // //         availabilityStatus: next ? "AVAILABLE" : "OFFLINE",
// // // // // //         updatedAt: new Date(),
// // // // // //       });
// // // // // //       setOnline(next);
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   }

// // // // // //   return (
// // // // // //     <button
// // // // // //       onClick={toggle}
// // // // // //       disabled={loading}
// // // // // //       className={`px-6 py-3 rounded-full font-semibold transition ${
// // // // // //         isOnline
// // // // // //           ? "bg-green-500 text-white"
// // // // // //           : "bg-gray-200 text-gray-700"
// // // // // //       }`}
// // // // // //     >
// // // // // //       {loading ? "..." : isOnline ? "Online" : "Go Online"}
// // // // // //     </button>
// // // // // //   );
// // // // // // }


// // // // // "use client";

// // // // // import { useEffect, useState } from "react";
// // // // // import {
// // // // //   getCaptainAuthStoreState,
// // // // //   subscribeToCaptainAuthStore,
// // // // // } from "@/store/captainAuthStore";
// // // // // import {
// // // // //   getDutyStoreState,
// // // // //   subscribeToDutyStore,
// // // // //   goOnline,
// // // // //   goOffline,
// // // // // } from "@/store/dutyStore";

// // // // // export function OnlineToggle() {
// // // // //   const [captainId, setCaptainId] = useState<string | null>(
// // // // //     () => getCaptainAuthStoreState().user?.captainId ?? null
// // // // //   );

// // // // //   const [onlineStatus, setOnlineStatus] = useState(
// // // // //     () => getDutyStoreState().onlineStatus
// // // // //   );

// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [error, setError] = useState<string | null>(null);

// // // // //   useEffect(() => {
// // // // //     const unsubscribeAuth = subscribeToCaptainAuthStore((state) => {
// // // // //       setCaptainId(state.user?.captainId ?? null);
// // // // //     });

// // // // //     const unsubscribeDuty = subscribeToDutyStore((state) => {
// // // // //       setOnlineStatus(state.onlineStatus);
// // // // //     });

// // // // //     return () => {
// // // // //       unsubscribeAuth();
// // // // //       unsubscribeDuty();
// // // // //     };
// // // // //   }, []);

// // // // //   async function toggle() {
// // // // //     if (!captainId || loading) return;

// // // // //     setLoading(true);
// // // // //     setError(null);

// // // // //     try {
// // // // //       if (onlineStatus === "ONLINE") {
// // // // //         await goOffline(captainId);
// // // // //       } else {
// // // // //         await goOnline(captainId);
// // // // //       }
// // // // //     } catch (err: unknown) {
// // // // //       setError(
// // // // //         err instanceof Error ? err.message : "Unable to update online status."
// // // // //       );
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   }

// // // // //   const isOnline = onlineStatus === "ONLINE";

// // // // //   return (
// // // // //     <div className="space-y-2">
// // // // //       <button
// // // // //         type="button"
// // // // //         onClick={toggle}
// // // // //         disabled={!captainId || loading}
// // // // //         className={`rounded-full px-6 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
// // // // //           isOnline
// // // // //             ? "bg-green-500 text-white"
// // // // //             : "bg-gray-200 text-gray-700"
// // // // //         }`}
// // // // //       >
// // // // //         {loading ? "Updating..." : isOnline ? "Go Offline" : "Go Online"}
// // // // //       </button>

// // // // //       {error && (
// // // // //         <p role="alert" className="text-sm text-red-600">
// // // // //           {error}
// // // // //         </p>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // "use client";

// // // // import { useEffect, useState } from "react";
// // // // import {
// // // //   getCaptainAuthStoreState,
// // // //   subscribeToCaptainAuthStore,
// // // // } from "@/store/captainAuthStore";
// // // // import {
// // // //   getDutyStoreState,
// // // //   subscribeToDutyStore,
// // // //   goOnline,
// // // //   goOffline,
// // // // } from "@/store/dutyStore";
// // // // import {
// // // //   startBackgroundLocation,
// // // //   stopBackgroundLocation,
// // // //   setLocationOperationalStatus,
// // // //   isBackgroundLocationRunning,
// // // // } from "@/services/location/background-location";

// // // // export function OnlineToggle() {
// // // //   const [captainId, setCaptainId] = useState<string | null>(
// // // //     () => getCaptainAuthStoreState().user?.captainId ?? null
// // // //   );
// // // //   const [onlineStatus, setOnlineStatus] = useState(
// // // //     () => getDutyStoreState().onlineStatus
// // // //   );
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState<string | null>(null);

// // // //   useEffect(() => {
// // // //     const unsubscribeAuth = subscribeToCaptainAuthStore((state) => {
// // // //       setCaptainId(state.user?.captainId ?? null);
// // // //     });

// // // //     const unsubscribeDuty = subscribeToDutyStore((state) => {
// // // //       setOnlineStatus(state.onlineStatus);
// // // //     });

// // // //     return () => {
// // // //       unsubscribeAuth();
// // // //       unsubscribeDuty();
// // // //     };
// // // //   }, []);

// // // //   async function toggle() {
// // // //     if (!captainId || loading) return;

// // // //     setLoading(true);
// // // //     setError(null);

// // // //     try {
// // // //       if (onlineStatus === "ONLINE") {
// // // //         // Stop accepting new work first.
// // // //         await goOffline(captainId);

// // // //         setLocationOperationalStatus(
// // // //           "OFFLINE",
// // // //           getDutyStoreState().availabilityStatus
// // // //         );

// // // //         const stopped = await stopBackgroundLocation();

// // // //         if (!stopped.success) {
// // // //           throw new Error(stopped.message);
// // // //         }
// // // //       } else {
// // // //         const duty = getDutyStoreState();

// // // //         if (duty.availabilityStatus === "BLOCKED") {
// // // //           throw new Error(
// // // //             "Your account is currently blocked from going online."
// // // //           );
// // // //         }

// // // //         const started = await startBackgroundLocation({
// // // //           captainId,
// // // //           onlineStatus: "ONLINE",
// // // //           availabilityStatus:
// // // //             duty.availabilityStatus === "BUSY" ? "BUSY" : "AVAILABLE",
// // // //           enableHighAccuracy: true,
// // // //         });

// // // //         if (!started.success) {
// // // //           throw new Error(started.message);
// // // //         }

// // // //         try {
// // // //           await goOnline(captainId);

// // // //           setLocationOperationalStatus(
// // // //             "ONLINE",
// // // //             getDutyStoreState().availabilityStatus
// // // //           );
// // // //         } catch (err) {
// // // //           // Roll back tracking if the duty update fails.
// // // //           if (isBackgroundLocationRunning()) {
// // // //             await stopBackgroundLocation();
// // // //           }
// // // //           throw err;
// // // //         }
// // // //       }
// // // //     } catch (err: unknown) {
// // // //       setError(
// // // //         err instanceof Error
// // // //           ? err.message
// // // //           : "Unable to update online status."
// // // //       );
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }

// // // //   const isOnline = onlineStatus === "ONLINE";

// // // //   return (
// // // //     <div className="space-y-2">
// // // //       <button
// // // //         type="button"
// // // //         onClick={toggle}
// // // //         disabled={!captainId || loading}
// // // //         className={`rounded-full px-6 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
// // // //           isOnline
// // // //             ? "bg-green-500 text-white"
// // // //             : "bg-gray-200 text-gray-700"
// // // //         }`}
// // // //       >
// // // //         {loading ? "Updating..." : isOnline ? "Go Offline" : "Go Online"}
// // // //       </button>

// // // //       {error && (
// // // //         <p role="alert" className="text-sm text-red-600">
// // // //           {error}
// // // //         </p>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }


// // // // src/components/common/OnlineToggle.tsx
// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import {
// // //   getCaptainAuthStoreState,
// // //   subscribeToCaptainAuthStore,
// // // } from "@/store/captainAuthStore";
// // // import {
// // //   getDutyStoreState,
// // //   subscribeToDutyStore,
// // //   goOnline,
// // //   goOffline,
// // // } from "@/store/dutyStore";
// // // import {
// // //   startBackgroundLocation,
// // //   stopBackgroundLocation,
// // //   setLocationOperationalStatus,
// // //   isBackgroundLocationRunning,
// // //   getLastLocationSentAt,
// // //   getBackgroundLocationState,
// // // } from "@/services/location/background-location";

// // // export function OnlineToggle() {
// // //   const [captainId, setCaptainId] = useState<string | null>(
// // //     () => getCaptainAuthStoreState().user?.captainId ?? null,
// // //   );
// // //   const [onlineStatus, setOnlineStatus] = useState(
// // //     () => getDutyStoreState().onlineStatus,
// // //   );
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState<string | null>(null);
// // //   const [lastSentAt, setLastSentAt] = useState<number | null>(
// // //     () => getLastLocationSentAt(),
// // //   );

// // //   useEffect(() => {
// // //     const unsubscribeAuth = subscribeToCaptainAuthStore((state) => {
// // //       setCaptainId(state.user?.captainId ?? null);
// // //     });

// // //     const unsubscribeDuty = subscribeToDutyStore((state) => {
// // //       setOnlineStatus(state.onlineStatus);
// // //     });

// // //     // Poll last heartbeat for UI (lightweight)
// // //     const interval = window.setInterval(() => {
// // //       setLastSentAt(getLastLocationSentAt());
// // //       const bg = getBackgroundLocationState();
// // //       if (bg.lastError) {
// // //         setError(bg.lastError);
// // //       }
// // //     }, 5000);

// // //     return () => {
// // //       unsubscribeAuth();
// // //       unsubscribeDuty();
// // //       window.clearInterval(interval);
// // //     };
// // //   }, []);

// // //   async function toggle() {
// // //     if (!captainId || loading) return;

// // //     setLoading(true);
// // //     setError(null);

// // //     try {
// // //       if (onlineStatus === "ONLINE") {
// // //         await goOffline(captainId);

// // //         setLocationOperationalStatus(
// // //           "OFFLINE",
// // //           getDutyStoreState().availabilityStatus,
// // //         );

// // //         const stopped = await stopBackgroundLocation();
// // //         if (!stopped.success) {
// // //           throw new Error(stopped.message);
// // //         }
// // //       } else {
// // //         const duty = getDutyStoreState();

// // //         if (duty.availabilityStatus === "BLOCKED") {
// // //           throw new Error(
// // //             "Your account is currently blocked from going online.",
// // //           );
// // //         }

// // //         // Preserve BUSY – never force AVAILABLE over an active trip
// // //         const availabilityForTracking =
// // //           duty.availabilityStatus === "BUSY" ? "BUSY" : "AVAILABLE";

// // //         const started = await startBackgroundLocation({
// // //           captainId,
// // //           onlineStatus: "ONLINE",
// // //           availabilityStatus: availabilityForTracking,
// // //           enableHighAccuracy: true,
// // //         });

// // //         if (!started.success) {
// // //           throw new Error(started.message);
// // //         }

// // //         try {
// // //           await goOnline(captainId);
// // //           setLocationOperationalStatus("ONLINE", availabilityForTracking);
// // //           setLastSentAt(getLastLocationSentAt());
// // //         } catch (err) {
// // //           // Roll back tracking if duty write fails
// // //           if (isBackgroundLocationRunning()) {
// // //             await stopBackgroundLocation();
// // //           }
// // //           throw err;
// // //         }
// // //       }
// // //     } catch (err: unknown) {
// // //       setError(
// // //         err instanceof Error
// // //           ? err.message
// // //           : "Unable to update online status.",
// // //       );
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }

// // //   const isOnline = onlineStatus === "ONLINE";
// // //   const lastSentLabel =
// // //     lastSentAt != null
// // //       ? `Last location: ${new Date(lastSentAt).toLocaleTimeString()}`
// // //       : isOnline
// // //         ? "Waiting for first location…"
// // //         : null;

// // //   return (
// // //     <div className="space-y-2">
// // //       <button
// // //         type="button"
// // //         onClick={toggle}
// // //         disabled={!captainId || loading}
// // //         className={`rounded-full px-6 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
// // //           isOnline
// // //             ? "bg-green-500 text-white"
// // //             : "bg-gray-200 text-gray-700"
// // //         }`}
// // //       >
// // //         {loading ? "Updating..." : isOnline ? "Go Offline" : "Go Online"}
// // //       </button>

// // //       {lastSentLabel && (
// // //         <p className="text-xs text-gray-500">{lastSentLabel}</p>
// // //       )}

// // //       {isOnline && (
// // //         <p className="text-xs text-amber-600">
// // //           Location updates while this page is open. Mobile browsers may
// // //           pause tracking when the tab is backgrounded.
// // //         </p>
// // //       )}

// // //       {error && (
// // //         <p role="alert" className="text-sm text-red-600">
// // //           {error}
// // //         </p>
// // //       )}
// // //     </div>
// // //   );
// // // }


// // "use client";

// // import {useState} from "react";
// // import {doc, updateDoc, serverTimestamp} from "firebase/firestore";
// // import {db} from "@/lib/firebase";
// // import {useCaptainAuthStore} from "@/store/captainAuthStore";
// // import {useDutyStore} from "@/store/dutyStore";

// // export function OnlineToggle() {
// //   const captainId = useCaptainAuthStore((s) => s.captain?.id || s.captain?.uid);
// //   const isOnline = useDutyStore((s) => s.isOnline);
// //   const setOnline = useDutyStore((s) => s.setOnline);
// //   const [loading, setLoading] = useState(false);

// //   async function toggle() {
// //     if (!captainId || loading) return;
// //     setLoading(true);
// //     try {
// //       const next = !isOnline;
// //       const updates = {
// //         onlineStatus: next ? "ONLINE" : "OFFLINE",
// //         availabilityStatus: next ? "AVAILABLE" : "OFFLINE",
// //         updatedAt: serverTimestamp(),
// //       };

// //       // Update both profile and live location doc
// //       await Promise.all([
// //         updateDoc(doc(db, "captains", captainId), updates),
// //         updateDoc(doc(db, "captain_locations", captainId), {
// //           ...updates,
// //           // keep lat/lng if already present
// //         }).catch(() => {
// //           // location doc may not exist yet – ignore
// //         }),
// //       ]);

// //       setOnline(next);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   return (
// //     <button
// //       onClick={toggle}
// //       disabled={loading || !captainId}
// //       className={`px-6 py-3 rounded-full font-semibold transition ${
// //         isOnline
// //           ? "bg-green-500 text-white shadow-lg shadow-green-200"
// //           : "bg-gray-200 text-gray-700"
// //       }`}
// //     >
// //       {loading ? "..." : isOnline ? "● Online" : "Go Online"}
// //     </button>
// //   );
// // }



// "use client";

// import { useEffect, useState } from "react";
// import {
//   getDutyStoreState,
//   subscribeToDutyStore,
//   goOnline,
//   goOffline,
//   isCaptainOnline,
// } from "@/store/dutyStore";
// import {
//   getCaptainAuthStoreState,
//   subscribeToCaptainAuthStore,
// } from "@/store/captainAuthStore";

// export function OnlineToggle() {
//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [isOnline, setIsOnline] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Sync from auth store
//   useEffect(() => {
//     const unsub = subscribeToCaptainAuthStore((state) => {
//       setCaptainId(state.user?.captainId ?? null);
//     });

//     // Initial state
//     setCaptainId(getCaptainAuthStoreState().user?.captainId ?? null);

//     return unsub;
//   }, []);

//   // Sync from duty store
//   useEffect(() => {
//     const unsub = subscribeToDutyStore(() => {
//       setIsOnline(isCaptainOnline());
//     });

//     setIsOnline(isCaptainOnline());

//     return unsub;
//   }, []);

//   async function toggle() {
//     if (!captainId || loading) return;

//     setLoading(true);

//     try {
//       if (isOnline) {
//         await goOffline(captainId);
//       } else {
//         await goOnline(captainId);
//       }
//     } catch (err) {
//       console.error("Online toggle failed", err);
//       alert(err instanceof Error ? err.message : "Failed to update status");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <button
//       type="button"
//       onClick={toggle}
//       disabled={loading || !captainId}
//       aria-label={
//         loading
//           ? "Updating duty status"
//           : isOnline
//             ? "Go offline"
//             : "Go online"
//       }
//       aria-pressed={isOnline}
//       className={`
//         group inline-flex min-w-[145px]
//         items-center justify-center gap-2.5
//         rounded-full border px-5 py-3
//         text-sm font-extrabold tracking-wide
//         transition-all duration-200 ease-in-out
//         active:scale-[0.97]
//         focus-visible:outline-none
//         focus-visible:ring-2
//         focus-visible:ring-offset-2
//         disabled:cursor-not-allowed
//         disabled:opacity-50
//         disabled:shadow-none
//         ${
//           isOnline
//             ? `
//               border-green-500
//               bg-green-600 text-white
//               shadow-md shadow-green-200/60
//               hover:bg-green-700 hover:shadow-lg
//               focus-visible:ring-green-500
//             `
//             : `
//               border-[#F47B20]
//               bg-[#F47B20] text-white
//               shadow-md shadow-orange-200/60
//               hover:border-[#D96510]
//               hover:bg-[#D96510]
//               hover:shadow-lg
//               focus-visible:ring-[#F47B20]
//             `
//         }
//       `}
//     >
//       {loading ? (
//         <>
//           <span
//             className="
//               h-4 w-4 shrink-0 animate-spin
//               rounded-full border-2
//               border-current border-t-transparent
//             "
//             aria-hidden="true"
//           />
//           <span>Updating...</span>
//         </>
//       ) : (
//         <>
//           <span className="relative flex h-3 w-3 items-center justify-center">
//             {isOnline && (
//               <span className="
//                 absolute h-3 w-3 animate-ping
//                 rounded-full bg-white/50
//               " />
//             )}
//             <span className={`
//               relative h-2.5 w-2.5 rounded-full
//               ${isOnline ? "bg-white" : "bg-white/90"}
//             `} />
//           </span>

//           <span>{isOnline ? "Online" : "Go Online"}</span>

//           <svg
//             width="16"
//             height="16"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             className="transition-transform duration-200 group-hover:translate-x-0.5"
//             aria-hidden="true"
//           >
//             {isOnline ? (
//               <path d="M18 6 6 18M6 6l12 12" />
//             ) : (
//               <>

//                 <path d="M5 12h14" />
//                 <path d="m12 5 7 7-7 7" />
//               </>
//             )}
//           </svg>
//         </>
//       )}
//     </button>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import {
  subscribeToDutyStore,
  goOnline,
  goOffline,
  isCaptainOnline,
} from "@/store/dutyStore";
import {
  getCaptainAuthStoreState,
  subscribeToCaptainAuthStore,
} from "@/store/captainAuthStore";
import { useLanguage } from "@/i18n/LanguageContext";

export function OnlineToggle() {
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync from auth store
  useEffect(() => {
    const unsub = subscribeToCaptainAuthStore((state) => {
      setCaptainId(state.user?.captainId ?? null);
    });

    setCaptainId(
      getCaptainAuthStoreState().user?.captainId ?? null
    );

    return unsub;
  }, []);

  // Sync from duty store
  useEffect(() => {
    const unsub = subscribeToDutyStore(() => {
      setIsOnline(isCaptainOnline());
    });

    setIsOnline(isCaptainOnline());

    return unsub;
  }, []);

  async function toggle() {
    if (!captainId || loading) return;

    setLoading(true);

    try {
      if (isOnline) {
        await goOffline(captainId);
      } else {
        await goOnline(captainId);
      }
    } catch (err) {
      console.error("Online toggle failed", err);

      alert(
        err instanceof Error
          ? err.message
          : t("failedToUpdateStatus")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading || !captainId}
      aria-label={
        loading
          ? t("updatingDutyStatusLabel")
          : isOnline
            ? t("goOffline")
            : t("goOnline")
      }
      aria-pressed={isOnline}
      className={`
        group inline-flex min-w-[145px]
        items-center justify-center gap-2.5
        rounded-full border px-5 py-3
        text-sm font-extrabold tracking-wide
        transition-all duration-200 ease-in-out
        active:scale-[0.97]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-offset-2
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:shadow-none
        ${
          isOnline
            ? `
              border-green-500
              bg-green-600 text-white
              shadow-md shadow-green-200/60
              hover:bg-green-700 hover:shadow-lg
              focus-visible:ring-green-500
            `
            : `
              border-[#F47B20]
              bg-[#F47B20] text-white
              shadow-md shadow-orange-200/60
              hover:border-[#D96510]
              hover:bg-[#D96510]
              hover:shadow-lg
              focus-visible:ring-[#F47B20]
            `
        }
      `}
    >
      {loading ? (
        <>
          <span
            className="
              h-4 w-4 shrink-0 animate-spin
              rounded-full border-2
              border-current border-t-transparent
            "
            aria-hidden="true"
          />
          <span>{t("updatingDutyStatus")}</span>
        </>
      ) : (
        <>
          <span className="relative flex h-3 w-3 items-center justify-center">
            {isOnline && (
              <span
                className="
                  absolute h-3 w-3 animate-ping
                  rounded-full bg-white/50
                "
              />
            )}

            <span
              className={`
                relative h-2.5 w-2.5 rounded-full
                ${isOnline ? "bg-white" : "bg-white/90"}
              `}
            />
          </span>

          <span>
            {isOnline ? t("online") : t("goOnline")}
          </span>

          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            {isOnline ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </>
            )}
          </svg>
        </>
      )}
    </button>
  );
}
