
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
// // import { functions } from "@/lib/firebase";
// // import { db, app } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { formatPaise } from "@/utils/currency";
// // import { CaptainShell } from "@/components/captain/CaptainShell";

// // interface IncomingOffer {
// //   offerId: string;
// //   orderId: string;
// //   totalPaise: number;
// //   pickup?: { address?: string };
// //   drop?: { address?: string };
// //   vehicleType?: string;
// //   expiresAt?: { seconds: number };
// //   status: string;
// // }

// // export default function PackersIncomingPage() {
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
// //       collection(db, "offers"), where("captainId", "==", captainId),
// //       where("status", "==", "PENDING"),
// //       where("service", "==", "JUPACKERS"),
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
// //           collection(db, "offers"), where("captainId", "==", captainId),
// //           where("status", "==", "PENDING"),
// //           where("service", "==", "JUPACKERS"),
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
// //           router.push("/captain/packers/active");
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
// //       service="packers"
// //       activeNav="home"
// //       title="New Shifting Jobs"
// //       subtitle={offers.length > 0 ? `${offers.length} pending request(s)` : "Incoming offers"}
// //       showDutyToggle={false}
// //       onBack={() => router.push("/captain/packers")}
// //     >
// //       <div className="min-h-screen space-y-5 bg-[#FFFAF6] px-4 pb-28 pt-5 sm:px-6">

// //         {/* Page Heading */}
// //         <div className="flex items-center justify-between gap-3">
// //           <div>
// //             <p className="text-xs font-bold uppercase tracking-wider text-[#F47B20]">
// //               PACKERS & MOVERS
// //             </p>
// //             <h2 className="mt-1 text-xl font-extrabold text-[#242424] sm:text-2xl">
// //               Incoming Jobs
// //             </h2>
// //             <p className="mt-1 text-sm text-gray-500">
// //               Review and respond to shifting requests.
// //             </p>
// //           </div>

// //           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
// //             📦
// //           </div>
// //         </div>

// //         {/* Pending Jobs Summary */}
// //         <div className="rounded-2xl bg-gradient-to-r from-[#F47B20] to-[#D96510] p-5 text-white shadow-sm">
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <p className="text-sm font-medium text-orange-50">
// //                 Pending Requests
// //               </p>
// //               <p className="mt-1 text-3xl font-extrabold">
// //                 {offers.length.toString().padStart(2, "0")}
// //               </p>
// //               <p className="mt-1 text-xs text-orange-50">
// //                 Jobs waiting for your response
// //               </p>
// //             </div>
// //             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
// //               🚚
// //             </div>
// //           </div>
// //         </div>

// //         {/* Empty State */}
// //         {offers.length === 0 && (
// //           <div className="rounded-3xl border border-orange-100 bg-white px-6 py-12 text-center shadow-sm">
// //             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-4xl">
// //               📭
// //             </div>

// //             <h3 className="mt-5 text-lg font-bold text-[#242424]">
// //               No pending shifting jobs
// //             </h3>

// //             <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
// //               When a shifting job matches your truck and working area, it will
// //               appear here.
// //             </p>

// //             <button
// //               type="button"
// //               onClick={() => router.push("/captain/packers")}
// //               className="mt-6 rounded-xl bg-[#F47B20] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98]"
// //             >
// //               Back to Dashboard
// //             </button>
// //           </div>
// //         )}

// //         {/* Incoming Job Cards */}
// //         {offers.map((offer) => {
// //           const expiresIn = offer.expiresAt
// //             ? Math.max(0, Math.floor((offer.expiresAt.seconds * 1000 - now) / 1000))
// //             : null;

// //           return (
// //             <div
// //               key={offer.offerId}
// //               className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm"
// //             >
// //               {/* Card Header */}
// //               <div className="flex items-start justify-between gap-3 border-b border-orange-50 px-5 py-4">
// //                 <div>
// //                   <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
// //                     Estimated Job Amount
// //                   </p>
// //                   <p className="mt-1 text-2xl font-extrabold text-[#242424]">
// //                     {formatPaise(offer.totalPaise)}
// //                   </p>
// //                   <p className="mt-1 text-sm font-medium text-gray-500">
// //                     {offer.vehicleType || "Packers & Movers Truck"}
// //                   </p>
// //                 </div>

