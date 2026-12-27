
// // "use client";

// // import { useEffect, useState, useCallback } from "react";
// // import { useRouter } from "next/navigation";
// // import {
// //   collection,
// //   query,
// //   where,
// //   onSnapshot,
// //   orderBy,
// //   limit,
// // } from "firebase/firestore";
// // import { httpsCallable } from "firebase/functions";
// // import { functions, db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { formatPaise } from "@/utils/currency";
// // import { CaptainShell } from "@/components/captain/CaptainShell";

// // interface IncomingOffer {
// //   offerId: string;
// //   orderId: string;
// //   totalPaise: number;
// //   pickup?: { address?: string };
// //   packageLabel?: string;
// //   vehicleModel?: string;
// //   expiresAt?: { seconds: number };
// //   status: string;
// // }

// // export default function RentalsIncomingPage() {
// //   const router = useRouter();
// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [offers, setOffers] = useState<IncomingOffer[]>([]);
// //   const [loadingId, setLoadingId] = useState<string | null>(null);
// //   const [now, setNow] = useState(Date.now());

// //   useEffect(() => {
// //     return subscribeCaptainId(setCaptainId);
// //   }, []);

// //   useEffect(() => {
// //     const t = setInterval(() => setNow(Date.now()), 1000);
// //     return () => clearInterval(t);
// //   }, []);

// //   useEffect(() => {
// //     if (!captainId) return;

// //     const q = query(
// //       collection(db, "offers"),
// //       where("captainId", "==", captainId),
// //       where("status", "==", "PENDING"),
// //       where("service", "==", "JURENTALS"),
// //       orderBy("createdAt", "desc"),
// //       limit(8)
// //     );

// //     return onSnapshot(
// //       q,
// //       (snap) => {
// //         setOffers(
// //           snap.docs.map((d) => ({ offerId: d.id, ...d.data() } as IncomingOffer))
// //         );
// //       },
// //       () => {
// //         const q2 = query(
// //           collection(db, "offers"),
// //           where("captainId", "==", captainId),
// //           where("status", "==", "PENDING"),
// //           where("service", "==", "JURENTALS"),
// //           limit(8)
// //         );

// //         return onSnapshot(q2, (snap2) => {
// //           setOffers(
// //             snap2.docs.map((d) => ({ offerId: d.id, ...d.data() } as IncomingOffer))
// //           );
// //         });
// //       }
// //     );
// //   }, [captainId]);

// //   const respond = useCallback(
// //     async (offerId: string, action: "ACCEPT" | "REJECT") => {
// //       setLoadingId(offerId);
// //       try {
// //         const fn = httpsCallable(functions, "respondToOffer");
// //         await fn({ offerId, action });
// //         if (action === "ACCEPT") {
// //           router.push("/captain/rentals/active");
// //         }
// //       } catch (err: any) {
// //         alert(err?.message || "Action failed");
// //       } finally {
// //         setLoadingId(null);
// //       }
// //     },
// //     [router]
// //   );

// //   return (
// //     <CaptainShell
// //       service="rentals"
// //       activeNav="home"
// //       title="New Rental Bookings"
// //       subtitle={
// //         offers.length > 0
// //           ? `${offers.length} pending request(s)`
// //           : "Incoming offers"
// //       }
// //       showDutyToggle={false}
// //       onBack={() => router.push("/captain/rentals")}
// //     >
// //       <div className="space-y-4 px-3 pt-4 pb-6 sm:px-4 sm:pt-5">
// //         {offers.length === 0 && (
// //           <div className="rounded-2xl border border-orange-100 bg-white px-5 py-12 text-center shadow-sm sm:py-14">
// //             <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-3xl">
// //               🚗
// //             </div>

// //             <p className="text-base font-bold text-gray-900 sm:text-lg">
// //               No pending rental bookings
// //             </p>

// //             <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
// //               When a user books your rental vehicle, the booking request will
// //               appear here.
// //             </p>

