// // "use client";

// // import { useEffect, useMemo, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { onAuthStateChanged } from "firebase/auth";
// // import {
// //   collection,
// //   doc,
// //   limit,
// //   onSnapshot,
// //   orderBy,
// //   query,
// //   where,
// // } from "firebase/firestore";

// // import { auth, db } from "@/lib/firebase";
// // import { formatPaise } from "@/utils/currency";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import type { CaptainService } from "@/components/common/BottomNav";
// // import PayDuesButton from "@/components/payments/PayDuesButton";
// // import CaptainStatusCards from "@/components/captain/CaptainStatusCards";

// // type Period = "today" | "week" | "month" | "all";

// // interface LedgerRow {
// //   id: string;
// //   type?: string;
// //   service?: string;
// //   method?: string;
// //   orderId?: string;
// //   farePaise?: number;
// //   surgePaise?: number;
// //   earnedPaise?: number;
// //   creditPaise?: number;
// //   duePaise?: number;
// //   commissionPaise?: number;
// //   payoutPaise?: number;
// //   offsetPaise?: number;
// //   weekId?: string;
// //   createdAtMs?: number;
// // }

// // interface Money {
// //   walletPaise: number;
// //   duePaise: number;
// //   pendingPayoutPaise: number;
// //   lifetimePayoutPaise: number;
// //   blocked: boolean;
// // }

// // const EMPTY: Money = {
// //   walletPaise: 0,
// //   duePaise: 0,
// //   pendingPayoutPaise: 0,
// //   lifetimePayoutPaise: 0,
// //   blocked: false,
// // };

// // const PERIODS: { id: Period; label: string }[] = [
// //   { id: "today", label: "Today" },
// //   { id: "week", label: "This week" },
// //   { id: "month", label: "This month" },
// //   { id: "all", label: "All time" },
// // ];

// // function startOf(period: Period): number | null {
// //   const now = new Date();

// //   if (period === "all") return null;

// //   if (period === "today") {
// //     return new Date(
// //       now.getFullYear(),
// //       now.getMonth(),
// //       now.getDate()
// //     ).getTime();
// //   }

// //   if (period === "week") {
// //     return Date.now() - 7 * 86_400_000;
// //   }

// //   return new Date(
// //     now.getFullYear(),
// //     now.getMonth(),
// //     1
// //   ).getTime();
// // }

// // function rowTitle(r: LedgerRow): string {
// //   if (r.type === "TRIP_SETTLEMENT") return r.service ?? "Trip";

// //   if (r.type === "WEEKLY_NETTING") {
// //     return `Weekly settlement${r.weekId ? ` · ${r.weekId}` : ""}`;
// //   }

// //   if (r.type === "DUE_PAYMENT") return "Dues paid";

// //   return r.type ?? "Entry";
// // }

// // function rowAmount(r: LedgerRow): number {
// //   if (r.type === "TRIP_SETTLEMENT") {
// //     return Number(r.earnedPaise ?? r.creditPaise ?? 0);
// //   }

// //   if (r.type === "WEEKLY_NETTING") {
// //     return Number(r.payoutPaise ?? 0);
// //   }

// //   if (r.type === "DUE_PAYMENT") {
// //     return Number(r.duePaise ?? 0);
// //   }

// //   return Number(r.creditPaise ?? 0);
// // }

// // /* --------------------------------
// //    Earnings Summary Card
// // --------------------------------- */

// // function SummaryCard({
// //   icon,
// //   label,
// //   amount,
// //   description,
// //   variant = "orange",
// // }: {
// //   icon: string;
// //   label: string;
// //   amount: string;
// //   description?: string;
// //   variant?: "orange" | "green" | "cream" | "red";
// // }) {
// //   const styles = {
// //     orange: {
// //       card: "border-orange-100 bg-white",
// //       label: "text-[#C66A19]",
// //       icon: "bg-[#FFF0E3] text-[#D96510]",
// //       accent: "bg-[#F47B20]",
// //       amount: "text-[#142B49]",
// //     },
// //     green: {
// //       card: "border-green-100 bg-white",
// //       label: "text-green-700",
// //       icon: "bg-green-50 text-green-700",
// //       accent: "bg-green-500",
// //       amount: "text-[#142B49]",
// //     },
// //     cream: {
// //       card: "border-[#E9EDF2] bg-white",
// //       label: "text-gray-500",
// //       icon: "bg-[#EEF3F9] text-[#142B49]",
// //       accent: "bg-[#142B49]",
// //       amount: "text-[#142B49]",
// //     },
// //     red: {
// //       card: "border-red-100 bg-white",
// //       label: "text-red-700",
// //       icon: "bg-red-50 text-red-600",
// //       accent: "bg-red-500",
// //       amount: "text-red-700",
// //     },
// //   };

// //   const style = styles[variant];

// //   return (
// //     <div
// //       className={`
// //         group relative overflow-hidden
// //         rounded-2xl border p-5
// //         shadow-[0_4px_20px_rgba(20,43,73,0.04)]
// //         transition-all duration-200
// //         hover:-translate-y-1
// //         hover:shadow-[0_10px_28px_rgba(20,43,73,0.09)]
// //         ${style.card}
// //       `}
// //     >
// //       <div className="flex items-start justify-between gap-3">
// //         <div className="min-w-0">
// //           <p className={`text-sm font-bold ${style.label}`}>
// //             {label}
// //           </p>

// //           <p className="mt-4 break-words text-2xl font-extrabold tracking-tight sm:text-3xl text-[#142B49]">
// //             {amount}
// //           </p>

// //           {description && (
// //             <p className="mt-2 text-xs leading-relaxed text-gray-400">
// //               {description}
// //             </p>
// //           )}
// //         </div>

// //         <span
// //           className={`
// //             flex h-12 w-12 shrink-0
// //             items-center justify-center
// //             rounded-2xl text-xl font-black
// //             transition-transform duration-200
// //             group-hover:scale-110
// //             ${style.icon}
// //           `}
// //         >
// //           {icon}
// //         </span>
// //       </div>

// //       <div className={`absolute bottom-0 left-0 h-1 w-full ${style.accent}`} />
// //     </div>
// //   );
// // }

// // /* --------------------------------
// //    Captain Money Panel
// // --------------------------------- */

// // export function CaptainMoneyPanel() {
// //   const [uid, setUid] = useState<string | null>(null);
// //   const [ready, setReady] = useState(false);
// //   const [period, setPeriod] = useState<Period>("today");
// //   const [money, setMoney] = useState<Money>(EMPTY);
// //   const [rows, setRows] = useState<LedgerRow[]>([]);
// //   const [error, setError] = useState("");

// //   useEffect(
// //     () =>
// //       onAuthStateChanged(auth, (u) => {
// //         setUid(u?.uid ?? null);
// //         setReady(true);
// //       }),
// //     []
// //   );

// //   useEffect(() => {
// //     if (!uid) return;

// //     const offCap = onSnapshot(
// //       doc(db, "captains", uid),
// //       (s) => {
// //         const d = s.data() ?? {};
// //         const status = String(d.accountBlockStatus ?? "");

// //         setMoney({
// //           walletPaise: Number(d.walletBalancePaise ?? 0),
// //           duePaise: Number(d.duePaise ?? 0),
// //           pendingPayoutPaise: Number(d.pendingPayoutPaise ?? 0),
// //           lifetimePayoutPaise: Number(d.lifetimePayoutPaise ?? 0),
// //           blocked:
// //             status === "BLOCKED_DUE" ||
// //             status === "BLOCKED_ADMIN",
// //         });
// //       },
// //       (e) => setError(e.message)
// //     );

// //     const ledgerQuery = query(
// //       collection(db, "captain_ledger"),
// //       where("captainId", "==", uid),
// //       orderBy("createdAtMs", "desc"),
// //       limit(100)
// //     );

// //     const offLedger = onSnapshot(
// //       ledgerQuery,
// //       (s) => {
// //         setRows(
// //           s.docs.map(
// //             (d) => ({ id: d.id, ...d.data() }) as LedgerRow
// //           )
// //         );
// //         setError("");
// //       },
// //       (e) => setError(e.message)
// //     );

// //     return () => {
// //       offCap();
// //       offLedger();
// //     };
// //   }, [uid]);

// //   const from = startOf(period);

