// // src/app/captain/packers/history/page.tsx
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

// export default function PackersHistoryPage() {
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
//         setRows(list.filter((r) => r.serviceType === "JUPACKERS" || r.serviceType === "PACKERS_MOVERS"));
//         setError("");
//       },
//       (err) => {
//         console.error(err);
//         setError(err.message || "Could not load packers job history.");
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
//       service="packers"
//       activeNav="history"
//       title="Job History"
//       subtitle="Completed and past shifting orders"
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/packers")}
//     >
//       <div className="space-y-3 px-4 pt-4">
//         {error && (
//           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
//             {error}
//           </div>
//         )}
//         {!error && rows.length === 0 && (
//           <div className="rounded-2xl bg-white py-16 text-center text-gray-500 shadow-sm">
//             No relocation jobs history yet
//           </div>
//         )}
//         {rows.map((row) => (
//           <div key={row.id} className="rounded-2xl border bg-white p-4 shadow-sm">
//             <div className="flex items-center justify-between">
//               <p className="font-semibold text-gray-900">
//                 {formatPaise(row.financial?.totalPaise ?? 0)}
//               </p>
//               <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-800">
//                 {row.status || "COMPLETED"}
//               </span>
//             </div>
//             <p className="text-sm text-gray-500 mt-1">
//               {row.vehicleType || "Packers & Movers Truck"}
//             </p>
//             <p className="mt-2 text-sm text-gray-700">📦 Origin: {row.pickup?.address || "Pickup House"}</p>
//             <p className="text-sm text-gray-700">🏠 Destination: {row.drop?.address || "Drop House"}</p>
//           </div>
//         ))}
//       </div>
//     </CaptainShell>
//   );
// }


























"use client";
import TripHistoryList from "@/components/trip/TripHistoryList";

export default function PackersHistoryPage() {
  return <TripHistoryList title="Packers & Movers history" services={["JUPACKERS"]} />;
}