// //             <button
// //               type="button"
// //               onClick={() => router.push("/captain/rentals")}
// //               className="mt-6 rounded-xl bg-[#F47B20] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98]"
// //             >
// //               ← Back to Home
// //             </button>
// //           </div>
// //         )}

// //         {offers.map((offer) => {
// //           const expiresIn = offer.expiresAt
// //             ? Math.max(
// //                 0,
// //                 Math.floor((offer.expiresAt.seconds * 1000 - now) / 1000)
// //               )
// //             : null;

// //           return (
// //             <div
// //               key={offer.offerId}
// //               className="space-y-4 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
// //             >
// //               <div className="flex flex-wrap items-start justify-between gap-3">
// //                 <div className="min-w-0 flex-1">
// //                   <p className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
// //                     {formatPaise(offer.totalPaise)}
// //                   </p>

// //                   <p className="mt-1 break-words text-sm font-medium text-gray-600">
// //                     {offer.vehicleModel || "Vehicle"}{" "}
// //                     <span className="text-gray-300">•</span>{" "}
// //                     {offer.packageLabel || "Package"}
// //                   </p>
// //                 </div>

// //                 {expiresIn !== null && (
// //                   <span
// //                     className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${
// //                       expiresIn < 10
// //                         ? "bg-red-50 text-red-700 ring-1 ring-red-100"
// //                         : "bg-orange-50 text-[#D96510] ring-1 ring-orange-100"
// //                     }`}
// //                   >
// //                     {Math.ceil(expiresIn)}s left
// //                   </span>
// //                 )}
// //               </div>

// //               <div className="rounded-xl bg-[#FFFAF6] p-3">
// //                 <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-gray-400">
// //                   Pickup / Handover Location
// //                 </p>

// //                 <p className="flex items-start gap-2 text-sm leading-5 text-gray-700">
// //                   <span className="shrink-0 text-base">📍</span>
// //                   <span className="break-words">
// //                     {offer.pickup?.address || "Pickup / Handover Hub"}
// //                   </span>
// //                 </p>
// //               </div>

// //               <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:gap-3">
// //                 <button
// //                   onClick={() => respond(offer.offerId, "REJECT")}
// //                   disabled={!!loadingId}
// //                   className="flex-1 rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
// //                 >
// //                   Reject
// //                 </button>

// //                 <button
// //                   onClick={() => respond(offer.offerId, "ACCEPT")}
// //                   disabled={!!loadingId}
// //                   className="flex-1 rounded-xl bg-[#F47B20] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
// //                 >
// //                   {loadingId === offer.offerId
// //                     ? "Processing..."
// //                     : "Accept Booking"}
// //                 </button>
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>
// //     </CaptainShell>
// //   );
// // }
















// "use client";

// import { useEffect, useState, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import {
//   collection,
//   doc,
//   getDoc,
//   query,
//   updateDoc,
//   where,
//   onSnapshot,
//   orderBy,
//   limit,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { formatPaise } from "@/utils/currency";
// import { CaptainShell } from "@/components/captain/CaptainShell";

// interface IncomingOffer {
//   offerId: string;
//   orderId: string;
//   totalPaise: number;
//   pickup?: { address?: string };
//   packageLabel?: string;
//   vehicleModel?: string;
//   expiresAt?: { seconds: number };
//   status: string;
// }

// export default function RentalsIncomingPage() {
//   const router = useRouter();
//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [offers, setOffers] = useState<IncomingOffer[]>([]);
//   const [loadingId, setLoadingId] = useState<string | null>(null);
//   const [now, setNow] = useState(Date.now());

//   useEffect(() => {
//     return subscribeCaptainId(setCaptainId);
//   }, []);

//   useEffect(() => {
//     const t = setInterval(() => setNow(Date.now()), 1000);
//     return () => clearInterval(t);
//   }, []);

//   useEffect(() => {
//     if (!captainId) return;

