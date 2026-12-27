// // "use client";

// // import { useEffect, useMemo, useState } from "react";
// // import {
// //   collection,
// //   doc,
// //   limit,
// //   onSnapshot,
// //   orderBy,
// //   query,
// //   setDoc,
// //   where,
// // } from "firebase/firestore";

// // import { db } from "@/lib/firebase";
// // import {
// //   errMsg,
// //   useCaptainUid,
// //   type ActiveOrder,
// // } from "@/hooks/useActiveTrip";

// // import {
// //   CART_CATEGORY_LABEL,
// //   SERVICE_LABEL,
// //   normalizeService,
// //   type Service,
// // } from "@/lib/service-vehicle-map";

// // import { Stars } from "@/components/trip/TripPanels";
// // import { formatPaise } from "@/utils/currency";

// // const FINISHED = ["COMPLETED", "CANCELLED", "RETURNED_TO_STORE"];

// // const cardClass =
// //   "rounded-2xl border border-[#E9E2DC] bg-white shadow-sm sm:rounded-3xl";

// // function getStatusDetails(status: string) {
// //   if (status === "COMPLETED") {
// //     return {
// //       label: "Completed",
// //       icon: "✓",
// //       className: "border-[#BFE5CE] bg-[#F0FAF4] text-[#23834D]",
// //     };
// //   }

// //   if (status === "CANCELLED") {
// //     return {
// //       label: "Cancelled",
// //       icon: "×",
// //       className: "border-red-200 bg-red-50 text-red-700",
// //     };
// //   }

// //   return {
// //     label: "Returned to store",
// //     icon: "↩",
// //     className: "border-[#F5D99A] bg-[#FFF6DF] text-[#95620A]",
// //   };
// // }

// // function getServiceIcon(service: string) {
// //   switch (service) {
// //     case "JURIDE":
// //       return "🚗";
// //     case "JUCART":
// //       return "🛍️";
// //     case "JUPARCEL":
// //       return "📦";
// //     case "JUPACKERS":
// //       return "🚚";
// //     default:
// //       return "🛵";
// //   }
// // }

// // export default function TripHistoryList({
// //   title,
// //   services,
// // }: {
// //   title: string;
// //   services: Service[];
// // }) {
// //   const uid = useCaptainUid();

// //   const [orders, setOrders] = useState<ActiveOrder[] | null>(null);
// //   const [rated, setRated] = useState<Record<string, number>>({});
// //   const [busyId, setBusyId] = useState<string | null>(null);
// //   const [error, setError] = useState<string | null>(null);

// //   useEffect(() => {
// //     if (!uid) return;

// //     const q = query(
// //       collection(db, "orders"),
// //       where("captainId", "==", uid),
// //       orderBy("createdAtMs", "desc"),
// //       limit(100)
// //     );

// //     return onSnapshot(
// //       q,
// //       (s) =>
// //         setOrders(
// //           s.docs.map(
// //             (d) => ({ id: d.id, ...d.data() }) as ActiveOrder
// //           )
// //         ),
// //       (e) => {
// //         setError(e.message);
// //         setOrders([]);
// //       }
// //     );
// //   }, [uid]);

// //   const key = services.join(",");

// //   const rows = useMemo(
// //     () =>
// //       (orders ?? []).filter(
// //         (o) =>
// //           FINISHED.includes(o.status) &&
// //           services.includes(
// //             normalizeService(String(o.service)) ?? "JURIDE"
// //           )
// //       ),
// //     [orders, key]
// //   );

// //   const rate = async (o: ActiveOrder, n: number) => {
// //     setBusyId(o.id);
// //     setError(null);
// //     setRated((r) => ({ ...r, [o.id]: n }));

// //     try {
// //       await setDoc(
// //         doc(db, "orders", o.id),
// //         { customerRating: n },
// //         { merge: true }
// //       );
// //     } catch (e) {
// //       setError(errMsg(e));
// //       setRated((r) => {
// //         const c = { ...r };
// //         delete c[o.id];
// //         return c;
// //       });
// //     } finally {
// //       setBusyId(null);
// //     }
// //   };

// //   return (
// //     <main className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip px-0 pb-32 pt-2 sm:space-y-6 sm:pb-32 sm:pt-3">

// //       {/* PAGE HEADER */}
// //       <section className="relative isolate w-full overflow-hidden rounded-2xl border border-[#29415D] bg-gradient-to-br from-[#0C1D34] via-[#142B49] to-[#193653] p-4 shadow-[0_12px_35px_rgba(20,43,73,0.14)] sm:rounded-[28px] sm:p-7 lg:p-9">
// //         <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //         <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/10 blur-3xl" />

// //         <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
// //           <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-5">
// //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-2xl shadow-lg shadow-orange-900/20 sm:h-16 sm:w-16 sm:text-3xl">
// //               🧾
// //             </div>

// //             <div className="min-w-0">
// //               <p className="mb-1 text-[11px] font-black tracking-[0.18em] text-[#FFB77F] sm:text-xs">
// //                 {services.includes("JUPACKERS")
// //                   ? "JUONE PACKERS PARTNER"
// //                   : "JUONE CAPTAIN"}
// //               </p>

// //               <h1 className="break-words text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
// //                 {title}
// //               </h1>

// //               <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">
// //                 View your previous trips, earnings and customer ratings.
// //               </p>
// //             </div>
// //           </div>

// //           {/* SUMMARY */}
// //           {orders !== null && (
// //             <div className="grid w-full grid-cols-2 gap-3 lg:max-w-[460px]">
// //               <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:rounded-2xl sm:p-4">
// //                 <p className="text-[10px] font-semibold text-slate-300 sm:text-xs">
// //                   Total finished trips
// //                 </p>
// //                 <p className="mt-1 text-2xl font-black text-white sm:text-3xl">
// //                   {rows.length}
// //                 </p>
// //               </div>

