// // // src/app/captain/ride/history/page.tsx
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import {
// //   collection,
// //   limit,
// //   onSnapshot,
// //   orderBy,
// //   query,
// //   where,
// // } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { formatPaise } from "@/utils/currency";
// // import { CaptainShell } from "@/components/captain/CaptainShell";

// // interface HistoryRow {
// //   id: string;
// //   status?: string;
// //   vehicleType?: string;
// //   pickup?: { address?: string };
// //   drop?: { address?: string };
// //   financial?: { totalPaise?: number };
// //   completedAt?: { seconds: number };
// //   updatedAt?: { seconds: number };
// // }

// // export default function RideHistoryPage() {
// //   const router = useRouter();
// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [rows, setRows] = useState<HistoryRow[]>([]);
// //   const [ready, setReady] = useState(false);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     return subscribeCaptainId((id) => {
// //       setCaptainId(id);
// //       setReady(true);
// //     });
// //   }, []);

// //   useEffect(() => {
// //     if (!captainId) return;

// //     // Completed rides assigned to this captain
// //     const q = query(
// //       collection(db, "orders"),
// //       where("captainId", "==", captainId),
// //       where("serviceType", "==", "JURIDE"),
// //       orderBy("updatedAt", "desc"),
// //       limit(50),
// //     );

// //     return onSnapshot(
// //       q,
// //       (snap) => {
// //         setRows(
// //           snap.docs.map((d) => ({ id: d.id, ...d.data() }) as HistoryRow),
// //         );
// //         setError("");
// //       },
// //       (err) => {
// //         console.error(err);
// //         setError(
// //           "Could not load history. Check Firestore rules and composite index (captainId + serviceType + updatedAt).",
// //         );
// //       },
// //     );
// //   }, [captainId]);

// //   if (!ready) {
// //     return (
// //       <div className="flex h-screen items-center justify-center text-gray-500">
// //         Loading…
// //       </div>
// //     );
// //   }

// //   if (!captainId) {
// //     return (
// //       <div className="flex h-screen items-center justify-center text-gray-500">
// //         Please log in
// //       </div>
// //     );
// //   }

// //   return (
// //     <CaptainShell
// //       service="ride"
// //       activeNav="history"
// //       title="Ride History"
// //       subtitle="Completed and past trips"
// //       showDutyToggle={false}
// //       onBack={() => router.push("/captain/ride")}
// //     >
// //       <div className="space-y-3 px-4 pt-4">
// //         {error && (
// //           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
// //             {error}
// //           </div>
// //         )}

// //         {rows.length === 0 && !error && (
// //           <div className="rounded-2xl bg-white py-16 text-center text-gray-500 shadow-sm">
// //             No ride history yet
// //           </div>
// //         )}

// //         {rows.map((row) => (
// //           <div
// //             key={row.id}
// //             className="rounded-2xl border bg-white p-4 shadow-sm"
// //           >
// //             <div className="flex items-start justify-between gap-2">
// //               <div>
// //                 <p className="font-semibold">
// //                   {formatPaise(row.financial?.totalPaise ?? 0)}
// //                 </p>
// //                 <p className="text-sm text-gray-500">
// //                   {row.vehicleType || "Ride"} · {row.status || "—"}
// //                 </p>
// //               </div>
// //             </div>
// //             <p className="mt-2 text-sm">📍 {row.pickup?.address || "Pickup"}</p>
// //             <p className="text-sm">🏁 {row.drop?.address || "Drop"}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </CaptainShell>
// //   );
// // }

// // src/app/captain/ride/history/page.tsx
// "use client";

// import { useEffect, useMemo, useState } from "react";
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

// export default function RideHistoryPage() {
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

//     // Single equality filter — no composite index required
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
//         const eligibleBikeServices = [
//           "JURIDE",
//           "JUFOOD",
//           "JUCART",
//           "JUCART_FOOD",
//           "JUCART_GROCERY",
//           "JUCART_PHARMACY",
//           "JUPARCEL",
//         ];
//         setRows(
//           list.filter(
//             (r) =>
//               !r.serviceType ||
//               eligibleBikeServices.includes(r.serviceType.toUpperCase()),
//           ),
//         );
//         setError("");
//       },
//       (err) => {
//         console.error(err);
//         setError(
//           err.message?.includes("permission")
//             ? "Permission denied reading orders. Update Firestore rules for captains."
//             : err.message || "Could not load history.",
//         );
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
//       service="ride"
//       activeNav="history"
//       title="Ride History"
//       subtitle="Completed and past trips"
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/ride")}
//     >
//       <div className="space-y-3 px-4 pt-4">
//         {error && (
//           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
//             {error}
//           </div>
//         )}
//         {!error && rows.length === 0 && (
//           <div className="rounded-2xl bg-white py-16 text-center text-gray-500 shadow-sm">
//             No ride history yet
//           </div>
//         )}
//         {rows.map((row) => (
//           <div key={row.id} className="rounded-2xl border bg-white p-4 shadow-sm">
//             <p className="font-semibold">
//               {formatPaise(row.financial?.totalPaise ?? 0)}
//             </p>
//             <p className="text-sm text-gray-500">
//               {row.vehicleType || "Ride"} · {row.status || "—"}
//             </p>
//             <p className="mt-2 text-sm">📍 {row.pickup?.address || "Pickup"}</p>
//             <p className="text-sm">🏁 {row.drop?.address || "Drop"}</p>
//           </div>
//         ))}
//       </div>
//     </CaptainShell>
//   );
// }
































"use client";
import TripHistoryList from "@/components/trip/TripHistoryList";

export default function RideHistoryPage() {
  return <TripHistoryList title="Ride & delivery history" services={["JURIDE", "JUCART", "JUPARCEL"]} />;
}