//     const q = query(
//       collection(db, "orders"),
//       where("captainId", "==", captainId),
//       where("status", "==", "REQUESTED"),
//       where("service", "==", "JURENTALS"),
//       orderBy("createdAt", "desc"),
//       limit(8)
//     );

//     return onSnapshot(
//       q,
//       (snap) => {
//         setOffers(
//           snap.docs.map(
//             (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
//           )
//         );
//       },
//       () => {
//         const q2 = query(
//           collection(db, "orders"),
//           where("captainId", "==", captainId),
//           where("status", "==", "REQUESTED"),
//           where("service", "==", "JURENTALS"),
//           limit(8)
//         );

//         return onSnapshot(q2, (snap2) => {
//           setOffers(
//             snap2.docs.map(
//               (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
//             )
//           );
//         });
//       }
//     );
//   }, [captainId]);

//   const respond = useCallback(
//     async (offerId: string, action: "ACCEPT" | "REJECT") => {
//       setLoadingId(offerId);

//       try {
//         const ref = doc(db, "orders", offerId);
//         const snap = await getDoc(ref);
//         const selfDrive = snap.data()?.rental?.mode === "SELF_DRIVE";

//         await updateDoc(ref, {
//           status:
//             action === "REJECT"
//               ? "REJECTED"
//               : selfDrive
//                 ? "VEHICLE_RESERVED"
//                 : "ASSIGNED",
//         });

//         if (action === "ACCEPT" && captainId) {
//           await updateDoc(doc(db, "captains", captainId), {
//             activeOrderId: offerId,
//           });
//           router.push("/captain/rentals/active");
//         }
//       } catch (err: any) {
//         alert(err?.message || "Action failed");
//       } finally {
//         setLoadingId(null);
//       }
//     },
//     [router, captainId]
//   );

//   return (
//     <CaptainShell
//       service="rentals"
//       activeNav="home"
//       title="New Rental Bookings"
//       subtitle={
//         offers.length > 0
//           ? `${offers.length} pending request(s)`
//           : "Incoming offers"
//       }
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/rentals")}
//     >
//       <div className="min-h-[calc(100vh-180px)] bg-[#FFFAF6] px-3 pb-10 pt-5 sm:px-5 lg:px-7">
//         <div className="mx-auto max-w-[1580px] space-y-6">

//           {/* Page information */}
//           <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
//             <div className="absolute bottom-0 left-0 h-1.5 w-32 rounded-r-full bg-[#F47B20]" />

//             <div className="relative flex flex-wrap items-center justify-between gap-4">
//               <div>
//                 <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
//                   <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                   <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
//                     JU Rentals
//                   </span>
//                 </div>

//                 <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
//                   Incoming Rental Bookings
//                 </h2>

//                 <p className="mt-2 text-sm text-blue-100">
//                   Review booking requests and respond before they expire.
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-2xl">
//                 🚘
//               </div>
//             </div>
//           </section>

//           {/* Booking summary */}
//           <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white px-5 py-4 shadow-sm">
//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
//                 📋
//               </div>

//               <div>
//                 <h3 className="text-sm font-bold text-[#142B49]">
//                   Booking requests
//                 </h3>
//                 <p className="mt-0.5 text-xs text-gray-500">
//                   Rental offers waiting for your response
//                 </p>
//               </div>
//             </div>

//             <span className="rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-bold text-[#D96510]">
//               {offers.length} pending
//             </span>
//           </div>

//           {/* Empty state */}
//           {offers.length === 0 && (
//             <div className="rounded-3xl border border-dashed border-orange-200 bg-white px-5 py-14 text-center shadow-sm sm:py-20">
//               <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF0E3] text-4xl">
//                 🚗
//               </div>

//               <h3 className="text-lg font-bold text-[#142B49] sm:text-xl">
//                 No pending rental bookings
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
//                 When a user books your rental vehicle, the booking request
//                 will appear here. You can review the details and respond
//                 from this page.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => router.push("/captain/rentals")}
//                 className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98]"
//               >
//                 <span>←</span>
//                 Back to Home
//               </button>
//             </div>
//           )}

