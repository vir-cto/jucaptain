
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
// //   drop?: { address?: string };
// //   packageLabel?: string;
// //   weightKg?: number;
// //   expiresAt?: { seconds: number };
// //   status: string;
// // }

// // export default function LogisticsIncomingPage() {
// //   const router = useRouter();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [offers, setOffers] = useState<IncomingOffer[]>([]);
// //   const [loadingId, setLoadingId] = useState<string | null>(null);
// //   const [now, setNow] = useState(Date.now());
// //   const [loadingOffers, setLoadingOffers] = useState(true);
// //   const [error, setError] = useState(false);

// //   // Captain authentication
// //   useEffect(() => {
// //     return subscribeCaptainId(setCaptainId);
// //   }, []);

// //   // Update countdown every second
// //   useEffect(() => {
// //     const t = setInterval(() => setNow(Date.now()), 1000);
// //     return () => clearInterval(t);
// //   }, []);

// //   // Listen to incoming logistics offers
// //   useEffect(() => {
// //     if (!captainId) {
// //       setOffers([]);
// //       setLoadingOffers(false);
// //       return;
// //     }

// //     setLoadingOffers(true);
// //     setError(false);

// //     const q = query(
// //       collection(db, "offers"),
// //       where("captainId", "==", captainId),
// //       where("status", "==", "PENDING"),
// //       where("service", "==", "JULOGISTICS"),
// //       orderBy("createdAt", "desc"),
// //       limit(8)
// //     );

// //     let fallbackUnsub: (() => void) | undefined;

// //     const unsub = onSnapshot(
// //       q,
// //       (snap) => {
// //         setOffers(
// //           snap.docs.map(
// //             (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
// //           )
// //         );
// //         setLoadingOffers(false);
// //         setError(false);
// //       },
// //       (err) => {
// //         console.warn("Incoming logistics offers listener:", err);

// //         const q2 = query(
// //           collection(db, "offers"),
// //           where("captainId", "==", captainId),
// //           where("status", "==", "PENDING"),
// //           where("service", "==", "JULOGISTICS"),
// //           limit(8)
// //         );

// //         fallbackUnsub = onSnapshot(
// //           q2,
// //           (snap2) => {
// //             setOffers(
// //               snap2.docs.map(
// //                 (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
// //               )
// //             );
// //             setLoadingOffers(false);
// //             setError(false);
// //           },
// //           (fallbackError) => {
// //             console.error("Fallback offers listener:", fallbackError);
// //             setOffers([]);
// //             setLoadingOffers(false);
// //             setError(true);
// //           }
// //         );
// //       }
// //     );

// //     return () => {
// //       unsub();
// //       fallbackUnsub?.();
// //     };
// //   }, [captainId]);

// //   // Accept or reject parcel offer
// //   const respond = useCallback(
// //     async (offerId: string, action: "ACCEPT" | "REJECT") => {
// //       setLoadingId(offerId);

// //       try {
// //         const fn = httpsCallable(functions, "respondToOffer");

// //         await fn({ offerId, action });

// //         if (action === "ACCEPT") {
// //           router.push("/captain/logistics/active");
// //         }
// //       } catch (err: unknown) {
// //         alert(err instanceof Error ? err.message : "Action failed");
// //       } finally {
// //         setLoadingId(null);
// //       }
// //     },
// //     [router]
// //   );

// //   const pendingCount = offers.length;

// //   return (
// //     <CaptainShell
// //       service="logistics"
// //       activeNav="home"
// //       title="New Parcel Orders"
// //       subtitle={
// //         pendingCount > 0
// //           ? `${pendingCount} pending request(s)`
// //           : "Incoming offers"
// //       }
// //       showDutyToggle={false}
// //       onBack={() => router.push("/captain/logistics")}
// //     >
// //       <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-5 sm:px-5">

// //         {/* HEADER */}
// //         <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/50">
// //           <div className="flex items-center justify-between gap-3">
// //             <div>
// //               <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
// //                 JU Logistics
// //               </p>

// //               <h1 className="mt-1 text-2xl font-black tracking-tight">
// //                 Incoming Parcels
// //               </h1>