// //               <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm sm:rounded-2xl sm:p-4">
// //                 <p className="text-[10px] font-semibold text-slate-300 sm:text-xs">
// //                   Completed
// //                 </p>
// //                 <p className="mt-1 text-2xl font-black text-[#86D9A5] sm:text-3xl">
// //                   {rows.filter((o) => o.status === "COMPLETED").length}
// //                 </p>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </section>

// //       {/* ERROR */}
// //       {error && (
// //         <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">
// //           <span className="text-lg">⚠️</span>
// //           <p className="min-w-0 break-words">{error}</p>
// //         </div>
// //       )}

// //       {/* LOADING */}
// //       {orders === null && (
// //         <section className={`${cardClass} flex flex-col items-center px-5 py-12 text-center sm:py-16`}>
// //           <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F6D5BE] border-t-[#F47B20]" />

// //           <p className="mt-4 font-bold text-[#142B49]">
// //             Loading trip history...
// //           </p>

// //           <p className="mt-1 text-sm text-[#888078]">
// //             Please wait while we fetch your previous trips.
// //           </p>
// //         </section>
// //       )}

// //       {/* EMPTY STATE */}
// //       {orders !== null && rows.length === 0 && (
// //         <section className={`${cardClass} flex min-h-[300px] flex-col items-center justify-center px-5 py-14 text-center sm:min-h-[350px] sm:py-20`}>
// //           <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#F0E5DC] bg-[#FFF2E8] text-4xl">
// //             {services.includes("JUPACKERS") ? "🚚" : "🛵"}
// //           </div>

// //           <h2 className="mt-5 text-xl font-black text-[#142B49] sm:text-2xl">
// //             No trip history yet
// //           </h2>

// //           <p className="mt-2 max-w-sm text-sm leading-6 text-[#888078]">
// //             Your completed rides and delivery records will appear here once
// //             you finish your trips.
// //           </p>
// //         </section>
// //       )}

// //       {/* TRIP RECORDS */}
// //       {rows.length > 0 && (
// //         <section className="w-full min-w-0 space-y-4 sm:space-y-5">

// //           {/* Section Heading */}
// //           <div className="flex flex-wrap items-center justify-between gap-3">
// //             <div>
// //               <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
// //                 YOUR ACTIVITY
// //               </p>

// //               <h2 className="mt-1 text-lg font-extrabold text-[#142B49] sm:text-xl">
// //                 Previous Trips
// //               </h2>

// //               <p className="mt-1 text-xs text-[#888078] sm:text-sm">
// //                 Your latest trip records
// //               </p>
// //             </div>

// //             <span className="rounded-full border border-[#F6D5BE] bg-[#FFF5EC] px-3.5 py-2 text-xs font-extrabold text-[#C9560A]">
// //               {rows.length} records
// //             </span>
// //           </div>

// //           {/* RESPONSIVE GRID */}
// //           <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:gap-5 xl:grid-cols-2">
// //             {rows.map((o) => {
// //               const first = o.stops[0];
// //               const last = o.stops[o.stops.length - 1];

// //               const stars =
// //                 rated[o.id] ?? o.captainRating?.stars ?? 0;

// //               const label =
// //                 o.service === "JUCART"
// //                   ? `${CART_CATEGORY_LABEL[o.category ?? "FOOD"]} delivery`
// //                   : SERVICE_LABEL[o.service];

// //               const status = getStatusDetails(o.status);

// //               return (
// //                 <article
// //                   key={o.id}
// //                   className={`${cardClass} min-w-0 w-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
// //                 >

// //                   {/* CARD HEADER */}
// //                   <div className="flex flex-col gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
// //                     <div className="flex min-w-0 items-center gap-3">
// //                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F0E5DC] bg-white text-xl">
// //                         {getServiceIcon(o.service)}
// //                       </div>

// //                       <div className="min-w-0">
// //                         <h3 className="break-words text-base font-extrabold text-[#142B49] sm:text-lg">
// //                           {label}
// //                         </h3>

// //                         <p className="mt-1 text-xs text-[#888078]">
// //                           {new Date(o.createdAtMs).toLocaleString("en-IN", {
// //                             dateStyle: "medium",
// //                             timeStyle: "short",
// //                           })}
// //                         </p>
// //                       </div>
// //                     </div>

// //                     <span
// //                       className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-extrabold ${status.className}`}
// //                     >
// //                       <span className="text-sm">{status.icon}</span>
// //                       {status.label}
// //                     </span>
// //                   </div>

// //                   {/* CARD BODY */}
// //                   <div className="p-4 sm:p-5">

// //                     {/* PICKUP AND DESTINATION */}
// //                     <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:p-4">
// //                       <div className="flex items-start gap-3">
// //                         <div className="mt-1 flex shrink-0 flex-col items-center">
// //                           <span className="h-3 w-3 rounded-full border-[3px] border-[#F47B20] bg-white" />

// //                           <span className="my-1 h-7 border-l-2 border-dashed border-[#E9CDB6]" />

// //                           <span className="h-3 w-3 rounded-sm bg-[#142B49]" />
// //                         </div>

// //                         <div className="min-w-0 flex-1 space-y-5">
// //                           <div>
// //                             <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
// //                               Pickup
// //                             </p>

// //                             <p className="mt-1 break-words text-sm font-bold text-[#142B49]">
// //                               {first?.name || "Pickup location"}
// //                             </p>
// //                           </div>

// //                           <div>
// //                             <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#526174]">
// //                               Destination
// //                             </p>