// //   const shown = useMemo(
// //     () =>
// //       rows.filter(
// //         (r) =>
// //           from === null ||
// //           Number(r.createdAtMs ?? 0) >= from
// //       ),
// //     [rows, from]
// //   );

// //   const earned = shown
// //     .filter((r) => r.type === "TRIP_SETTLEMENT")
// //     .reduce(
// //       (n, r) => n + Number(r.earnedPaise ?? 0),
// //       0
// //     );

// //   if (!ready) {
// //     return (
// //       <div className="flex min-h-[250px] items-center justify-center bg-[#FFFAF6]">
// //         <p className="text-sm font-medium text-[#78716C]">
// //           Loading earnings...
// //         </p>
// //       </div>
// //     );
// //   }

// //   if (!uid) {
// //     return (
// //       <div className="flex min-h-[250px] items-center justify-center bg-[#FFFAF6]">
// //         <p className="text-sm font-medium text-[#78716C]">
// //           Please log in to view your earnings.
// //         </p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen w-full space-y-7 bg-[#FFFAF6] px-3 pb-10 pt-5 sm:px-6 sm:pt-7 lg:px-8">

// //       {/* Earnings Hero */}
// //       <section className="
// //         relative overflow-hidden
// //         rounded-3xl bg-[#142B49]
// //         p-5 shadow-[0_8px_28px_rgba(20,43,73,0.12)]
// //         sm:p-8 lg:p-9
// //       ">
// //         <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/[0.04]" />
// //         <div className="absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-[#F47B20]/10" />

// //         <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
// //           <div className="flex min-w-0 items-center gap-4 sm:gap-5">
// //             <div className="
// //               flex h-14 w-14 shrink-0
// //               items-center justify-center
// //               rounded-2xl bg-[#F47B20]
// //               text-3xl font-extrabold text-white
// //               shadow-lg shadow-black/10
// //               sm:h-20 sm:w-20 sm:text-4xl
// //             ">
// //               ₹
// //             </div>

// //             <div className="min-w-0">
// //               <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F7A15F] sm:text-xs">
// //                 JUONE CAPTAIN
// //               </p>

// //               <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
// //                 Your Earnings
// //               </h2>

// //               <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
// //                 Track your wallet, dues and payouts in one place.
// //               </p>

// //               <div className="mt-4 h-1 w-14 rounded-full bg-[#F47B20]" />
// //             </div>
// //           </div>

// //           <div className="
// //             flex items-center gap-3
// //             rounded-2xl border border-white/10
// //             bg-white/10 p-4 backdrop-blur-sm
// //             lg:min-w-[220px]
// //           ">
// //             <div className="
// //               flex h-11 w-11 shrink-0
// //               items-center justify-center
// //               rounded-xl bg-[#F47B20]
// //               text-xl text-white
// //             ">
// //               ↗
// //             </div>

// //             <div>
// //               <p className="font-bold text-white">
// //                 Live Earnings
// //               </p>
// //               <p className="mt-1 text-xs text-white/55">
// //                 Updated from your trips
// //               </p>
// //             </div>

// //             <span className="ml-auto h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.7)]" />
// //           </div>
// //         </div>

// //         <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F7A15F] to-transparent" />
// //       </section>

// //       {/* Account Warning */}
// //       {money.blocked && (
// //         <div className="
// //           flex items-start gap-3
// //           rounded-2xl border border-red-200
// //           bg-red-50 p-4 text-sm text-red-700
// //         ">
// //           <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-lg">
// //             ⚠️
// //           </span>

// //           <div>
// //             <p className="font-extrabold">
// //               Account restricted
// //             </p>
// //             <p className="mt-1 leading-relaxed">
// //               New orders are paused until the dues are cleared.
// //             </p>
// //           </div>
// //         </div>
// //       )}

// //       {/* Financial Overview */}
// //       <section className="w-full">
// //         <div className="mb-5">
// //           <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#D96510] sm:text-xs">
// //             Financial Overview
// //           </p>

// //           <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
// //             Wallet & Payout Summary
// //           </h2>

// //           <p className="mt-1 text-sm text-gray-500">
// //             Your complete financial summary.
// //           </p>
// //         </div>

// //         <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
// //           <SummaryCard
// //             icon="₹"
// //             label="Wallet Balance"
// //             amount={formatPaise(money.walletPaise)}
// //             description="Available in your wallet"
// //             variant="orange"
// //           />

// //           <SummaryCard
// //             icon="!"
// //             label="Outstanding Dues"
// //             amount={formatPaise(money.duePaise)}
// //             description="Amount to be cleared"
// //             variant="red"
// //           />

// //           <SummaryCard
// //             icon="◷"
// //             label="Pending Weekly Payout"
// //             amount={formatPaise(money.pendingPayoutPaise)}
// //             description="Set by accounts. You cannot change this."
// //             variant="cream"
// //           />

// //           <SummaryCard
// //             icon="✓"
// //             label="Total Paid Out"
// //             amount={formatPaise(money.lifetimePayoutPaise)}
// //             description="Lifetime payout amount"
// //             variant="green"
// //           />
// //         </div>
// //       </section>

// //       {/* Captain Status */}
// //       <section className="w-full space-y-3">
// //         <CaptainStatusCards />
// //       </section>

// //       {/* Manage Dues */}
// //       <section className="
// //         w-full overflow-hidden
// //         rounded-2xl border border-[#E9EDF2]
// //         bg-white
// //         shadow-[0_4px_20px_rgba(20,43,73,0.04)]
// //       ">
// //         <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
// //           <div className="flex min-w-0 items-center gap-3">
// //             <div className="
// //               flex h-12 w-12 shrink-0
// //               items-center justify-center
// //               rounded-2xl bg-[#FFF0E3]
// //               text-xl font-black text-[#D96510]
// //             ">
// //               ₹
// //             </div>

// //             <div className="min-w-0">
// //               <h3 className="text-base font-extrabold text-[#142B49] sm:text-lg">
// //                 Manage your dues
// //               </h3>

// //               <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
// //                 Clear outstanding dues using the available payment option.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="shrink-0">
// //             <PayDuesButton duePaise={money.duePaise} />
// //           </div>
// //         </div>

// //         <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F7A15F] to-transparent" />
// //       </section>

// //       {/* Transaction History */}
// //       <section className="w-full">
// //         <div className="mb-5">
// //           <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#D96510] sm:text-xs">
// //             Transaction Activity
// //           </p>

// //           <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
// //             Earnings History
// //           </h2>

// //           <p className="mt-1 text-sm text-gray-500">
// //             View your settlements and payment records.
// //           </p>
// //         </div>

// //         {/* Period Filters */}
// //         <div className="
// //           mb-5 flex w-full gap-2
// //           overflow-x-auto pb-1
// //         ">
// //           {PERIODS.map(({ id, label }) => (
// //             <button
// //               key={id}
// //               type="button"
// //               onClick={() => setPeriod(id)}
// //               className={`
// //                 shrink-0 rounded-xl
// //                 border px-4 py-2.5
// //                 text-xs font-bold
// //                 transition-all duration-200
// //                 sm:text-sm
// //                 ${
// //                   period === id
// //                     ? "border-[#F47B20] bg-[#F47B20] text-white shadow-md shadow-orange-200/50"
// //                     : "border-[#E9EDF2] bg-white text-[#64748B] hover:border-orange-200 hover:bg-orange-50 hover:text-[#D96510]"
// //                 }
// //               `}
// //             >
// //               {label}
// //             </button>
// //           ))}
// //         </div>

// //         {/* Selected Period Earnings */}
// //         <div className="
// //           mb-5 flex flex-col justify-between gap-4
// //           overflow-hidden rounded-2xl
// //           border border-orange-100
// //           bg-white p-5
// //           shadow-[0_4px_18px_rgba(20,43,73,0.04)]
// //           sm:flex-row sm:items-center sm:p-6
// //         ">
// //           <div>
// //             <p className="text-xs font-bold text-gray-500 sm:text-sm">
// //               Earned in this period
// //             </p>

// //             <p className="mt-2 text-2xl font-extrabold tracking-tight text-[#142B49] sm:text-3xl">
// //               {formatPaise(earned)}
// //             </p>

// //             <div className="mt-3 h-1 w-12 rounded-full bg-[#F47B20]" />
// //           </div>