// //               <p className="mt-2 max-w-sm text-sm leading-5 text-orange-50">
// //                 Review nearby shipment requests and accept the deliveries you can complete.
// //               </p>
// //             </div>

// //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl">
// //               📦
// //             </div>
// //           </div>

// //           <div className="mt-5 flex flex-wrap gap-2">
// //             <span className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-2 text-xs font-bold">
// //               <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
// //               Live Requests
// //             </span>

// //             <span className="rounded-full border border-white/20 bg-white/15 px-3 py-2 text-xs font-bold">
// //               {pendingCount} Pending
// //             </span>
// //           </div>
// //         </section>

// //         {/* SECTION HEADING */}
// //         <div className="flex items-center justify-between gap-2">
// //           <div>
// //             <h2 className="text-sm font-extrabold text-[#242424]">
// //               Available Parcel Requests
// //             </h2>

// //             <p className="mt-1 text-xs text-[#888]">
// //               Accept a request before its timer expires.
// //             </p>
// //           </div>

// //           <span className="rounded-full bg-[#FFF0E4] px-3 py-1.5 text-[10px] font-extrabold text-[#D96510]">
// //             {pendingCount} Orders
// //           </span>
// //         </div>

// //         {/* LOADING */}
// //         {loadingOffers && (
// //           <div className="flex flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-14">
// //             <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

// //             <p className="mt-3 text-xs font-semibold text-[#888]">
// //               Finding parcel requests...
// //             </p>
// //           </div>
// //         )}

// //         {/* ERROR */}
// //         {!loadingOffers && error && (
// //           <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
// //             <div className="flex items-start gap-3">
// //               <span className="text-xl">⚠️</span>

// //               <div>
// //                 <h3 className="text-sm font-extrabold text-red-700">
// //                   Unable to load requests
// //                 </h3>

// //                 <p className="mt-1 text-xs leading-5 text-red-600">
// //                   Please check your internet connection and try again.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         )}

// //         {/* EMPTY STATE */}
// //         {!loadingOffers && !error && offers.length === 0 && (
// //           <div className="rounded-3xl border border-[#F0E5DC] bg-white px-6 py-12 text-center shadow-sm">
// //             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2E7] text-4xl">
// //               📦
// //             </div>

// //             <h3 className="mt-5 text-lg font-extrabold text-[#242424]">
// //               No Pending Parcel Requests
// //             </h3>

// //             <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#888]">
// //               New merchant and customer shipments will appear here when available.
// //             </p>

// //             <button
// //               type="button"
// //               onClick={() => router.push("/captain/logistics")}
// //               className="mt-6 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3 text-xs font-extrabold text-white shadow-md shadow-orange-200"
// //             >
// //               ← Back to Dashboard
// //             </button>
// //           </div>
// //         )}

// //         {/* OFFER CARDS */}
// //         {!loadingOffers && !error && offers.length > 0 && (
// //           <div className="space-y-4">
// //             {offers.map((offer) => {
// //               const expiresIn = offer.expiresAt
// //                 ? Math.max(
// //                     0,
// //                     Math.floor(
// //                       (offer.expiresAt.seconds * 1000 - now) / 1000
// //                     )
// //                   )
// //                 : null;

// //               const isExpiring =
// //                 expiresIn !== null && expiresIn < 10;

// //               const isLoading = loadingId === offer.offerId;

// //               return (
// //                 <article
// //                   key={offer.offerId}
// //                   className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition hover:shadow-md"
// //                 >
// //                   {/* CARD HEADER */}
// //                   <div className="flex items-center justify-between gap-3 border-b border-[#F5EDE7] px-4 py-3">
// //                     <div className="flex items-center gap-2">
// //                       <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
// //                         📦
// //                       </span>

// //                       <div>
// //                         <p className="text-xs font-extrabold text-[#242424]">
// //                           Parcel Delivery
// //                         </p>

// //                         <p className="text-[10px] font-medium text-[#AAA]">
// //                           New shipment request
// //                         </p>
// //                       </div>
// //                     </div>

