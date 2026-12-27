
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import {
//   collection,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   where,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { formatPaise } from "@/utils/currency";

// interface L {
//   id: string;
//   type: string;
//   orderId?: string;
//   creditPaise?: number;
//   duePaise?: number;
//   commissionPaise?: number;
//   createdAtMs: number;
// }

// const RANGES = [
//   { k: "7", label: "7 days", d: 7 },
//   { k: "30", label: "30 days", d: 30 },
//   { k: "90", label: "90 days", d: 90 },
// ];

// export default function StatementPage() {
//   const [id, setId] = useState<string | null>(null);
//   const [range, setRange] = useState("30");
//   const [rows, setRows] = useState<L[]>([]);
//   const [err, setErr] = useState<string | null>(null);
//   const [loading, setLoading] = useState(true);

//   // Subscribe to captain authentication
//   useEffect(() => {
//     return subscribeCaptainId(setId);
//   }, []);

//   // Fetch earnings statement
//   useEffect(() => {
//     if (!id) {
//       setRows([]);
//       setLoading(false);
//       return;
//     }

//     setLoading(true);
//     setErr(null);

//     const since = Date.now() - Number(range) * 86_400_000;

//     const q = query(
//       collection(db, "captain_ledger"),
//       where("captainId", "==", id),
//       where("createdAtMs", ">=", since),
//       orderBy("createdAtMs", "desc"),
//       limit(500)
//     );

//     return onSnapshot(
//       q,
//       (snapshot) => {
//         const list = snapshot.docs.map((d) => ({
//           id: d.id,
//           ...(d.data() as Omit<L, "id">),
//         }));

//         setRows(list);
//         setLoading(false);
//         setErr(null);
//       },
//       (error) => {
//         console.error("Statement listener error:", error);
//         setErr(error.message);
//         setLoading(false);
//       }
//     );
//   }, [id, range]);

//   // Calculate statement totals
//   const t = useMemo(
//     () =>
//       rows.reduce(
//         (a, r) => ({
//           credit: a.credit + Number(r.creditPaise ?? 0),
//           due: a.due + Math.max(0, Number(r.duePaise ?? 0)),
//           paid: a.paid + Math.abs(Math.min(0, Number(r.duePaise ?? 0))),
//           commission:
//             a.commission + Number(r.commissionPaise ?? 0),
//         }),
//         {
//           credit: 0,
//           due: 0,
//           paid: 0,
//           commission: 0,
//         }
//       ),
//     [rows]
//   );

//   // Download CSV statement
//   const csv = () => {
//     const head =
//       "Date,Type,Order,Credit (INR),Due (INR),Commission (INR)";

//     const escapeCSV = (value: string) =>
//       `"${value.replace(/"/g, '""')}"`;

//     const body = rows.map((r) =>
//       [
//         new Date(r.createdAtMs).toISOString(),
//         escapeCSV(r.type),
//         escapeCSV(r.orderId ?? ""),
//         (Number(r.creditPaise ?? 0) / 100).toFixed(2),
//         (Number(r.duePaise ?? 0) / 100).toFixed(2),
//         (Number(r.commissionPaise ?? 0) / 100).toFixed(2),
//       ].join(",")
//     );

//     const blob = new Blob([[head, ...body].join("\n")], {
//       type: "text/csv;charset=utf-8;",
//     });

//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");

//     a.href = url;
//     a.download = `ju-statement-${range}d.csv`;

//     document.body.appendChild(a);
//     a.click();
//     a.remove();

//     URL.revokeObjectURL(url);
//   };

//   // Summary card information
//   const summaryCards = [
//     {
//       label: "Credited",
//       amount: t.credit,
//       icon: "💰",
//       description: "Wallet credits",
//       color: "text-emerald-700",
//       bg: "bg-emerald-50",
//     },
//     {
//       label: "Commission",
//       amount: t.commission,
//       icon: "📊",
//       description: "Platform charges",
//       color: "text-[#D96510]",
//       bg: "bg-orange-50",
//     },
//     {
//       label: "Dues Added",
//       amount: t.due,
//       icon: "📋",
//       description: "Outstanding dues",
//       color: "text-red-700",
//       bg: "bg-red-50",
//     },
//     {
//       label: "Dues Paid",
//       amount: t.paid,
//       icon: "✅",
//       description: "Payments completed",
//       color: "text-blue-700",
//       bg: "bg-blue-50",
//     },
//   ];

//   return (
//     <main className="min-h-screen w-full bg-[#FFF9F3] px-4 py-6 pb-12 sm:px-6 sm:py-8 lg:px-10 xl:px-12 print:bg-white print:p-0">
//       <div className="w-full max-w-none space-y-7">

//         {/* PAGE INTRODUCTION */}
//         <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between print:hidden">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
//               CAPTAIN WORKSPACE
//             </p>

//             <h1 className="mt-1 text-2xl font-black tracking-tight text-[#07152D] sm:text-3xl">
//               Earnings Statement
//             </h1>

//             <p className="mt-2 max-w-xl text-sm leading-6 text-[#777777]">
//               Track your credits, dues and commissions.
//             </p>
//           </div>

//           <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#697386] shadow-sm">
//             <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//             Last {range} days
//           </span>
//         </div>

//         {/* NAVY HERO CARD */}
//         <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07152D] via-[#102440] to-[#172B49] p-6 text-white shadow-xl shadow-[#102440]/10 sm:p-9 lg:p-10 print:rounded-none print:bg-white print:p-4 print:text-black print:shadow-none">
//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl print:hidden" />

//           <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl print:hidden" />

//           <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
//             <div className="max-w-3xl">
//               <div className="flex items-center gap-2">
//                 <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20] shadow-[0_0_12px_#F47B20] print:hidden" />

//                 <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF984B] print:text-gray-500">
//                   JUONE CAPTAIN WORKSPACE
//                 </p>
//               </div>

//               <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl print:text-black">
//                 Your earnings,{" "}
//                 <span className="text-[#FF8A32] print:text-black">
//                   clearly tracked
//                 </span>
//               </h2>

//               <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base print:text-gray-600">
//                 View your wallet credits, platform commissions, outstanding dues and completed payments in one place.
//               </p>

//               <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
//                 <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//                   📊 {rows.length} Transactions
//                 </span>

//                 <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-4 py-2 text-xs font-bold text-white">
//                   Last {range} days
//                 </span>
//               </div>
//             </div>

//             <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-inner print:hidden sm:h-24 sm:w-24 sm:self-center">
//               📈
//             </div>
//           </div>

//           <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 print:border-gray-200">
//             <div>
//               <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 print:text-gray-500">
//                 Total Credited
//               </p>

//               <p className="mt-1 text-2xl font-black text-white sm:text-3xl print:text-black">
//                 {formatPaise(t.credit)}
//               </p>
//             </div>

//             <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm print:hidden">
//               Statement · {range} days
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent print:hidden" />
//         </section>

//         {/* DATE FILTERS */}
//         <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6 print:hidden">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//               FILTER
//             </p>

//             <h2 className="mt-1 text-lg font-black text-[#07152D]">
//               Statement Period
//             </h2>

//             <p className="mt-1 text-xs text-[#858C98]">
//               Select the period you want to review.
//             </p>
//           </div>

//           <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FFF4EA] p-1.5">
//             {RANGES.map((r) => (
//               <button
//                 key={r.k}
//                 type="button"
//                 onClick={() => setRange(r.k)}
//                 className={`rounded-xl py-3 text-xs font-extrabold transition-all duration-200 ${
//                   range === r.k
//                     ? "bg-[#07152D] text-white shadow-md"
//                     : "text-[#697386] hover:bg-white hover:text-[#D96510]"
//                 }`}
//               >
//                 {r.label}
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* FINANCIAL SUMMARY */}
//         <section className="space-y-5">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//               OVERVIEW
//             </p>