// //           <span className="
// //             w-fit rounded-xl
// //             border border-orange-100
// //             bg-[#FFFAF6] px-4 py-2
// //             text-xs font-extrabold text-[#D96510]
// //           ">
// //             {PERIODS.find((p) => p.id === period)?.label}
// //           </span>
// //         </div>

// //         {/* Error Message */}
// //         {error && (
// //           <div className="
// //             mb-4 rounded-xl
// //             border border-red-200
// //             bg-red-50 p-4
// //             text-sm text-red-700
// //           ">
// //             {error}
// //           </div>
// //         )}

// //         {/* Empty State */}
// //         {shown.length === 0 && !error && (
// //           <div className="
// //             rounded-2xl border border-dashed
// //             border-[#DCE3EB] bg-white
// //             px-5 py-14 text-center
// //           ">
// //             <div className="
// //               mx-auto flex h-16 w-16
// //               items-center justify-center
// //               rounded-2xl bg-[#EEF3F9]
// //               text-2xl
// //             ">
// //               📊
// //             </div>

// //             <h3 className="mt-4 font-extrabold text-[#142B49]">
// //               No transactions yet
// //             </h3>

// //             <p className="mt-2 text-sm text-gray-500">
// //               Your earnings and payment records will appear here.
// //             </p>
// //           </div>
// //         )}

// //         {/* Ledger Entries */}
// //         <div className="w-full space-y-3">
// //           {shown.map((r) => (
// //             <article
// //               key={r.id}
// //               className="
// //                 w-full overflow-hidden
// //                 rounded-2xl border border-[#E9EDF2]
// //                 bg-white p-4
// //                 shadow-[0_3px_16px_rgba(20,43,73,0.035)]
// //                 transition-all duration-200
// //                 hover:border-orange-100
// //                 hover:shadow-[0_6px_22px_rgba(20,43,73,0.07)]
// //                 sm:p-5
// //               "
// //             >
// //               <div className="flex items-start justify-between gap-3">
// //                 <div className="flex min-w-0 items-start gap-3">
// //                   <div className="
// //                     flex h-11 w-11 shrink-0
// //                     items-center justify-center
// //                     rounded-xl bg-[#FFF0E3]
// //                     text-lg text-[#D96510]
// //                   ">
// //                     {r.type === "TRIP_SETTLEMENT"
// //                       ? "🚕"
// //                       : r.type === "WEEKLY_NETTING"
// //                         ? "🏦"
// //                         : r.type === "DUE_PAYMENT"
// //                           ? "✓"
// //                           : "💳"}
// //                   </div>

// //                   <div className="min-w-0">
// //                     <p className="break-words text-sm font-extrabold text-[#142B49] sm:text-base">
// //                       {rowTitle(r)}
// //                     </p>

// //                     <p className="mt-1 break-words text-[11px] leading-5 text-gray-400 sm:text-xs">
// //                       {r.createdAtMs
// //                         ? new Date(r.createdAtMs).toLocaleString("en-IN")
// //                         : ""}
// //                       {r.method ? ` · ${r.method}` : ""}
// //                       {r.orderId
// //                         ? ` · ${r.orderId.slice(0, 8)}`
// //                         : ""}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <p className="shrink-0 text-sm font-extrabold text-[#D96510] sm:text-base">
// //                   {formatPaise(rowAmount(r))}
// //                 </p>
// //               </div>

// //               {/* Trip Settlement Details */}
// //               {r.type === "TRIP_SETTLEMENT" && (
// //                 <div className="
// //                   mt-4 rounded-xl
// //                   border border-[#E9EDF2]
// //                   bg-[#F8FAFC] p-3 sm:p-4
// //                 ">
// //                   <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
// //                     Settlement Breakdown
// //                   </p>

// //                   <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-gray-600">
// //                     <span>
// //                       Fare: <strong className="text-[#142B49]">{formatPaise(r.farePaise)}</strong>
// //                     </span>

// //                     {Number(r.surgePaise) > 0 && (
// //                       <span>
// //                         Surge: <strong className="text-[#142B49]">{formatPaise(r.surgePaise)}</strong>
// //                       </span>
// //                     )}

// //                     {Number(r.commissionPaise) > 0 && (
// //                       <span>
// //                         Commission: <strong className="text-[#142B49]">{formatPaise(r.commissionPaise)}</strong>
// //                       </span>
// //                     )}

// //                     {Number(r.creditPaise) > 0 && (
// //                       <span className="font-semibold text-green-700">
// //                         Wallet +{formatPaise(r.creditPaise)}
// //                       </span>
// //                     )}

// //                     {Number(r.duePaise) > 0 && (
// //                       <span className="font-semibold text-red-600">
// //                         Due +{formatPaise(r.duePaise)}
// //                       </span>
// //                     )}
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Weekly Settlement Details */}
// //               {r.type === "WEEKLY_NETTING" && (
// //                 <div className="
// //                   mt-4 rounded-xl
// //                   border border-[#E9EDF2]
// //                   bg-[#F8FAFC] p-3 sm:p-4
// //                 ">
// //                   <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
// //                     Weekly Settlement Breakdown
// //                   </p>

// //                   <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-gray-600">
// //                     <span>
// //                       Dues cleared: <strong className="text-[#142B49]">{formatPaise(r.offsetPaise)}</strong>
// //                     </span>

// //                     <span>
// //                       Moved to payout: <strong className="text-green-700">{formatPaise(r.payoutPaise)}</strong>
// //                     </span>
// //                   </div>
// //                 </div>
// //               )}
// //             </article>
// //           ))}
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }

// // /* --------------------------------
// //    Main Earnings Page
// // --------------------------------- */

// // export default function CaptainEarningsView({
// //   service,
// // }: {
// //   service: CaptainService;
// // }) {
// //   const router = useRouter();

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="earnings"
// //       title="Earnings"
// //       subtitle="Live from your trips"
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}`)}
// //     >
// //       <CaptainMoneyPanel />
// //     </CaptainShell>
// //   );
// // }





// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   collection,
//   doc,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   where,
// } from "firebase/firestore";

// import { auth, db } from "@/lib/firebase";
// import { formatPaise } from "@/utils/currency";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import type { CaptainService } from "@/components/common/BottomNav";
// import PayDuesButton from "@/components/payments/PayDuesButton";
// import CaptainStatusCards from "@/components/captain/CaptainStatusCards";

// type Period = "today" | "week" | "month" | "all";

// interface LedgerRow {
//   id: string;
//   type?: string;
//   service?: string;
//   method?: string;
//   orderId?: string;
//   farePaise?: number;
//   surgePaise?: number;
//   earnedPaise?: number;
//   creditPaise?: number;
//   duePaise?: number;
//   commissionPaise?: number;
//   payoutPaise?: number;
//   offsetPaise?: number;
//   weekId?: string;
//   createdAtMs?: number;
// }

// interface Money {
//   walletPaise: number;
//   duePaise: number;
//   pendingPayoutPaise: number;
//   lifetimePayoutPaise: number;
//   blocked: boolean;
// }

// const EMPTY: Money = {
//   walletPaise: 0,
//   duePaise: 0,
//   pendingPayoutPaise: 0,
//   lifetimePayoutPaise: 0,
//   blocked: false,
// };

// const PERIODS: { id: Period; label: string }[] = [
//   { id: "today", label: "Today" },
//   { id: "week", label: "This week" },
//   { id: "month", label: "This month" },
//   { id: "all", label: "All time" },
// ];

// function startOf(period: Period): number | null {
//   const now = new Date();

//   if (period === "all") return null;

//   if (period === "today") {
//     return new Date(
//       now.getFullYear(),
//       now.getMonth(),
//       now.getDate()
//     ).getTime();
//   }

//   if (period === "week") {
//     return Date.now() - 7 * 86_400_000;
//   }

//   return new Date(
//     now.getFullYear(),
//     now.getMonth(),
//     1
//   ).getTime();
// }

// function rowTitle(r: LedgerRow): string {
//   if (r.type === "TRIP_SETTLEMENT") return r.service ?? "Trip";

//   if (r.type === "WEEKLY_NETTING") {
//     return `Weekly settlement${r.weekId ? ` · ${r.weekId}` : ""}`;
//   }

//   if (r.type === "DUE_PAYMENT") return "Dues paid";

//   return r.type ?? "Entry";
// }

// function rowAmount(r: LedgerRow): number {
//   if (r.type === "TRIP_SETTLEMENT") {
//     return Number(r.earnedPaise ?? r.creditPaise ?? 0);
//   }

//   if (r.type === "WEEKLY_NETTING") {
//     return Number(r.payoutPaise ?? 0);
//   }

//   if (r.type === "DUE_PAYMENT") {
//     return Number(r.duePaise ?? 0);
//   }

//   return Number(r.creditPaise ?? 0);
// }

// /* Earnings Summary Card */

// function SummaryCard({
//   icon,
//   label,
//   amount,
//   description,
//   variant = "orange",
// }: {
//   icon: string;
//   label: string;
//   amount: string;
//   description?: string;
//   variant?: "orange" | "green" | "cream" | "red";
// }) {
//   const styles = {
//     orange: {
//       card: "border-orange-100 bg-white",
//       label: "text-[#C66A19]",
//       icon: "bg-[#FFF0E3] text-[#D96510]",
//       accent: "bg-[#F47B20]",
//     },
//     green: {
//       card: "border-green-100 bg-white",
//       label: "text-green-700",
//       icon: "bg-green-50 text-green-700",
//       accent: "bg-green-500",
//     },
//     cream: {
//       card: "border-[#E9EDF2] bg-white",
//       label: "text-gray-500",
//       icon: "bg-[#EEF3F9] text-[#142B49]",
//       accent: "bg-[#142B49]",
//     },
//     red: {
//       card: "border-red-100 bg-white",
//       label: "text-red-700",
//       icon: "bg-red-50 text-red-600",
//       accent: "bg-red-500",
//     },
//   };

//   const style = styles[variant];

//   return (
//     <div
//       className={`
//         group relative flex min-w-0 flex-col justify-between
//         overflow-hidden rounded-xl border p-3
//         shadow-[0_3px_14px_rgba(20,43,73,0.04)]
//         transition-all duration-200
//         sm:rounded-2xl sm:p-5
//         sm:hover:-translate-y-1
//         sm:hover:shadow-[0_10px_28px_rgba(20,43,73,0.09)]
//         ${style.card}
//       `}
//     >
//       <div className="flex items-start justify-between gap-2">
//         <div className="min-w-0">
//           <p className={`text-[11px] font-bold leading-4 sm:text-sm sm:leading-normal ${style.label}`}>
//             {label}
//           </p>

