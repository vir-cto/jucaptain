
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   collection,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   where,
// } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";

// type Period = "TODAY" | "WEEK" | "MONTH" | "ALL";

// type Settlement = {
//   id: string;
//   settlementId?: string;
//   captainId?: string;
//   grossEarningPaise?: number;
//   deductionPaise?: number;
//   payoutPaise?: number;
//   status?: string;
//   periodStart?: unknown;
//   periodEnd?: unknown;
//   createdAt?: unknown;
//   updatedAt?: unknown;
//   calculationVersion?: string;
// };

// function money(value: number | undefined): string {
//   if (typeof value !== "number" || !Number.isSafeInteger(value)) {
//     return "Not available";
//   }

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   }).format(value / 100);
// }

// function toDate(value: unknown): Date | null {
//   if (
//     value &&
//     typeof value === "object" &&
//     "toDate" in value &&
//     typeof value.toDate === "function"
//   ) {
//     const result = value.toDate();

//     return result instanceof Date && !Number.isNaN(result.getTime())
//       ? result
//       : null;
//   }

//   if (value instanceof Date && !Number.isNaN(value.getTime())) {
//     return value;
//   }

//   if (typeof value === "string" || typeof value === "number") {
//     const result = new Date(value);

//     return Number.isNaN(result.getTime()) ? null : result;
//   }

//   return null;
// }

// function formatDate(value: unknown): string {
//   const date = toDate(value);

//   return date
//     ? date.toLocaleDateString("en-IN", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       })
//     : "Date unavailable";
// }

// function getPeriodStart(period: Period): Date | null {
//   const now = new Date();
//   const start = new Date(now);

//   start.setHours(0, 0, 0, 0);

//   if (period === "TODAY") return start;

//   if (period === "WEEK") {
//     const daysSinceMonday = (now.getDay() + 6) % 7;
//     start.setDate(start.getDate() - daysSinceMonday);
//     return start;
//   }

//   if (period === "MONTH") {
//     start.setDate(1);
//     return start;
//   }

//   return null;
// }

// function statusStyle(status: string): string {
//   switch (status) {
//     case "PAID":
//       return "bg-green-50 text-green-700";
//     case "APPROVED":
//     case "CALCULATED":
//       return "bg-blue-50 text-blue-700";
//     case "FAILED":
//     case "HELD":
//       return "bg-red-50 text-red-700";
//     case "PROCESSING":
//       return "bg-amber-50 text-amber-800";
//     default:
//       return "bg-gray-100 text-gray-700";
//   }
// }

// function sumPaise(
//   rows: Settlement[],
//   field: "grossEarningPaise" | "deductionPaise" | "payoutPaise",
// ): number | null {
//   let total = 0;

//   for (const row of rows) {
//     const amount = row[field];

//     if (typeof amount !== "number" || !Number.isSafeInteger(amount)) {
//       return null;
//     }

//     total += amount;

//     if (!Number.isSafeInteger(total)) {
//       return null;
//     }
//   }

//   return total;
// }

// export default function EarningsPage() {
//   const [period, setPeriod] = useState<Period>("TODAY");
//   const [settlements, setSettlements] = useState<Settlement[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let stopSettlements: (() => void) | undefined;

//     const stopAuth = onAuthStateChanged(auth, (user) => {
//       stopSettlements?.();
//       stopSettlements = undefined;
//       setSettlements([]);
//       setError("");

//       if (!user) {
//         setError("Please sign in to view your earnings.");
//         setLoading(false);
//         return;
//       }

//       setLoading(true);

//       const captainId = user.uid;

//       const settlementsQuery = query(
//         collection(db, "settlements"),
//         where("captainId", "==", captainId),
//         orderBy("createdAt", "desc"),
//         limit(200),
//       );

//       stopSettlements = onSnapshot(
//         settlementsQuery,
//         (snapshot) => {
//           const rows = snapshot.docs.map((item) => ({
//             id: item.id,
//             ...item.data(),
//           })) as Settlement[];

//           setSettlements(rows);
//           setError("");
//           setLoading(false);
//         },
//         (listenerError) => {
//           console.error("Earnings listener failed:", listenerError);
//           setError(
//             "Unable to load settlement history. Check your connection, Firestore rules and required query index.",
//           );
//           setLoading(false);
//         },
//       );
//     });

//     return () => {
//       stopAuth();
//       stopSettlements?.();
//     };
//   }, []);

//   const filteredSettlements = useMemo(() => {
//     const start = getPeriodStart(period);

//     if (!start) return settlements;

//     return settlements.filter((settlement) => {
//       const date =
//         toDate(settlement.periodStart) ??
//         toDate(settlement.createdAt);

//       return date !== null && date >= start;
//     });
//   }, [period, settlements]);

//   const gross = sumPaise(filteredSettlements, "grossEarningPaise");
//   const deductions = sumPaise(filteredSettlements, "deductionPaise");
//   const payout = sumPaise(filteredSettlements, "payoutPaise");

//   return (
//     <main className="min-h-screen bg-gray-50 px-4 py-6 pb-28 sm:px-6">
//       <section className="mx-auto max-w-4xl">
//         <Link
//           href="/profile"
//           className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
//         >
//           <span aria-hidden="true">←</span> Back to Profile
//         </Link>