//           {/* Incoming booking cards */}
//           {offers.length > 0 && (
//             <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
//               {offers.map((offer) => {
//                 const expiresIn = offer.expiresAt
//                   ? Math.max(
//                       0,
//                       Math.floor(
//                         (offer.expiresAt.seconds * 1000 - now) / 1000
//                       )
//                     )
//                   : null;

//                 return (
//                   <article
//                     key={offer.offerId}
//                     className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//                   >
//                     {/* Card header */}
//                     <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl">
//                           🚘
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
//                             Rental booking
//                           </p>
//                           <p className="mt-1 truncate text-sm font-bold text-[#142B49]">
//                             {offer.vehicleModel || "Vehicle"}
//                           </p>
//                         </div>
//                       </div>

//                       {expiresIn !== null && (
//                         <span
//                           className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${
//                             expiresIn < 10
//                               ? "bg-red-50 text-red-700 ring-1 ring-red-100"
//                               : "bg-orange-50 text-[#D96510] ring-1 ring-orange-100"
//                           }`}
//                         >
//                           <span>⏱</span>
//                           {Math.ceil(expiresIn)}s left
//                         </span>
//                       )}
//                     </div>

//                     <div className="space-y-5 p-5 sm:p-6">

//                       {/* Amount */}
//                       <div className="rounded-2xl border border-orange-100 bg-gradient-to-r from-[#FFF3E8] to-[#FFFAF6] p-4">
//                         <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
//                           Booking amount
//                         </p>

//                         <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
//                           <p className="text-2xl font-bold tracking-tight text-[#D96510] sm:text-3xl">
//                             {formatPaise(offer.totalPaise)}
//                           </p>

//                           <span className="rounded-lg bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#142B49]">
//                             {offer.packageLabel || "Package"}
//                           </span>
//                         </div>
//                       </div>

//                       {/* Vehicle and package details */}
//                       <div>
//                         <div className="mb-3 flex items-center gap-2">
//                           <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
//                           <h3 className="text-sm font-bold text-[#142B49]">
//                             Booking details
//                           </h3>
//                         </div>

//                         <div className="grid grid-cols-2 gap-3">
//                           <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
//                             <p className="text-[11px] font-semibold text-gray-400">
//                               Vehicle
//                             </p>
//                             <p className="mt-1 break-words text-sm font-semibold text-gray-800">
//                               {offer.vehicleModel || "Vehicle"}
//                             </p>
//                           </div>

//                           <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
//                             <p className="text-[11px] font-semibold text-gray-400">
//                               Package
//                             </p>
//                             <p className="mt-1 break-words text-sm font-semibold text-gray-800">
//                               {offer.packageLabel || "Package"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Pickup location */}
//                       <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                         <div className="mb-2 flex items-center gap-2">
//                           <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-base">
//                             📍
//                           </span>
//                           <p className="text-xs font-bold uppercase tracking-wide text-[#142B49]">
//                             Pickup / Handover Location
//                           </p>
//                         </div>

//                         <p className="break-words pl-10 text-sm leading-6 text-gray-600">
//                           {offer.pickup?.address || "Pickup / Handover Hub"}
//                         </p>
//                       </div>

//                       {/* Action buttons */}
//                       <div className="flex flex-col gap-3 border-t border-[#F0E5DC] pt-4 sm:flex-row">
//                         <button
//                           type="button"
//                           onClick={() => respond(offer.offerId, "REJECT")}
//                           disabled={!!loadingId}
//                           className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
//                         >
//                           <span>✕</span>
//                           Reject
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => respond(offer.offerId, "ACCEPT")}
//                           disabled={!!loadingId}
//                           className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F47B20] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
//                         >
//                           <span>✓</span>
//                           {loadingId === offer.offerId
//                             ? "Processing..."
//                             : "Accept Booking"}
//                         </button>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>
//     </CaptainShell>
//   );
// }























"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  doc,
  getDoc,
  query,
  updateDoc,
  where,
  onSnapshot,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { formatPaise } from "@/utils/currency";