// //                     {expiresIn !== null && (
// //                       <span
// //                         className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${
// //                           isExpiring
// //                             ? "animate-pulse bg-red-50 text-red-700"
// //                             : "bg-[#FFF0E4] text-[#D96510]"
// //                         }`}
// //                       >
// //                         ⏱ {expiresIn}s
// //                       </span>
// //                     )}
// //                   </div>

// //                   <div className="p-4">

// //                     {/* PRICE AND PACKAGE */}
// //                     <div className="flex items-center justify-between gap-3">
// //                       <div>
// //                         <p className="text-[10px] font-bold uppercase tracking-wider text-[#AAA]">
// //                           Delivery Amount
// //                         </p>

// //                         <p className="mt-1 text-2xl font-black tracking-tight text-[#242424]">
// //                           {formatPaise(offer.totalPaise)}
// //                         </p>
// //                       </div>

// //                       <div className="rounded-2xl bg-[#FFF5ED] px-4 py-3 text-right">
// //                         <p className="text-sm font-extrabold text-[#D96510]">
// //                           {offer.packageLabel || "Standard Parcel"}
// //                         </p>

// //                         <p className="mt-1 text-[10px] font-semibold text-[#999]">
// //                           {offer.weightKg
// //                             ? `${offer.weightKg} kg`
// //                             : "Package details"}
// //                         </p>
// //                       </div>
// //                     </div>

// //                     {/* PICKUP AND DROP */}
// //                     <div className="mt-5 rounded-2xl bg-[#FFFAF6] p-4">
// //                       <div className="flex items-start gap-3">
// //                         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm">
// //                           📤
// //                         </span>

// //                         <div className="min-w-0 flex-1">
// //                           <p className="text-[10px] font-bold uppercase tracking-wider text-[#999]">
// //                             Pickup Address
// //                           </p>

// //                           <p className="mt-1 break-words text-xs font-semibold leading-5 text-[#333]">
// //                             {offer.pickup?.address || "Sender address"}
// //                           </p>
// //                         </div>
// //                       </div>

// //                       <div className="ml-4 my-2 h-5 border-l-2 border-dashed border-[#E8D7C8]" />

// //                       <div className="flex items-start gap-3">
// //                         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm">
// //                           📥
// //                         </span>

// //                         <div className="min-w-0 flex-1">
// //                           <p className="text-[10px] font-bold uppercase tracking-wider text-[#999]">
// //                             Drop Address
// //                           </p>

// //                           <p className="mt-1 break-words text-xs font-semibold leading-5 text-[#333]">
// //                             {offer.drop?.address || "Recipient address"}
// //                           </p>
// //                         </div>
// //                       </div>
// //                     </div>

// //                     {/* ORDER ID */}
// //                     <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FFFAF6] px-3 py-2.5">
// //                       <span className="text-[10px] font-bold text-[#999]">
// //                         ORDER REFERENCE
// //                       </span>

// //                       <span className="text-xs font-extrabold text-[#555]">
// //                         #{(offer.orderId || offer.offerId).slice(-8)}
// //                       </span>
// //                     </div>

// //                     {/* ACTION BUTTONS */}
// //                     <div className="mt-4 grid grid-cols-2 gap-3">
// //                       <button
// //                         type="button"
// //                         onClick={() =>
// //                           respond(offer.offerId, "REJECT")
// //                         }
// //                         disabled={!!loadingId}
// //                         className="rounded-xl border border-[#E8DED6] bg-white py-3 text-xs font-extrabold text-[#666] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
// //                       >
// //                         {isLoading ? "Processing..." : "Reject"}
// //                       </button>

// //                       <button
// //                         type="button"
// //                         onClick={() =>
// //                           respond(offer.offerId, "ACCEPT")
// //                         }
// //                         disabled={!!loadingId}
// //                         className="rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3 text-xs font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
// //                       >
// //                         {isLoading ? "Processing..." : "Accept Order →"}
// //                       </button>
// //                     </div>
// //                   </div>
// //                 </article>
// //               );
// //             })}
// //           </div>
// //         )}