// //                             <p className="mt-1 break-words text-sm font-bold text-[#142B49]">
// //                               {last && last !== first
// //                                 ? last.name
// //                                 : first?.name || "Destination"}
// //                             </p>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     </div>

// //                     {/* FARE AND STATUS */}
// //                     <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-center">
// //                       <div className="rounded-xl border border-[#E9E2DC] bg-white p-3">
// //                         <p className="text-xs font-medium text-[#888078]">
// //                           Trip fare
// //                         </p>

// //                         <p className="mt-1 text-xl font-black tabular-nums text-[#142B49]">
// //                           {formatPaise(o.fareSnapshot.farePaise)}
// //                         </p>
// //                       </div>

// //                       <div className="rounded-xl border border-[#D5EBDD] bg-[#F3FAF5] px-3 py-3 sm:text-right">
// //                         <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#648B70]">
// //                           Trip status
// //                         </p>

// //                         <p className="mt-1 text-xs font-extrabold text-[#23834D]">
// //                           {status.label}
// //                         </p>
// //                       </div>
// //                     </div>

// //                     {/* SETTLEMENT */}
// //                     {o.settlement && (
// //                       <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
// //                         <div className="rounded-xl border border-[#D5EBDD] bg-[#F3FAF5] p-3">
// //                           <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#648B70]">
// //                             Wallet credit
// //                           </p>

// //                           <p className="mt-1 break-words text-sm font-extrabold text-[#23834D]">
// //                             +{formatPaise(o.settlement.creditPaise)}
// //                           </p>
// //                         </div>

// //                         <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
// //                           <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#948578]">
// //                             Dues
// //                           </p>

// //                           <p className="mt-1 break-words text-sm font-extrabold text-[#C9560A]">
// //                             +{formatPaise(o.settlement.duePaise)}
// //                           </p>
// //                         </div>
// //                       </div>
// //                     )}

// //                     {/* DEPOSIT REFUND */}
// //                     {o.deposit?.refundPaise !== undefined && (
// //                       <div className="mt-3 flex flex-col gap-2 rounded-xl border border-[#E9E2DC] bg-[#FFFCF9] p-3 sm:flex-row sm:items-center sm:justify-between">
// //                         <span className="text-xs font-semibold text-[#777777]">
// //                           Deposit returned to customer
// //                         </span>

// //                         <span className="text-sm font-extrabold text-[#142B49]">
// //                           {formatPaise(o.deposit.refundPaise)}
// //                         </span>
// //                       </div>
// //                     )}

// //                     {/* CUSTOMER RATING */}
// //                     {o.status === "COMPLETED" && (
// //                       <div className="mt-5 border-t border-[#F0E5DC] pt-4">
// //                         <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
// //                           <p className="text-sm font-extrabold text-[#142B49]">
// //                             {o.captainRating || rated[o.id]
// //                               ? "Your customer rating"
// //                               : "Rate your customer"}
// //                           </p>

// //                           {o.captainRating || rated[o.id] ? (
// //                             <span className="rounded-full border border-[#F5D99A] bg-[#FFF6DF] px-3 py-1 text-[10px] font-extrabold text-[#95620A]">
// //                               Rating submitted
// //                             </span>
// //                           ) : (
// //                             <span className="text-xs text-[#999087]">
// //                               Share your experience
// //                             </span>
// //                           )}
// //                         </div>

// //                         <div className="flex items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] py-3">
// //                           <Stars
// //                             value={stars}
// //                             disabled={
// //                               !!o.captainRating ||
// //                               busyId === o.id ||
// //                               !!rated[o.id]
// //                             }
// //                             onPick={(n) => rate(o, n)}
// //                           />
// //                         </div>

// //                         {busyId === o.id && (
// //                           <p className="mt-2 text-center text-xs font-medium text-[#C9560A]">
// //                             Saving your rating...
// //                           </p>
// //                         )}
// //                       </div>
// //                     )}
// //                   </div>
// //                 </article>
// //               );
// //             })}
// //           </div>
// //         </section>
// //       )}
// //     </main>
// //   );
// // }









// "use client";

// import { useEffect, useMemo, useState } from "react";
// import {
//   collection,
//   doc,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   setDoc,
//   where,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";
// import {
//   errMsg,
//   useCaptainUid,
//   type ActiveOrder,
// } from "@/hooks/useActiveTrip";

// import {
//   CART_CATEGORY_LABEL,
//   SERVICE_LABEL,
//   normalizeService,
//   type Service,
// } from "@/lib/service-vehicle-map";

// import { Stars } from "@/components/trip/TripPanels";
// import { formatPaise } from "@/utils/currency";

// const FINISHED = ["COMPLETED", "CANCELLED", "RETURNED_TO_STORE"];

// const cardClass =
//   "rounded-xl border border-[#E9E2DC] bg-white shadow-sm sm:rounded-2xl";

// function getStatusDetails(status: string) {
//   if (status === "COMPLETED") {
//     return {
//       label: "Completed",
//       icon: "✓",
//       className: "border-[#BFE5CE] bg-[#F0FAF4] text-[#23834D]",
//     };
//   }

//   if (status === "CANCELLED") {
//     return {
//       label: "Cancelled",
//       icon: "×",
//       className: "border-red-200 bg-red-50 text-red-700",
//     };
//   }

//   return {
//     label: "Returned to store",
//     icon: "↩",
//     className: "border-[#F5D99A] bg-[#FFF6DF] text-[#95620A]",
//   };
// }

// function getServiceIcon(service: string) {
//   switch (service) {
//     case "JURIDE":
//       return "🚗";
//     case "JUCART":
//       return "🛍️";
//     case "JUPARCEL":
//       return "📦";
//     case "JUPACKERS":
//       return "🚚";
//     default:
//       return "🛵";
//   }
// }