//           <p className="mt-2 break-words text-lg font-extrabold tracking-tight text-[#142B49] sm:mt-4 sm:text-2xl lg:text-3xl">
//             {amount}
//           </p>

//           {description && (
//             <p className="mt-1.5 hidden text-xs leading-relaxed text-gray-400 sm:block">
//               {description}
//             </p>
//           )}
//         </div>

//         <span
//           className={`
//             flex h-8 w-8 shrink-0 items-center justify-center
//             rounded-lg text-sm font-black
//             sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl
//             ${style.icon}
//           `}
//         >
//           {icon}
//         </span>
//       </div>

//       <div className={`absolute bottom-0 left-0 h-1 w-full ${style.accent}`} />
//     </div>
//   );
// }

// /* Captain Money Panel */

// export function CaptainMoneyPanel() {
//   const [uid, setUid] = useState<string | null>(null);
//   const [ready, setReady] = useState(false);
//   const [period, setPeriod] = useState<Period>("today");
//   const [money, setMoney] = useState<Money>(EMPTY);
//   const [rows, setRows] = useState<LedgerRow[]>([]);
//   const [error, setError] = useState("");

//   useEffect(
//     () =>
//       onAuthStateChanged(auth, (u) => {
//         setUid(u?.uid ?? null);
//         setReady(true);
//       }),
//     []
//   );

//   useEffect(() => {
//     if (!uid) return;

//     const offCap = onSnapshot(
//       doc(db, "captains", uid),
//       (s) => {
//         const d = s.data() ?? {};
//         const status = String(d.accountBlockStatus ?? "");

//         setMoney({
//           walletPaise: Number(d.walletBalancePaise ?? 0),
//           duePaise: Number(d.duePaise ?? 0),
//           pendingPayoutPaise: Number(d.pendingPayoutPaise ?? 0),
//           lifetimePayoutPaise: Number(d.lifetimePayoutPaise ?? 0),
//           blocked:
//             status === "BLOCKED_DUE" ||
//             status === "BLOCKED_ADMIN",
//         });
//       },
//       (e) => setError(e.message)
//     );

//     const ledgerQuery = query(
//       collection(db, "captain_ledger"),
//       where("captainId", "==", uid),
//       orderBy("createdAtMs", "desc"),
//       limit(100)
//     );

//     const offLedger = onSnapshot(
//       ledgerQuery,
//       (s) => {
//         setRows(
//           s.docs.map(
//             (d) => ({ id: d.id, ...d.data() }) as LedgerRow
//           )
//         );
//         setError("");
//       },
//       (e) => setError(e.message)
//     );

//     return () => {
//       offCap();
//       offLedger();
//     };
//   }, [uid]);

//   const from = startOf(period);

//   const shown = useMemo(
//     () =>
//       rows.filter(
//         (r) =>
//           from === null ||
//           Number(r.createdAtMs ?? 0) >= from
//       ),
//     [rows, from]
//   );

//   const earned = shown
//     .filter((r) => r.type === "TRIP_SETTLEMENT")
//     .reduce(
//       (n, r) => n + Number(r.earnedPaise ?? 0),
//       0
//     );

//   if (!ready) {
//     return (
//       <div className="flex min-h-[250px] items-center justify-center bg-[#FFFAF6]">
//         <p className="text-sm font-medium text-[#78716C]">
//           Loading earnings...
//         </p>
//       </div>
//     );
//   }

//   if (!uid) {
//     return (
//       <div className="flex min-h-[250px] items-center justify-center bg-[#FFFAF6]">
//         <p className="text-sm font-medium text-[#78716C]">
//           Please log in to view your earnings.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen w-full space-y-4 bg-[#FFFAF6] px-3 pb-10 pt-2 sm:space-y-7 sm:px-6 sm:pt-7 lg:px-8">

//       {/* Earnings Hero */}
//       <section className="
//         relative overflow-hidden rounded-lg bg-[#142B49]
//         p-2.5 shadow-[0_4px_16px_rgba(20,43,73,0.10)]
//         sm:rounded-xl sm:p-4 lg:p-5
//       ">
//         <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/[0.04]" />
//         <div className="absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-[#F47B20]/10" />

//         <div className="relative flex flex-col justify-between gap-2 sm:gap-3 lg:flex-row lg:items-center">
//           <div className="flex min-w-0 items-center gap-2 sm:gap-3">
//             <div className="
//               flex h-8 w-8 shrink-0 items-center justify-center
//               rounded-md bg-[#F47B20] text-lg font-extrabold text-white
//               shadow-md shadow-black/10
//               sm:h-12 sm:w-12 sm:rounded-xl sm:text-2xl
//             ">
//               ₹
//             </div>

//             <div className="min-w-0">
//               <p className="text-[7px] font-extrabold uppercase tracking-[0.16em] text-[#F7A15F] sm:text-[9px] sm:tracking-[0.18em]">
//                 JUONE CAPTAIN
//               </p>

//               <h2 className="mt-0.5 text-base font-extrabold tracking-tight text-white sm:mt-1 sm:text-xl lg:text-2xl">
//                 Your Earnings
//               </h2>

//               <p className="mt-0.5 text-[9px] leading-3.5 text-white/65 sm:mt-1 sm:max-w-md sm:text-[11px] sm:leading-4">
//                 Track your wallet, dues and payouts in one place.
//               </p>

//               <div className="mt-1 h-0.5 w-6 rounded-full bg-[#F47B20] sm:mt-2 sm:w-9" />
//             </div>
//           </div>

//           <div className="
//             flex items-center gap-1.5 rounded-md
//             border border-white/10 bg-white/10 p-1.5
//             backdrop-blur-sm sm:gap-2 sm:rounded-xl sm:p-2.5
//             lg:min-w-[180px]
//           ">
//             <div className="
//               flex h-7 w-7 shrink-0 items-center justify-center
//               rounded-md bg-[#F47B20] text-xs text-white
//               sm:h-9 sm:w-9 sm:rounded-lg sm:text-base
//             ">
//               ↗
//             </div>