//             <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
//               Financial Summary
//             </h2>

//             <p className="mt-1 text-xs text-[#858C98]">
//               Overview for the selected period
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//             {summaryCards.map((card) => (
//               <div
//                 key={card.label}
//                 className="group rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-6 lg:p-7"
//               >
//                 <div className="flex items-center justify-between gap-2">
//                   <span className="text-xs font-bold text-[#697386]">
//                     {card.label}
//                   </span>

//                   <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.bg} text-xl transition-transform duration-300 group-hover:scale-110`}>
//                     {card.icon}
//                   </span>
//                 </div>

//                 <p className="mt-5 break-words text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
//                   {formatPaise(card.amount)}
//                 </p>

//                 <p className="mt-2 text-[10px] font-medium text-[#969EAA]">
//                   {card.description}
//                 </p>

//                 <div className="mt-5 h-1.5 w-10 rounded-full bg-[#F47B20] transition-all duration-300 group-hover:w-20" />
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* EXPORT OPTIONS */}
//         <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6 lg:p-7 print:hidden">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//               DOWNLOAD
//             </p>

//             <h2 className="mt-1 text-lg font-black text-[#07152D]">
//               Export Statement
//             </h2>

//             <p className="mt-1 text-xs text-[#858C98]">
//               Save or print your earnings details.
//             </p>
//           </div>