import { CaptainShell } from "@/components/captain/CaptainShell";
import { useLanguage } from "@/i18n/LanguageContext";

interface IncomingOffer {
  offerId: string;
  orderId: string;
  totalPaise: number;
  pickup?: { address?: string };
  packageLabel?: string;
  vehicleModel?: string;
  expiresAt?: { seconds: number };
  status: string;
}

export default function RentalsIncomingPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [offers, setOffers] = useState<IncomingOffer[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    return subscribeCaptainId(setCaptainId);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!captainId) return;

    const q = query(
      collection(db, "orders"),
      where("captainId", "==", captainId),
      where("status", "==", "REQUESTED"),
      where("service", "==", "JURENTALS"),
      orderBy("createdAt", "desc"),
      limit(8)
    );

    return onSnapshot(
      q,
      (snap) => {
        setOffers(
          snap.docs.map(
            (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
          )
        );
      },
      () => {
        const q2 = query(
          collection(db, "orders"),
          where("captainId", "==", captainId),
          where("status", "==", "REQUESTED"),
          where("service", "==", "JURENTALS"),
          limit(8)
        );

        return onSnapshot(q2, (snap2) => {
          setOffers(
            snap2.docs.map(
              (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
            )
          );
        });
      }
    );
  }, [captainId]);

  const respond = useCallback(
    async (offerId: string, action: "ACCEPT" | "REJECT") => {
      setLoadingId(offerId);

      try {
        const ref = doc(db, "orders", offerId);
        const snap = await getDoc(ref);
        const selfDrive = snap.data()?.rental?.mode === "SELF_DRIVE";

        await updateDoc(ref, {
          status:
            action === "REJECT"
              ? "REJECTED"
              : selfDrive
                ? "VEHICLE_RESERVED"
                : "ASSIGNED",
        });

        if (action === "ACCEPT" && captainId) {
          await updateDoc(doc(db, "captains", captainId), {
            activeOrderId: offerId,
          });
          router.push("/captain/rentals/active");
        }
      } catch (err: any) {
        alert(err?.message || t("rentalsIncomingActionFailed"));
      } finally {
        setLoadingId(null);
      }
    },
    [router, captainId, t]
  );

  return (
    <CaptainShell
      service="rentals"
      activeNav="home"
      title={t("rentalsIncomingPageTitle")}
      subtitle={
        offers.length > 0
          ? t("rentalsIncomingPendingRequests").replace(
              "{count}",
              String(offers.length)
            )
          : t("rentalsIncomingOffers")
      }
      showDutyToggle={false}
      onBack={() => router.push("/captain/rentals")}
    >
      <div className="min-h-[calc(100vh-180px)] bg-[#FFFAF6] px-3 pb-10 pt-5 sm:px-5 lg:px-7">
        <div className="mx-auto max-w-[1580px] space-y-6">
          {/* Page information */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
            <div className="absolute bottom-0 left-0 h-1.5 w-32 rounded-r-full bg-[#F47B20]" />

            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                    JU Rentals
                  </span>
                </div>

                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  {t("rentalsIncomingHeroTitle")}
                </h2>

                <p className="mt-2 text-sm text-blue-100">
                  {t("rentalsIncomingHeroDescription")}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-2xl">
                🚘
              </div>
            </div>
          </section>

          {/* Booking summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white px-5 py-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                📋
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142B49]">
                  {t("rentalsIncomingBookingRequests")}
                </h3>
                <p className="mt-0.5 text-xs text-gray-500">
                  {t("rentalsIncomingWaitingForResponse")}
                </p>
              </div>
            </div>

            <span className="rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-bold text-[#D96510]">
              {t("rentalsIncomingPendingCount").replace(
                "{count}",
                String(offers.length)
              )}
            </span>
          </div>

          {/* Empty state */}
          {offers.length === 0 && (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white px-5 py-14 text-center shadow-sm sm:py-20">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF0E3] text-4xl">
                🚗
              </div>

              <h3 className="text-lg font-bold text-[#142B49] sm:text-xl">
                {t("rentalsIncomingNoBookings")}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                {t("rentalsIncomingNoBookingsDescription")}
              </p>

              <button
                type="button"
                onClick={() => router.push("/captain/rentals")}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98]"
              >
                <span>←</span>
                {t("rentalsIncomingBackHome")}
              </button>
            </div>
          )}

          {/* Incoming booking cards */}
          {offers.length > 0 && (
            <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
              {offers.map((offer) => {
                const expiresIn = offer.expiresAt
                  ? Math.max(
                      0,
                      Math.floor(
                        (offer.expiresAt.seconds * 1000 - now) / 1000
                      )
                    )
                  : null;

                return (
                  <article
                    key={offer.offerId}
                    className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
                  >
                    {/* Card header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                          🚘
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                            {t("rentalsIncomingBookingLabel")}
                          </p>
                          <p className="mt-1 truncate text-sm font-bold text-[#142B49]">
                            {offer.vehicleModel || t("rentalsIncomingVehicle")}
                          </p>
                        </div>
                      </div>

                      {expiresIn !== null && (
                        <span
                          className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${
                            expiresIn < 10
                              ? "bg-red-50 text-red-700 ring-1 ring-red-100"
                              : "bg-orange-50 text-[#D96510] ring-1 ring-orange-100"
                          }`}
                        >
                          <span>⏱</span>
                          {t("rentalsIncomingSecondsLeft").replace(
                            "{count}",
                            String(Math.ceil(expiresIn))
                          )}
                        </span>
                      )}
                    </div>

                    <div className="space-y-5 p-5 sm:p-6">
                      {/* Amount */}
                      <div className="rounded-2xl border border-orange-100 bg-gradient-to-r from-[#FFF3E8] to-[#FFFAF6] p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                          {t("rentalsIncomingBookingAmount")}
                        </p>

                        <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                          <p className="text-2xl font-bold tracking-tight text-[#D96510] sm:text-3xl">
                            {formatPaise(offer.totalPaise)}
                          </p>

                          <span className="rounded-lg bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#142B49]">
                            {offer.packageLabel || t("rentalsIncomingPackage")}
                          </span>
                        </div>
                      </div>

                      {/* Vehicle and package details */}
                      <div>
                        <div className="mb-3 flex items-center gap-2">
                          <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
                          <h3 className="text-sm font-bold text-[#142B49]">
                            {t("rentalsIncomingBookingDetails")}
                          </h3>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
                            <p className="text-[11px] font-semibold text-gray-400">
                              {t("rentalsIncomingVehicle")}
                            </p>
                            <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                              {offer.vehicleModel || t("rentalsIncomingVehicle")}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
                            <p className="text-[11px] font-semibold text-gray-400">
                              {t("rentalsIncomingPackage")}
                            </p>
                            <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                              {offer.packageLabel || t("rentalsIncomingPackage")}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Pickup location */}
                      <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-base">
                            📍
                          </span>
                          <p className="text-xs font-bold uppercase tracking-wide text-[#142B49]">
                            {t("rentalsIncomingPickupLocation")}
                          </p>
                        </div>

                        <p className="break-words pl-10 text-sm leading-6 text-gray-600">
                          {offer.pickup?.address ||
                            t("rentalsIncomingPickupHub")}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-col gap-3 border-t border-[#F0E5DC] pt-4 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => respond(offer.offerId, "REJECT")}
                          disabled={!!loadingId}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <span>✕</span>
                          {t("rentalsIncomingReject")}
                        </button>

                        <button
                          type="button"
                          onClick={() => respond(offer.offerId, "ACCEPT")}
                          disabled={!!loadingId}
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F47B20] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <span>✓</span>
                          {loadingId === offer.offerId
                            ? t("rentalsIncomingProcessing")
                            : t("rentalsIncomingAcceptBooking")}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </CaptainShell>
  );
}