// //         {/* FOOTER */}
// //         {!loadingOffers && !error && offers.length > 0 && (
// //           <p className="pb-4 text-center text-[10px] font-medium text-[#AAA]">
// //             Showing up to 8 pending parcel requests
// //           </p>
// //         )}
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
//   packageLabel?: string;
//   weightKg?: number;
//   expiresAt?: { seconds: number };
//   status: string;
// }

// export default function LogisticsIncomingPage() {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [offers, setOffers] = useState<IncomingOffer[]>([]);
//   const [loadingId, setLoadingId] = useState<string | null>(null);
//   const [now, setNow] = useState(Date.now());
//   const [loadingOffers, setLoadingOffers] = useState(true);
//   const [error, setError] = useState(false);

//   // Captain authentication
//   useEffect(() => {
//     return subscribeCaptainId(setCaptainId);
//   }, []);

//   // Update countdown every second
//   useEffect(() => {
//     const t = setInterval(() => setNow(Date.now()), 1000);
//     return () => clearInterval(t);
//   }, []);

//   // Listen to incoming logistics offers
//   useEffect(() => {
//     if (!captainId) {
//       setOffers([]);
//       setLoadingOffers(false);
//       return;
//     }

//     setLoadingOffers(true);
//     setError(false);

//     const q = query(
//       collection(db, "orders"),
//       where("captainId", "==", captainId),
//       where("status", "==", "REQUESTED"),
//       where("service", "==", "JULOGISTICS"),
//       orderBy("createdAt", "desc"),
//       limit(8)
//     );

//     let fallbackUnsub: (() => void) | undefined;

//     const unsub = onSnapshot(
//       q,
//       (snap) => {
//         setOffers(
//           snap.docs.map(
//             (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
//           )
//         );
//         setLoadingOffers(false);
//         setError(false);
//       },
//       (err) => {
//         console.warn("Incoming logistics offers listener:", err);

//         const q2 = query(
//           collection(db, "orders"),
//           where("captainId", "==", captainId),
//           where("status", "==", "REQUESTED"),
//           where("service", "==", "JULOGISTICS"),
//           limit(8)
//         );

//         fallbackUnsub = onSnapshot(
//           q2,
//           (snap2) => {
//             setOffers(
//               snap2.docs.map(
//                 (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
//               )
//             );
//             setLoadingOffers(false);
//             setError(false);
//           },
//           (fallbackError) => {
//             console.error("Fallback offers listener:", fallbackError);
//             setOffers([]);
//             setLoadingOffers(false);
//             setError(true);
//           }
//         );
//       }
//     );

//     return () => {
//       unsub();
//       fallbackUnsub?.();
//     };
//   }, [captainId]);

//   // Accept or reject parcel offer
//   const respond = useCallback(
//     async (offerId: string, action: "ACCEPT" | "REJECT") => {
//       setLoadingId(offerId);
//       try {
//         const ref = doc(db, "orders", offerId);
//         await updateDoc(ref, {
//           status: action === "REJECT" ? "REJECTED" : "ASSIGNED",
//         });

//         if (action === "ACCEPT" && captainId) {
//           await updateDoc(doc(db, "captains", captainId), {
//             activeOrderId: offerId,
//           });
//           router.push("/captain/logistics/active");
//         }
//       } catch (err: unknown) {
//         alert(err instanceof Error ? err.message : "Action failed");
//       } finally {
//         setLoadingId(null);
//       }
//     },
//     [router, captainId]
//   );

//   const pendingCount = offers.length;

//   return (
//     <CaptainShell
//       service="logistics"
//       activeNav="home"
//       title="New Parcel Orders"
//       subtitle={
//         pendingCount > 0
//           ? `${pendingCount} pending request(s)`
//           : "Incoming offers"
//       }
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/logistics")}
//     >
//       <div className="w-full max-w-none space-y-7 bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-10 xl:px-12">

//         {/* HEADER */}
//         <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-8 lg:p-10">
//           <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-white/5" />
//           <div className="pointer-events-none absolute bottom-[-100px] right-40 h-52 w-52 rounded-full bg-[#F47B20]/15" />

//           <div className="relative flex items-center justify-between gap-5">
//             <div>
//               <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4A261] sm:text-sm">
//                 JU Logistics
//               </p>