// //                 {expiresIn !== null && (
// //                   <div
// //                     className={`shrink-0 rounded-xl px-3 py-2 text-center ${
// //                       expiresIn < 10
// //                         ? "bg-red-50 text-red-600"
// //                         : "bg-orange-50 text-[#D96510]"
// //                     }`}
// //                   >
// //                     <p className="text-[10px] font-bold uppercase tracking-wide">
// //                       Expires in
// //                     </p>
// //                     <p className="text-lg font-extrabold">
// //                       {Math.ceil(expiresIn)}s
// //                     </p>
// //                   </div>
// //                 )}
// //               </div>

// //               {/* Pickup and Drop Details */}
// //               <div className="space-y-4 px-5 py-5">
// //                 <div className="flex gap-3">
// //                   <div className="flex flex-col items-center">
// //                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-lg">
// //                       📍
// //                     </div>
// //                     <div className="my-1 h-7 border-l-2 border-dashed border-gray-200" />
// //                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-50 text-lg">
// //                       🏠
// //                     </div>
// //                   </div>

// //                   <div className="min-w-0 flex-1 space-y-5">
// //                     <div>
// //                       <p className="text-xs font-bold uppercase tracking-wide text-green-700">
// //                         Pickup Location
// //                       </p>
// //                       <p className="mt-1 break-words text-sm font-medium leading-5 text-[#242424]">
// //                         {offer.pickup?.address || "Pickup address"}
// //                       </p>
// //                     </div>

// //                     <div>
// //                       <p className="text-xs font-bold uppercase tracking-wide text-[#D96510]">
// //                         Drop Location
// //                       </p>
// //                       <p className="mt-1 break-words text-sm font-medium leading-5 text-[#242424]">
// //                         {offer.drop?.address || "Drop address"}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 </div>

// //                 {/* Action Buttons */}
// //                 <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
// //                   <button
// //                     onClick={() => respond(offer.offerId, "REJECT")}
// //                     disabled={!!loadingId}
// //                     className="rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-bold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
// //                   >
// //                     Reject
// //                   </button>

// //                   <button
// //                     onClick={() => respond(offer.offerId, "ACCEPT")}
// //                     disabled={!!loadingId}
// //                     className="rounded-xl bg-[#F47B20] px-3 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
// //                   >
// //                     {loadingId === offer.offerId ? "Please wait..." : "Accept Job"}
// //                   </button>
// //                 </div>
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
//   drop?: { address?: string };
//   vehicleType?: string;
//   expiresAt?: { seconds: number };
//   status: string;
// }

// export default function PackersIncomingPage() {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [offers, setOffers] = useState<IncomingOffer[]>([]);
//   const [loadingId, setLoadingId] = useState<string | null>(null);
//   const [now, setNow] = useState(Date.now());

//   useEffect(() => {
//     return subscribeCaptainId(setCaptainId);
//   }, []);

//   // Live countdown
//   useEffect(() => {
//     const t = setInterval(() => setNow(Date.now()), 1000);
//     return () => clearInterval(t);
//   }, []);

//   // Incoming jobs listener
//   useEffect(() => {
//     if (!captainId) return;

//     const q = query(
//       collection(db, "orders"),
//       where("captainId", "==", captainId),
//       where("status", "==", "REQUESTED"),
//       where("service", "==", "JUPACKERS"),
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
//           where("service", "==", "JUPACKERS"),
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

//   // Accept or reject job
//   const respond = useCallback(
//     async (offerId: string, action: "ACCEPT" | "REJECT") => {
//       setLoadingId(offerId);

//       try {
//         await updateDoc(doc(db, "orders", offerId), {
//           status: action === "REJECT" ? "REJECTED" : "ASSIGNED",
//         });

//         if (action === "ACCEPT" && captainId) {
//           await updateDoc(doc(db, "captains", captainId), {
//             activeOrderId: offerId,
//           });

//           router.push("/captain/packers/active");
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
//       service="packers"
//       activeNav="home"
//       title="New Shifting Jobs"
//       subtitle={
//         offers.length > 0
//           ? `${offers.length} pending request(s)`
//           : "Incoming offers"
//       }
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/packers")}
//     >
//       <main className="box-border min-h-screen w-full min-w-0 bg-[#FFFAF6]">
//         <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 sm:px-4">

//           {/* PAGE HERO */}
//           <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-md sm:p-7 lg:p-8">
//             <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
//             <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

//             <div className="relative flex items-center justify-between gap-5">
//               <div className="min-w-0">
//                 <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
//                   JU Captain · Packers & Movers
//                 </p>