//           <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <button
//               type="button"
//               onClick={csv}
//               disabled={!rows.length || loading}
//               className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-xs font-extrabold text-white shadow-md shadow-orange-100 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               <span className="text-base">↓</span>
//               Download CSV
//             </button>

//             <button
//               type="button"
//               onClick={() => window.print()}
//               className="flex items-center justify-center gap-2 rounded-xl border border-[#F0E5DC] bg-white py-3.5 text-xs font-extrabold text-[#07152D] transition hover:border-orange-200 hover:bg-[#FFF8F2]"
//             >
//               <span className="text-base">🖨</span>
//               Print / PDF
//             </button>
//           </div>
//         </section>

//         {/* TRANSACTION HISTORY */}
//         <section className="space-y-5">
//           <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
//             <div>
//               <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//                 ACTIVITY
//               </p>

//               <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
//                 Transaction History
//               </h2>

//               <p className="mt-1 text-xs text-[#858C98]">
//                 Your detailed earnings ledger
//               </p>
//             </div>

//             <span className="inline-flex w-fit items-center rounded-full border border-orange-100 bg-[#FFF0E4] px-4 py-2 text-[10px] font-extrabold text-[#D96510]">
//               {rows.length} Entries
//             </span>
//           </div>

//           {/* LOADING */}
//           {loading && (
//             <div className="flex flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-14 shadow-sm">
//               <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

//               <p className="mt-4 text-xs font-semibold text-[#858C98]">
//                 Loading your statement...
//               </p>
//             </div>
//           )}

//           {/* ERROR */}
//           {!loading && err && (
//             <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
//               <div className="flex items-start gap-3">
//                 <span className="text-xl">⚠️</span>

//                 <div>
//                   <p className="text-sm font-bold text-red-700">
//                     Could not load the statement.
//                   </p>

//                   <p className="mt-1 text-xs text-red-600">
//                     Please check your connection and try again.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* EMPTY STATE */}
//           {!loading && !err && rows.length === 0 && (
//             <div className="rounded-3xl border border-dashed border-[#EBDCCE] bg-white px-5 py-14 text-center shadow-sm">
//               <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF0E4] text-3xl">
//                 📄
//               </div>

//               <h3 className="mt-5 text-lg font-extrabold text-[#07152D]">
//                 No Transactions Found
//               </h3>

//               <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858C98]">
//                 There are no earnings or payment entries for this period.
//                 Try selecting another date range.
//               </p>
//             </div>
//           )}

//           {/* TRANSACTION LIST */}
//           {!loading && !err && rows.length > 0 && (
//             <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2">
//               {rows.map((r) => {
//                 const credit = Number(r.creditPaise ?? 0);
//                 const due = Number(r.duePaise ?? 0);
//                 const commission = Number(r.commissionPaise ?? 0);

//                 return (
//                   <div
//                     key={r.id}
//                     className="group rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md sm:p-5"
//                   >
//                     <div className="flex items-start justify-between gap-3">
//                       <div className="flex min-w-0 items-start gap-3">
//                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-100 bg-[#FFF5EC] text-xl">
//                           {credit > 0
//                             ? "💰"
//                             : due < 0
//                               ? "✅"
//                               : due > 0
//                                 ? "📋"
//                                 : "📊"}
//                         </div>

//                         <div className="min-w-0">
//                           <p className="break-words text-sm font-extrabold capitalize text-[#07152D] transition-colors group-hover:text-[#D96510]">
//                             {r.type.replace(/_/g, " ")}
//                           </p>

//                           <p className="mt-1 text-[10px] font-medium text-[#969EAA]">
//                             {new Date(r.createdAtMs).toLocaleString("en-IN")}
//                           </p>

//                           {r.orderId && (
//                             <p className="mt-1 text-[10px] font-semibold text-[#D96510]">
//                               Order #{r.orderId.slice(-6)}
//                             </p>
//                           )}