//               <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
//                 Incoming Parcels
//               </h1>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
//                 Review nearby shipment requests and accept the deliveries you can complete.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
//               📦
//             </div>
//           </div>

//           <div className="relative mt-6 flex flex-wrap gap-3">
//             <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//               <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
//               Live Requests
//             </span>

//             <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//               {pendingCount} Pending
//             </span>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
//         </section>

//         {/* SECTION HEADING */}
//         <div className="flex items-center justify-between gap-3">
//           <div>
//             <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
//               Available Parcel Requests
//             </h2>

//             <p className="mt-1 text-sm text-[#888]">
//               Accept a request before its timer expires.
//             </p>
//           </div>

//           <span className="shrink-0 rounded-full bg-[#FFF0E4] px-4 py-2 text-xs font-extrabold text-[#D96510]">
//             {pendingCount} Orders
//           </span>
//         </div>

//         {/* LOADING */}
//         {loadingOffers && (
//           <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-14 shadow-sm">
//             <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

//             <p className="mt-4 text-sm font-semibold text-[#888]">
//               Finding parcel requests...
//             </p>
//           </div>
//         )}

//         {/* ERROR */}
//         {!loadingOffers && error && (
//           <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
//             <div className="flex items-start gap-4">
//               <span className="text-2xl">⚠️</span>

//               <div>
//                 <h3 className="text-base font-extrabold text-red-700">
//                   Unable to load requests
//                 </h3>

//                 <p className="mt-2 text-sm leading-6 text-red-600">
//                   Please check your internet connection and try again.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* EMPTY STATE */}
//         {!loadingOffers && !error && offers.length === 0 && (
//           <div className="rounded-3xl border border-[#F0E5DC] bg-white px-6 py-16 text-center shadow-sm">
//             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2E7] text-4xl">
//               📦
//             </div>

//             <h3 className="mt-5 text-xl font-extrabold text-[#142B49]">
//               No Pending Parcel Requests
//             </h3>

//             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888]">
//               New merchant and customer shipments will appear here when available.
//             </p>

//             <button
//               type="button"
//               onClick={() => router.push("/captain/logistics")}
//               className="mt-7 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-7 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105"
//             >
//               ← Back to Dashboard
//             </button>
//           </div>
//         )}

//         {/* OFFER CARDS */}
//         {!loadingOffers && !error && offers.length > 0 && (
//           <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
//             {offers.map((offer) => {
//               const expiresIn = offer.expiresAt
//                 ? Math.max(
//                     0,
//                     Math.floor(
//                       (offer.expiresAt.seconds * 1000 - now) / 1000
//                     )
//                   )
//                 : null;

//               const isExpiring =
//                 expiresIn !== null && expiresIn < 10;

//               const isLoading = loadingId === offer.offerId;

//               return (
//                 <article
//                   key={offer.offerId}
//                   className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4B17F] hover:shadow-md"
//                 >
//                   {/* CARD HEADER */}
//                   <div className="flex items-center justify-between gap-3 border-b border-[#F5EDE7] bg-[#FFFCF9] px-5 py-4">
//                     <div className="flex items-center gap-3">
//                       <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//                         📦
//                       </span>

//                       <div>
//                         <p className="text-sm font-extrabold text-[#142B49]">
//                           Parcel Delivery
//                         </p>

//                         <p className="mt-1 text-xs font-medium text-[#AAA]">
//                           New shipment request
//                         </p>
//                       </div>
//                     </div>

//                     {expiresIn !== null && (
//                       <span
//                         className={`rounded-full px-3 py-2 text-xs font-extrabold ${
//                           isExpiring
//                             ? "animate-pulse bg-red-50 text-red-700"
//                             : "bg-[#FFF0E4] text-[#D96510]"
//                         }`}
//                       >
//                         ⏱ {expiresIn}s
//                       </span>
//                     )}
//                   </div>

//                   <div className="p-5 lg:p-6">

//                     {/* PRICE AND PACKAGE */}
//                     <div className="flex items-center justify-between gap-4">
//                       <div>
//                         <p className="text-xs font-bold uppercase tracking-wider text-[#AAA]">
//                           Delivery Amount
//                         </p>

