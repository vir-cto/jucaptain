



// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { onAuthStateChanged, type User } from "firebase/auth";
// import { doc, onSnapshot } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";
// import { formatPaise } from "@/utils/currency";

// const CASH_DUE_LIMIT_PAISE = 2000 * 100;

// type ServiceWallet = {
//   availableBalancePaise: number;
//   pendingBalancePaise: number;
//   outstandingDuePaise: number;
// };

// export default function WalletPage() {
//   const [user, setUser] = useState<User | null>(null);
//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [master, setMaster] = useState({
//     balancePaise: 0,
//     outstandingDuePaise: 0,
//     accountBlockStatus: "NONE",
//   });
//   const [commerce, setCommerce] = useState<ServiceWallet | null>(null);
//   const [mobility, setMobility] = useState<ServiceWallet | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (firebaseUser) => {
//       setUser(firebaseUser);
//       if (firebaseUser) {
//         setCaptainId(firebaseUser.uid);
//       } else {
//         setCaptainId(null);
//         setLoading(false);
//       }
//     });
//     return () => unsub();
//   }, []);

//   useEffect(() => {
//     if (!captainId) return;

//     setLoading(true);
//     setError("");

//     const unsubMaster = onSnapshot(
//       doc(db, "captains", captainId),
//       (snap) => {
//         if (snap.exists()) {
//           const d = snap.data();
//           setMaster({
//             balancePaise: Number(d.captainWalletBalancePaise || 0),
//             outstandingDuePaise: Number(
//               d.captainOutstandingDuePaise || 0,
//             ),
//             accountBlockStatus: d.accountBlockStatus || "NONE",
//           });
//         }
//         setLoading(false);
//       },
//       (err) => {
//         console.error("Master wallet listener:", err);
//         setError(
//           err.code === "permission-denied"
//             ? "Permission denied reading captain profile."
//             : "Unable to load wallet.",
//         );
//         setLoading(false);
//       },
//     );

//     const unsubCommerce = onSnapshot(
//       doc(db, "captain_wallets", `${captainId}_COMMERCE`),
//       (snap) => {
//         if (snap.exists()) {
//           const d = snap.data();
//           setCommerce({
//             availableBalancePaise: Number(d.availableBalancePaise || 0),
//             pendingBalancePaise: Number(d.pendingBalancePaise || 0),
//             outstandingDuePaise: Number(d.outstandingDuePaise || 0),
//           });
//         } else {
//           setCommerce(null);
//         }
//       },
//       (err) => {
//         console.error("Commerce wallet listener:", err);
//       },
//     );

//     const unsubMobility = onSnapshot(
//       doc(db, "captain_wallets", `${captainId}_MOBILITY`),
//       (snap) => {
//         if (snap.exists()) {
//           const d = snap.data();
//           setMobility({
//             availableBalancePaise: Number(d.availableBalancePaise || 0),
//             pendingBalancePaise: Number(d.pendingBalancePaise || 0),
//             outstandingDuePaise: Number(d.outstandingDuePaise || 0),
//           });
//         } else {
//           setMobility(null);
//         }
//       },
//       (err) => {
//         console.error("Mobility wallet listener:", err);
//       },
//     );

//     return () => {
//       unsubMaster();
//       unsubCommerce();
//       unsubMobility();
//     };
//   }, [captainId]);

//   const isBlocked =
//     master.accountBlockStatus === "BLOCKED_DUE" ||
//     master.outstandingDuePaise >= CASH_DUE_LIMIT_PAISE;

//   if (!user) {
//     return (
//       <div className="p-6 text-center text-slate-500">
//         Please sign in to view your wallet.
//       </div>
//     );
//   }

//   if (loading) {
//     return <div className="p-6">Loading wallet…</div>;
//   }

//   return (
//     <div className="max-w-lg mx-auto p-4 space-y-6 pb-8">
//       {/* Back to Profile */}
//       <Link
//         href="/profile"
//         className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900"
//       >
//         ← Back to Profile
//       </Link>

//       <h1 className="text-xl font-bold">Wallet</h1>

//       {error && (
//         <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//           {error}
//         </div>
//       )}

//       <div
//         className={`rounded-xl p-4 ${
//           isBlocked
//             ? "bg-red-50 border border-red-200"
//             : "bg-slate-50"
//         }`}
//       >
//         <div className="flex justify-between items-center">
//           <span className="font-medium">Master balance</span>
//           <span className="text-lg font-semibold">
//             {formatPaise(master.balancePaise)}
//           </span>
//         </div>
//         <div className="flex justify-between mt-2 text-sm">
//           <span>Outstanding cash due</span>
//           <span
//             className={isBlocked ? "text-red-600 font-medium" : ""}
//           >
//             {formatPaise(master.outstandingDuePaise)}
//           </span>
//         </div>
//         <div className="mt-2 text-xs text-slate-500">
//           Limit: {formatPaise(CASH_DUE_LIMIT_PAISE)}. Clear dues
//           to go online / accept jobs.
//         </div>
//         {isBlocked && (
//           <div className="mt-3 text-sm text-red-700 font-medium">
//             Account blocked – clear outstanding cash to continue.
//           </div>
//         )}
//       </div>

//       <WalletCard
//         title="Commerce (Food / Cart / Pharmacy)"
//         wallet={commerce}
//         emptyMessage="Commerce wallet not created yet"
//       />

//       <WalletCard
//         title="Mobility (Ride / Rentals / Packers / Logistics)"
//         wallet={mobility}
//         emptyMessage="Mobility wallet not created yet"
//       />
//     </div>
//   );
// }

// function WalletCard({
//   title,
//   wallet,
//   emptyMessage,
// }: {
//   title: string;
//   wallet: ServiceWallet | null;
//   emptyMessage: string;
// }) {
//   if (!wallet) {
//     return (
//       <div className="rounded-xl border p-4 bg-white">
//         <h2 className="font-medium mb-2">{title}</h2>
//         <p className="text-sm text-slate-500">{emptyMessage}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="rounded-xl border p-4 bg-white space-y-2">
//       <h2 className="font-medium">{title}</h2>
//       <div className="flex justify-between text-sm">
//         <span>Available</span>
//         <span>{formatPaise(wallet.availableBalancePaise)}</span>
//       </div>
//       <div className="flex justify-between text-sm">
//         <span>Pending</span>
//         <span>{formatPaise(wallet.pendingBalancePaise)}</span>
//       </div>
//       <div className="flex justify-between text-sm">
//         <span>Outstanding due</span>
//         <span
//           className={
//             wallet.outstandingDuePaise > 0 ? "text-amber-600" : ""
//           }
//         >
//           {formatPaise(wallet.outstandingDuePaise)}
//         </span>
//       </div>
//     </div>
//   );
// }














"use client";

import CaptainEarningsView from "@/components/earnings/CaptainEarningsView";

export default function EarningsPage() {
  return <CaptainEarningsView service="ride" />;
}