//                 <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
//                   Incoming Shifting Jobs
//                 </h1>

//                 <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
//                   Review pickup and drop details, check the job amount and respond to incoming requests.
//                 </p>
//               </div>

//               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-4xl">
//                 📦
//               </div>
//             </div>

//             <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
//           </section>

//           {/* SUMMARY */}
//           <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
//                   Pending Requests
//                 </p>

//                 <p className="mt-2 text-3xl font-black text-[#142B49]">
//                   {offers.length.toString().padStart(2, "0")}
//                 </p>

//                 <p className="mt-1 text-xs text-[#888888]">
//                   Jobs waiting for your response
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-3xl">
//                 📥
//               </div>
//             </div>

//             <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
//                   Job Requests
//                 </p>

//                 <p className="mt-2 text-lg font-black text-[#142B49]">
//                   Live Updates
//                 </p>

//                 <p className="mt-1 text-xs text-[#888888]">
//                   Incoming requests update automatically
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">
//                 <span className="h-3 w-3 rounded-full bg-emerald-500" />
//               </div>
//             </div>
//           </section>

//           {/* SECTION HEADING */}
//           <section>
//             <div className="flex flex-wrap items-end justify-between gap-3">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
//                   Job Requests
//                 </p>

//                 <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                   Available Shifting Jobs
//                 </h2>

//                 <p className="mt-1 text-sm text-[#888888]">
//                   Review each request before accepting.
//                 </p>
//               </div>

//               <span className="rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
//                 {offers.length} Requests
//               </span>
//             </div>
//           </section>

//           {/* EMPTY STATE */}
//           {offers.length === 0 && (
//             <section className="rounded-3xl border border-[#F0E5DC] bg-white px-6 py-12 text-center shadow-sm sm:py-16">
//               <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2E7] text-4xl">
//                 📭
//               </div>

//               <h3 className="mt-5 text-lg font-black text-[#142B49]">
//                 No pending shifting jobs
//               </h3>

//               <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#888888]">
//                 When a shifting job matches your truck and working area, it will appear here.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => router.push("/captain/packers")}
//                 className="mt-6 rounded-xl bg-[#F47B20] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98]"
//               >
//                 Back to Dashboard
//               </button>
//             </section>
//           )}

//           {/* INCOMING JOB CARDS */}
//           {offers.length > 0 && (
//             <section className="grid w-full min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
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
//                     className="min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md"
//                   >
//                     {/* CARD HEADER */}
//                     <div className="flex items-start justify-between gap-3 border-b border-[#F0E5DC] bg-[#FFF9F4] p-5 sm:p-6">
//                       <div className="min-w-0">
//                         <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#888888]">
//                           Estimated Job Amount
//                         </p>

//                         <p className="mt-2 break-words text-2xl font-black text-[#142B49]">
//                           {formatPaise(offer.totalPaise)}
//                         </p>

//                         <p className="mt-1 text-sm font-medium text-[#777777]">
//                           {offer.vehicleType || "Packers & Movers Truck"}
//                         </p>
//                       </div>

//                       {expiresIn !== null && (
//                         <div
//                           className={`shrink-0 rounded-2xl px-3 py-2 text-center ${
//                             expiresIn < 10
//                               ? "bg-red-50 text-red-600"
//                               : "bg-[#FFF0E4] text-[#D96510]"
//                           }`}
//                         >
//                           <p className="text-[10px] font-bold uppercase tracking-wide">
//                             Expires in
//                           </p>

//                           <p className="text-lg font-extrabold tabular-nums">
//                             {Math.ceil(expiresIn)}s
//                           </p>
//                         </div>
//                       )}
//                     </div>

//                     {/* PICKUP AND DROP */}
//                     <div className="space-y-5 p-5 sm:p-6">
//                       <div className="flex gap-4">
//                         <div className="flex shrink-0 flex-col items-center">
//                           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
//                             📍
//                           </div>

//                           <div className="my-1 h-8 border-l-2 border-dashed border-[#E8DCCF]" />

//                           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
//                             🏠
//                           </div>
//                         </div>

//                         <div className="min-w-0 flex-1 space-y-5">
//                           <div>
//                             <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
//                               Pickup Location
//                             </p>

//                             <p className="mt-1 break-words text-sm font-semibold leading-6 text-[#292524]">
//                               {offer.pickup?.address || "Pickup address"}
//                             </p>
//                           </div>