// export default function TripHistoryList({
//   title,
//   services,
// }: {
//   title: string;
//   services: Service[];
// }) {
//   const uid = useCaptainUid();

//   const [orders, setOrders] = useState<ActiveOrder[] | null>(null);
//   const [rated, setRated] = useState<Record<string, number>>({});
//   const [busyId, setBusyId] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!uid) return;

//     const q = query(
//       collection(db, "orders"),
//       where("captainId", "==", uid),
//       orderBy("createdAtMs", "desc"),
//       limit(100)
//     );

//     return onSnapshot(
//       q,
//       (s) =>
//         setOrders(
//           s.docs.map(
//             (d) => ({ id: d.id, ...d.data() }) as ActiveOrder
//           )
//         ),
//       (e) => {
//         setError(e.message);
//         setOrders([]);
//       }
//     );
//   }, [uid]);

//   const key = services.join(",");

//   const rows = useMemo(
//     () =>
//       (orders ?? []).filter(
//         (o) =>
//           FINISHED.includes(o.status) &&
//           services.includes(
//             normalizeService(String(o.service)) ?? "JURIDE"
//           )
//       ),
//     [orders, key]
//   );

//   const rate = async (o: ActiveOrder, n: number) => {
//     setBusyId(o.id);
//     setError(null);
//     setRated((r) => ({ ...r, [o.id]: n }));

//     try {
//       await setDoc(
//         doc(db, "orders", o.id),
//         { customerRating: n },
//         { merge: true }
//       );
//     } catch (e) {
//       setError(errMsg(e));
//       setRated((r) => {
//         const c = { ...r };
//         delete c[o.id];
//         return c;
//       });
//     } finally {
//       setBusyId(null);
//     }
//   };

//   return (
//     <main className="mx-0 w-full min-w-0 max-w-none space-y-3 overflow-x-clip px-0 pb-32 pt-1.5 sm:space-y-4 sm:pb-32 sm:pt-2">

//       {/* PAGE HEADER */}
//       <section className="relative isolate w-full overflow-hidden rounded-xl border border-[#29415D] bg-gradient-to-br from-[#0C1D34] via-[#142B49] to-[#193653] p-2.5 shadow-[0_6px_20px_rgba(20,43,73,0.10)] sm:rounded-2xl sm:p-4 lg:p-5">
//         <div className="pointer-events-none absolute -right-10 -top-14 -z-10 h-36 w-36 rounded-full bg-[#F47B20]/15 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-32 w-32 rounded-full bg-[#F47B20]/10 blur-3xl" />

//         <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-5">
//           <div className="flex min-w-0 items-start gap-2.5 sm:items-center sm:gap-3">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F47B20] text-lg shadow-md shadow-orange-900/15 sm:h-12 sm:w-12 sm:rounded-xl sm:text-xl">
//               🧾
//             </div>

//             <div className="min-w-0">
//               <p className="mb-0.5 text-[8px] font-black tracking-[0.16em] text-[#FFB77F] sm:text-[9px]">
//                 {services.includes("JUPACKERS")
//                   ? "JUONE PACKERS PARTNER"
//                   : "JUONE CAPTAIN"}
//               </p>

//               <h1 className="break-words text-lg font-black leading-tight tracking-tight text-white sm:text-xl lg:text-2xl">
//                 {title}
//               </h1>

//               <p className="mt-1 text-[10px] leading-4 text-slate-300 sm:mt-1.5 sm:text-xs sm:leading-5">
//                 View your previous trips, earnings and customer ratings.
//               </p>
//             </div>
//           </div>

//           {/* SUMMARY */}
//           {orders !== null && (
//             <div className="grid w-full grid-cols-2 gap-2 lg:max-w-[340px] lg:gap-2.5">
//               <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:rounded-xl sm:p-3">
//                 <p className="text-[9px] font-semibold text-slate-300 sm:text-[10px]">
//                   Total finished trips
//                 </p>

//                 <p className="mt-0.5 text-xl font-black text-white sm:text-2xl">
//                   {rows.length}
//                 </p>
//               </div>

//               <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:rounded-xl sm:p-3">
//                 <p className="text-[9px] font-semibold text-slate-300 sm:text-[10px]">
//                   Completed
//                 </p>

//                 <p className="mt-0.5 text-xl font-black text-[#86D9A5] sm:text-2xl">
//                   {rows.filter((o) => o.status === "COMPLETED").length}
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ERROR */}
//       {error && (
//         <div className="flex min-w-0 items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-700 sm:gap-3 sm:rounded-2xl sm:p-3 sm:text-sm">
//           <span className="text-lg">⚠️</span>
//           <p className="min-w-0 break-words">{error}</p>
//         </div>
//       )}

//       {/* LOADING */}
//       {orders === null && (
//         <section className={`${cardClass} flex flex-col items-center px-4 py-8 text-center sm:py-12`}>
//           <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F6D5BE] border-t-[#F47B20]" />

//           <p className="mt-3 text-sm font-bold text-[#142B49]">
//             Loading trip history...
//           </p>

//           <p className="mt-1 text-xs text-[#888078]">
//             Please wait while we fetch your previous trips.
//           </p>
//         </section>
//       )}

//       {/* EMPTY STATE */}
//       {orders !== null && rows.length === 0 && (
//         <section className={`${cardClass} flex min-h-[220px] flex-col items-center justify-center px-4 py-8 text-center sm:min-h-[260px] sm:py-12`}>
//           <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF2E8] text-2xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
//             {services.includes("JUPACKERS") ? "🚚" : "🛵"}
//           </div>