//             <div className="min-w-0">
//               <p className="text-[10px] font-bold text-white sm:text-xs">
//                 Live Earnings
//               </p>
//               <p className="mt-0.5 text-[8px] text-white/55 sm:mt-0.5 sm:text-[10px]">
//                 Updated from your trips
//               </p>
//             </div>

//             <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-green-400 sm:h-2 sm:w-2" />
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F7A15F] to-transparent" />
//       </section>

//       {/* Account Warning */}
//       {money.blocked && (
//         <div className="
//           flex items-start gap-3 rounded-xl
//           border border-red-200 bg-red-50 p-3
//           text-sm text-red-700 sm:rounded-2xl sm:p-4
//         ">
//           <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-base sm:h-9 sm:w-9">
//             ⚠️
//           </span>

//           <div>
//             <p className="font-extrabold">Account restricted</p>
//             <p className="mt-1 text-xs leading-relaxed sm:text-sm">
//               New orders are paused until the dues are cleared.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Financial Overview */}
//       <section className="w-full">
//         <div className="mb-3 sm:mb-5">
//           <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#D96510] sm:text-xs">
//             Financial Overview
//           </p>

//           <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
//             Wallet & Payout Summary
//           </h2>

//           <p className="mt-1 text-[11px] text-gray-500 sm:text-sm">
//             Your complete financial summary.
//           </p>
//         </div>

//         <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
//           <SummaryCard
//             icon="₹"
//             label="Wallet Balance"
//             amount={formatPaise(money.walletPaise)}
//             description="Available in your wallet"
//             variant="orange"
//           />

//           <SummaryCard
//             icon="!"
//             label="Outstanding Dues"
//             amount={formatPaise(money.duePaise)}
//             description="Amount to be cleared"
//             variant="red"
//           />

//           <SummaryCard
//             icon="◷"
//             label="Pending Weekly Payout"
//             amount={formatPaise(money.pendingPayoutPaise)}
//             description="Set by accounts. You cannot change this."
//             variant="cream"
//           />

//           <SummaryCard
//             icon="✓"
//             label="Total Paid Out"
//             amount={formatPaise(money.lifetimePayoutPaise)}
//             description="Lifetime payout amount"
//             variant="green"
//           />
//         </div>
//       </section>

//       {/* Captain Status */}
//       <section className="w-full space-y-2 sm:space-y-3">
//         <CaptainStatusCards />
//       </section>

//       {/* Manage Dues */}
//       <section className="
//         w-full overflow-hidden rounded-xl
//         border border-[#E9EDF2] bg-white
//         shadow-[0_4px_20px_rgba(20,43,73,0.04)]
//         sm:rounded-2xl
//       ">
//         <div className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
//           <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
//             <div className="
//               flex h-9 w-9 shrink-0 items-center justify-center
//               rounded-lg bg-[#FFF0E3] text-base font-black text-[#D96510]
//               sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl
//             ">
//               ₹
//             </div>

//             <div className="min-w-0">
//               <h3 className="text-sm font-extrabold text-[#142B49] sm:text-lg">
//                 Manage your dues
//               </h3>

//               <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-sm sm:leading-relaxed">
//                 Clear outstanding dues using the available payment option.
//               </p>
//             </div>
//           </div>

//           <div className="w-full sm:w-auto sm:shrink-0">
//             <PayDuesButton duePaise={money.duePaise} />
//           </div>
//         </div>

//         <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F7A15F] to-transparent" />
//       </section>

//       {/* Transaction History */}
//       <section className="w-full">
//         <div className="mb-3 sm:mb-5">
//           <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#D96510] sm:text-xs">
//             Transaction Activity
//           </p>

//           <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
//             Earnings History
//           </h2>

//           <p className="mt-1 text-[11px] text-gray-500 sm:text-sm">
//             View your settlements and payment records.
//           </p>
//         </div>

//         {/* Period Filters */}
//         <div className="
//           mb-3 flex w-full gap-1.5 overflow-x-auto pb-1
//           [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
//           sm:mb-5 sm:gap-2.5
//         ">
//           {PERIODS.map(({ id, label }) => (
//             <button
//               key={id}
//               type="button"
//               onClick={() => setPeriod(id)}
//               className={`
//                 shrink-0 rounded-lg border px-2.5 py-2
//                 text-[10px] font-bold transition-all duration-200
//                 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm
//                 ${
//                   period === id
//                     ? "border-[#F47B20] bg-[#F47B20] text-white shadow-md shadow-orange-200/50"
//                     : "border-[#E9EDF2] bg-white text-[#64748B] hover:border-orange-200 hover:bg-orange-50 hover:text-[#D96510]"
//                 }
//               `}
//             >
//               {label}
//             </button>
//           ))}
//         </div>

//         {/* Selected Period Earnings */}
//         <div className="
//           mb-3 flex flex-row items-center justify-between gap-2
//           overflow-hidden rounded-xl border border-orange-100
//           bg-white p-3
//           shadow-[0_4px_18px_rgba(20,43,73,0.04)]
//           sm:mb-5 sm:rounded-2xl sm:p-6
//         ">
//           <div className="min-w-0">
//             <p className="text-[10px] font-bold text-gray-500 sm:text-sm">
//               Earned in this period
//             </p>

//             <p className="mt-1 break-words text-lg font-extrabold tracking-tight text-[#142B49] sm:mt-2 sm:text-3xl">
//               {formatPaise(earned)}
//             </p>

//             <div className="mt-2 h-1 w-8 rounded-full bg-[#F47B20] sm:mt-3 sm:w-12" />
//           </div>

//           <span className="
//             w-fit shrink-0 rounded-lg border border-orange-100
//             bg-[#FFFAF6] px-2.5 py-1.5
//             text-[9px] font-extrabold text-[#D96510]
//             sm:rounded-xl sm:px-4 sm:py-2 sm:text-xs
//           ">
//             {PERIODS.find((p) => p.id === period)?.label}
//           </span>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="
//             mb-4 rounded-xl border border-red-200
//             bg-red-50 p-3 text-xs text-red-700
//             sm:p-4 sm:text-sm
//           ">
//             {error}
//           </div>
//         )}

//         {/* Empty State */}
//         {shown.length === 0 && !error && (
//           <div className="
//             rounded-xl border border-dashed
//             border-[#DCE3EB] bg-white
//             px-4 py-8 text-center sm:rounded-2xl
//             sm:px-5 sm:py-14
//           ">
//             <div className="
//               mx-auto flex h-11 w-11 items-center justify-center
//               rounded-xl bg-[#EEF3F9] text-xl
//               sm:h-16 sm:w-16 sm:rounded-2xl sm:text-2xl
//             ">
//               📊
//             </div>

//             <h3 className="mt-3 text-sm font-extrabold text-[#142B49] sm:mt-4 sm:text-base">
//               No transactions yet
//             </h3>

//             <p className="mt-1.5 text-xs text-gray-500 sm:mt-2 sm:text-sm">
//               Your earnings and payment records will appear here.
//             </p>
//           </div>
//         )}

//         {/* Ledger Entries */}
//         <div className="w-full space-y-2.5 sm:space-y-3">
//           {shown.map((r) => (
//             <article
//               key={r.id}
//               className="
//                 w-full overflow-hidden rounded-xl
//                 border border-[#E9EDF2] bg-white p-3
//                 shadow-[0_3px_16px_rgba(20,43,73,0.035)]
//                 transition-all duration-200
//                 sm:rounded-2xl sm:p-5
//                 sm:hover:border-orange-100
//                 sm:hover:shadow-[0_6px_22px_rgba(20,43,73,0.07)]
//               "
//             >
//               <div className="flex items-start justify-between gap-2">
//                 <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
//                   <div className="
//                     flex h-9 w-9 shrink-0 items-center justify-center
//                     rounded-lg bg-[#FFF0E3] text-base text-[#D96510]
//                     sm:h-11 sm:w-11 sm:rounded-xl sm:text-lg
//                   ">
//                     {r.type === "TRIP_SETTLEMENT"
//                       ? "🚕"
//                       : r.type === "WEEKLY_NETTING"
//                         ? "🏦"
//                         : r.type === "DUE_PAYMENT"
//                           ? "✓"
//                           : "💳"}
//                   </div>

