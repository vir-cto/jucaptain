// // src/app/captain/ride/earnings/page.tsx
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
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
// import { CaptainShell } from "@/components/captain/CaptainShell";

// type Period = "today" | "week" | "month" | "all";

// interface Settlement {
//   id: string;
//   grossEarningPaise?: number;
//   deductionPaise?: number;
//   payoutPaise?: number;
//   createdAt?: { seconds: number };
//   periodStart?: { seconds: number };
// }

// function periodStart(period: Period): Date | null {
//   const now = new Date();
//   if (period === "all") return null;
//   if (period === "today") {
//     return new Date(now.getFullYear(), now.getMonth(), now.getDate());
//   }
//   if (period === "week") {
//     const d = new Date(now);
//     d.setDate(d.getDate() - 7);
//     return d;
//   }
//   return new Date(now.getFullYear(), now.getMonth(), 1);
// }

// export default function RideEarningsPage() {
//   const router = useRouter();
//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [ready, setReady] = useState(false);
//   const [period, setPeriod] = useState<Period>("today");
//   const [rows, setRows] = useState<Settlement[]>([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     return subscribeCaptainId((id) => {
//       setCaptainId(id);
//       setReady(true);
//     });
//   }, []);

//   useEffect(() => {
//     if (!captainId) return;

//     const q = query(
//       collection(db, "settlements"),
//       where("captainId", "==", captainId),
//       orderBy("createdAt", "desc"),
//       limit(200),
//     );

//     return onSnapshot(
//       q,
//       (snap) => {
//         setRows(
//           snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Settlement),
//         );
//         setError("");
//       },
//       (err) => {
//         console.error(err);
//         // Fallback without orderBy if index missing
//         const q2 = query(
//           collection(db, "settlements"),
//           where("captainId", "==", captainId),
//           limit(200),
//         );
//         return onSnapshot(
//           q2,
//           (snap) => {
//             setRows(
//               snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Settlement),
//             );
//             setError("");
//           },
//           (e2) => setError(e2.message || "Could not load settlements"),
//         );
//       },
//     );
//   }, [captainId]);

//   const filtered = useMemo(() => {
//     const start = periodStart(period);
//     if (!start) return rows;
//     return rows.filter((r) => {
//       const sec = r.periodStart?.seconds ?? r.createdAt?.seconds;
//       if (!sec) return true;
//       return new Date(sec * 1000) >= start;
//     });
//   }, [rows, period]);

//   const gross = filtered.reduce((s, r) => s + (r.grossEarningPaise ?? 0), 0);
//   const deductions = filtered.reduce((s, r) => s + (r.deductionPaise ?? 0), 0);
//   const payouts = filtered.reduce((s, r) => s + (r.payoutPaise ?? 0), 0);

//   if (!ready) {
//     return (
//       <div className="flex h-screen items-center justify-center text-gray-500">
//         Loading…
//       </div>
//     );
//   }

//   if (!captainId) {
//     return (
//       <div className="flex h-screen items-center justify-center text-gray-500">
//         Please log in
//       </div>
//     );
//   }

//   return (
//     <CaptainShell
//       service="ride"
//       activeNav="earnings"
//       title="Earnings & Incentives"
//       subtitle="From JuERP settlements"
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/ride")}
//     >
//       <div className="space-y-4 px-4 pt-4">
//         <div className="flex flex-wrap gap-2">
//           {(
//             [
//               ["today", "Today"],
//               ["week", "This Week"],
//               ["month", "This Month"],
//               ["all", "All Time"],
//             ] as const
//           ).map(([id, label]) => (
//             <button
//               key={id}
//               type="button"
//               onClick={() => setPeriod(id)}
//               className={`rounded-full px-3 py-1.5 text-sm font-medium ${
//                 period === id
//                   ? "bg-blue-600 text-white"
//                   : "border border-gray-200 bg-white text-gray-700"
//               }`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>

//         <div className="grid grid-cols-3 gap-3">
//           <div className="rounded-2xl bg-white p-4 shadow-sm">
//             <p className="text-xs text-gray-500">Gross</p>
//             <p className="mt-1 font-bold">{formatPaise(gross)}</p>
//           </div>
//           <div className="rounded-2xl bg-white p-4 shadow-sm">
//             <p className="text-xs text-gray-500">Deductions</p>
//             <p className="mt-1 font-bold">{formatPaise(deductions)}</p>
//           </div>
//           <div className="rounded-2xl bg-white p-4 shadow-sm">
//             <p className="text-xs text-gray-500">Payouts</p>
//             <p className="mt-1 font-bold">{formatPaise(payouts)}</p>
//           </div>
//         </div>

//         {error && (
//           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</div>
//         )}

//         <h2 className="text-sm font-bold text-gray-700">
//           Settlement history ({filtered.length})
//         </h2>

//         {filtered.length === 0 && !error && (
//           <div className="rounded-2xl border border-dashed bg-white py-12 text-center text-sm text-gray-500">
//             No settlements for this period.
//             <p className="mt-2 text-xs">When JuERP writes settlements, they appear here.</p>
//           </div>
//         )}

//         {filtered.map((r) => (
//           <div key={r.id} className="rounded-2xl border bg-white p-4 shadow-sm">
//             <p className="font-semibold">{formatPaise(r.grossEarningPaise ?? 0)}</p>
//             <p className="text-sm text-gray-500">
//               Deduction {formatPaise(r.deductionPaise ?? 0)} · Payout{" "}
//               {formatPaise(r.payoutPaise ?? 0)}
//             </p>
//           </div>
//         ))}
//       </div>
//     </CaptainShell>
//   );
// }








"use client";
import CaptainEarningsView from "@/components/earnings/CaptainEarningsView";

export default function RideEarningsPage() {
  return <CaptainEarningsView service="ride" />;
}