//           <h2 className="mt-3 text-base font-black text-[#142B49] sm:mt-4 sm:text-lg">
//             No trip history yet
//           </h2>

//           <p className="mt-1.5 max-w-sm text-xs leading-5 text-[#888078] sm:text-sm sm:leading-6">
//             Your completed rides and delivery records will appear here once
//             you finish your trips.
//           </p>
//         </section>
//       )}

//       {/* TRIP RECORDS */}
//       {rows.length > 0 && (
//         <section className="w-full min-w-0 space-y-3 sm:space-y-4">

//           {/* Section Heading */}
//           <div className="flex flex-wrap items-center justify-between gap-2">
//             <div>
//               <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#F47B20] sm:text-[10px]">
//                 YOUR ACTIVITY
//               </p>

//               <h2 className="mt-1 text-base font-extrabold text-[#142B49] sm:text-lg">
//                 Previous Trips
//               </h2>

//               <p className="mt-1 text-[10px] text-[#888078] sm:text-xs">
//                 Your latest trip records
//               </p>
//             </div>

//             <span className="rounded-full border border-[#F6D5BE] bg-[#FFF5EC] px-2.5 py-1.5 text-[10px] font-extrabold text-[#C9560A] sm:px-3 sm:text-xs">
//               {rows.length} records
//             </span>
//           </div>

//           {/* RESPONSIVE GRID */}
//           <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
//             {rows.map((o) => {
//               const first = o.stops[0];
//               const last = o.stops[o.stops.length - 1];

//               const stars =
//                 rated[o.id] ?? o.captainRating?.stars ?? 0;

//               const label =
//                 o.service === "JUCART"
//                   ? `${CART_CATEGORY_LABEL[o.category ?? "FOOD"]} delivery`
//                   : SERVICE_LABEL[o.service];

//               const status = getStatusDetails(o.status);

//               return (
//                 <article
//                   key={o.id}
//                   className={`${cardClass} min-w-0 w-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
//                 >

//                   {/* CARD HEADER */}
//                   <div className="flex flex-col gap-2.5 border-b border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
//                     <div className="flex min-w-0 items-center gap-2.5">
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-lg sm:h-10 sm:w-10 sm:text-xl">
//                         {getServiceIcon(o.service)}
//                       </div>

//                       <div className="min-w-0">
//                         <h3 className="break-words text-sm font-extrabold text-[#142B49] sm:text-base">
//                           {label}
//                         </h3>

//                         <p className="mt-1 text-[10px] text-[#888078] sm:text-xs">
//                           {new Date(o.createdAtMs).toLocaleString("en-IN", {
//                             dateStyle: "medium",
//                             timeStyle: "short",
//                           })}
//                         </p>
//                       </div>
//                     </div>

//                     <span
//                       className={`inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-extrabold sm:px-3 sm:py-1.5 sm:text-xs ${status.className}`}
//                     >
//                       <span className="text-xs">{status.icon}</span>
//                       {status.label}
//                     </span>
//                   </div>

//                   {/* CARD BODY */}
//                   <div className="p-3 sm:p-4">

//                     {/* PICKUP AND DESTINATION */}
//                     <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-2.5 sm:p-3">
//                       <div className="flex items-start gap-2.5">
//                         <div className="mt-1 flex shrink-0 flex-col items-center">
//                           <span className="h-2.5 w-2.5 rounded-full border-[3px] border-[#F47B20] bg-white" />

//                           <span className="my-1 h-6 border-l-2 border-dashed border-[#E9CDB6]" />

//                           <span className="h-2.5 w-2.5 rounded-sm bg-[#142B49]" />
//                         </div>

//                         <div className="min-w-0 flex-1 space-y-3">
//                           <div>
//                             <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
//                               Pickup
//                             </p>

//                             <p className="mt-1 break-words text-xs font-bold text-[#142B49] sm:text-sm">
//                               {first?.name || "Pickup location"}
//                             </p>
//                           </div>

//                           <div>
//                             <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#526174]">
//                               Destination
//                             </p>

//                             <p className="mt-1 break-words text-xs font-bold text-[#142B49] sm:text-sm">
//                               {last && last !== first
//                                 ? last.name
//                                 : first?.name || "Destination"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* FARE AND STATUS */}
//                     <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:items-center">
//                       <div className="rounded-lg border border-[#E9E2DC] bg-white p-2.5 sm:p-3">
//                         <p className="text-[10px] font-medium text-[#888078] sm:text-xs">
//                           Trip fare
//                         </p>

//                         <p className="mt-1 text-lg font-black tabular-nums text-[#142B49] sm:text-xl">
//                           {formatPaise(o.fareSnapshot.farePaise)}
//                         </p>
//                       </div>

//                       <div className="rounded-lg border border-[#D5EBDD] bg-[#F3FAF5] px-2.5 py-2 sm:p-3 sm:text-right">
//                         <p className="text-[9px] font-extrabold uppercase tracking-wide text-[#648B70] sm:text-[10px]">
//                           Trip status
//                         </p>

//                         <p className="mt-1 text-xs font-extrabold text-[#23834D]">
//                           {status.label}
//                         </p>
//                       </div>
//                     </div>

//                     {/* SETTLEMENT */}
//                     {o.settlement && (
//                       <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
//                         <div className="rounded-lg border border-[#D5EBDD] bg-[#F3FAF5] p-2.5 sm:p-3">
//                           <p className="text-[9px] font-extrabold uppercase tracking-wide text-[#648B70] sm:text-[10px]">
//                             Wallet credit
//                           </p>

//                           <p className="mt-1 break-words text-xs font-extrabold text-[#23834D] sm:text-sm">
//                             +{formatPaise(o.settlement.creditPaise)}
//                           </p>
//                         </div>