//                   <div className="min-w-0">
//                     <p className="break-words text-xs font-extrabold text-[#142B49] sm:text-base">
//                       {rowTitle(r)}
//                     </p>

//                     <p className="mt-1 break-words text-[10px] leading-4 text-gray-400 sm:text-xs sm:leading-5">
//                       {r.createdAtMs
//                         ? new Date(r.createdAtMs).toLocaleString("en-IN")
//                         : ""}
//                       {r.method ? ` · ${r.method}` : ""}
//                       {r.orderId
//                         ? ` · ${r.orderId.slice(0, 8)}`
//                         : ""}
//                     </p>
//                   </div>
//                 </div>

//                 <p className="shrink-0 text-xs font-extrabold text-[#D96510] sm:text-base">
//                   {formatPaise(rowAmount(r))}
//                 </p>
//               </div>

//               {r.type === "TRIP_SETTLEMENT" && (
//                 <div className="
//                   mt-3 rounded-lg border border-[#E9EDF2]
//                   bg-[#F8FAFC] p-2.5 sm:mt-4
//                   sm:rounded-xl sm:p-4
//                 ">
//                   <p className="mb-2 text-[9px] font-extrabold uppercase tracking-wider text-[#64748B] sm:mb-3 sm:text-[10px]">
//                     Settlement Breakdown
//                   </p>

//                   <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-gray-600 sm:gap-x-5 sm:gap-y-3 sm:text-xs">
//                     <span>
//                       Fare: <strong className="text-[#142B49]">{formatPaise(r.farePaise)}</strong>
//                     </span>

//                     {Number(r.surgePaise) > 0 && (
//                       <span>
//                         Surge: <strong className="text-[#142B49]">{formatPaise(r.surgePaise)}</strong>
//                       </span>
//                     )}

//                     {Number(r.commissionPaise) > 0 && (
//                       <span>
//                         Commission: <strong className="text-[#142B49]">{formatPaise(r.commissionPaise)}</strong>
//                       </span>
//                     )}

//                     {Number(r.creditPaise) > 0 && (
//                       <span className="font-semibold text-green-700">
//                         Wallet +{formatPaise(r.creditPaise)}
//                       </span>
//                     )}

//                     {Number(r.duePaise) > 0 && (
//                       <span className="font-semibold text-red-600">
//                         Due +{formatPaise(r.duePaise)}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {r.type === "WEEKLY_NETTING" && (
//                 <div className="
//                   mt-3 rounded-lg border border-[#E9EDF2]
//                   bg-[#F8FAFC] p-2.5 sm:mt-4
//                   sm:rounded-xl sm:p-4
//                 ">
//                   <p className="mb-2 text-[9px] font-extrabold uppercase tracking-wider text-[#64748B] sm:mb-3 sm:text-[10px]">
//                     Weekly Settlement Breakdown
//                   </p>

//                   <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-gray-600 sm:gap-x-5 sm:gap-y-3 sm:text-xs">
//                     <span>
//                       Dues cleared: <strong className="text-[#142B49]">{formatPaise(r.offsetPaise)}</strong>
//                     </span>

//                     <span>
//                       Moved to payout: <strong className="text-green-700">{formatPaise(r.payoutPaise)}</strong>
//                     </span>
//                   </div>
//                 </div>
//               )}
//             </article>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// /* Main Earnings Page */