//                           <div>
//                             <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
//                               Drop Location
//                             </p>

//                             <p className="mt-1 break-words text-sm font-semibold leading-6 text-[#292524]">
//                               {offer.drop?.address || "Drop address"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>

//                       {/* ACTION BUTTONS */}
//                       <div className="grid grid-cols-2 gap-3 border-t border-[#F0E5DC] pt-5">
//                         <button
//                           type="button"
//                           onClick={() => respond(offer.offerId, "REJECT")}
//                           disabled={!!loadingId}
//                           className="rounded-xl border border-[#E8DDD3] bg-white px-3 py-3.5 text-sm font-bold text-[#666666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
//                         >
//                           Reject
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => respond(offer.offerId, "ACCEPT")}
//                           disabled={!!loadingId}
//                           className="rounded-xl bg-[#F47B20] px-3 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
//                         >
//                           {loadingId === offer.offerId
//                             ? "Please wait..."
//                             : "Accept Job"}
//                         </button>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </section>
//           )}

//           <p className="pb-2 text-center text-[10px] font-medium text-[#AAAAAA]">
//             JU Captain · Packers & Movers
//           </p>
//         </div>
//       </main>
//     </CaptainShell>
//   );
// }





















"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  doc,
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
  drop?: { address?: string };
  vehicleType?: string;
  expiresAt?: { seconds: number };
  status: string;
}