//                         <div className="rounded-lg border border-[#F0E5DC] bg-[#FFFAF6] p-2.5 sm:p-3">
//                           <p className="text-[9px] font-extrabold uppercase tracking-wide text-[#948578] sm:text-[10px]">
//                             Dues
//                           </p>

//                           <p className="mt-1 break-words text-xs font-extrabold text-[#C9560A] sm:text-sm">
//                             +{formatPaise(o.settlement.duePaise)}
//                           </p>
//                         </div>
//                       </div>
//                     )}

//                     {/* DEPOSIT REFUND */}
//                     {o.deposit?.refundPaise !== undefined && (
//                       <div className="mt-3 flex flex-col gap-1.5 rounded-lg border border-[#E9E2DC] bg-[#FFFCF9] p-2.5 sm:flex-row sm:items-center sm:justify-between sm:p-3">
//                         <span className="text-[10px] font-semibold text-[#777777] sm:text-xs">
//                           Deposit returned to customer
//                         </span>

//                         <span className="text-xs font-extrabold text-[#142B49] sm:text-sm">
//                           {formatPaise(o.deposit.refundPaise)}
//                         </span>
//                       </div>
//                     )}

//                     {/* CUSTOMER RATING */}
//                     {o.status === "COMPLETED" && (
//                       <div className="mt-4 border-t border-[#F0E5DC] pt-3 sm:mt-4 sm:pt-4">
//                         <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
//                           <p className="text-xs font-extrabold text-[#142B49] sm:text-sm">
//                             {o.captainRating || rated[o.id]
//                               ? "Your customer rating"
//                               : "Rate your customer"}
//                           </p>

//                           {o.captainRating || rated[o.id] ? (
//                             <span className="rounded-full border border-[#F5D99A] bg-[#FFF6DF] px-2.5 py-1 text-[9px] font-extrabold text-[#95620A] sm:text-[10px]">
//                               Rating submitted
//                             </span>
//                           ) : (
//                             <span className="text-[10px] text-[#999087] sm:text-xs">
//                               Share your experience
//                             </span>
//                           )}
//                         </div>

//                         <div className="flex items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFFAF6] py-2.5 sm:rounded-xl sm:py-3">
//                           <Stars
//                             value={stars}
//                             disabled={
//                               !!o.captainRating ||
//                               busyId === o.id ||
//                               !!rated[o.id]
//                             }
//                             onPick={(n) => rate(o, n)}
//                           />
//                         </div>

//                         {busyId === o.id && (
//                           <p className="mt-2 text-center text-[10px] font-medium text-[#C9560A] sm:text-xs">
//                             Saving your rating...
//                           </p>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }





































"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import {
  errMsg,
  useCaptainUid,
  type ActiveOrder,
} from "@/hooks/useActiveTrip";

import {
  CART_CATEGORY_LABEL,
  SERVICE_LABEL,
  normalizeService,
  type Service,
} from "@/lib/service-vehicle-map";

import { Stars } from "@/components/trip/TripPanels";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";

const FINISHED = ["COMPLETED", "CANCELLED", "RETURNED_TO_STORE"];

const cardClass =
  "rounded-xl border border-[#E9E2DC] bg-white shadow-sm sm:rounded-2xl";

function getStatusDetails(status: string, t: (key: any) => string) {
  if (status === "COMPLETED") {
    return {
      label: t("tripHistoryStatusCompleted"),
      icon: "✓",
      className: "border-[#BFE5CE] bg-[#F0FAF4] text-[#23834D]",
    };
  }

  if (status === "CANCELLED") {
    return {
      label: t("tripHistoryStatusCancelled"),
      icon: "×",
      className: "border-red-200 bg-red-50 text-red-700",
    };
  }

  return {
    label: t("tripHistoryStatusReturned"),
    icon: "↩",
    className: "border-[#F5D99A] bg-[#FFF6DF] text-[#95620A]",
  };
}

function getServiceIcon(service: string) {
  switch (service) {
    case "JURIDE":
      return "🚗";
    case "JUCART":
      return "🛍️";
    case "JUPARCEL":
      return "📦";
    case "JUPACKERS":
      return "🚚";
    default:
      return "🛵";
  }
}