//                         <p className="mt-2 text-3xl font-black tracking-tight text-[#142B49]">
//                           {formatPaise(offer.totalPaise)}
//                         </p>
//                       </div>

//                       <div className="max-w-[55%] rounded-2xl bg-[#FFF5ED] px-5 py-4 text-right">
//                         <p className="break-words text-sm font-extrabold text-[#D96510]">
//                           {offer.packageLabel || "Standard Parcel"}
//                         </p>

//                         <p className="mt-2 text-xs font-semibold text-[#999]">
//                           {offer.weightKg
//                             ? `${offer.weightKg} kg`
//                             : "Package details"}
//                         </p>
//                       </div>
//                     </div>

//                     {/* PICKUP AND DROP */}
//                     <div className="mt-6 rounded-2xl bg-[#FFFAF6] p-5">
//                       <div className="flex items-start gap-3">
//                         <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-base">
//                           📤
//                         </span>

//                         <div className="min-w-0 flex-1">
//                           <p className="text-xs font-bold uppercase tracking-wider text-[#999]">
//                             Pickup Address
//                           </p>

//                           <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#333]">
//                             {offer.pickup?.address || "Sender address"}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="ml-4 my-3 h-6 border-l-2 border-dashed border-[#E8D7C8]" />

//                       <div className="flex items-start gap-3">
//                         <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-base">
//                           📥
//                         </span>

//                         <div className="min-w-0 flex-1">
//                           <p className="text-xs font-bold uppercase tracking-wider text-[#999]">
//                             Drop Address
//                           </p>

//                           <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#333]">
//                             {offer.drop?.address || "Recipient address"}
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* ORDER ID */}
//                     <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#FFFAF6] px-4 py-3">
//                       <span className="text-xs font-bold text-[#999]">
//                         ORDER REFERENCE
//                       </span>

//                       <span className="text-sm font-extrabold text-[#555]">
//                         #{(offer.orderId || offer.offerId).slice(-8)}
//                       </span>
//                     </div>

//                     {/* ACTION BUTTONS */}
//                     <div className="mt-5 grid grid-cols-2 gap-3">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           respond(offer.offerId, "REJECT")
//                         }
//                         disabled={!!loadingId}
//                         className="rounded-xl border border-[#E8DED6] bg-white py-3.5 text-sm font-extrabold text-[#666] transition hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
//                       >
//                         {isLoading ? "Processing..." : "Reject"}
//                       </button>

//                       <button
//                         type="button"
//                         onClick={() =>
//                           respond(offer.offerId, "ACCEPT")
//                         }
//                         disabled={!!loadingId}
//                         className="rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
//                       >
//                         {isLoading ? "Processing..." : "Accept Order →"}
//                       </button>
//                     </div>
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         )}

//         {/* FOOTER */}
//         {!loadingOffers && !error && offers.length > 0 && (
//           <p className="pb-4 text-center text-xs font-medium text-[#AAA]">
//             Showing up to 8 pending parcel requests
//           </p>
//         )}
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
  packageLabel?: string;
  weightKg?: number;
  expiresAt?: { seconds: number };
  status: string;
}