// export default function CaptainEarningsView({
//   service,
// }: {
//   service: CaptainService;
// }) {
//   const router = useRouter();

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="earnings"
//       title="Earnings"
//       subtitle="Live from your trips"
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}`)}
//     >
//       <CaptainMoneyPanel />
//     </CaptainShell>
//   );
// }



















"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";
import { CaptainShell } from "@/components/captain/CaptainShell";
import type { CaptainService } from "@/components/common/BottomNav";
import PayDuesButton from "@/components/payments/PayDuesButton";
import CaptainStatusCards from "@/components/captain/CaptainStatusCards";

type Period = "today" | "week" | "month" | "all";

interface LedgerRow {
  id: string;
  type?: string;
  service?: string;
  method?: string;
  orderId?: string;
  farePaise?: number;
  surgePaise?: number;
  earnedPaise?: number;
  creditPaise?: number;
  duePaise?: number;
  commissionPaise?: number;
  payoutPaise?: number;
  offsetPaise?: number;
  weekId?: string;
  createdAtMs?: number;
}

interface Money {
  walletPaise: number;
  duePaise: number;
  pendingPayoutPaise: number;
  lifetimePayoutPaise: number;
  blocked: boolean;
}

const EMPTY: Money = {
  walletPaise: 0,
  duePaise: 0,
  pendingPayoutPaise: 0,
  lifetimePayoutPaise: 0,
  blocked: false,
};

const PERIODS = [
  { id: "today", labelKey: "earningsToday" },
  { id: "week", labelKey: "earningsThisWeek" },
  { id: "month", labelKey: "earningsThisMonth" },
  { id: "all", labelKey: "earningsAllTime" },
] as const;

function startOf(period: Period): number | null {
  const now = new Date();

  if (period === "all") return null;

  if (period === "today") {
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    ).getTime();
  }

  if (period === "week") {
    return Date.now() - 7 * 86_400_000;
  }

  return new Date(
    now.getFullYear(),
    now.getMonth(),
    1
  ).getTime();
}

function rowAmount(r: LedgerRow): number {
  if (r.type === "TRIP_SETTLEMENT") {
    return Number(r.earnedPaise ?? r.creditPaise ?? 0);
  }

  if (r.type === "WEEKLY_NETTING") {
    return Number(r.payoutPaise ?? 0);
  }

  if (r.type === "DUE_PAYMENT") {
    return Number(r.duePaise ?? 0);
  }

  return Number(r.creditPaise ?? 0);
}

/* Earnings Summary Card */

function SummaryCard({
  icon,
  label,
  amount,
  description,
  variant = "orange",
}: {
  icon: string;
  label: string;
  amount: string;
  description?: string;
  variant?: "orange" | "green" | "cream" | "red";
}) {
  const styles = {
    orange: {
      card: "border-orange-100 bg-white",
      label: "text-[#C66A19]",
      icon: "bg-[#FFF0E3] text-[#D96510]",
      accent: "bg-[#F47B20]",
    },
    green: {
      card: "border-green-100 bg-white",
      label: "text-green-700",
      icon: "bg-green-50 text-green-700",
      accent: "bg-green-500",
    },
    cream: {
      card: "border-[#E9EDF2] bg-white",
      label: "text-gray-500",
      icon: "bg-[#EEF3F9] text-[#142B49]",
      accent: "bg-[#142B49]",
    },
    red: {
      card: "border-red-100 bg-white",
      label: "text-red-700",
      icon: "bg-red-50 text-red-600",
      accent: "bg-red-500",
    },
  };

  const style = styles[variant];

  return (
    <div
      className={`
        group relative flex min-w-0 flex-col justify-between
        overflow-hidden rounded-xl border p-3
        shadow-[0_3px_14px_rgba(20,43,73,0.04)]
        transition-all duration-200
        sm:rounded-2xl sm:p-5
        sm:hover:-translate-y-1
        sm:hover:shadow-[0_10px_28px_rgba(20,43,73,0.09)]
        ${style.card}
      `}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p
            className={`text-[11px] font-bold leading-4 sm:text-sm sm:leading-normal ${style.label}`}
          >
            {label}
          </p>

          <p className="mt-2 break-words text-lg font-extrabold tracking-tight text-[#142B49] sm:mt-4 sm:text-2xl lg:text-3xl">
            {amount}
          </p>

          {description && (
            <p className="mt-1.5 hidden text-xs leading-relaxed text-gray-400 sm:block">
              {description}
            </p>
          )}
        </div>

        <span
          className={`
            flex h-8 w-8 shrink-0 items-center justify-center
            rounded-lg text-sm font-black
            sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl
            ${style.icon}
          `}
        >
          {icon}
        </span>
      </div>

      <div
        className={`absolute bottom-0 left-0 h-1 w-full ${style.accent}`}
      />
    </div>
  );
}

/* Captain Money Panel */

export function CaptainMoneyPanel() {
  const { t } = useLanguage();

  const [uid, setUid] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [period, setPeriod] = useState<Period>("today");
  const [money, setMoney] = useState<Money>(EMPTY);
  const [rows, setRows] = useState<LedgerRow[]>([]);
  const [error, setError] = useState("");

  const getRowTitle = (r: LedgerRow): string => {
    if (r.type === "TRIP_SETTLEMENT") {
      return r.service || t("earningsTrip");
    }

    if (r.type === "WEEKLY_NETTING") {
      return `${t("earningsWeeklySettlement")}${
        r.weekId ? ` · ${r.weekId}` : ""
      }`;
    }

    if (r.type === "DUE_PAYMENT") {
      return t("earningsDuesPaid");
    }

    return r.type || t("earningsEntry");
  };

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUid(u?.uid ?? null);
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!uid) return;

    const offCap = onSnapshot(
      doc(db, "captains", uid),
      (s) => {
        const d = s.data() ?? {};
        const status = String(d.accountBlockStatus ?? "");

        setMoney({
          walletPaise: Number(d.walletBalancePaise ?? 0),
          duePaise: Number(d.duePaise ?? 0),
          pendingPayoutPaise: Number(d.pendingPayoutPaise ?? 0),
          lifetimePayoutPaise: Number(d.lifetimePayoutPaise ?? 0),
          blocked:
            status === "BLOCKED_DUE" ||
            status === "BLOCKED_ADMIN",
        });
      },
      (e) => setError(e.message)
    );

    const ledgerQuery = query(
      collection(db, "captain_ledger"),
      where("captainId", "==", uid),
      orderBy("createdAtMs", "desc"),
      limit(100)
    );

    const offLedger = onSnapshot(
      ledgerQuery,
      (s) => {
        setRows(
          s.docs.map(
            (d) => ({ id: d.id, ...d.data() }) as LedgerRow
          )
        );
        setError("");
      },
      (e) => setError(e.message)
    );

    return () => {
      offCap();
      offLedger();
    };
  }, [uid]);

  const from = startOf(period);

  const shown = useMemo(
    () =>
      rows.filter(
        (r) =>
          from === null ||
          Number(r.createdAtMs ?? 0) >= from
      ),
    [rows, from]
  );

  const earned = shown
    .filter((r) => r.type === "TRIP_SETTLEMENT")
    .reduce(
      (n, r) => n + Number(r.earnedPaise ?? 0),
      0
    );

  if (!ready) {
    return (
      <div className="flex min-h-[250px] items-center justify-center bg-[#FFFAF6]">
        <p className="text-sm font-medium text-[#78716C]">
          {t("earningsLoading")}
        </p>
      </div>
    );
  }

  if (!uid) {
    return (
      <div className="flex min-h-[250px] items-center justify-center bg-[#FFFAF6]">
        <p className="text-sm font-medium text-[#78716C]">
          {t("earningsLoginRequired")}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full space-y-4 bg-[#FFFAF6] px-3 pb-10 pt-2 sm:space-y-7 sm:px-6 sm:pt-7 lg:px-8">

      {/* Earnings Hero */}
      <section
        className="
          relative overflow-hidden rounded-lg bg-[#142B49]
          p-2.5 shadow-[0_4px_16px_rgba(20,43,73,0.10)]
          sm:rounded-xl sm:p-4 lg:p-5
        "
      >
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/[0.04]" />
        <div className="absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-[#F47B20]/10" />

        <div className="relative flex flex-col justify-between gap-2 sm:gap-3 lg:flex-row lg:items-center">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div
              className="
                flex h-8 w-8 shrink-0 items-center justify-center
                rounded-md bg-[#F47B20] text-lg font-extrabold text-white
                shadow-md shadow-black/10
                sm:h-12 sm:w-12 sm:rounded-xl sm:text-2xl
              "
            >
              ₹
            </div>

            <div className="min-w-0">
              <p className="text-[7px] font-extrabold uppercase tracking-[0.16em] text-[#F7A15F] sm:text-[9px] sm:tracking-[0.18em]">
                JUONE CAPTAIN
              </p>

              <h2 className="mt-0.5 text-base font-extrabold tracking-tight text-white sm:mt-1 sm:text-xl lg:text-2xl">
                {t("earningsPageTitle")}
              </h2>

              <p className="mt-0.5 text-[9px] leading-3.5 text-white/65 sm:mt-1 sm:max-w-md sm:text-[11px] sm:leading-4">
                {t("earningsHeroDescription")}
              </p>

              <div className="mt-1 h-0.5 w-6 rounded-full bg-[#F47B20] sm:mt-2 sm:w-9" />
            </div>
          </div>

          <div
            className="
              flex items-center gap-1.5 rounded-md
              border border-white/10 bg-white/10 p-1.5
              backdrop-blur-sm sm:gap-2 sm:rounded-xl sm:p-2.5
              lg:min-w-[180px]
            "
          >
            <div
              className="
                flex h-7 w-7 shrink-0 items-center justify-center
                rounded-md bg-[#F47B20] text-xs text-white
                sm:h-9 sm:w-9 sm:rounded-lg sm:text-base
              "
            >
              ↗
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold text-white sm:text-xs">
                {t("earningsLive")}
              </p>
              <p className="mt-0.5 text-[8px] text-white/55 sm:mt-0.5 sm:text-[10px]">
                {t("earningsUpdatedFromTrips")}
              </p>
            </div>

            <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-green-400 sm:h-2 sm:w-2" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F7A15F] to-transparent" />
      </section>

      {/* Account Warning */}
      {money.blocked && (
        <div
          className="
            flex items-start gap-3 rounded-xl
            border border-red-200 bg-red-50 p-3
            text-sm text-red-700 sm:rounded-2xl sm:p-4
          "
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-base sm:h-9 sm:w-9">
            ⚠️
          </span>

          <div>
            <p className="font-extrabold">
              {t("earningsAccountRestricted")}
            </p>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm">
              {t("earningsOrdersPaused")}
            </p>
          </div>
        </div>
      )}

      {/* Financial Overview */}
      <section className="w-full">
        <div className="mb-3 sm:mb-5">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#D96510] sm:text-xs">
            {t("earningsFinancialOverview")}
          </p>

          <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
            {t("earningsWalletPayoutSummary")}
          </h2>

          <p className="mt-1 text-[11px] text-gray-500 sm:text-sm">
            {t("earningsCompleteFinancialSummary")}
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-4">
          <SummaryCard
            icon="₹"
            label={t("earningsWalletBalance")}
            amount={formatPaise(money.walletPaise)}
            description={t("earningsAvailableInWallet")}
            variant="orange"
          />

          <SummaryCard
            icon="!"
            label={t("earningsOutstandingDues")}
            amount={formatPaise(money.duePaise)}
            description={t("earningsAmountToClear")}
            variant="red"
          />

          <SummaryCard
            icon="◷"
            label={t("earningsPendingWeeklyPayout")}
            amount={formatPaise(money.pendingPayoutPaise)}
            description={t("earningsPayoutSetByAccounts")}
            variant="cream"
          />

          <SummaryCard
            icon="✓"
            label={t("earningsTotalPaidOut")}
            amount={formatPaise(money.lifetimePayoutPaise)}
            description={t("earningsLifetimePayout")}
            variant="green"
          />
        </div>
      </section>

      {/* Captain Status */}
      <section className="w-full space-y-2 sm:space-y-3">
        <CaptainStatusCards />
      </section>

      {/* Manage Dues */}
      <section
        className="
          w-full overflow-hidden rounded-xl
          border border-[#E9EDF2] bg-white
          shadow-[0_4px_20px_rgba(20,43,73,0.04)]
          sm:rounded-2xl
        "
      >
        <div className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-lg bg-[#FFF0E3] text-base font-black text-[#D96510]
                sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl
              "
            >
              ₹
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-[#142B49] sm:text-lg">
                {t("earningsManageDues")}
              </h3>

              <p className="mt-1 text-[10px] leading-4 text-gray-500 sm:text-sm sm:leading-relaxed">
                {t("earningsClearDuesDescription")}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-auto sm:shrink-0">
            <PayDuesButton duePaise={money.duePaise} />
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F7A15F] to-transparent" />
      </section>

      {/* Transaction History */}
      <section className="w-full">
        <div className="mb-3 sm:mb-5">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#D96510] sm:text-xs">
            {t("earningsTransactionActivity")}
          </p>

          <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
            {t("earningsHistory")}
          </h2>

          <p className="mt-1 text-[11px] text-gray-500 sm:text-sm">
            {t("earningsHistoryDescription")}
          </p>
        </div>

        {/* Period Filters */}
        <div
          className="
            mb-3 flex w-full gap-1.5 overflow-x-auto pb-1
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            sm:mb-5 sm:gap-2.5
          "
        >
          {PERIODS.map(({ id, labelKey }) => (
            <button
              key={id}
              type="button"
              onClick={() => setPeriod(id)}
              className={`
                shrink-0 rounded-lg border px-2.5 py-2
                text-[10px] font-bold transition-all duration-200
                sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm
                ${
                  period === id
                    ? "border-[#F47B20] bg-[#F47B20] text-white shadow-md shadow-orange-200/50"
                    : "border-[#E9EDF2] bg-white text-[#64748B] hover:border-orange-200 hover:bg-orange-50 hover:text-[#D96510]"
                }
              `}
            >
              {t(labelKey)}
            </button>
          ))}
        </div>

        {/* Selected Period Earnings */}
        <div
          className="
            mb-3 flex flex-row items-center justify-between gap-2
            overflow-hidden rounded-xl border border-orange-100
            bg-white p-3
            shadow-[0_4px_18px_rgba(20,43,73,0.04)]
            sm:mb-5 sm:rounded-2xl sm:p-6
          "
        >
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-gray-500 sm:text-sm">
              {t("earningsEarnedInPeriod")}
            </p>

            <p className="mt-1 break-words text-lg font-extrabold tracking-tight text-[#142B49] sm:mt-2 sm:text-3xl">
              {formatPaise(earned)}
            </p>

            <div className="mt-2 h-1 w-8 rounded-full bg-[#F47B20] sm:mt-3 sm:w-12" />
          </div>

          <span
            className="
              w-fit shrink-0 rounded-lg border border-orange-100
              bg-[#FFFAF6] px-2.5 py-1.5
              text-[9px] font-extrabold text-[#D96510]
              sm:rounded-xl sm:px-4 sm:py-2 sm:text-xs
            "
          >
            {t(PERIODS.find((p) => p.id === period)!.labelKey)}
          </span>
        </div>

        {/* Error Message */}
        {error && (
          <div
            className="
              mb-4 rounded-xl border border-red-200
              bg-red-50 p-3 text-xs text-red-700
              sm:p-4 sm:text-sm
            "
          >
            {error}
          </div>
        )}

        {/* Empty State */}
        {shown.length === 0 && !error && (
          <div
            className="
              rounded-xl border border-dashed
              border-[#DCE3EB] bg-white
              px-4 py-8 text-center sm:rounded-2xl
              sm:px-5 sm:py-14
            "
          >
            <div
              className="
                mx-auto flex h-11 w-11 items-center justify-center
                rounded-xl bg-[#EEF3F9] text-xl
                sm:h-16 sm:w-16 sm:rounded-2xl sm:text-2xl
              "
            >
              📊
            </div>

            <h3 className="mt-3 text-sm font-extrabold text-[#142B49] sm:mt-4 sm:text-base">
              {t("earningsNoTransactions")}
            </h3>

            <p className="mt-1.5 text-xs text-gray-500 sm:mt-2 sm:text-sm">
              {t("earningsNoTransactionsDescription")}
            </p>
          </div>
        )}

        {/* Ledger Entries */}
        <div className="w-full space-y-2.5 sm:space-y-3">
          {shown.map((r) => (
            <article
              key={r.id}
              className="
                w-full overflow-hidden rounded-xl
                border border-[#E9EDF2] bg-white p-3
                shadow-[0_3px_16px_rgba(20,43,73,0.035)]
                transition-all duration-200
                sm:rounded-2xl sm:p-5
                sm:hover:border-orange-100
                sm:hover:shadow-[0_6px_22px_rgba(20,43,73,0.07)]
              "
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
                  <div
                    className="
                      flex h-9 w-9 shrink-0 items-center justify-center
                      rounded-lg bg-[#FFF0E3] text-base text-[#D96510]
                      sm:h-11 sm:w-11 sm:rounded-xl sm:text-lg
                    "
                  >
                    {r.type === "TRIP_SETTLEMENT"
                      ? "🚕"
                      : r.type === "WEEKLY_NETTING"
                        ? "🏦"
                        : r.type === "DUE_PAYMENT"
                          ? "✓"
                          : "💳"}
                  </div>

                  <div className="min-w-0">
                    <p className="break-words text-xs font-extrabold text-[#142B49] sm:text-base">
                      {getRowTitle(r)}
                    </p>

                    <p className="mt-1 break-words text-[10px] leading-4 text-gray-400 sm:text-xs sm:leading-5">
                      {r.createdAtMs
                        ? new Date(r.createdAtMs).toLocaleString("en-IN")
                        : ""}
                      {r.method ? ` · ${r.method}` : ""}
                      {r.orderId
                        ? ` · ${r.orderId.slice(0, 8)}`
                        : ""}
                    </p>
                  </div>
                </div>

                <p className="shrink-0 text-xs font-extrabold text-[#D96510] sm:text-base">
                  {formatPaise(rowAmount(r))}
                </p>
              </div>

              {/* Trip Settlement Breakdown */}
              {r.type === "TRIP_SETTLEMENT" && (
                <div
                  className="
                    mt-3 rounded-lg border border-[#E9EDF2]
                    bg-[#F8FAFC] p-2.5 sm:mt-4
                    sm:rounded-xl sm:p-4
                  "
                >
                  <p className="mb-2 text-[9px] font-extrabold uppercase tracking-wider text-[#64748B] sm:mb-3 sm:text-[10px]">
                    {t("earningsSettlementBreakdown")}
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-gray-600 sm:gap-x-5 sm:gap-y-3 sm:text-xs">
                    <span>
                      {t("earningsFare")}:{" "}
                      <strong className="text-[#142B49]">
                        {formatPaise(r.farePaise)}
                      </strong>
                    </span>

                    {Number(r.surgePaise) > 0 && (
                      <span>
                        {t("earningsSurge")}:{" "}
                        <strong className="text-[#142B49]">
                          {formatPaise(r.surgePaise)}
                        </strong>
                      </span>
                    )}

                    {Number(r.commissionPaise) > 0 && (
                      <span>
                        {t("earningsCommission")}:{" "}
                        <strong className="text-[#142B49]">
                          {formatPaise(r.commissionPaise)}
                        </strong>
                      </span>
                    )}

                    {Number(r.creditPaise) > 0 && (
                      <span className="font-semibold text-green-700">
                        {t("earningsWallet")} +{formatPaise(r.creditPaise)}
                      </span>
                    )}

                    {Number(r.duePaise) > 0 && (
                      <span className="font-semibold text-red-600">
                        {t("earningsDue")} +{formatPaise(r.duePaise)}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Weekly Settlement Breakdown */}
              {r.type === "WEEKLY_NETTING" && (
                <div
                  className="
                    mt-3 rounded-lg border border-[#E9EDF2]
                    bg-[#F8FAFC] p-2.5 sm:mt-4
                    sm:rounded-xl sm:p-4
                  "
                >
                  <p className="mb-2 text-[9px] font-extrabold uppercase tracking-wider text-[#64748B] sm:mb-3 sm:text-[10px]">
                    {t("earningsWeeklySettlementBreakdown")}
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-gray-600 sm:gap-x-5 sm:gap-y-3 sm:text-xs">
                    <span>
                      {t("earningsDuesCleared")}:{" "}
                      <strong className="text-[#142B49]">
                        {formatPaise(r.offsetPaise)}
                      </strong>
                    </span>

                    <span>
                      {t("earningsMovedToPayout")}:{" "}
                      <strong className="text-green-700">
                        {formatPaise(r.payoutPaise)}
                      </strong>
                    </span>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* Main Earnings Page */

export default function CaptainEarningsView({
  service,
}: {
  service: CaptainService;
}) {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <CaptainShell
      service={service}
      activeNav="earnings"
      title={t("earningsHistory")}
      subtitle={t("earningsPageSubtitle")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}`)}
    >
      <CaptainMoneyPanel />
    </CaptainShell>
  );
}