export default function TripHistoryList({
  title,
  services,
}: {
  title: string;
  services: Service[];
}) {
  const { t } = useLanguage();
  const uid = useCaptainUid();

  const [orders, setOrders] = useState<ActiveOrder[] | null>(null);
  const [rated, setRated] = useState<Record<string, number>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uid) return;

    const q = query(
      collection(db, "orders"),
      where("captainId", "==", uid),
      orderBy("createdAtMs", "desc"),
      limit(100),
    );

    return onSnapshot(
      q,
      (s) =>
        setOrders(
          s.docs.map(
            (d) => ({ id: d.id, ...d.data() }) as ActiveOrder,
          ),
        ),
      (e) => {
        setError(e.message);
        setOrders([]);
      },
    );
  }, [uid]);

  const key = services.join(",");

  const rows = useMemo(
    () =>
      (orders ?? []).filter(
        (o) =>
          FINISHED.includes(o.status) &&
          services.includes(
            normalizeService(String(o.service)) ?? "JURIDE",
          ),
      ),
    [orders, key],
  );

  const rate = async (o: ActiveOrder, n: number) => {
    setBusyId(o.id);
    setError(null);
    setRated((r) => ({ ...r, [o.id]: n }));

    try {
      await setDoc(
        doc(db, "orders", o.id),
        { customerRating: n },
        { merge: true },
      );
    } catch (e) {
      setError(errMsg(e));
      setRated((r) => {
        const c = { ...r };
        delete c[o.id];
        return c;
      });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="mx-0 w-full min-w-0 max-w-none space-y-3 overflow-x-clip px-0 pb-32 pt-1.5 sm:space-y-4 sm:pb-32 sm:pt-2">
      {/* PAGE HEADER */}
      <section className="relative isolate w-full overflow-hidden rounded-xl border border-[#29415D] bg-gradient-to-br from-[#0C1D34] via-[#142B49] to-[#193653] p-2.5 shadow-[0_6px_20px_rgba(20,43,73,0.10)] sm:rounded-2xl sm:p-4 lg:p-5">
        <div className="pointer-events-none absolute -right-10 -top-14 -z-10 h-36 w-36 rounded-full bg-[#F47B20]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-32 w-32 rounded-full bg-[#F47B20]/10 blur-3xl" />

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-5">
          <div className="flex min-w-0 items-start gap-2.5 sm:items-center sm:gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F47B20] text-lg shadow-md shadow-orange-900/15 sm:h-12 sm:w-12 sm:rounded-xl sm:text-xl">
              🧾
            </div>

            <div className="min-w-0">
              <p className="mb-0.5 text-[8px] font-black tracking-[0.16em] text-[#FFB77F] sm:text-[9px]">
                {services.includes("JUPACKERS")
                  ? t("tripHistoryPackersBrand")
                  : t("tripHistoryCaptainBrand")}
              </p>

              <h1 className="break-words text-lg font-black leading-tight tracking-tight text-white sm:text-xl lg:text-2xl">
                {title}
              </h1>

              <p className="mt-1 text-[10px] leading-4 text-slate-300 sm:mt-1.5 sm:text-xs sm:leading-5">
                {t("tripHistoryHeaderDescription")}
              </p>
            </div>
          </div>

          {/* SUMMARY */}
          {orders !== null && (
            <div className="grid w-full grid-cols-2 gap-2 lg:max-w-[340px] lg:gap-2.5">
              <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:rounded-xl sm:p-3">
                <p className="text-[9px] font-semibold text-slate-300 sm:text-[10px]">
                  {t("tripHistoryTotalFinished")}
                </p>

                <p className="mt-0.5 text-xl font-black text-white sm:text-2xl">
                  {rows.length}
                </p>
              </div>

              <div className="rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm sm:rounded-xl sm:p-3">
                <p className="text-[9px] font-semibold text-slate-300 sm:text-[10px]">
                  {t("tripHistoryCompleted")}
                </p>

                <p className="mt-0.5 text-xl font-black text-[#86D9A5] sm:text-2xl">
                  {rows.filter((o) => o.status === "COMPLETED").length}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ERROR */}
      {error && (
        <div className="flex min-w-0 items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-700 sm:gap-3 sm:rounded-2xl sm:p-3 sm:text-sm">
          <span className="text-lg">⚠️</span>
          <p className="min-w-0 break-words">{error}</p>
        </div>
      )}

      {/* LOADING */}
      {orders === null && (
        <section className={`${cardClass} flex flex-col items-center px-4 py-8 text-center sm:py-12`}>
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F6D5BE] border-t-[#F47B20]" />

          <p className="mt-3 text-sm font-bold text-[#142B49]">
            {t("tripHistoryLoading")}
          </p>

          <p className="mt-1 text-xs text-[#888078]">
            {t("tripHistoryLoadingDescription")}
          </p>
        </section>
      )}

      {/* EMPTY STATE */}
      {orders !== null && rows.length === 0 && (
        <section className={`${cardClass} flex min-h-[220px] flex-col items-center justify-center px-4 py-8 text-center sm:min-h-[260px] sm:py-12`}>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF2E8] text-2xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
            {services.includes("JUPACKERS") ? "🚚" : "🛵"}
          </div>

          <h2 className="mt-3 text-base font-black text-[#142B49] sm:mt-4 sm:text-lg">
            {t("tripHistoryEmptyTitle")}
          </h2>

          <p className="mt-1.5 max-w-sm text-xs leading-5 text-[#888078] sm:text-sm sm:leading-6">
            {t("tripHistoryEmptyDescription")}
          </p>
        </section>
      )}

      {/* TRIP RECORDS */}
      {rows.length > 0 && (
        <section className="w-full min-w-0 space-y-3 sm:space-y-4">
          {/* Section Heading */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#F47B20] sm:text-[10px]">
                {t("tripHistoryActivity")}
              </p>

              <h2 className="mt-1 text-base font-extrabold text-[#142B49] sm:text-lg">
                {t("tripHistoryPreviousTrips")}
              </h2>

              <p className="mt-1 text-[10px] text-[#888078] sm:text-xs">
                {t("tripHistoryLatestRecords")}
              </p>
            </div>

            <span className="rounded-full border border-[#F6D5BE] bg-[#FFF5EC] px-2.5 py-1.5 text-[10px] font-extrabold text-[#C9560A] sm:px-3 sm:text-xs">
              {rows.length} {t("tripHistoryRecords")}
            </span>
          </div>

          {/* RESPONSIVE GRID */}
          <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
            {rows.map((o) => {
              const first = o.stops[0];
              const last = o.stops[o.stops.length - 1];

              const stars =
                rated[o.id] ?? o.captainRating?.stars ?? 0;

              const label =
                o.service === "JUCART"
                  ? `${CART_CATEGORY_LABEL[o.category ?? "FOOD"]} ${t("tripHistoryDelivery")}`
                  : SERVICE_LABEL[o.service];

              const status = getStatusDetails(o.status, t);

              return (
                <article
                  key={o.id}
                  className={`${cardClass} min-w-0 w-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                >
                  {/* CARD HEADER */}
                  <div className="flex flex-col gap-2.5 border-b border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-lg sm:h-10 sm:w-10 sm:text-xl">
                        {getServiceIcon(o.service)}
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-extrabold text-[#142B49] sm:text-base">
                          {label}
                        </h3>

                        <p className="mt-1 text-[10px] text-[#888078] sm:text-xs">
                          {new Date(o.createdAtMs).toLocaleString("en-IN", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-extrabold sm:px-3 sm:py-1.5 sm:text-xs ${status.className}`}
                    >
                      <span className="text-xs">{status.icon}</span>
                      {status.label}
                    </span>
                  </div>

                  {/* CARD BODY */}
                  <div className="p-3 sm:p-4">
                    {/* PICKUP AND DESTINATION */}
                    <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-2.5 sm:p-3">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-1 flex shrink-0 flex-col items-center">
                          <span className="h-2.5 w-2.5 rounded-full border-[3px] border-[#F47B20] bg-white" />

                          <span className="my-1 h-6 border-l-2 border-dashed border-[#E9CDB6]" />

                          <span className="h-2.5 w-2.5 rounded-sm bg-[#142B49]" />
                        </div>

                        <div className="min-w-0 flex-1 space-y-3">
                          <div>
                            <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
                              {t("tripHistoryPickup")}
                            </p>

                            <p className="mt-1 break-words text-xs font-bold text-[#142B49] sm:text-sm">
                              {first?.name || t("tripHistoryPickupLocation")}
                            </p>
                          </div>

                          <div>
                            <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#526174]">
                              {t("tripHistoryDestination")}
                            </p>

                            <p className="mt-1 break-words text-xs font-bold text-[#142B49] sm:text-sm">
                              {last && last !== first
                                ? last.name
                                : first?.name || t("tripHistoryDestination")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* FARE AND STATUS */}
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:items-center">
                      <div className="rounded-lg border border-[#E9E2DC] bg-white p-2.5 sm:p-3">
                        <p className="text-[10px] font-medium text-[#888078] sm:text-xs">
                          {t("tripHistoryFare")}
                        </p>

                        <p className="mt-1 text-lg font-black tabular-nums text-[#142B49] sm:text-xl">
                          {formatPaise(o.fareSnapshot.farePaise)}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#D5EBDD] bg-[#F3FAF5] px-2.5 py-2 sm:p-3 sm:text-right">
                        <p className="text-[9px] font-extrabold uppercase tracking-wide text-[#648B70] sm:text-[10px]">
                          {t("tripHistoryTripStatus")}
                        </p>

                        <p className="mt-1 text-xs font-extrabold text-[#23834D]">
                          {status.label}
                        </p>
                      </div>
                    </div>

                    {/* SETTLEMENT */}
                    {o.settlement && (
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div className="rounded-lg border border-[#D5EBDD] bg-[#F3FAF5] p-2.5 sm:p-3">
                          <p className="text-[9px] font-extrabold uppercase tracking-wide text-[#648B70] sm:text-[10px]">
                            {t("tripHistoryWalletCredit")}
                          </p>

                          <p className="mt-1 break-words text-xs font-extrabold text-[#23834D] sm:text-sm">
                            +{formatPaise(o.settlement.creditPaise)}
                          </p>
                        </div>

                        <div className="rounded-lg border border-[#F0E5DC] bg-[#FFFAF6] p-2.5 sm:p-3">
                          <p className="text-[9px] font-extrabold uppercase tracking-wide text-[#948578] sm:text-[10px]">
                            {t("tripHistoryDues")}
                          </p>

                          <p className="mt-1 break-words text-xs font-extrabold text-[#C9560A] sm:text-sm">
                            +{formatPaise(o.settlement.duePaise)}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* DEPOSIT REFUND */}
                    {o.deposit?.refundPaise !== undefined && (
                      <div className="mt-3 flex flex-col gap-1.5 rounded-lg border border-[#E9E2DC] bg-[#FFFCF9] p-2.5 sm:flex-row sm:items-center sm:justify-between sm:p-3">
                        <span className="text-[10px] font-semibold text-[#777777] sm:text-xs">
                          {t("tripHistoryDepositReturned")}
                        </span>

                        <span className="text-xs font-extrabold text-[#142B49] sm:text-sm">
                          {formatPaise(o.deposit.refundPaise)}
                        </span>
                      </div>
                    )}

                    {/* CUSTOMER RATING */}
                    {o.status === "COMPLETED" && (
                      <div className="mt-4 border-t border-[#F0E5DC] pt-3 sm:mt-4 sm:pt-4">
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-extrabold text-[#142B49] sm:text-sm">
                            {o.captainRating || rated[o.id]
                              ? t("tripHistoryYourCustomerRating")
                              : t("tripHistoryRateCustomer")}
                          </p>

                          {o.captainRating || rated[o.id] ? (
                            <span className="rounded-full border border-[#F5D99A] bg-[#FFF6DF] px-2.5 py-1 text-[9px] font-extrabold text-[#95620A] sm:text-[10px]">
                              {t("tripHistoryRatingSubmitted")}
                            </span>
                          ) : (
                            <span className="text-[10px] text-[#999087] sm:text-xs">
                              {t("tripHistoryShareExperience")}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFFAF6] py-2.5 sm:rounded-xl sm:py-3">
                          <Stars
                            value={stars}
                            disabled={
                              !!o.captainRating ||
                              busyId === o.id ||
                              !!rated[o.id]
                            }
                            onPick={(n) => rate(o, n)}
                          />
                        </div>

                        {busyId === o.id && (
                          <p className="mt-2 text-center text-[10px] font-medium text-[#C9560A] sm:text-xs">
                            {t("tripHistorySavingRating")}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