export default function LogisticsIncomingPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [offers, setOffers] = useState<IncomingOffer[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const [loadingOffers, setLoadingOffers] = useState(true);
  const [error, setError] = useState(false);

  // Captain authentication
  useEffect(() => {
    return subscribeCaptainId(setCaptainId);
  }, []);

  // Update countdown every second
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Listen to incoming logistics offers
  useEffect(() => {
    if (!captainId) {
      setOffers([]);
      setLoadingOffers(false);
      return;
    }

    setLoadingOffers(true);
    setError(false);

    const q = query(
      collection(db, "orders"),
      where("captainId", "==", captainId),
      where("status", "==", "REQUESTED"),
      where("service", "==", "JULOGISTICS"),
      orderBy("createdAt", "desc"),
      limit(8)
    );

    let fallbackUnsub: (() => void) | undefined;

    const unsub = onSnapshot(
      q,
      (snap) => {
        setOffers(
          snap.docs.map(
            (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
          )
        );
        setLoadingOffers(false);
        setError(false);
      },
      (err) => {
        console.warn("Incoming logistics offers listener:", err);

        const q2 = query(
          collection(db, "orders"),
          where("captainId", "==", captainId),
          where("status", "==", "REQUESTED"),
          where("service", "==", "JULOGISTICS"),
          limit(8)
        );

        fallbackUnsub = onSnapshot(
          q2,
          (snap2) => {
            setOffers(
              snap2.docs.map(
                (d) => ({ offerId: d.id, ...d.data() } as IncomingOffer)
              )
            );
            setLoadingOffers(false);
            setError(false);
          },
          (fallbackError) => {
            console.error("Fallback offers listener:", fallbackError);
            setOffers([]);
            setLoadingOffers(false);
            setError(true);
          }
        );
      }
    );

    return () => {
      unsub();
      fallbackUnsub?.();
    };
  }, [captainId]);

  // Accept or reject parcel offer
  const respond = useCallback(
    async (offerId: string, action: "ACCEPT" | "REJECT") => {
      setLoadingId(offerId);

      try {
        const ref = doc(db, "orders", offerId);
        await updateDoc(ref, {
          status: action === "REJECT" ? "REJECTED" : "ASSIGNED",
        });

        if (action === "ACCEPT" && captainId) {
          await updateDoc(doc(db, "captains", captainId), {
            activeOrderId: offerId,
          });
          router.push("/captain/logistics/active");
        }
      } catch (err: unknown) {
        alert(err instanceof Error ? err.message : t("logisticsActionFailed"));
      } finally {
        setLoadingId(null);
      }
    },
    [router, captainId, t]
  );

  const pendingCount = offers.length;

  return (
    <CaptainShell
      service="logistics"
      activeNav="home"
      title={t("logisticsNewParcelOrders")}
      subtitle={
        pendingCount > 0
          ? `${pendingCount} ${t("logisticsPendingRequests")}`
          : t("logisticsIncomingOffers")
      }
      showDutyToggle={false}
      onBack={() => router.push("/captain/logistics")}
    >
      <div className="w-full max-w-none space-y-7 bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-10 xl:px-12">

        {/* HEADER */}
        <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute bottom-[-100px] right-40 h-52 w-52 rounded-full bg-[#F47B20]/15" />

          <div className="relative flex items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4A261] sm:text-sm">
                JU Logistics
              </p>

              <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t("logisticsIncomingParcels")}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                {t("logisticsIncomingDescription")}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
              📦
            </div>
          </div>

          <div className="relative mt-6 flex flex-wrap gap-3">
            <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
              {t("logisticsLiveRequests")}
            </span>

            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
              {pendingCount} {t("logisticsPending")}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
        </section>

        {/* SECTION HEADING */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
              {t("logisticsAvailableParcelRequests")}
            </h2>

            <p className="mt-1 text-sm text-[#888]">
              {t("logisticsAcceptBeforeTimerExpires")}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#FFF0E4] px-4 py-2 text-xs font-extrabold text-[#D96510]">
            {pendingCount} {t("logisticsOrders")}
          </span>
        </div>

        {/* LOADING */}
        {loadingOffers && (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-14 shadow-sm">
            <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

            <p className="mt-4 text-sm font-semibold text-[#888]">
              {t("logisticsFindingParcelRequests")}
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loadingOffers && error && (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
            <div className="flex items-start gap-4">
              <span className="text-2xl">⚠️</span>

              <div>
                <h3 className="text-base font-extrabold text-red-700">
                  {t("logisticsUnableToLoadRequests")}
                </h3>

                <p className="mt-2 text-sm leading-6 text-red-600">
                  {t("logisticsCheckConnection")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loadingOffers && !error && offers.length === 0 && (
          <div className="rounded-3xl border border-[#F0E5DC] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2E7] text-4xl">
              📦
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-[#142B49]">
              {t("logisticsNoPendingParcelRequests")}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888]">
              {t("logisticsNewShipmentsAppear")}
            </p>

            <button
              type="button"
              onClick={() => router.push("/captain/logistics")}
              className="mt-7 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-7 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105"
            >
              ← {t("logisticsBackToDashboard")}
            </button>
          </div>
        )}

        {/* OFFER CARDS */}
        {!loadingOffers && !error && offers.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {offers.map((offer) => {
              const expiresIn = offer.expiresAt
                ? Math.max(
                    0,
                    Math.floor(
                      (offer.expiresAt.seconds * 1000 - now) / 1000
                    )
                  )
                : null;

              const isExpiring =
                expiresIn !== null && expiresIn < 10;

              const isLoading = loadingId === offer.offerId;

              return (
                <article
                  key={offer.offerId}
                  className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4B17F] hover:shadow-md"
                >
                  {/* CARD HEADER */}
                  <div className="flex items-center justify-between gap-3 border-b border-[#F5EDE7] bg-[#FFFCF9] px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
                        📦
                      </span>

                      <div>
                        <p className="text-sm font-extrabold text-[#142B49]">
                          {t("logisticsParcelDelivery")}
                        </p>

                        <p className="mt-1 text-xs font-medium text-[#AAA]">
                          {t("logisticsNewShipmentRequest")}
                        </p>
                      </div>
                    </div>

                    {expiresIn !== null && (
                      <span
                        className={`rounded-full px-3 py-2 text-xs font-extrabold ${
                          isExpiring
                            ? "animate-pulse bg-red-50 text-red-700"
                            : "bg-[#FFF0E4] text-[#D96510]"
                        }`}
                      >
                        ⏱ {expiresIn}s
                      </span>
                    )}
                  </div>

                  <div className="p-5 lg:p-6">

                    {/* PRICE AND PACKAGE */}
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#AAA]">
                          {t("logisticsDeliveryAmount")}
                        </p>

                        <p className="mt-2 text-3xl font-black tracking-tight text-[#142B49]">
                          {formatPaise(offer.totalPaise)}
                        </p>
                      </div>

                      <div className="max-w-[55%] rounded-2xl bg-[#FFF5ED] px-5 py-4 text-right">
                        <p className="break-words text-sm font-extrabold text-[#D96510]">
                          {offer.packageLabel || t("logisticsStandardParcel")}
                        </p>

                        <p className="mt-2 text-xs font-semibold text-[#999]">
                          {offer.weightKg
                            ? `${offer.weightKg} kg`
                            : t("logisticsPackageDetails")}
                        </p>
                      </div>
                    </div>

                    {/* PICKUP AND DROP */}
                    <div className="mt-6 rounded-2xl bg-[#FFFAF6] p-5">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-base">
                          📤
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#999]">
                            {t("logisticsPickupAddress")}
                          </p>

                          <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#333]">
                            {offer.pickup?.address || t("logisticsSenderAddress")}
                          </p>
                        </div>
                      </div>

                      <div className="ml-4 my-3 h-6 border-l-2 border-dashed border-[#E8D7C8]" />

                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-base">
                          📥
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#999]">
                            {t("logisticsDropAddress")}
                          </p>

                          <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#333]">
                            {offer.drop?.address || t("logisticsRecipientAddress")}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* ORDER ID */}
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#FFFAF6] px-4 py-3">
                      <span className="text-xs font-bold text-[#999]">
                        {t("logisticsOrderReference")}
                      </span>

                      <span className="text-sm font-extrabold text-[#555]">
                        #{(offer.orderId || offer.offerId).slice(-8)}
                      </span>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          respond(offer.offerId, "REJECT")
                        }
                        disabled={!!loadingId}
                        className="rounded-xl border border-[#E8DED6] bg-white py-3.5 text-sm font-extrabold text-[#666] transition hover:border-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isLoading
                          ? t("logisticsProcessing")
                          : t("logisticsReject")}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          respond(offer.offerId, "ACCEPT")
                        }
                        disabled={!!loadingId}
                        className="rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isLoading
                          ? t("logisticsProcessing")
                          : `${t("logisticsAcceptOrder")} →`}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* FOOTER */}
        {!loadingOffers && !error && offers.length > 0 && (
          <p className="pb-4 text-center text-xs font-medium text-[#AAA]">
            {t("logisticsShowingUpToEight")}
          </p>
        )}
      </div>
    </CaptainShell>
  );
}