//         <section className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
//           <p className="text-sm font-semibold text-orange-700">
//             JUONE · CAPTAIN FINANCE
//           </p>

//           <h1 className="mt-2 text-2xl font-bold text-gray-900">
//             Earnings &amp; Incentives
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-gray-600">
//             Review recorded earnings, deductions, payouts and settlement
//             status.
//           </p>

//           <div
//             className="mt-6 flex flex-wrap gap-2"
//             aria-label="Filter earnings period"
//           >
//             {(
//               [
//                 ["TODAY", "Today"],
//                 ["WEEK", "This Week"],
//                 ["MONTH", "This Month"],
//                 ["ALL", "All Time"],
//               ] as const
//             ).map(([value, label]) => (
//               <button
//                 key={value}
//                 type="button"
//                 onClick={() => setPeriod(value)}
//                 aria-pressed={period === value}
//                 className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
//                   period === value
//                     ? "bg-orange-600 text-white"
//                     : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
//                 }`}
//               >
//                 {label}
//               </button>
//             ))}
//           </div>

//           {loading ? (
//             <div className="mt-7 rounded-xl bg-gray-50 p-6 text-sm text-gray-600">
//               Loading earnings and settlements...
//             </div>
//           ) : error ? (
//             <div
//               role="alert"
//               className="mt-7 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
//             >
//               {error}
//             </div>
//           ) : (
//             <>
//               <div className="mt-6 grid gap-4 sm:grid-cols-3">
//                 <article className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
//                   <p className="text-sm text-gray-600">Gross earnings</p>
//                   <p className="mt-2 break-words text-xl font-bold text-gray-900">
//                     {money(gross ?? undefined)}
//                   </p>
//                 </article>

//                 <article className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
//                   <p className="text-sm text-gray-600">Recorded deductions</p>
//                   <p className="mt-2 break-words text-xl font-bold text-gray-900">
//                     {money(deductions ?? undefined)}
//                   </p>
//                 </article>

//                 <article className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
//                   <p className="text-sm text-gray-600">Recorded payouts</p>
//                   <p className="mt-2 break-words text-xl font-bold text-gray-900">
//                     {money(payout ?? undefined)}
//                   </p>
//                 </article>
//               </div>

//               <div className="mt-7">
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <h2 className="text-lg font-bold text-gray-900">
//                     Settlement history
//                   </h2>
//                   <span className="text-sm text-gray-500">
//                     {filteredSettlements.length} record(s)
//                   </span>
//                 </div>

//                 {filteredSettlements.length === 0 ? (
//                   <div className="mt-4 rounded-xl border border-dashed border-gray-200 p-6 text-center">
//                     <p className="font-semibold text-gray-800">
//                       No settlements for this period
//                     </p>
//                     <p className="mt-2 text-sm leading-6 text-gray-500">
//                       When JuERP records settlements for your account, they
//                       will appear here.
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="mt-4 space-y-3">
//                     {filteredSettlements.map((settlement) => {
//                       const status = settlement.status || "NOT AVAILABLE";

//                       return (
//                         <article
//                           key={settlement.id}
//                           className="rounded-xl border border-gray-100 p-4 sm:p-5"
//                         >
//                           <div className="flex flex-wrap items-start justify-between gap-3">
//                             <div>
//                               <p className="font-semibold text-gray-900">
//                                 Settlement
//                               </p>
//                               <p className="mt-1 break-all text-xs text-gray-500">
//                                 ID:{" "}
//                                 {settlement.settlementId || settlement.id}
//                               </p>
//                               <p className="mt-1 text-sm text-gray-600">
//                                 Period start:{" "}
//                                 {formatDate(settlement.periodStart)}
//                               </p>
//                             </div>

//                             <span
//                               className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(status)}`}
//                             >
//                               {status.replaceAll("_", " ")}
//                             </span>
//                           </div>

//                           <div className="mt-4 grid gap-3 sm:grid-cols-3">
//                             <div>
//                               <p className="text-xs text-gray-500">Gross</p>
//                               <p className="mt-1 font-semibold text-gray-900">
//                                 {money(settlement.grossEarningPaise)}
//                               </p>
//                             </div>
//                             <div>
//                               <p className="text-xs text-gray-500">
//                                 Deductions
//                               </p>
//                               <p className="mt-1 font-semibold text-gray-900">
//                                 {money(settlement.deductionPaise)}
//                               </p>
//                             </div>
//                             <div>
//                               <p className="text-xs text-gray-500">Payout</p>
//                               <p className="mt-1 font-semibold text-gray-900">
//                                 {money(settlement.payoutPaise)}
//                               </p>
//                             </div>
//                           </div>

//                           <p className="mt-3 text-xs text-gray-500">
//                             Created: {formatDate(settlement.createdAt)}
//                           </p>
//                         </article>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>

//               <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
//                 Incentives and tips are not separately calculated or invented
//                 by this page. They should be displayed when their verified
//                 records and fields are available from the authoritative
//                 backend ledger.
//               </div>
//             </>
//           )}
//         </section>
//       </section>
//     </main>
//   );
// }








"use client";

import CaptainEarningsView from "@/components/earnings/CaptainEarningsView";

export default function EarningsPage() {
  return <CaptainEarningsView service="ride" />;
}