//                           {commission > 0 && (
//                             <p className="mt-1 text-[10px] text-[#858C98]">
//                               Commission: {formatPaise(commission)}
//                             </p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="shrink-0 space-y-1 text-right">
//                         {credit > 0 && (
//                           <p className="text-sm font-black text-emerald-600">
//                             +{formatPaise(credit)}
//                           </p>
//                         )}

//                         {due !== 0 && (
//                           <p
//                             className={`text-xs font-bold ${
//                               due > 0 ? "text-red-600" : "text-[#697386]"
//                             }`}
//                           >
//                             {due > 0 ? "Due " : "Paid "}
//                             {formatPaise(Math.abs(due))}
//                           </p>
//                         )}

//                         {credit === 0 && due === 0 && commission > 0 && (
//                           <p className="text-xs font-bold text-[#D96510]">
//                             {formatPaise(commission)}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </section>

//         <p className="pb-3 text-center text-[10px] font-medium text-[#A0A6B0] print:hidden">
//           JU Captain · Earnings Statement
//         </p>
//       </div>
//     </main>
//   );
// }














































"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";

interface L {
  id: string;
  type: string;
  orderId?: string;
  creditPaise?: number;
  duePaise?: number;
  commissionPaise?: number;
  createdAtMs: number;
}

export default function StatementPage() {
  const { t } = useLanguage();

  const RANGES = [
    { k: "7", label: `7 ${t("statementDays")}` },
    { k: "30", label: `30 ${t("statementDays")}` },
    { k: "90", label: `90 ${t("statementDays")}` },
  ];

  const [id, setId] = useState<string | null>(null);
  const [range, setRange] = useState("30");
  const [rows, setRows] = useState<L[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Subscribe to captain authentication
  useEffect(() => {
    return subscribeCaptainId(setId);
  }, []);

  // Fetch earnings statement
  useEffect(() => {
    if (!id) {
      setRows([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setErr(null);

    const since = Date.now() - Number(range) * 86_400_000;

    const q = query(
      collection(db, "captain_ledger"),
      where("captainId", "==", id),
      where("createdAtMs", ">=", since),
      orderBy("createdAtMs", "desc"),
      limit(500)
    );

    return onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<L, "id">),
        }));

        setRows(list);
        setLoading(false);
        setErr(null);
      },
      (error) => {
        console.error("Statement listener error:", error);
        setErr(error.message);
        setLoading(false);
      }
    );
  }, [id, range]);

  // Calculate statement totals
  const totals = useMemo(
    () =>
      rows.reduce(
        (a, r) => ({
          credit: a.credit + Number(r.creditPaise ?? 0),
          due: a.due + Math.max(0, Number(r.duePaise ?? 0)),
          paid: a.paid + Math.abs(Math.min(0, Number(r.duePaise ?? 0))),
          commission:
            a.commission + Number(r.commissionPaise ?? 0),
        }),
        {
          credit: 0,
          due: 0,
          paid: 0,
          commission: 0,
        }
      ),
    [rows]
  );

  // Download CSV statement
  const csv = () => {
    const head = [
      t("statementCsvDate"),
      t("statementCsvType"),
      t("statementCsvOrder"),
      t("statementCsvCredit"),
      t("statementCsvDue"),
      t("statementCsvCommission"),
    ].join(",");

    const escapeCSV = (value: string) =>
      `"${value.replace(/"/g, '""')}"`;

    const body = rows.map((r) =>
      [
        new Date(r.createdAtMs).toISOString(),
        escapeCSV(r.type),
        escapeCSV(r.orderId ?? ""),
        (Number(r.creditPaise ?? 0) / 100).toFixed(2),
        (Number(r.duePaise ?? 0) / 100).toFixed(2),
        (Number(r.commissionPaise ?? 0) / 100).toFixed(2),
      ].join(",")
    );

    const blob = new Blob([[head, ...body].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `ju-statement-${range}d.csv`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
  };

  // Summary card information
  const summaryCards = [
    {
      label: t("statementCredited"),
      amount: totals.credit,
      icon: "💰",
      description: t("statementWalletCredits"),
      color: "text-emerald-700",
      bg: "bg-emerald-50",
    },
    {
      label: t("statementCommission"),
      amount: totals.commission,
      icon: "📊",
      description: t("statementPlatformCharges"),
      color: "text-[#D96510]",
      bg: "bg-orange-50",
    },
    {
      label: t("statementDuesAdded"),
      amount: totals.due,
      icon: "📋",
      description: t("statementOutstandingDues"),
      color: "text-red-700",
      bg: "bg-red-50",
    },
    {
      label: t("statementDuesPaid"),
      amount: totals.paid,
      icon: "✅",
      description: t("statementPaymentsCompleted"),
      color: "text-blue-700",
      bg: "bg-blue-50",
    },
  ];

  return (
    <main className="min-h-screen w-full bg-[#FFF9F3] px-4 py-6 pb-12 sm:px-6 sm:py-8 lg:px-10 xl:px-12 print:bg-white print:p-0">
      <div className="w-full max-w-none space-y-7">
        {/* PAGE INTRODUCTION */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between print:hidden">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
              {t("captainWorkspace")}
            </p>

            <h1 className="mt-1 text-2xl font-black tracking-tight text-[#07152D] sm:text-3xl">
              {t("statementPageTitle")}
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#777777]">
              {t("statementPageDescription")}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#697386] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
            {t("statementLast")} {range} {t("statementDays")}
          </span>
        </div>

        {/* NAVY HERO CARD */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07152D] via-[#102440] to-[#172B49] p-6 text-white shadow-xl shadow-[#102440]/10 sm:p-9 lg:p-10 print:rounded-none print:bg-white print:p-4 print:text-black print:shadow-none">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl print:hidden" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl print:hidden" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20] shadow-[0_0_12px_#F47B20] print:hidden" />

                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF984B] print:text-gray-500">
                  {t("statementWorkspaceLabel")}
                </p>
              </div>

              <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl print:text-black">
                {t("statementYourEarnings")}{" "}
                <span className="text-[#FF8A32] print:text-black">
                  {t("statementClearlyTracked")}
                </span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base print:text-gray-600">
                {t("statementHeroDescription")}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                  📊 {rows.length} {t("statementTransactions")}
                </span>

                <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-4 py-2 text-xs font-bold text-white">
                  {t("statementLast")} {range} {t("statementDays")}
                </span>
              </div>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-inner print:hidden sm:h-24 sm:w-24 sm:self-center">
              📈
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 print:border-gray-200">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 print:text-gray-500">
                {t("statementTotalCredited")}
              </p>

              <p className="mt-1 text-2xl font-black text-white sm:text-3xl print:text-black">
                {formatPaise(totals.credit)}
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm print:hidden">
              {t("statementLabel")} · {range} {t("statementDays")}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent print:hidden" />
        </section>

        {/* DATE FILTERS */}
        <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6 print:hidden">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
              {t("statementFilter")}
            </p>

            <h2 className="mt-1 text-lg font-black text-[#07152D]">
              {t("statementPeriod")}
            </h2>

            <p className="mt-1 text-xs text-[#858C98]">
              {t("statementSelectPeriod")}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FFF4EA] p-1.5">
            {RANGES.map((r) => (
              <button
                key={r.k}
                type="button"
                onClick={() => setRange(r.k)}
                className={`rounded-xl py-3 text-xs font-extrabold transition-all duration-200 ${
                  range === r.k
                    ? "bg-[#07152D] text-white shadow-md"
                    : "text-[#697386] hover:bg-white hover:text-[#D96510]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </section>

        {/* FINANCIAL SUMMARY */}
        <section className="space-y-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
              {t("statementOverview")}
            </p>

            <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
              {t("statementFinancialSummary")}
            </h2>

            <p className="mt-1 text-xs text-[#858C98]">
              {t("statementSelectedPeriodOverview")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <div
                key={card.label}
                className="group rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-6 lg:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#697386]">
                    {card.label}
                  </span>

                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.bg} text-xl transition-transform duration-300 group-hover:scale-110`}>
                    {card.icon}
                  </span>
                </div>

                <p className="mt-5 break-words text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
                  {formatPaise(card.amount)}
                </p>

                <p className="mt-2 text-[10px] font-medium text-[#969EAA]">
                  {card.description}
                </p>

                <div className="mt-5 h-1.5 w-10 rounded-full bg-[#F47B20] transition-all duration-300 group-hover:w-20" />
              </div>
            ))}
          </div>
        </section>

        {/* EXPORT OPTIONS */}
        <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6 lg:p-7 print:hidden">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
              {t("statementDownload")}
            </p>

            <h2 className="mt-1 text-lg font-black text-[#07152D]">
              {t("statementExport")}
            </h2>

            <p className="mt-1 text-xs text-[#858C98]">
              {t("statementSaveOrPrint")}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={csv}
              disabled={!rows.length || loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-xs font-extrabold text-white shadow-md shadow-orange-100 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="text-base">↓</span>
              {t("statementDownloadCSV")}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#F0E5DC] bg-white py-3.5 text-xs font-extrabold text-[#07152D] transition hover:border-orange-200 hover:bg-[#FFF8F2]"
            >
              <span className="text-base">🖨</span>
              {t("statementPrintPDF")}
            </button>
          </div>
        </section>

        {/* TRANSACTION HISTORY */}
        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
                {t("statementActivity")}
              </p>

              <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
                {t("statementTransactionHistory")}
              </h2>

              <p className="mt-1 text-xs text-[#858C98]">
                {t("statementDetailedLedger")}
              </p>
            </div>

            <span className="inline-flex w-fit items-center rounded-full border border-orange-100 bg-[#FFF0E4] px-4 py-2 text-[10px] font-extrabold text-[#D96510]">
              {rows.length} {t("statementEntries")}
            </span>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-14 shadow-sm">
              <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

              <p className="mt-4 text-xs font-semibold text-[#858C98]">
                {t("statementLoading")}
              </p>
            </div>
          )}

          {/* ERROR */}
          {!loading && err && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <div className="flex items-start gap-3">
                <span className="text-xl">⚠️</span>

                <div>
                  <p className="text-sm font-bold text-red-700">
                    {t("statementLoadFailed")}
                  </p>

                  <p className="mt-1 text-xs text-red-600">
                    {t("statementConnectionError")}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !err && rows.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#EBDCCE] bg-white px-5 py-14 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF0E4] text-3xl">
                📄
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#07152D]">
                {t("statementNoTransactions")}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858C98]">
                {t("statementNoTransactionsDescription")}{" "}
                {t("statementTryAnotherRange")}
              </p>
            </div>
          )}

          {/* TRANSACTION LIST */}
          {!loading && !err && rows.length > 0 && (
            <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2">
              {rows.map((r) => {
                const credit = Number(r.creditPaise ?? 0);
                const due = Number(r.duePaise ?? 0);
                const commission = Number(r.commissionPaise ?? 0);

                return (
                  <div
                    key={r.id}
                    className="group rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-100 bg-[#FFF5EC] text-xl">
                          {credit > 0
                            ? "💰"
                            : due < 0
                              ? "✅"
                              : due > 0
                                ? "📋"
                                : "📊"}
                        </div>

                        <div className="min-w-0">
                          <p className="break-words text-sm font-extrabold capitalize text-[#07152D] transition-colors group-hover:text-[#D96510]">
                            {r.type.replace(/_/g, " ")}
                          </p>

                          <p className="mt-1 text-[10px] font-medium text-[#969EAA]">
                            {new Date(r.createdAtMs).toLocaleString("en-IN")}
                          </p>

                          {r.orderId && (
                            <p className="mt-1 text-[10px] font-semibold text-[#D96510]">
                              {t("statementOrder")} #{r.orderId.slice(-6)}
                            </p>
                          )}

                          {commission > 0 && (
                            <p className="mt-1 text-[10px] text-[#858C98]">
                              {t("statementCommission")}: {formatPaise(commission)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 space-y-1 text-right">
                        {credit > 0 && (
                          <p className="text-sm font-black text-emerald-600">
                            +{formatPaise(credit)}
                          </p>
                        )}

                        {due !== 0 && (
                          <p
                            className={`text-xs font-bold ${
                              due > 0 ? "text-red-600" : "text-[#697386]"
                            }`}
                          >
                            {due > 0
                              ? `${t("statementDue")} `
                              : `${t("statementPaid")} `}
                            {formatPaise(Math.abs(due))}
                          </p>
                        )}

                        {credit === 0 && due === 0 && commission > 0 && (
                          <p className="text-xs font-bold text-[#D96510]">
                            {formatPaise(commission)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <p className="pb-3 text-center text-[10px] font-medium text-[#A0A6B0] print:hidden">
          JU Captain · {t("statementPageTitle")}
        </p>
      </div>
    </main>
  );
}
