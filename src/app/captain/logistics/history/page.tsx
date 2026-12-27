// // src/app/captain/logistics/history/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   collection,
//   limit,
//   onSnapshot,
//   query,
//   where,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { formatPaise } from "@/utils/currency";
// import { CaptainShell } from "@/components/captain/CaptainShell";

// interface HistoryRow {
//   id: string;
//   status?: string;
//   serviceType?: string;
//   vehicleType?: string;
//   pickup?: { address?: string };
//   drop?: { address?: string };
//   financial?: { totalPaise?: number };
//   updatedAt?: { seconds: number };
// }

// export default function LogisticsHistoryPage() {
//   const router = useRouter();
//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [ready, setReady] = useState(false);
//   const [rows, setRows] = useState<HistoryRow[]>([]);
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
//       collection(db, "orders"),
//       where("captainId", "==", captainId),
//       limit(80),
//     );

//     return onSnapshot(
//       q,
//       (snap) => {
//         const list = snap.docs.map(
//           (d) => ({ id: d.id, ...d.data() }) as HistoryRow,
//         );
//         list.sort(
//           (a, b) => (b.updatedAt?.seconds ?? 0) - (a.updatedAt?.seconds ?? 0),
//         );
//         setRows(list.filter((r) => r.serviceType === "JULOGISTICS" || r.serviceType === "LOGISTICS"));
//         setError("");
//       },
//       (err) => {
//         console.error(err);
//         setError(err.message || "Could not load logistics delivery history.");
//       },
//     );
//   }, [captainId]);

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
//       service="logistics"
//       activeNav="history"
//       title="Delivery History"
//       subtitle="Completed parcel shipments"
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/logistics")}
//     >
//       <div className="space-y-3 px-4 pt-4">
//         {error && (
//           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
//             {error}
//           </div>
//         )}
//         {!error && rows.length === 0 && (
//           <div className="rounded-2xl bg-white py-16 text-center text-gray-500 shadow-sm">
//             No parcel delivery history yet
//           </div>
//         )}
//         {rows.map((row) => (
//           <div key={row.id} className="rounded-2xl border bg-white p-4 shadow-sm">
//             <div className="flex items-center justify-between">
//               <p className="font-semibold text-gray-900">
//                 {formatPaise(row.financial?.totalPaise ?? 0)}
//               </p>
//               <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
//                 {row.status || "DELIVERED"}
//               </span>
//             </div>
//             <p className="text-sm text-gray-500 mt-1">
//               {row.vehicleType || "Delivery Vehicle"} · Parcel Order
//             </p>
//             <p className="mt-2 text-sm text-gray-700">📤 Sender: {row.pickup?.address || "Pickup Point"}</p>
//             <p className="text-sm text-gray-700">📥 Recipient: {row.drop?.address || "Delivery Address"}</p>
//           </div>
//         ))}
//       </div>
//     </CaptainShell>
//   );
// }



























"use client";
import TripHistoryList from "@/components/trip/TripHistoryList";

export default function LogisticsHistoryPage() {
  return <TripHistoryList title="Logistics history" services={["JULOGISTICS"]} />;
}