export default function PackersIncomingPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [offers, setOffers] = useState<IncomingOffer[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    return subscribeCaptainId(setCaptainId);
  }, []);

  // Live countdown
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Incoming jobs listener
  useEffect(() => {
    if (!captainId) return;

    const q = query(
      collection(db, "orders"),
      where("captainId", "==", captainId),
      where("status", "==", "REQUESTED"),
      where("service", "==", "JUPACKERS"),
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
          where("service", "==", "JUPACKERS"),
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

  // Accept or reject job
  const respond = useCallback(
    async (offerId: string, action: "ACCEPT" | "REJECT") => {
      setLoadingId(offerId);

      try {
        await updateDoc(doc(db, "orders", offerId), {
          status: action === "REJECT" ? "REJECTED" : "ASSIGNED",
        });

        if (action === "ACCEPT" && captainId) {
          await updateDoc(doc(db, "captains", captainId), {
            activeOrderId: offerId,
          });

          router.push("/captain/packers/active");
        }
      } catch (err: any) {
        alert(err?.message || t("packersIncomingActionFailed"));
      } finally {
        setLoadingId(null);
      }
    },
    [router, captainId, t]
  );

  const requestSubtitle =
    offers.length > 0
      ? `${offers.length} ${t(
          offers.length === 1
            ? "packersIncomingPendingRequest"
            : "packersIncomingPendingRequests"
        )}`
      : t("packersIncomingOffers");

  return (
    <CaptainShell
      service="packers"
      activeNav="home"
      title={t("packersIncomingPageTitle")}
      subtitle={requestSubtitle}
      showDutyToggle={false}
      onBack={() => router.push("/captain/packers")}
    >
      <main className="box-border min-h-screen w-full min-w-0 bg-[#FFFAF6]">
        <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 sm:px-4">

          {/* PAGE HERO */}
          <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-md sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

            <div className="relative flex items-center justify-between gap-5">
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
                  JU Captain · {t("packersCatalogServiceName")}
                </p>

                <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  {t("packersIncomingHeroTitle")}
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                  {t("packersIncomingHeroDescription")}
                </p>
              </div>

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-4xl">
                📦
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
          </section>

          {/* SUMMARY */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                  {t("packersIncomingPendingRequests")}
                </p>

                <p className="mt-2 text-3xl font-black text-[#142B49]">
                  {offers.length.toString().padStart(2, "0")}
                </p>

                <p className="mt-1 text-xs text-[#888888]">
                  {t("packersIncomingWaitingForResponse")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-3xl">
                📥
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                  {t("packersIncomingJobRequests")}
                </p>

                <p className="mt-2 text-lg font-black text-[#142B49]">
                  {t("packersIncomingLiveUpdates")}
                </p>

                <p className="mt-1 text-xs text-[#888888]">
                  {t("packersIncomingAutoUpdateDescription")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
              </div>
            </div>
          </section>

          {/* SECTION HEADING */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                  {t("packersIncomingJobRequests")}
                </p>

                <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                  {t("packersIncomingAvailableJobs")}
                </h2>

                <p className="mt-1 text-sm text-[#888888]">
                  {t("packersIncomingReviewBeforeAccepting")}
                </p>
              </div>

              <span className="rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
                {offers.length} {t("packersIncomingRequests")}
              </span>
            </div>
          </section>

          {/* EMPTY STATE */}
          {offers.length === 0 && (
            <section className="rounded-3xl border border-[#F0E5DC] bg-white px-6 py-12 text-center shadow-sm sm:py-16">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2E7] text-4xl">
                📭
              </div>

              <h3 className="mt-5 text-lg font-black text-[#142B49]">
                {t("packersIncomingNoPendingJobs")}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#888888]">
                {t("packersIncomingNoJobsDescription")}
              </p>

              <button
                type="button"
                onClick={() => router.push("/captain/packers")}
                className="mt-6 rounded-xl bg-[#F47B20] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98]"
              >
                {t("packersIncomingBackToDashboard")}
              </button>
            </section>
          )}

          {/* INCOMING JOB CARDS */}
          {offers.length > 0 && (
            <section className="grid w-full min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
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
                    className="min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md"
                  >
                    {/* CARD HEADER */}
                    <div className="flex items-start justify-between gap-3 border-b border-[#F0E5DC] bg-[#FFF9F4] p-5 sm:p-6">
                      <div className="min-w-0">
                        <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#888888]">
                          {t("packersIncomingEstimatedJobAmount")}
                        </p>

                        <p className="mt-2 break-words text-2xl font-black text-[#142B49]">
                          {formatPaise(offer.totalPaise)}
                        </p>

                        <p className="mt-1 text-sm font-medium text-[#777777]">
                          {offer.vehicleType || t("packersIncomingDefaultVehicle")}
                        </p>
                      </div>

                      {expiresIn !== null && (
                        <div
                          className={`shrink-0 rounded-2xl px-3 py-2 text-center ${
                            expiresIn < 10
                              ? "bg-red-50 text-red-600"
                              : "bg-[#FFF0E4] text-[#D96510]"
                          }`}
                        >
                          <p className="text-[10px] font-bold uppercase tracking-wide">
                            {t("packersIncomingExpiresIn")}
                          </p>

                          <p className="text-lg font-extrabold tabular-nums">
                            {Math.ceil(expiresIn)}s
                          </p>
                        </div>
                      )}
                    </div>

                    {/* PICKUP AND DROP */}
                    <div className="space-y-5 p-5 sm:p-6">
                      <div className="flex gap-4">
                        <div className="flex shrink-0 flex-col items-center">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
                            📍
                          </div>

                          <div className="my-1 h-8 border-l-2 border-dashed border-[#E8DCCF]" />

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
                            🏠
                          </div>
                        </div>

                        <div className="min-w-0 flex-1 space-y-5">
                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                              {t("packersIncomingPickupLocation")}
                            </p>

                            <p className="mt-1 break-words text-sm font-semibold leading-6 text-[#292524]">
                              {offer.pickup?.address || t("packersIncomingPickupAddress")}
                            </p>
                          </div>

                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
                              {t("packersIncomingDropLocation")}
                            </p>

                            <p className="mt-1 break-words text-sm font-semibold leading-6 text-[#292524]">
                              {offer.drop?.address || t("packersIncomingDropAddress")}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="grid grid-cols-2 gap-3 border-t border-[#F0E5DC] pt-5">
                        <button
                          type="button"
                          onClick={() => respond(offer.offerId, "REJECT")}
                          disabled={!!loadingId}
                          className="rounded-xl border border-[#E8DDD3] bg-white px-3 py-3.5 text-sm font-bold text-[#666666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {t("packersIncomingReject")}
                        </button>

                        <button
                          type="button"
                          onClick={() => respond(offer.offerId, "ACCEPT")}
                          disabled={!!loadingId}
                          className="rounded-xl bg-[#F47B20] px-3 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {loadingId === offer.offerId
                            ? t("packersIncomingPleaseWait")
                            : t("packersIncomingAcceptJob")}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          )}

          <p className="pb-2 text-center text-[10px] font-medium text-[#AAAAAA]">
            JU Captain · {t("packersCatalogServiceName")}
          </p>
        </div>
      </main>
    </CaptainShell>
  );
}
