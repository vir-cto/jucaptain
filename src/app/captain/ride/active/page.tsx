// // // // // "use client";

// // // // // import { useEffect, useState } from "react";
// // // // // import { useRouter } from "next/navigation";
// // // // // import { doc, onSnapshot } from "firebase/firestore";
// // // // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // // // import { db, app } from "@/lib/firebase";
// // // // // import {
// // // // //   getCaptainAuthStoreState,
// // // // //   subscribeToCaptainAuthStore,
// // // // // } from "@/store/captainAuthStore";
// // // // // import { formatPaise } from "@/utils/currency";
// // // // // import {BottomNav} from "@/components/common/BottomNav";
// // // // // import type { OrderDoc } from "@/types/order";

// // // // // export default function RideActivePage() {
// // // // //   const router = useRouter();
// // // // //   const [captainId, setCaptainId] = useState<string | null>(null);
// // // // //   const [order, setOrder] = useState<OrderDoc | null>(null);
// // // // //   const [pin, setPin] = useState("");
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [error, setError] = useState("");
// // // // //   const [cashConfirmed, setCashConfirmed] = useState(false);

// // // // //   useEffect(() => {
// // // // //     const unsub = subscribeToCaptainAuthStore((s) => {
// // // // //       setCaptainId(s.user?.captainId ?? null);
// // // // //     });
// // // // //     setCaptainId(getCaptainAuthStoreState().user?.captainId ?? null);
// // // // //     return unsub;
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (!captainId) return;

// // // // //     let unsubOrder: (() => void) | undefined;

// // // // //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// // // // //       const orderId = snap.data()?.currentOrderId;

// // // // //       if (unsubOrder) {
// // // // //         unsubOrder();
// // // // //         unsubOrder = undefined;
// // // // //       }

// // // // //       if (!orderId) {
// // // // //         setOrder(null);
// // // // //         return;
// // // // //       }

// // // // //       unsubOrder = onSnapshot(doc(db, "orders", orderId), (oSnap) => {
// // // // //         if (oSnap.exists()) {
// // // // //           setOrder({ orderId: oSnap.id, ...oSnap.data() } as OrderDoc);
// // // // //         } else {
// // // // //           setOrder(null);
// // // // //         }
// // // // //       });
// // // // //     });

// // // // //     return () => {
// // // // //       unsubCap();
// // // // //       if (unsubOrder) unsubOrder();
// // // // //     };
// // // // //   }, [captainId]);

// // // // //   async function call(fnName: string, payload: Record<string, unknown> = {}) {
// // // // //     if (!order?.orderId) return;
// // // // //     setLoading(true);
// // // // //     setError("");
// // // // //     try {
// // // // //       const functions = getFunctions(app, "asia-south1");
// // // // //       const fn = httpsCallable(functions, fnName);
// // // // //       await fn({ orderId: order.orderId, ...payload });
// // // // //     } catch (err: any) {
// // // // //       setError(err?.message || "Action failed");
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   }

// // // // //   if (!captainId) {
// // // // //     return (
// // // // //       <div className="flex h-screen items-center justify-center text-gray-500">
// // // // //         Please log in
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   if (!order) {
// // // // //     return (
// // // // //       <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center bg-slate-50 px-6 text-center">
// // // // //         <p className="text-lg font-medium text-gray-600">No active ride</p>
// // // // //         <button
// // // // //           onClick={() => router.push("/captain/ride/incoming")}
// // // // //           className="mt-6 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white"
// // // // //         >
// // // // //           View Incoming Requests
// // // // //         </button>
// // // // //         <BottomNav active="home" service="ride" />
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   const status = order.status;

// // // // //   return (
// // // // //     <div className="mx-auto min-h-screen max-w-md bg-slate-50 pb-24">
// // // // //       {/* Header */}
// // // // //       <div className="bg-blue-600 px-5 pb-6 pt-12 text-white">
// // // // //         <button
// // // // //           onClick={() => router.push("/captain/ride")}
// // // // //           className="mb-3 text-sm opacity-80"
// // // // //         >
// // // // //           ← Dashboard
// // // // //         </button>
// // // // //         <h1 className="text-xl font-bold">Active Ride</h1>
// // // // //         <p className="text-sm opacity-80">{status}</p>
// // // // //       </div>

// // // // //       <div className="space-y-4 px-4 pt-4">
// // // // //         {/* Summary card */}
// // // // //         <div className="space-y-2 rounded-2xl border bg-white p-5 shadow-sm">
// // // // //           <p className="text-lg font-semibold">
// // // // //             {formatPaise(order.financial?.totalPaise ?? 0)}
// // // // //           </p>
// // // // //           <p className="text-sm text-gray-500">
// // // // //             {order.vehicleType || "Vehicle"}
// // // // //           </p>
// // // // //           <p>📍 {order.pickup?.address || "Pickup"}</p>
// // // // //           <p>🏁 {order.drop?.address || "Drop"}</p>
// // // // //         </div>

// // // // //         {error && (
// // // // //           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
// // // // //             {error}
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Actions based on status */}
// // // // //         <div className="space-y-3">
// // // // //           {status === "ASSIGNED" && (
// // // // //             <button
// // // // //               disabled={loading}
// // // // //               onClick={() => call("captainArrivedPickup")}
// // // // //               className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white disabled:opacity-50"
// // // // //             >
// // // // //               Arrived at Pickup
// // // // //             </button>
// // // // //           )}

// // // // //           {(status === "ARRIVED_PICKUP" || status === "ASSIGNED") && (
// // // // //             <div className="space-y-3 rounded-2xl border bg-white p-5">
// // // // //               <p className="text-sm font-medium">Enter customer 4-digit PIN</p>
// // // // //               <input
// // // // //                 type="text"
// // // // //                 inputMode="numeric"
// // // // //                 maxLength={4}
// // // // //                 value={pin}
// // // // //                 onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
// // // // //                 className="w-full rounded-xl border p-4 text-center text-2xl tracking-widest"
// // // // //                 placeholder="••••"
// // // // //               />
// // // // //               <button
// // // // //                 disabled={loading || pin.length !== 4}
// // // // //                 onClick={() => call("verifyPickupPin", { pin })}
// // // // //                 className="w-full rounded-xl bg-green-600 py-4 font-semibold text-white disabled:opacity-50"
// // // // //               >
// // // // //                 Verify PIN & Start Trip
// // // // //               </button>
// // // // //             </div>
// // // // //           )}

// // // // //           {(status === "PIN_VERIFIED" || status === "IN_PROGRESS") && (
// // // // //             <button
// // // // //               disabled={loading}
// // // // //               onClick={() => call("completeTrip")}
// // // // //               className="w-full rounded-xl bg-emerald-600 py-4 font-semibold text-white disabled:opacity-50"
// // // // //             >
// // // // //               Complete Trip
// // // // //             </button>
// // // // //           )}

// // // // //           {(status === "COMPLETED" || status === "PAYMENT_PENDING") &&
// // // // //             order.paymentMethod === "CASH" &&
// // // // //             order.paymentStatus !== "CASH_CONFIRMED" && (
// // // // //               <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
// // // // //                 <p className="font-medium">
// // // // //                   Collect {formatPaise(order.financial?.totalPaise ?? 0)} cash
// // // // //                 </p>
// // // // //                 <label className="flex items-center gap-2">
// // // // //                   <input
// // // // //                     type="checkbox"
// // // // //                     checked={cashConfirmed}
// // // // //                     onChange={(e) => setCashConfirmed(e.target.checked)}
// // // // //                   />
// // // // //                   <span className="text-sm">Cash received from customer</span>
// // // // //                 </label>
// // // // //                 <button
// // // // //                   disabled={loading || !cashConfirmed}
// // // // //                   onClick={() => call("confirmCashPayment")}
// // // // //                   className="w-full rounded-xl bg-amber-600 py-4 font-semibold text-white disabled:opacity-50"
// // // // //                 >
// // // // //                   Confirm Cash Received
// // // // //                 </button>
// // // // //               </div>
// // // // //             )}

// // // // //           {(status === "PAID" ||
// // // // //             order.paymentStatus === "CASH_CONFIRMED") && (
// // // // //             <div className="rounded-2xl bg-green-50 p-5 text-center">
// // // // //               <p className="font-semibold text-green-800">
// // // // //                 Ride completed successfully
// // // // //               </p>
// // // // //               <button
// // // // //                 onClick={() => router.push("/captain/ride")}
// // // // //                 className="mt-4 text-sm font-medium text-blue-600"
// // // // //               >
// // // // //                 Back to Dashboard
// // // // //               </button>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>

// // // // //       <BottomNav active="home" service="ride" />
// // // // //     </div>
// // // // //   );
// // // // // }


// // // // // src/app/captain/ride/active/page.tsx
// // // // "use client";

// // // // import { useEffect, useMemo, useState } from "react";
// // // // import { useRouter } from "next/navigation";
// // // // import { doc, onSnapshot } from "firebase/firestore";
// // // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // // import { app, db } from "@/lib/firebase";
// // // // import {
// // // //   getCaptainAuthStoreState,
// // // //   subscribeToCaptainAuthStore,
// // // // } from "@/store/captainAuthStore";
// // // // import { formatPaise } from "@/utils/currency";
// // // // import {CaptainShell} from "@/components/captain/CaptainShell";
// // // // import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// // // // import useDutyStatus from "@/hooks/useDutyStatus";
// // // // import type { OrderDoc } from "@/types/order";
// // // // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // // // const STEPS = [
// // // //   { key: "ASSIGNED", label: "Assigned" },
// // // //   { key: "ARRIVED_PICKUP", label: "Arrived" },
// // // //   { key: "PIN_VERIFIED", label: "PIN verified" },
// // // //   { key: "IN_PROGRESS", label: "In progress" },
// // // //   { key: "COMPLETED", label: "Completed" },
// // // // ] as const;

// // // // function stepIndex(status: string): number {
// // // //   const order = [
// // // //     "ASSIGNED",
// // // //     "ARRIVED_PICKUP",
// // // //     "PIN_VERIFIED",
// // // //     "IN_PROGRESS",
// // // //     "COMPLETED",
// // // //     "PAYMENT_PENDING",
// // // //     "PAID",
// // // //   ];
// // // //   const i = order.indexOf(status);
// // // //   if (i <= 0) return 0;
// // // //   if (status === "PAYMENT_PENDING" || status === "PAID") return 4;
// // // //   if (status === "IN_PROGRESS") return 3;
// // // //   if (status === "PIN_VERIFIED") return 2;
// // // //   if (status === "ARRIVED_PICKUP") return 1;
// // // //   return Math.min(i, 4);
// // // // }
// // // // const [captainId, setCaptainId] = useState<string | null>(null);
// // // // const [authReady, setAuthReady] = useState(false);
// // // // useEffect(() => {
// // // //   return subscribeCaptainId((id) => {
// // // //     setCaptainId(id);
// // // //     setAuthReady(true);
// // // //   });
// // // // }, []);

// // // // function pointLatLng(point?: {
// // // //   latitude?: number;
// // // //   longitude?: number;
// // // //   lat?: number;
// // // //   lng?: number;
// // // // }) {
// // // //   if (!point) return null;
// // // //   const lat = point.latitude ?? point.lat;
// // // //   const lng = point.longitude ?? point.lng;
// // // //   if (typeof lat !== "number" || typeof lng !== "number") return null;
// // // //   return { lat, lng };
// // // // }

// // // // export default function RideActivePage() {
// // // //   const router = useRouter();
// // // //   const { dutyStatus } = useDutyStatus();
// // // //   const [captainId, setCaptainId] = useState<string | null>(null);
// // // //   const [order, setOrder] = useState<OrderDoc | null>(null);
// // // //   const [pin, setPin] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState("");
// // // //   const [cashConfirmed, setCashConfirmed] = useState(false);

// // // //   useEffect(() => {
// // // //     const unsub = subscribeToCaptainAuthStore((s) => {
// // // //       setCaptainId(s.user?.captainId ?? null);
// // // //     });
// // // //     setCaptainId(getCaptainAuthStoreState().user?.captainId ?? null);
// // // //     return unsub;
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (!captainId) return;

// // // //     let unsubOrder: (() => void) | undefined;

// // // //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// // // //       const orderId = snap.data()?.currentOrderId as string | undefined;

// // // //       if (unsubOrder) {
// // // //         unsubOrder();
// // // //         unsubOrder = undefined;
// // // //       }

// // // //       if (!orderId) {
// // // //         setOrder(null);
// // // //         return;
// // // //       }

// // // //       unsubOrder = onSnapshot(doc(db, "orders", orderId), (oSnap) => {
// // // //         if (oSnap.exists()) {
// // // //           setOrder({ orderId: oSnap.id, ...oSnap.data() } as OrderDoc);
// // // //         } else {
// // // //           setOrder(null);
// // // //         }
// // // //       });
// // // //     });

// // // //     return () => {
// // // //       unsubCap();
// // // //       if (unsubOrder) unsubOrder();
// // // //     };
// // // //   }, [captainId]);

// // // //   async function call(fnName: string, payload: Record<string, unknown> = {}) {
// // // //     if (!order?.orderId) return;
// // // //     setLoading(true);
// // // //     setError("");
// // // //     try {
// // // //       const functions = getFunctions(app, "asia-south1");
// // // //       const fn = httpsCallable(functions, fnName);
// // // //       await fn({ orderId: order.orderId, ...payload });
// // // //     } catch (err: unknown) {
// // // //       setError(err instanceof Error ? err.message : "Action failed");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }

// // // //   const activeJob = useMemo(() => {
// // // //     if (!order) return null;
// // // //     const pickup = pointLatLng(order.pickup as any);
// // // //     if (!pickup) return null;
// // // //     return {
// // // //       pickup,
// // // //       drop: pointLatLng(order.drop as any) || undefined,
// // // //       title: "Active ride",
// // // //     };
// // // //   }, [order]);

// // // //   if (!captainId) {
// // // //     return (
// // // //       <div className="flex h-screen items-center justify-center text-gray-500">
// // // //         Please log in
// // // //       </div>
// // // //     );
// // // //   }

// // // //   if (!order) {
// // // //     return (
// // // //       <CaptainShell
// // // //         service="ride"
// // // //         activeNav="home"
// // // //         title="Active Ride"
// // // //         subtitle="No trip in progress"
// // // //         onBack={() => router.push("/captain/ride")}
// // // //       >
// // // //         <div className="px-6 py-16 text-center">
// // // //           <p className="text-lg font-medium text-gray-600">No active ride</p>
// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/captain/ride/incoming")}
// // // //             className="mt-6 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white"
// // // //           >
// // // //             View Incoming Requests
// // // //           </button>
// // // //         </div>
// // // //       </CaptainShell>
// // // //     );
// // // //   }

// // // //   const status = order.status;
// // // //   const currentStep = stepIndex(status);

// // // //   return (
// // // //     <CaptainShell
// // // //       service="ride"
// // // //       activeNav="home"
// // // //       title="Active Ride"
// // // //       subtitle={status}
// // // //       onBack={() => router.push("/captain/ride")}
// // // //     >
// // // //       <CaptainLiveMap
// // // //         isOnline={dutyStatus === "ONLINE"}
// // // //         activeJob={activeJob}
// // // //         className="h-[36vh] w-full border-b border-gray-100"
// // // //       />

// // // //       <div className="space-y-4 px-4 pt-4">
// // // //         {/* Status steps */}
// // // //         <div className="rounded-2xl border bg-white p-4 shadow-sm">
// // // //           <div className="flex justify-between gap-1">
// // // //             {STEPS.map((step, index) => {
// // // //               const done = index <= currentStep;
// // // //               return (
// // // //                 <div key={step.key} className="flex flex-1 flex-col items-center">
// // // //                   <div
// // // //                     className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
// // // //                       done
// // // //                         ? "bg-blue-600 text-white"
// // // //                         : "bg-gray-100 text-gray-400"
// // // //                     }`}
// // // //                   >
// // // //                     {index + 1}
// // // //                   </div>
// // // //                   <p
// // // //                     className={`mt-1 text-center text-[10px] leading-tight ${
// // // //                       done ? "font-semibold text-blue-700" : "text-gray-400"
// // // //                     }`}
// // // //                   >
// // // //                     {step.label}
// // // //                   </p>
// // // //                 </div>
// // // //               );
// // // //             })}
// // // //           </div>
// // // //         </div>

// // // //         <div className="space-y-2 rounded-2xl border bg-white p-5 shadow-sm">
// // // //           <p className="text-lg font-semibold">
// // // //             {formatPaise(order.financial?.totalPaise ?? 0)}
// // // //           </p>
// // // //           <p className="text-sm text-gray-500">
// // // //             {order.vehicleType || "Vehicle"}
// // // //           </p>
// // // //           <p>📍 {(order.pickup as any)?.address || "Pickup"}</p>
// // // //           <p>🏁 {(order.drop as any)?.address || "Drop"}</p>
// // // //         </div>

// // // //         {error && (
// // // //           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
// // // //             {error}
// // // //           </div>
// // // //         )}

// // // //         <div className="space-y-3">
// // // //           {status === "ASSIGNED" && (
// // // //             <button
// // // //               type="button"
// // // //               disabled={loading}
// // // //               onClick={() => call("captainArrivedPickup")}
// // // //               className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white disabled:opacity-50"
// // // //             >
// // // //               Arrived at Pickup
// // // //             </button>
// // // //           )}

// // // //           {(status === "ARRIVED_PICKUP" || status === "ASSIGNED") && (
// // // //             <div className="space-y-3 rounded-2xl border bg-white p-5">
// // // //               <p className="text-sm font-medium">Enter customer 4-digit PIN</p>
// // // //               <input
// // // //                 type="text"
// // // //                 inputMode="numeric"
// // // //                 maxLength={4}
// // // //                 value={pin}
// // // //                 onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
// // // //                 className="w-full rounded-xl border p-4 text-center text-2xl tracking-widest"
// // // //                 placeholder="••••"
// // // //               />
// // // //               <button
// // // //                 type="button"
// // // //                 disabled={loading || pin.length !== 4}
// // // //                 onClick={() => call("verifyPickupPin", { pin })}
// // // //                 className="w-full rounded-xl bg-green-600 py-4 font-semibold text-white disabled:opacity-50"
// // // //               >
// // // //                 Verify PIN & Start Trip
// // // //               </button>
// // // //             </div>
// // // //           )}

// // // //           {(status === "PIN_VERIFIED" || status === "IN_PROGRESS") && (
// // // //             <button
// // // //               type="button"
// // // //               disabled={loading}
// // // //               onClick={() => call("completeTrip")}
// // // //               className="w-full rounded-xl bg-emerald-600 py-4 font-semibold text-white disabled:opacity-50"
// // // //             >
// // // //               Complete Trip
// // // //             </button>
// // // //           )}

// // // //           {(status === "COMPLETED" || status === "PAYMENT_PENDING") &&
// // // //             order.paymentMethod === "CASH" &&
// // // //             order.paymentStatus !== "CASH_CONFIRMED" && (
// // // //               <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
// // // //                 <p className="font-medium">
// // // //                   Collect {formatPaise(order.financial?.totalPaise ?? 0)} cash
// // // //                 </p>
// // // //                 <label className="flex items-center gap-2">
// // // //                   <input
// // // //                     type="checkbox"
// // // //                     checked={cashConfirmed}
// // // //                     onChange={(e) => setCashConfirmed(e.target.checked)}
// // // //                   />
// // // //                   <span className="text-sm">Cash received from customer</span>
// // // //                 </label>
// // // //                 <button
// // // //                   type="button"
// // // //                   disabled={loading || !cashConfirmed}
// // // //                   onClick={() => call("confirmCashPayment")}
// // // //                   className="w-full rounded-xl bg-amber-600 py-4 font-semibold text-white disabled:opacity-50"
// // // //                 >
// // // //                   Confirm Cash Received
// // // //                 </button>
// // // //               </div>
// // // //             )}

// // // //           {(status === "PAID" || order.paymentStatus === "CASH_CONFIRMED") && (
// // // //             <div className="rounded-2xl bg-green-50 p-5 text-center">
// // // //               <p className="font-semibold text-green-800">
// // // //                 Ride completed successfully
// // // //               </p>
// // // //               <button
// // // //                 type="button"
// // // //                 onClick={() => router.push("/captain/ride")}
// // // //                 className="mt-4 text-sm font-medium text-blue-600"
// // // //               >
// // // //                 Back to Dashboard
// // // //               </button>
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </CaptainShell>
// // // //   );
// // // // }


// // // // src/app/captain/ride/active/page.tsx
// // // "use client";

// // // import { useEffect, useMemo, useState } from "react";
// // // import { useRouter } from "next/navigation";
// // // import { doc, onSnapshot } from "firebase/firestore";
// // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // import { app, db } from "@/lib/firebase";
// // // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // // import { formatPaise } from "@/utils/currency";
// // // import { CaptainShell } from "@/components/captain/CaptainShell";
// // // import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// // // import {
// // //   isCaptainOnline,
// // //   subscribeToDutyStore,
// // // } from "@/store/dutyStore";
// // // import type { OrderDoc } from "@/types/order";

// // // const STEPS = [
// // //   { key: "ASSIGNED", label: "Assigned" },
// // //   { key: "ARRIVED_PICKUP", label: "Arrived" },
// // //   { key: "PIN_VERIFIED", label: "PIN verified" },
// // //   { key: "IN_PROGRESS", label: "In progress" },
// // //   { key: "COMPLETED", label: "Completed" },
// // // ] as const;

// // // function stepIndex(status: string): number {
// // //   if (status === "PAYMENT_PENDING" || status === "PAID") return 4;
// // //   if (status === "IN_PROGRESS") return 3;
// // //   if (status === "PIN_VERIFIED") return 2;
// // //   if (status === "ARRIVED_PICKUP") return 1;
// // //   if (status === "ASSIGNED") return 0;
// // //   return 0;
// // // }

// // // function pointLatLng(point?: {
// // //   latitude?: number;
// // //   longitude?: number;
// // //   lat?: number;
// // //   lng?: number;
// // // }) {
// // //   if (!point) return null;
// // //   const lat = point.latitude ?? point.lat;
// // //   const lng = point.longitude ?? point.lng;
// // //   if (typeof lat !== "number" || typeof lng !== "number") return null;
// // //   return { lat, lng };
// // // }

// // // export default function RideActivePage() {
// // //   const router = useRouter();

// // //   const [captainId, setCaptainId] = useState<string | null>(null);
// // //   const [authReady, setAuthReady] = useState(false);
// // //   const [online, setOnline] = useState(false);
// // //   const [order, setOrder] = useState<OrderDoc | null>(null);
// // //   const [pin, setPin] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [cashConfirmed, setCashConfirmed] = useState(false);

// // //   useEffect(() => {
// // //     return subscribeCaptainId((id) => {
// // //       setCaptainId(id);
// // //       setAuthReady(true);
// // //     });
// // //   }, []);

// // //   useEffect(() => {
// // //     const unsub = subscribeToDutyStore(() => setOnline(isCaptainOnline()));
// // //     setOnline(isCaptainOnline());
// // //     return unsub;
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!captainId) return;

// // //     let unsubOrder: (() => void) | undefined;

// // //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// // //       const orderId = snap.data()?.currentOrderId as string | undefined;

// // //       if (unsubOrder) {
// // //         unsubOrder();
// // //         unsubOrder = undefined;
// // //       }

// // //       if (!orderId) {
// // //         setOrder(null);
// // //         return;
// // //       }

// // //       unsubOrder = onSnapshot(doc(db, "orders", orderId), (oSnap) => {
// // //         if (oSnap.exists()) {
// // //           setOrder({ orderId: oSnap.id, ...oSnap.data() } as OrderDoc);
// // //         } else {
// // //           setOrder(null);
// // //         }
// // //       });
// // //     });

// // //     return () => {
// // //       unsubCap();
// // //       unsubOrder?.();
// // //     };
// // //   }, [captainId]);

// // //   async function call(fnName: string, payload: Record<string, unknown> = {}) {
// // //     if (!order?.orderId) return;
// // //     setLoading(true);
// // //     setError("");
// // //     try {
// // //       const functions = getFunctions(app, "asia-south1");
// // //       const fn = httpsCallable(functions, fnName);
// // //       await fn({ orderId: order.orderId, ...payload });
// // //     } catch (err: unknown) {
// // //       setError(err instanceof Error ? err.message : "Action failed");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }

// // //   const activeJob = useMemo(() => {
// // //     if (!order) return null;
// // //     const pickup = pointLatLng(order.pickup as any);
// // //     if (!pickup) return null;
// // //     return {
// // //       pickup,
// // //       orderId: order.orderId,
// // //       status: order.status,
// // //       serviceType: order.serviceType || "JURIDE",
// // //       drop: pointLatLng(order.drop as any) || undefined,
// // //       title: "Active ride",
// // //     };
// // //   }, [order]);

// // //   if (!authReady) {
// // //     return (
// // //       <div className="flex h-screen items-center justify-center text-gray-500">
// // //         Loading…
// // //       </div>
// // //     );
// // //   }

// // //   if (!captainId) {
// // //     return (
// // //       <div className="flex h-screen flex-col items-center justify-center gap-3 text-gray-500">
// // //         <p>Please log in</p>
// // //         <a href="/login" className="font-semibold text-blue-600">
// // //           Go to Login →
// // //         </a>
// // //       </div>
// // //     );
// // //   }

// // //   if (!order) {
// // //     return (
// // //       <CaptainShell
// // //         service="ride"
// // //         activeNav="home"
// // //         title="Active Ride"
// // //         subtitle="No trip in progress"
// // //         onBack={() => router.push("/captain/ride")}
// // //       >
// // //         <div className="px-6 py-16 text-center">
// // //           <p className="text-lg font-medium text-gray-600">No active ride</p>
// // //           <button
// // //             type="button"
// // //             onClick={() => router.push("/captain/ride/incoming")}
// // //             className="mt-6 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white"
// // //           >
// // //             View Incoming Requests
// // //           </button>
// // //         </div>
// // //       </CaptainShell>
// // //     );
// // //   }

// // //   const status = order.status;
// // //   const currentStep = stepIndex(status);

// // //   return (
// // //     <CaptainShell
// // //       service="ride"
// // //       activeNav="home"
// // //       title="Active Ride"
// // //       subtitle={status}
// // //       onBack={() => router.push("/captain/ride")}
// // //     >
// // //       <CaptainLiveMap
// // //         isOnline={online}
// // //         activeJob={activeJob}
// // //         className="h-[36vh] w-full border-b border-gray-100"
// // //       />

// // //       <div className="space-y-4 px-4 pt-4">
// // //         <div className="rounded-2xl border bg-white p-4 shadow-sm">
// // //           <div className="flex justify-between gap-1">
// // //             {STEPS.map((step, index) => {
// // //               const done = index <= currentStep;
// // //               return (
// // //                 <div key={step.key} className="flex flex-1 flex-col items-center">
// // //                   <div
// // //                     className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
// // //                       done ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"
// // //                     }`}
// // //                   >
// // //                     {index + 1}
// // //                   </div>
// // //                   <p
// // //                     className={`mt-1 text-center text-[10px] leading-tight ${
// // //                       done ? "font-semibold text-blue-700" : "text-gray-400"
// // //                     }`}
// // //                   >
// // //                     {step.label}
// // //                   </p>
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>
// // //         </div>

// // //         <div className="space-y-2 rounded-2xl border bg-white p-5 shadow-sm">
// // //           <p className="text-lg font-semibold">
// // //             {formatPaise(order.financial?.totalPaise ?? 0)}
// // //           </p>
// // //           <p className="text-sm text-gray-500">{order.vehicleType || "Vehicle"}</p>
// // //           <p>📍 {(order.pickup as any)?.address || "Pickup"}</p>
// // //           <p>🏁 {(order.drop as any)?.address || "Drop"}</p>
// // //         </div>

// // //         {error && (
// // //           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</div>
// // //         )}

// // //         <div className="space-y-3">
// // //           {status === "ASSIGNED" && (
// // //             <button
// // //               type="button"
// // //               disabled={loading}
// // //               onClick={() => call("captainArrivedPickup")}
// // //               className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white disabled:opacity-50"
// // //             >
// // //               Arrived at Pickup
// // //             </button>
// // //           )}

// // //           {(status === "ARRIVED_PICKUP" || status === "ASSIGNED") && (
// // //             <div className="space-y-3 rounded-2xl border bg-white p-5">
// // //               <p className="text-sm font-medium">Enter customer 4-digit PIN</p>
// // //               <input
// // //                 type="text"
// // //                 inputMode="numeric"
// // //                 maxLength={4}
// // //                 value={pin}
// // //                 onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
// // //                 className="w-full rounded-xl border p-4 text-center text-2xl tracking-widest"
// // //                 placeholder="••••"
// // //               />
// // //               <button
// // //                 type="button"
// // //                 disabled={loading || pin.length !== 4}
// // //                 onClick={() => call("verifyPickupPin", { pin })}
// // //                 className="w-full rounded-xl bg-green-600 py-4 font-semibold text-white disabled:opacity-50"
// // //               >
// // //                 Verify PIN & Start Trip
// // //               </button>
// // //             </div>
// // //           )}

// // //           {(status === "PIN_VERIFIED" || status === "IN_PROGRESS") && (
// // //             <button
// // //               type="button"
// // //               disabled={loading}
// // //               onClick={() => call("completeTrip")}
// // //               className="w-full rounded-xl bg-emerald-600 py-4 font-semibold text-white disabled:opacity-50"
// // //             >
// // //               Complete Trip
// // //             </button>
// // //           )}

// // //           {(status === "COMPLETED" || status === "PAYMENT_PENDING") &&
// // //             order.paymentMethod === "CASH" &&
// // //             order.paymentStatus !== "CASH_CONFIRMED" && (
// // //               <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
// // //                 <p className="font-medium">
// // //                   Collect {formatPaise(order.financial?.totalPaise ?? 0)} cash
// // //                 </p>
// // //                 <label className="flex items-center gap-2">
// // //                   <input
// // //                     type="checkbox"
// // //                     checked={cashConfirmed}
// // //                     onChange={(e) => setCashConfirmed(e.target.checked)}
// // //                   />
// // //                   <span className="text-sm">Cash received from customer</span>
// // //                 </label>
// // //                 <button
// // //                   type="button"
// // //                   disabled={loading || !cashConfirmed}
// // //                   onClick={() => call("confirmCashPayment")}
// // //                   className="w-full rounded-xl bg-amber-600 py-4 font-semibold text-white disabled:opacity-50"
// // //                 >
// // //                   Confirm Cash Received
// // //                 </button>
// // //               </div>
// // //             )}

// // //           {(status === "PAID" || order.paymentStatus === "CASH_CONFIRMED") && (
// // //             <div className="rounded-2xl bg-green-50 p-5 text-center">
// // //               <p className="font-semibold text-green-800">Ride completed successfully</p>
// // //               <button
// // //                 type="button"
// // //                 onClick={() => router.push("/captain/ride")}
// // //                 className="mt-4 text-sm font-medium text-blue-600"
// // //               >
// // //                 Back to Dashboard
// // //               </button>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </CaptainShell>
// // //   );
// // // }























// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { useRouter } from "next/navigation";

// // // import {
// // //   useActiveTrip,
// // //   useTripAction,
// // // } from "@/hooks/useActiveTrip";

// // // import {
// // //   CART_CATEGORY_LABEL,
// // //   SERVICE_LABEL,
// // //   activePathFor,
// // //   needsPhoto,
// // //   needsPin,
// // // } from "@/lib/service-vehicle-map";

// // // import CustomerContactCard from "@/components/trip/CustomerContactCard";
// // // import { stopWord } from "@/components/trip/DeliveryStepper";
// // // import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// // // import {
// // //   type BodyProps,
// // //   CancelPanel,
// // //   ErrorBanner,
// // //   ExtrasPanel,
// // //   FareBreakdown,
// // //   PaymentPanel,
// // //   PhotoCapture,
// // //   PinPanel,
// // //   SlideToConfirm,
// // //   TripGate,
// // //   TripHeader,
// // //   WaitingMeter,
// // //   ui,
// // // } from "@/components/trip/TripPanels";

// // // function RideBody({
// // //   order,
// // //   run,
// // //   busy,
// // //   error,
// // //   clearError,
// // //   target,
// // // }: BodyProps) {
// // //   const [photos, setPhotos] = useState<string[]>([]);
// // //   const [orderRef, setOrderRef] = useState("");

// // //   const s = order.status;
// // //   const stop = order.stops[order.currentStopIndex];

// // //   const isCart = order.service === "JUCART";
// // //   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";

// // //   const pinNeeded = !!stop && needsPin(order.service, stop.type);
// // //   const photoNeeded = !!stop && needsPhoto(order.service, stop.type);

// // //   const ready =
// // //     (!pinNeeded || !!stop?.pinVerified) &&
// // //     (!photoNeeded || photos.length > 0);

// // //   const title = isCart
// // //     ? `${CART_CATEGORY_LABEL[order.category ?? "FOOD"]} delivery`
// // //     : SERVICE_LABEL[order.service];

// // //   const word = stop
// // //     ? stopWord(order.service, order.category, stop.type)
// // //     : "stop";

// // //   const canCancel =
// // //     s === "ASSIGNED" || (s === "AT_STOP" && order.currentStopIndex === 0);

// // //   const showExtras =
// // //     ["JURIDE", "JURENTALS", "JUPARCEL"].includes(order.service) &&
// // //     ["AT_STOP", "IN_TRANSIT", "AWAITING_PAYMENT"].includes(s);

// // //   const showContact = [
// // //     "ASSIGNED",
// // //     "AT_STOP",
// // //     "IN_TRANSIT",
// // //     "AWAITING_PAYMENT",
// // //   ].includes(s);

// // //   const completeLabel =
// // //     stop?.type === "PICKUP"
// // //       ? order.service === "JURIDE" || order.service === "JURENTALS"
// // //         ? "Start trip"
// // //         : "Pickup done"
// // //       : stop?.type === "DROP"
// // //         ? isCart
// // //           ? "Order delivered"
// // //           : "Complete drop"
// // //         : "Done at this stop";

// // //   return (
// // //     <main className="mx-auto w-full max-w-3xl space-y-5 px-4 pb-28 pt-5 sm:px-6 sm:pt-7">
// // //       <div className="sticky top-0 z-0 h-[68vh] overflow-hidden rounded-[26px]">
// // //         <CaptainLiveMap
// // //           isOnline
// // //           className="h-full w-full"
// // //           activeJob={{
// // //             orderId: order.id,
// // //             pickup: { lat: order.stops[0].lat, lng: order.stops[0].lng },
// // //             drop: {
// // //               lat: order.stops[order.stops.length - 1].lat,
// // //               lng: order.stops[order.stops.length - 1].lng,
// // //             },
// // //             status: order.status,
// // //           }}
// // //         />
// // //       </div>
// // //       <div className="sticky top-0 z-0 h-[68vh] overflow-hidden rounded-[26px]">
// // //         <CaptainLiveMap
// // //           isOnline
// // //           className="h-full w-full"
// // //           activeJob={{
// // //             orderId: order.id,
// // //             pickup: { lat: order.stops[0].lat, lng: order.stops[0].lng },
// // //             drop: {
// // //               lat: order.stops[order.stops.length - 1].lat,
// // //               lng: order.stops[order.stops.length - 1].lng,
// // //             },
// // //             status: order.status,
// // //           }}
// // //         />
// // //       </div>

// // //       {/* Trip Header */}
// // //       <section className="overflow-hidden rounded-[26px] border border-[#F0E5DC] bg-white shadow-sm">
// // //         <TripHeader title={title} order={order} target={target} />
// // //       </section>

// // //       {/* Error Message */}
// // //       {error && (
// // //         <div className="rounded-2xl border border-red-200 bg-red-50 p-3">
// // //           <ErrorBanner message={error} onClose={clearError} />
// // //         </div>
// // //       )}

// // //       {/* Trip Status Information */}
// // //       {s === "ASSIGNED" && isCart && (
// // //         <section className="flex items-start gap-3 rounded-2xl border border-[#F3D7BC] bg-[#FFF5EA] p-4">
// // //           <span className="text-xl">🛍️</span>
// // //           <div>
// // //             <h3 className="text-sm font-extrabold text-[#9B531A]">
// // //               Head to the store
// // //             </h3>
// // //             <p className="mt-1 text-sm leading-6 text-[#74675C]">
// // //               Your acceptance told the{" "}
// // //               {order.stops.filter((x) => x.type === "VENDOR").length > 1
// // //                 ? "stores"
// // //                 : "store"}{" "}
// // //               to start packing. Head there now.
// // //             </p>
// // //           </div>
// // //         </section>
// // //       )}

// // //       {/* Estimated Store Readiness */}
// // //       {isCart &&
// // //         stop?.type === "VENDOR" &&
// // //         !!order.estimatedReadyAtMs &&
// // //         (s === "ASSIGNED" || s === "IN_TRANSIT" || atStop) && (
// // //           <section className="flex items-start gap-3 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
// // //             <span className="text-xl">⏱️</span>
// // //             <div>
// // //               <p className="text-xs font-bold uppercase tracking-wide text-[#A18A77]">
// // //                 Estimated order readiness
// // //               </p>
// // //               <p className="mt-1 text-lg font-black text-[#242424]">
// // //                 {new Date(order.estimatedReadyAtMs).toLocaleTimeString(
// // //                   "en-IN",
// // //                   {
// // //                     hour: "2-digit",
// // //                     minute: "2-digit",
// // //                   }
// // //                 )}
// // //               </p>
// // //             </div>
// // //           </section>
// // //         )}

// // //       {/* Arrival Action */}
// // //       {(s === "ASSIGNED" ||
// // //         s === "IN_TRANSIT" ||
// // //         s === "RETURNING_TO_STORE") && (
// // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // //           <div className="mb-3 flex items-center gap-3">
// // //             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-lg">
// // //               📍
// // //             </div>
// // //             <div>
// // //               <h3 className="font-extrabold text-[#242424]">
// // //                 Reach your destination
// // //               </h3>
// // //               <p className="mt-0.5 text-xs text-[#888078]">
// // //                 Confirm when you arrive at the {word}.
// // //               </p>
// // //             </div>
// // //           </div>

// // //           <button
// // //             type="button"
// // //             className={`${ui.btn} w-full`}
// // //             disabled={busy !== null}
// // //             onClick={() => run("ARRIVE")}
// // //           >
// // //             I've arrived at the {word}
// // //           </button>
// // //         </section>
// // //       )}

// // //       {/* Vendor Handover */}
// // //       {atStop && stop.type === "VENDOR" && (
// // //         <section className="space-y-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // //           <div>
// // //             <p className="text-xs font-black uppercase tracking-wider text-[#C66A19]">
// // //               Store pickup
// // //             </p>
// // //             <h3 className="mt-1 text-lg font-extrabold text-[#242424]">
// // //               Collect the order
// // //             </h3>
// // //             <p className="mt-1 text-sm leading-6 text-[#888078]">
// // //               Show the handover code to the store staff.
// // //             </p>
// // //           </div>

// // //           <div className="rounded-2xl border border-dashed border-[#E9C8AA] bg-[#FFF8F1] p-5 text-center">
// // //             <p className="text-xs font-bold uppercase tracking-wider text-[#9A7659]">
// // //               Show this code to the store
// // //             </p>

// // //             <p className="mt-3 text-3xl font-black tracking-[0.4em] text-[#242424] sm:text-4xl">
// // //               {stop.handoverCode ?? "····"}
// // //             </p>

// // //             <p className="mt-3 text-xs leading-5 text-[#87796E]">
// // //               The store types it in their app. Then slide to pick the order.
// // //               Do not ask for the customer's PIN here.
// // //             </p>
// // //           </div>

// // //           <SlideToConfirm
// // //             label="PICK ORDER"
// // //             disabled={!stop.handoverCode || busy !== null}
// // //             onConfirm={() =>
// // //               run("PICK_ORDER", {
// // //                 vendorOrderRef: stop.vendorOrderRef,
// // //               })
// // //             }
// // //           />
// // //         </section>
// // //       )}

// // //       {/* Return Order to Store */}
// // //       {atStop && stop.type === "RETURN" && (
// // //         <section className="space-y-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // //           <div>
// // //             <p className="text-xs font-black uppercase tracking-wider text-[#C66A19]">
// // //               Return process
// // //             </p>
// // //             <h3 className="mt-1 text-lg font-extrabold text-[#242424]">
// // //               Return order to store
// // //             </h3>
// // //             <p className="mt-1 text-sm text-[#888078]">
// // //               Hand the order back and enter the order ID.
// // //             </p>
// // //           </div>

// // //           <input
// // //             className={ui.field}
// // //             placeholder="Enter Order ID"
// // //             value={orderRef}
// // //             onChange={(e) => setOrderRef(e.target.value)}
// // //           />

// // //           <button
// // //             type="button"
// // //             className={`${ui.btn} w-full`}
// // //             disabled={!orderRef.trim() || busy !== null}
// // //             onClick={() =>
// // //               run("CONFIRM_RETURN", {
// // //                 vendorOrderRef: orderRef,
// // //               })
// // //             }
// // //           >
// // //             Order returned to store
// // //           </button>
// // //         </section>
// // //       )}

// // //       {/* Customer Pickup / Drop Actions */}
// // //       {atStop && stop.type !== "VENDOR" && stop.type !== "RETURN" && (
// // //         <section className="space-y-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // //           <div>
// // //             <p className="text-xs font-black uppercase tracking-wider text-[#C66A19]">
// // //               Stop {order.currentStopIndex + 1}
// // //             </p>
// // //             <h3 className="mt-1 text-lg font-extrabold text-[#242424]">
// // //               Complete this {word}
// // //             </h3>
// // //             <p className="mt-1 text-sm text-[#888078]">
// // //               Complete the required verification before continuing.
// // //             </p>
// // //           </div>

// // //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

// // //           {/* Customer PIN */}
// // //           {pinNeeded && (
// // //             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-3 sm:p-4">
// // //               <PinPanel
// // //                 title="Customer PIN"
// // //                 hint={
// // //                   stop.type === "PICKUP"
// // //                     ? "Ask the customer for their PIN before you start."
// // //                     : "Ask the customer for their PIN to hand over the order."
// // //                 }
// // //                 verified={!!stop.pinVerified}
// // //                 busy={busy === "VERIFY_PIN"}
// // //                 onVerify={(pin) => run("VERIFY_PIN", { pin })}
// // //               />
// // //             </div>
// // //           )}

// // //           {/* Photo Proof */}
// // //           {photoNeeded && (
// // //             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-3 sm:p-4">
// // //               <PhotoCapture
// // //                 label="Photo proof"
// // //                 folder={`trip-${order.id}-${order.currentStopIndex}`}
// // //                 urls={photos}
// // //                 onChange={setPhotos}
// // //               />
// // //             </div>
// // //           )}

// // //           {/* Completion Action */}
// // //           <div className="border-t border-[#F0E5DC] pt-4">
// // //             <button
// // //               type="button"
// // //               className={`${ui.btn} w-full`}
// // //               disabled={!ready || busy !== null}
// // //               onClick={() => run("COMPLETE_STOP", { photoUrls: photos })}
// // //             >
// // //               {completeLabel}
// // //             </button>

// // //             {!ready && (
// // //               <p className="mt-2 text-center text-xs font-medium text-[#A18A77]">
// // //                 Complete the required verification to continue.
// // //               </p>
// // //             )}
// // //           </div>

// // //           {/* Customer Unreachable */}
// // //           {isCart && stop.type === "DROP" && (
// // //             <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3">
// // //               <button
// // //                 type="button"
// // //                 className={`${ui.btn2} w-full`}
// // //                 disabled={busy !== null}
// // //                 onClick={() =>
// // //                   run("RETURN_TO_STORE", {
// // //                     reason: "CUSTOMER_UNREACHABLE",
// // //                   })
// // //                 }
// // //               >
// // //                 Customer not answering: return to store
// // //               </button>

// // //               <p className="mt-2 text-xs leading-5 text-amber-800">
// // //                 Call the customer first and wait out the free time (
// // //                 {order.fareSnapshot.waitFreeMinutes} min). The company pays you
// // //                 for the trip.
// // //               </p>
// // //             </div>
// // //           )}
// // //         </section>
// // //       )}

// // //       {/* Customer Contact */}
// // //       {showContact && (
// // //         <section className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
// // //           <div className="mb-3">
// // //             <h3 className="font-extrabold text-[#242424]">
// // //               Customer Details
// // //             </h3>
// // //             <p className="mt-1 text-xs text-[#888078]">
// // //               Contact the customer when needed.
// // //             </p>
// // //           </div>

// // //           <CustomerContactCard
// // //             orderId={order.id}
// // //             customerName={order.customerName}
// // //           />
// // //         </section>
// // //       )}

// // //       {/* Additional Charges */}
// // //       {showExtras && (
// // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // //           <div className="mb-3">
// // //             <h3 className="font-extrabold text-[#242424]">
// // //               Additional Charges
// // //             </h3>
// // //           </div>

// // //           <ExtrasPanel
// // //             order={order}
// // //             busy={busy === "UPDATE_EXTRAS"}
// // //             onSave={(p) => run("UPDATE_EXTRAS", p)}
// // //           />
// // //         </section>
// // //       )}

// // //       {/* Payment Collection */}
// // //       {s === "AWAITING_PAYMENT" && (
// // //         <section className="rounded-2xl border border-[#F0D7C1] bg-[#FFF9F3] p-4 shadow-sm sm:p-5">
// // //           <div className="mb-3">
// // //             <p className="text-xs font-black uppercase tracking-wider text-[#C66A19]">
// // //               Payment
// // //             </p>
// // //             <h3 className="mt-1 text-lg font-extrabold text-[#242424]">
// // //               Collect payment
// // //             </h3>
// // //           </div>

// // //           <PaymentPanel
// // //             order={order}
// // //             busy={busy}
// // //             onCollect={(stage, method) =>
// // //               run("COLLECT_PAYMENT", { stage, method })
// // //             }
// // //           />
// // //         </section>
// // //       )}

// // //       {/* Fare Breakdown */}
// // //       <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // //         <h3 className="mb-3 font-extrabold text-[#242424]">
// // //           Fare Breakdown
// // //         </h3>
// // //         <FareBreakdown snapshot={order.fareSnapshot} />
// // //       </section>

// // //       {/* Cancellation */}
// // //       {canCancel && (
// // //         <section className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm sm:p-5">
// // //           <h3 className="mb-3 font-extrabold text-[#242424]">
// // //             Need to cancel?
// // //           </h3>

// // //           <CancelPanel
// // //             order={order}
// // //             busy={busy === "CANCEL"}
// // //             onCancel={(reason) => run("CANCEL", { reason })}
// // //           />
// // //         </section>
// // //       )}
// // //     </main>
// // //   );
// // // }

// // // export default function ActiveTripPage() {
// // //   const router = useRouter();

// // //   const { order, target, loading, dismiss } = useActiveTrip();
// // //   const act = useTripAction(order?.id);

// // //   // Logistics, packers and self-drive rentals have their own screens.
// // //   useEffect(() => {
// // //     if (!order) return;

// // //     const p = activePathFor(order.service, order.rental?.mode);

// // //     if (p !== "/captain/ride/active") {
// // //       router.replace(p);
// // //     }
// // //   }, [order, router]);

// // //   return (
// // //     <div className="min-h-screen bg-[#FFFAF6]">
// // //       <TripGate
// // //         order={order}
// // //         loading={loading}
// // //         home="/captain/ride/incoming"
// // //         onDone={() => {
// // //           dismiss();
// // //           router.replace("/captain/ride/incoming");
// // //         }}
// // //       >
// // //         {(o) => (
// // //           <RideBody
// // //             key={`${o.id}:${o.currentStopIndex}:${o.status}`}
// // //             order={o}
// // //             target={target}
// // //             {...act}
// // //           />
// // //         )}
// // //       </TripGate>
// // //     </div>
// // //   );
// // // }























// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";

// // import {
// //   useActiveTrip,
// //   useTripAction,
// // } from "@/hooks/useActiveTrip";

// // import {
// //   CART_CATEGORY_LABEL,
// //   SERVICE_LABEL,
// //   activePathFor,
// //   needsPhoto,
// //   needsPin,
// // } from "@/lib/service-vehicle-map";

// // import CustomerContactCard from "@/components/trip/CustomerContactCard";
// // import { stopWord } from "@/components/trip/DeliveryStepper";
// // import CaptainLiveMap from "@/components/map/CaptainLiveMap";

// // import {
// //   type BodyProps,
// //   CancelPanel,
// //   ErrorBanner,
// //   ExtrasPanel,
// //   FareBreakdown,
// //   PaymentPanel,
// //   PhotoCapture,
// //   PinPanel,
// //   SlideToConfirm,
// //   TripGate,
// //   TripHeader,
// //   WaitingMeter,
// //   ui,
// // } from "@/components/trip/TripPanels";

// // function RideBody({
// //   order,
// //   run,
// //   busy,
// //   error,
// //   clearError,
// //   target,
// // }: BodyProps) {
// //   const [photos, setPhotos] = useState<string[]>([]);
// //   const [orderRef, setOrderRef] = useState("");

// //   const s = order.status;
// //   const stop = order.stops[order.currentStopIndex];

// //   const isCart = order.service === "JUCART";
// //   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";

// //   const pinNeeded = !!stop && needsPin(order.service, stop.type);
// //   const photoNeeded = !!stop && needsPhoto(order.service, stop.type);

// //   const ready =
// //     (!pinNeeded || !!stop?.pinVerified) &&
// //     (!photoNeeded || photos.length > 0);

// //   const title = isCart
// //     ? `${CART_CATEGORY_LABEL[order.category ?? "FOOD"]} delivery`
// //     : SERVICE_LABEL[order.service];

// //   const word = stop
// //     ? stopWord(order.service, order.category, stop.type)
// //     : "stop";

// //   const canCancel =
// //     s === "ASSIGNED" || (s === "AT_STOP" && order.currentStopIndex === 0);

// //   const showExtras =
// //     ["JURIDE", "JURENTALS", "JUPARCEL"].includes(order.service) &&
// //     ["AT_STOP", "IN_TRANSIT", "AWAITING_PAYMENT"].includes(s);

// //   const showContact = [
// //     "ASSIGNED",
// //     "AT_STOP",
// //     "IN_TRANSIT",
// //     "AWAITING_PAYMENT",
// //   ].includes(s);

// //   const completeLabel =
// //     stop?.type === "PICKUP"
// //       ? order.service === "JURIDE" || order.service === "JURENTALS"
// //         ? "Start trip"
// //         : "Pickup done"
// //       : stop?.type === "DROP"
// //         ? isCart
// //           ? "Order delivered"
// //           : "Complete drop"
// //         : "Done at this stop";

// //   return (
// //     <main className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-28 pt-5 sm:px-5 sm:pt-6 lg:px-6 lg:pt-7">

// //       {/* Live Trip Map */}
// //       <section className="overflow-hidden rounded-3xl border border-[#F0DCCB] bg-white p-1.5 shadow-[0_5px_24px_rgba(120,70,30,0.07)]">
// //         <div className="h-[42vh] min-h-[300px] overflow-hidden rounded-[22px] sm:h-[52vh] lg:h-[65vh]">
// //           <CaptainLiveMap
// //             isOnline
// //             className="h-full w-full"
// //             activeJob={{
// //               orderId: order.id,
// //               pickup: {
// //                 lat: order.stops[0].lat,
// //                 lng: order.stops[0].lng,
// //               },
// //               drop: {
// //                 lat: order.stops[order.stops.length - 1].lat,
// //                 lng: order.stops[order.stops.length - 1].lng,
// //               },
// //               status: order.status,
// //             }}
// //           />
// //         </div>
// //       </section>

// //       {/* Trip Header */}
// //       <section className="overflow-hidden rounded-3xl border border-[#F2D8C0] bg-gradient-to-r from-[#FFF1E5] via-[#FFE9D8] to-[#FBD7BD] shadow-sm">
// //         <TripHeader title={title} order={order} target={target} />
// //       </section>

// //       {/* Error Message */}
// //       {error && (
// //         <div className="rounded-2xl border border-red-200 bg-red-50 p-3 sm:p-4">
// //           <ErrorBanner message={error} onClose={clearError} />
// //         </div>
// //       )}

// //       {/* Trip Status Information */}
// //       {s === "ASSIGNED" && isCart && (
// //         <section className="flex items-start gap-3 rounded-2xl border border-[#F3D7BC] bg-[#FFF5EA] p-4 sm:p-5">
// //           <span className="text-2xl">🛍️</span>
// //           <div>
// //             <h3 className="text-sm font-extrabold text-[#9B531A]">
// //               Head to the store
// //             </h3>
// //             <p className="mt-1 text-sm leading-6 text-[#74675C]">
// //               Your acceptance told the{" "}
// //               {order.stops.filter((x) => x.type === "VENDOR").length > 1
// //                 ? "stores"
// //                 : "store"}{" "}
// //               to start packing. Head there now.
// //             </p>
// //           </div>
// //         </section>
// //       )}

// //       {/* Estimated Store Readiness */}
// //       {isCart &&
// //         stop?.type === "VENDOR" &&
// //         !!order.estimatedReadyAtMs &&
// //         (s === "ASSIGNED" || s === "IN_TRANSIT" || atStop) && (
// //           <section className="flex items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// //             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
// //               ⏱️
// //             </div>
// //             <div>
// //               <p className="text-xs font-bold uppercase tracking-wide text-[#A18A77]">
// //                 Estimated order readiness
// //               </p>
// //               <p className="mt-1 text-xl font-black text-[#142B49]">
// //                 {new Date(order.estimatedReadyAtMs).toLocaleTimeString(
// //                   "en-IN",
// //                   {
// //                     hour: "2-digit",
// //                     minute: "2-digit",
// //                   }
// //                 )}
// //               </p>
// //             </div>
// //           </section>
// //         )}

// //       {/* Arrival Action */}
// //       {(s === "ASSIGNED" ||
// //         s === "IN_TRANSIT" ||
// //         s === "RETURNING_TO_STORE") && (
// //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //           <div className="mb-4 flex items-center gap-3">
// //             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl">
// //               📍
// //             </div>
// //             <div>
// //               <h3 className="font-extrabold text-[#142B49]">
// //                 Reach your destination
// //               </h3>
// //               <p className="mt-1 text-xs text-gray-500">
// //                 Confirm when you arrive at the {word}.
// //               </p>
// //             </div>
// //           </div>

// //           <button
// //             type="button"
// //             className={`${ui.btn} w-full`}
// //             disabled={busy !== null}
// //             onClick={() => run("ARRIVE")}
// //           >
// //             I've arrived at the {word}
// //           </button>
// //         </section>
// //       )}

// //       {/* Vendor Handover */}
// //       {atStop && stop.type === "VENDOR" && (
// //         <section className="space-y-5 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //           <div>
// //             <p className="text-xs font-black uppercase tracking-wider text-[#D96510]">
// //               Store pickup
// //             </p>
// //             <h3 className="mt-1 text-xl font-extrabold text-[#142B49]">
// //               Collect the order
// //             </h3>
// //             <p className="mt-1 text-sm leading-6 text-gray-500">
// //               Show the handover code to the store staff.
// //             </p>
// //           </div>

// //           <div className="rounded-2xl border border-dashed border-[#E9C8AA] bg-[#FFF8F1] p-6 text-center">
// //             <p className="text-xs font-bold uppercase tracking-wider text-[#9A7659]">
// //               Show this code to the store
// //             </p>

// //             <p className="mt-3 text-3xl font-black tracking-[0.4em] text-[#142B49] sm:text-4xl">
// //               {stop.handoverCode ?? "····"}
// //             </p>

// //             <p className="mt-3 text-xs leading-5 text-[#87796E]">
// //               The store types it in their app. Then slide to pick the order.
// //               Do not ask for the customer's PIN here.
// //             </p>
// //           </div>

// //           <SlideToConfirm
// //             label="PICK ORDER"
// //             disabled={!stop.handoverCode || busy !== null}
// //             onConfirm={() =>
// //               run("PICK_ORDER", {
// //                 vendorOrderRef: stop.vendorOrderRef,
// //               })
// //             }
// //           />
// //         </section>
// //       )}

// //       {/* Return Order to Store */}
// //       {atStop && stop.type === "RETURN" && (
// //         <section className="space-y-5 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //           <div>
// //             <p className="text-xs font-black uppercase tracking-wider text-[#D96510]">
// //               Return process
// //             </p>
// //             <h3 className="mt-1 text-xl font-extrabold text-[#142B49]">
// //               Return order to store
// //             </h3>
// //             <p className="mt-1 text-sm text-gray-500">
// //               Hand the order back and enter the order ID.
// //             </p>
// //           </div>

// //           <input
// //             className={ui.field}
// //             placeholder="Enter Order ID"
// //             value={orderRef}
// //             onChange={(e) => setOrderRef(e.target.value)}
// //           />

// //           <button
// //             type="button"
// //             className={`${ui.btn} w-full`}
// //             disabled={!orderRef.trim() || busy !== null}
// //             onClick={() =>
// //               run("CONFIRM_RETURN", {
// //                 vendorOrderRef: orderRef,
// //               })
// //             }
// //           >
// //             Order returned to store
// //           </button>
// //         </section>
// //       )}

// //       {/* Customer Pickup / Drop Actions */}
// //       {atStop && stop.type !== "VENDOR" && stop.type !== "RETURN" && (
// //         <section className="space-y-5 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //           <div>
// //             <p className="text-xs font-black uppercase tracking-wider text-[#D96510]">
// //               Stop {order.currentStopIndex + 1}
// //             </p>
// //             <h3 className="mt-1 text-xl font-extrabold text-[#142B49]">
// //               Complete this {word}
// //             </h3>
// //             <p className="mt-1 text-sm text-gray-500">
// //               Complete the required verification before continuing.
// //             </p>
// //           </div>

// //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

// //           {/* Customer PIN */}
// //           {pinNeeded && (
// //             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4">
// //               <PinPanel
// //                 title="Customer PIN"
// //                 hint={
// //                   stop.type === "PICKUP"
// //                     ? "Ask the customer for their PIN before you start."
// //                     : "Ask the customer for their PIN to hand over the order."
// //                 }
// //                 verified={!!stop.pinVerified}
// //                 busy={busy === "VERIFY_PIN"}
// //                 onVerify={(pin) => run("VERIFY_PIN", { pin })}
// //               />
// //             </div>
// //           )}

// //           {/* Photo Proof */}
// //           {photoNeeded && (
// //             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4">
// //               <PhotoCapture
// //                 label="Photo proof"
// //                 folder={`trip-${order.id}-${order.currentStopIndex}`}
// //                 urls={photos}
// //                 onChange={setPhotos}
// //               />
// //             </div>
// //           )}

// //           {/* Completion Action */}
// //           <div className="border-t border-[#F0E5DC] pt-5">
// //             <button
// //               type="button"
// //               className={`${ui.btn} w-full`}
// //               disabled={!ready || busy !== null}
// //               onClick={() => run("COMPLETE_STOP", { photoUrls: photos })}
// //             >
// //               {completeLabel}
// //             </button>

// //             {!ready && (
// //               <p className="mt-2 text-center text-xs font-medium text-[#A18A77]">
// //                 Complete the required verification to continue.
// //               </p>
// //             )}
// //           </div>

// //           {/* Customer Unreachable */}
// //           {isCart && stop.type === "DROP" && (
// //             <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
// //               <button
// //                 type="button"
// //                 className={`${ui.btn2} w-full`}
// //                 disabled={busy !== null}
// //                 onClick={() =>
// //                   run("RETURN_TO_STORE", {
// //                     reason: "CUSTOMER_UNREACHABLE",
// //                   })
// //                 }
// //               >
// //                 Customer not answering: return to store
// //               </button>

// //               <p className="mt-2 text-xs leading-5 text-amber-800">
// //                 Call the customer first and wait out the free time (
// //                 {order.fareSnapshot.waitFreeMinutes} min). The company pays you
// //                 for the trip.
// //               </p>
// //             </div>
// //           )}
// //         </section>
// //       )}

// //       {/* Customer Contact */}
// //       {showContact && (
// //         <section className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //           <div className="mb-4">
// //             <h3 className="font-extrabold text-[#142B49]">
// //               Customer Details
// //             </h3>
// //             <p className="mt-1 text-xs text-gray-500">
// //               Contact the customer when needed.
// //             </p>
// //           </div>

// //           <CustomerContactCard
// //             orderId={order.id}
// //             customerName={order.customerName}
// //           />
// //         </section>
// //       )}

// //       {/* Additional Charges */}
// //       {showExtras && (
// //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //           <div className="mb-4">
// //             <h3 className="font-extrabold text-[#142B49]">
// //               Additional Charges
// //             </h3>
// //           </div>

// //           <ExtrasPanel
// //             order={order}
// //             busy={busy === "UPDATE_EXTRAS"}
// //             onSave={(p) => run("UPDATE_EXTRAS", p)}
// //           />
// //         </section>
// //       )}

// //       {/* Payment Collection */}
// //       {s === "AWAITING_PAYMENT" && (
// //         <section className="rounded-2xl border border-[#F0D7C1] bg-[#FFF5EA] p-4 shadow-sm sm:p-6">
// //           <div className="mb-4">
// //             <p className="text-xs font-black uppercase tracking-wider text-[#D96510]">
// //               Payment
// //             </p>
// //             <h3 className="mt-1 text-xl font-extrabold text-[#142B49]">
// //               Collect payment
// //             </h3>
// //           </div>

// //           <PaymentPanel
// //             order={order}
// //             busy={busy}
// //             onCollect={(stage, method) =>
// //               run("COLLECT_PAYMENT", { stage, method })
// //             }
// //           />
// //         </section>
// //       )}

// //       {/* Fare Breakdown */}
// //       <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">
// //         <h3 className="mb-4 font-extrabold text-[#142B49]">
// //           Fare Breakdown
// //         </h3>
// //         <FareBreakdown snapshot={order.fareSnapshot} />
// //       </section>

// //       {/* Cancellation */}
// //       {canCancel && (
// //         <section className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm sm:p-6">
// //           <h3 className="mb-4 font-extrabold text-[#142B49]">
// //             Need to cancel?
// //           </h3>

// //           <CancelPanel
// //             order={order}
// //             busy={busy === "CANCEL"}
// //             onCancel={(reason) => run("CANCEL", { reason })}
// //           />
// //         </section>
// //       )}
// //     </main>
// //   );
// // }

// // /* --------------------------------
// //    Main Active Trip Page
// // --------------------------------- */

// // export default function ActiveTripPage() {
// //   const router = useRouter();

// //   const { order, target, loading, dismiss } = useActiveTrip();
// //   const act = useTripAction(order?.id);

// //   // Logistics, packers and self-drive rentals have their own screens.
// //   useEffect(() => {
// //     if (!order) return;

// //     const p = activePathFor(order.service, order.rental?.mode);

// //     if (p !== "/captain/ride/active") {
// //       router.replace(p);
// //     }
// //   }, [order, router]);

// //   return (
// //     <div className="min-h-screen w-full bg-[#FFFAF6]">
// //       <TripGate
// //         order={order}
// //         loading={loading}
// //         home="/captain/ride/incoming"
// //         onDone={() => {
// //           dismiss();
// //           router.replace("/captain/ride/incoming");
// //         }}
// //       >
// //         {(o) => (
// //           <RideBody
// //             key={`${o.id}:${o.currentStopIndex}:${o.status}`}
// //             order={o}
// //             target={target}
// //             {...act}
// //           />
// //         )}
// //       </TripGate>
// //     </div>
// //   );
// // }











// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useLanguage } from "@/i18n/LanguageContext";
// import {
//   useActiveTrip,
//   useTripAction,
// } from "@/hooks/useActiveTrip";

// import {
//   CART_CATEGORY_LABEL,
//   SERVICE_LABEL,
//   activePathFor,
//   needsPhoto,
//   needsPin,
// } from "@/lib/service-vehicle-map";

// import CustomerContactCard from "@/components/trip/CustomerContactCard";
// import { stopWord } from "@/components/trip/DeliveryStepper";
// import CaptainLiveMap from "@/components/map/CaptainLiveMap";

// import {
//   type BodyProps,
//   CancelPanel,
//   ErrorBanner,
//   ExtrasPanel,
//   FareBreakdown,
//   PaymentPanel,
//   PhotoCapture,
//   PinPanel,
//   SlideToConfirm,
//   TripGate,
//   TripHeader,
//   WaitingMeter,
//   ui,
// } from "@/components/trip/TripPanels";

// /* SHARED CARD STYLE */

// const cardClass =
//   "w-full rounded-2xl border border-[#F0E5DC] bg-white p-6 shadow-sm sm:p-7 lg:p-8";

// function RideBody({
//   order,
//   run,
//   busy,
//   error,
//   clearError,
//   target,
// }: BodyProps) {
//   const { t } = useLanguage();
//   const [photos, setPhotos] = useState<string[]>([]);
//   const [orderRef, setOrderRef] = useState("");

//   const s = order.status;
//   const stop = order.stops[order.currentStopIndex];

//   const isCart = order.service === "JUCART";
//   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";

//   const pinNeeded = !!stop && needsPin(order.service, stop.type);
//   const photoNeeded = !!stop && needsPhoto(order.service, stop.type);

//   const ready =
//     (!pinNeeded || !!stop?.pinVerified) &&
//     (!photoNeeded || photos.length > 0);

//   const title = isCart
//     ? `${CART_CATEGORY_LABEL[order.category ?? "FOOD"]} delivery`
//     : SERVICE_LABEL[order.service];

//   const word = stop
//     ? stopWord(order.service, order.category, stop.type, t)
//     : "stop";

//   const canCancel =
//     s === "ASSIGNED" || (s === "AT_STOP" && order.currentStopIndex === 0);

//   const showExtras =
//     ["JURIDE", "JURENTALS", "JUPARCEL"].includes(order.service) &&
//     ["AT_STOP", "IN_TRANSIT", "AWAITING_PAYMENT"].includes(s);

//   const showContact = [
//     "ASSIGNED",
//     "AT_STOP",
//     "IN_TRANSIT",
//     "AWAITING_PAYMENT",
//   ].includes(s);

//   const completeLabel =
//     stop?.type === "PICKUP"
//       ? order.service === "JURIDE" || order.service === "JURENTALS"
//         ? "Start trip"
//         : "Pickup done"
//       : stop?.type === "DROP"
//         ? isCart
//           ? "Order delivered"
//           : "Complete drop"
//         : "Done at this stop";

//   return (
//     <main className="w-full space-y-8 px-4 pb-32 pt-7 sm:px-6 sm:space-y-9 lg:px-8 lg:space-y-8 lg:pt-8">

//       {/* HEADER */}
//       <header className="flex min-h-[110px] w-full items-center justify-between gap-4 rounded-2xl border border-[#243B5B] bg-[#07152F] px-6 py-6 shadow-md sm:px-8 lg:min-h-[120px] lg:px-10">
//         <div className="flex min-w-0 items-center">
//           <img
//             src="/logo_wordmark_.png"
//             alt="JU Captain"
//             className="h-12 w-auto max-w-[200px] object-contain object-left sm:h-14 sm:max-w-[250px] lg:h-16 lg:max-w-[290px]"
//           />
//         </div>

//         <div className="shrink-0 text-right">
//           <p className="text-sm font-medium text-[#F9C69D]">
//             Captain Dashboard
//           </p>
//           <h1 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
//             Active Trip
//           </h1>
//         </div>
//       </header>

//       {/* LIVE MAP */}
//       <section className="w-full overflow-hidden rounded-3xl border border-[#F0DCCB] bg-white p-2.5 shadow-[0_5px_24px_rgba(120,70,30,0.07)]">
//         <div className="h-[280px] overflow-hidden rounded-[22px] sm:h-[350px] lg:h-[420px] xl:h-[460px]">
//           <CaptainLiveMap
//             isOnline
//             className="h-full w-full"
//             activeJob={{
//               orderId: order.id,
//               pickup: {
//                 lat: order.stops[0].lat,
//                 lng: order.stops[0].lng,
//               },
//               drop: {
//                 lat: order.stops[order.stops.length - 1].lat,
//                 lng: order.stops[order.stops.length - 1].lng,
//               },
//               status: order.status,
//             }}
//           />
//         </div>
//       </section>

//       {/* TRIP HEADER */}
//       <section className="w-full overflow-hidden rounded-3xl border border-[#F2D8C0] bg-gradient-to-r from-[#FFF1E5] via-[#FFE9D8] to-[#FBD7BD] shadow-sm">
//         <TripHeader title={title} order={order} target={target} />
//       </section>

//       {/* ERROR MESSAGE */}
//       {error && (
//         <section className="w-full rounded-2xl border border-red-200 bg-red-50 p-5">
//           <ErrorBanner message={error} onClose={clearError} />
//         </section>
//       )}

//       {/* STORE INSTRUCTIONS */}
//       {s === "ASSIGNED" && isCart && (
//         <section className={`${cardClass} flex items-start gap-5 bg-[#FFF5EA]`}>
//           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
//             🛍️
//           </div>
//           <div>
//             <h3 className="text-base font-extrabold text-[#9B531A]">
//               Head to the store
//             </h3>
//             <p className="mt-3 text-sm leading-7 text-[#74675C]">
//               Your acceptance told the{" "}
//               {order.stops.filter((x) => x.type === "VENDOR").length > 1
//                 ? "stores"
//                 : "store"}{" "}
//               to start packing. Head there now.
//             </p>
//           </div>
//         </section>
//       )}

//       {/* ESTIMATED STORE READINESS */}
//       {isCart &&
//         stop?.type === "VENDOR" &&
//         !!order.estimatedReadyAtMs &&
//         (s === "ASSIGNED" || s === "IN_TRANSIT" || atStop) && (
//           <section className={`${cardClass} flex items-center gap-6`}>
//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-3xl">
//               ⏱️
//             </div>
//             <div>
//               <p className="text-sm font-bold uppercase tracking-wide text-[#A18A77]">
//                 Estimated order readiness
//               </p>
//               <p className="mt-2 text-2xl font-black text-[#142B49]">
//                 {new Date(order.estimatedReadyAtMs).toLocaleTimeString(
//                   "en-IN",
//                   {
//                     hour: "2-digit",
//                     minute: "2-digit",
//                   }
//                 )}
//               </p>
//             </div>
//           </section>
//         )}

//       {/* ARRIVAL ACTION */}
//       {(s === "ASSIGNED" ||
//         s === "IN_TRANSIT" ||
//         s === "RETURNING_TO_STORE") && (
//         <section className={cardClass}>
//           <div className="mb-7 flex items-center gap-5">
//             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
//               📍
//             </div>
//             <div>
//               <h3 className="text-lg font-extrabold text-[#142B49]">
//                 Reach your destination
//               </h3>
//               <p className="mt-2 text-sm leading-6 text-gray-500">
//                 Confirm when you arrive at the {word}.
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             className={`${ui.btn} w-full`}
//             disabled={busy !== null}
//             onClick={() => run("ARRIVE")}
//           >
//             I've arrived at the {word}
//           </button>
//         </section>
//       )}

//       {/* VENDOR HANDOVER */}
//       {atStop && stop.type === "VENDOR" && (
//         <section className={`${cardClass} space-y-7`}>
//           <div>
//             <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
//               Store pickup
//             </p>
//             <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
//               Collect the order
//             </h3>
//             <p className="mt-3 text-base leading-7 text-gray-500">
//               Show the handover code to the store staff.
//             </p>
//           </div>

//           <div className="rounded-2xl border border-dashed border-[#E9C8AA] bg-[#FFF8F1] p-8 text-center sm:p-10">
//             <p className="text-sm font-bold uppercase tracking-wider text-[#9A7659]">
//               Show this code to the store
//             </p>
//             <p className="mt-5 text-4xl font-black tracking-[0.4em] text-[#142B49]">
//               {stop.handoverCode ?? "····"}
//             </p>
//             <p className="mt-5 text-sm leading-6 text-[#87796E]">
//               The store types it in their app. Then slide to pick the order.
//               Do not ask for the customer's PIN here.
//             </p>
//           </div>

//           <SlideToConfirm
//             label="PICK ORDER"
//             disabled={!stop.handoverCode || busy !== null}
//             onConfirm={() =>
//               run("PICK_ORDER", {
//                 vendorOrderRef: stop.vendorOrderRef,
//               })
//             }
//           />
//         </section>
//       )}

//       {/* RETURN ORDER TO STORE */}
//       {atStop && stop.type === "RETURN" && (
//         <section className={`${cardClass} space-y-7`}>
//           <div>
//             <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
//               Return process
//             </p>
//             <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
//               Return order to store
//             </h3>
//             <p className="mt-3 text-base text-gray-500">
//               Hand the order back and enter the order ID.
//             </p>
//           </div>

//           <input
//             className={ui.field}
//             placeholder="Enter Order ID"
//             value={orderRef}
//             onChange={(e) => setOrderRef(e.target.value)}
//           />

//           <button
//             type="button"
//             className={`${ui.btn} w-full`}
//             disabled={!orderRef.trim() || busy !== null}
//             onClick={() =>
//               run("CONFIRM_RETURN", {
//                 vendorOrderRef: orderRef,
//               })
//             }
//           >
//             Order returned to store
//           </button>
//         </section>
//       )}

//       {/* CUSTOMER PICKUP / DROP ACTIONS */}
//       {atStop && stop.type !== "VENDOR" && stop.type !== "RETURN" && (
//         <section className={`${cardClass} space-y-7`}>
//           <div>
//             <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
//               Stop {order.currentStopIndex + 1}
//             </p>
//             <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
//               Complete this {word}
//             </h3>
//             <p className="mt-3 text-base text-gray-500">
//               Complete the required verification before continuing.
//             </p>
//           </div>

//           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

//           {pinNeeded && (
//             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-6">
//               <PinPanel
//                 title="Customer PIN"
//                 hint={
//                   stop.type === "PICKUP"
//                     ? "Ask the customer for their PIN before you start."
//                     : "Ask the customer for their PIN to hand over the order."
//                 }
//                 verified={!!stop.pinVerified}
//                 busy={busy === "VERIFY_PIN"}
//                 onVerify={(pin) => run("VERIFY_PIN", { pin })}
//               />
//             </div>
//           )}

//           {photoNeeded && (
//             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-6">
//               <PhotoCapture
//                 label="Photo proof"
//                 folder={`trip-${order.id}-${order.currentStopIndex}`}
//                 urls={photos}
//                 onChange={setPhotos}
//               />
//             </div>
//           )}

//           <div className="border-t border-[#F0E5DC] pt-7">
//             <button
//               type="button"
//               className={`${ui.btn} w-full`}
//               disabled={!ready || busy !== null}
//               onClick={() => run("COMPLETE_STOP", { photoUrls: photos })}
//             >
//               {completeLabel}
//             </button>

//             {!ready && (
//               <p className="mt-3 text-center text-sm font-medium text-[#A18A77]">
//                 Complete the required verification to continue.
//               </p>
//             )}
//           </div>

//           {isCart && stop.type === "DROP" && (
//             <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
//               <button
//                 type="button"
//                 className={`${ui.btn2} w-full`}
//                 disabled={busy !== null}
//                 onClick={() =>
//                   run("RETURN_TO_STORE", {
//                     reason: "CUSTOMER_UNREACHABLE",
//                   })
//                 }
//               >
//                 Customer not answering: return to store
//               </button>

//               <p className="mt-3 text-sm leading-6 text-amber-800">
//                 Call the customer first and wait out the free time (
//                 {order.fareSnapshot.waitFreeMinutes} min). The company pays you
//                 for the trip.
//               </p>
//             </div>
//           )}
//         </section>
//       )}

//       {/* CUSTOMER CONTACT */}
//       {showContact && (
//         <section className={cardClass}>
//           <div className="mb-6">
//             <h3 className="text-lg font-extrabold text-[#142B49]">
//               Customer Details
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-gray-500">
//               Contact the customer when needed.
//             </p>
//           </div>

//           <CustomerContactCard
//             orderId={order.id}
//             customerName={order.customerName}
//           />
//         </section>
//       )}

//       {/* ADDITIONAL CHARGES */}
//       {showExtras && (
//         <section className={cardClass}>
//           <div className="mb-6">
//             <h3 className="text-lg font-extrabold text-[#142B49]">
//               Additional Charges
//             </h3>
//           </div>

//           <ExtrasPanel
//             order={order}
//             busy={busy === "UPDATE_EXTRAS"}
//             onSave={(p) => run("UPDATE_EXTRAS", p)}
//           />
//         </section>
//       )}

//       {/* PAYMENT COLLECTION */}
//       {s === "AWAITING_PAYMENT" && (
//         <section className={`${cardClass} border-[#F0D7C1] bg-[#FFF5EA]`}>
//           <div className="mb-6">
//             <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
//               Payment
//             </p>
//             <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
//               Collect payment
//             </h3>
//           </div>

//           <PaymentPanel
//             order={order}
//             busy={busy}
//             onCollect={(stage, method) =>
//               run("COLLECT_PAYMENT", { stage, method })
//             }
//           />
//         </section>
//       )}

//       {/* FARE BREAKDOWN */}
//       <section className={cardClass}>
//         <h3 className="mb-6 text-lg font-extrabold text-[#142B49]">
//           Fare Breakdown
//         </h3>
//         <FareBreakdown snapshot={order.fareSnapshot} />
//       </section>

//       {/* CANCELLATION */}
//       {canCancel && (
//         <section className={`${cardClass} border-red-100`}>
//           <h3 className="mb-6 text-lg font-extrabold text-[#142B49]">
//             Need to cancel?
//           </h3>

//           <CancelPanel
//             order={order}
//             busy={busy === "CANCEL"}
//             onCancel={(reason) => run("CANCEL", { reason })}
//           />
//         </section>
//       )}
//     </main>
//   );
// }

// /* MAIN ACTIVE TRIP PAGE */

// export default function ActiveTripPage() {
//   const router = useRouter();

//   const { order, target, loading, dismiss } = useActiveTrip();
//   const act = useTripAction(order?.id);

//   useEffect(() => {
//     if (!order) return;

//     const p = activePathFor(order.service, order.rental?.mode);

//     if (p !== "/captain/ride/active") {
//       router.replace(p);
//     }
//   }, [order, router]);

//   return (
//     <div className="relative min-h-screen w-full bg-[#FFFAF6]">
//       <TripGate
//         order={order}
//         loading={loading}
//         home="/captain/ride/incoming"
//         onDone={() => {
//           dismiss();
//           router.replace("/captain/ride/incoming");
//         }}
//       >
//         {(o) => (
//           <RideBody
//             key={`${o.id}:${o.currentStopIndex}:${o.status}`}
//             order={o}
//             target={target}
//             {...act}
//           />
//         )}
//       </TripGate>

//       {/* KEEP EXISTING NAVIGATION BACKGROUND */}
//       <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20 bg-[#142B49]" />
//     </div>
//   );
// }

































"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  useActiveTrip,
  useTripAction,
} from "@/hooks/useActiveTrip";

import {
  CART_CATEGORY_LABEL,
  SERVICE_LABEL,
  activePathFor,
  needsPhoto,
  needsPin,
} from "@/lib/service-vehicle-map";

import CustomerContactCard from "@/components/trip/CustomerContactCard";
import { stopWord } from "@/components/trip/DeliveryStepper";
import CaptainLiveMap from "@/components/map/CaptainLiveMap";

import {
  type BodyProps,
  CancelPanel,
  ErrorBanner,
  ExtrasPanel,
  FareBreakdown,
  PaymentPanel,
  PhotoCapture,
  PinPanel,
  SlideToConfirm,
  TripGate,
  TripHeader,
  WaitingMeter,
  ui,
} from "@/components/trip/TripPanels";

/* SHARED CARD STYLE */

const cardClass =
  "w-full rounded-2xl border border-[#F0E5DC] bg-white p-6 shadow-sm sm:p-7 lg:p-8";

function RideBody({
  order,
  run,
  busy,
  error,
  clearError,
  target,
}: BodyProps) {
  const { t } = useLanguage();
  const [photos, setPhotos] = useState<string[]>([]);
  const [orderRef, setOrderRef] = useState("");

  const s = order.status;
  const stop = order.stops[order.currentStopIndex];

  const isCart = order.service === "JUCART";
  const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";

  const pinNeeded = !!stop && needsPin(order.service, stop.type);
  const photoNeeded = !!stop && needsPhoto(order.service, stop.type);

  const ready =
    (!pinNeeded || !!stop?.pinVerified) &&
    (!photoNeeded || photos.length > 0);

  const title = isCart
    ? `${t(
        `cartCategory${order.category ?? "FOOD"}` as any
      )} ${t("activeTripDelivery" as any)}`
    : SERVICE_LABEL[order.service];

  const word = stop
    ? stopWord(order.service, order.category, stop.type, t)
    : t("activeTripStop" as any);

  const canCancel =
    s === "ASSIGNED" || (s === "AT_STOP" && order.currentStopIndex === 0);

  const showExtras =
    ["JURIDE", "JURENTALS", "JUPARCEL"].includes(order.service) &&
    ["AT_STOP", "IN_TRANSIT", "AWAITING_PAYMENT"].includes(s);

  const showContact = [
    "ASSIGNED",
    "AT_STOP",
    "IN_TRANSIT",
    "AWAITING_PAYMENT",
  ].includes(s);

  const completeLabel =
    stop?.type === "PICKUP"
      ? order.service === "JURIDE" || order.service === "JURENTALS"
        ? t("activeTripStartTrip" as any)
        : t("activeTripPickupDone" as any)
      : stop?.type === "DROP"
        ? isCart
          ? t("activeTripOrderDelivered" as any)
          : t("activeTripCompleteDrop" as any)
        : t("activeTripDoneAtStop" as any);

  return (
    <main className="w-full space-y-8 px-4 pb-32 pt-7 sm:px-6 sm:space-y-9 lg:px-8 lg:space-y-8 lg:pt-8">
      {/* HEADER */}
      <header className="flex min-h-[110px] w-full items-center justify-between gap-4 rounded-2xl border border-[#243B5B] bg-[#07152F] px-6 py-6 shadow-md sm:px-8 lg:min-h-[120px] lg:px-10">
        <div className="flex min-w-0 items-center">
          <img
            src="/logo_wordmark_.png"
            alt={t("activeTripCaptainLogoAlt" as any)}
            className="h-12 w-auto max-w-[200px] object-contain object-left sm:h-14 sm:max-w-[250px] lg:h-16 lg:max-w-[290px]"
          />
        </div>

        <div className="shrink-0 text-right">
          <p className="text-sm font-medium text-[#F9C69D]">
            {t("activeTripCaptainDashboard" as any)}
          </p>
          <h1 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            {t("activeTripTitle" as any)}
          </h1>
        </div>
      </header>

      {/* LIVE MAP */}
      <section className="w-full overflow-hidden rounded-3xl border border-[#F0DCCB] bg-white p-2.5 shadow-[0_5px_24px_rgba(120,70,30,0.07)]">
        <div className="h-[280px] overflow-hidden rounded-[22px] sm:h-[350px] lg:h-[420px] xl:h-[460px]">
          <CaptainLiveMap
            isOnline
            className="h-full w-full"
            activeJob={{
              orderId: order.id,
              pickup: {
                lat: order.stops[0].lat,
                lng: order.stops[0].lng,
              },
              drop: {
                lat: order.stops[order.stops.length - 1].lat,
                lng: order.stops[order.stops.length - 1].lng,
              },
              status: order.status,
            }}
          />
        </div>
      </section>

      {/* TRIP HEADER */}
      <section className="w-full overflow-hidden rounded-3xl border border-[#F2D8C0] bg-gradient-to-r from-[#FFF1E5] via-[#FFE9D8] to-[#FBD7BD] shadow-sm">
        <TripHeader title={title} order={order} target={target} />
      </section>

      {/* ERROR MESSAGE */}
      {error && (
        <section className="w-full rounded-2xl border border-red-200 bg-red-50 p-5">
          <ErrorBanner message={error} onClose={clearError} />
        </section>
      )}

      {/* STORE INSTRUCTIONS */}
      {s === "ASSIGNED" && isCart && (
        <section className={`${cardClass} flex items-start gap-5 bg-[#FFF5EA]`}>
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-2xl">
            🛍️
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#9B531A]">
              {t("activeTripHeadToStore" as any)}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#74675C]">
              {t("activeTripAcceptancePackingMessage" as any)}{" "}
              {order.stops.filter((x) => x.type === "VENDOR").length > 1
                ? t("activeTripStores" as any)
                : t("activeTripStore" as any)}{" "}
              {t("activeTripHeadToStoreNow" as any)}
            </p>
          </div>
        </section>
      )}

      {/* ESTIMATED STORE READINESS */}
      {isCart &&
        stop?.type === "VENDOR" &&
        !!order.estimatedReadyAtMs &&
        (s === "ASSIGNED" || s === "IN_TRANSIT" || atStop) && (
          <section className={`${cardClass} flex items-center gap-6`}>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-3xl">
              ⏱️
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-[#A18A77]">
                {t("activeTripEstimatedOrderReadiness" as any)}
              </p>
              <p className="mt-2 text-2xl font-black text-[#142B49]">
                {new Date(order.estimatedReadyAtMs).toLocaleTimeString(
                  "en-IN",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )}
              </p>
            </div>
          </section>
        )}

      {/* ARRIVAL ACTION */}
      {(s === "ASSIGNED" ||
        s === "IN_TRANSIT" ||
        s === "RETURNING_TO_STORE") && (
        <section className={cardClass}>
          <div className="mb-7 flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
              📍
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#142B49]">
                {t("activeTripReachDestination" as any)}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                {t("activeTripConfirmArrival" as any)} {word}.
              </p>
            </div>
          </div>

          <button
            type="button"
            className={`${ui.btn} w-full`}
            disabled={busy !== null}
            onClick={() => run("ARRIVE")}
          >
            {t("activeTripIHaveArrived" as any)} {word}
          </button>
        </section>
      )}

      {/* VENDOR HANDOVER */}
      {atStop && stop.type === "VENDOR" && (
        <section className={`${cardClass} space-y-7`}>
          <div>
            <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
              {t("activeTripStorePickup" as any)}
            </p>
            <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
              {t("activeTripCollectOrder" as any)}
            </h3>
            <p className="mt-3 text-base leading-7 text-gray-500">
              {t("activeTripShowHandoverCode" as any)}
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-[#E9C8AA] bg-[#FFF8F1] p-8 text-center sm:p-10">
            <p className="text-sm font-bold uppercase tracking-wider text-[#9A7659]">
              {t("activeTripShowCodeToStore" as any)}
            </p>
            <p className="mt-5 text-4xl font-black tracking-[0.4em] text-[#142B49]">
              {stop.handoverCode ?? "····"}
            </p>
            <p className="mt-5 text-sm leading-6 text-[#87796E]">
              {t("activeTripStoreCodeInstructions" as any)}
            </p>
          </div>

          <SlideToConfirm
            label={t("activeTripPickOrder" as any)}
            disabled={!stop.handoverCode || busy !== null}
            onConfirm={() =>
              run("PICK_ORDER", {
                vendorOrderRef: stop.vendorOrderRef,
              })
            }
          />
        </section>
      )}

      {/* RETURN ORDER TO STORE */}
      {atStop && stop.type === "RETURN" && (
        <section className={`${cardClass} space-y-7`}>
          <div>
            <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
              {t("activeTripReturnProcess" as any)}
            </p>
            <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
              {t("activeTripReturnOrderToStore" as any)}
            </h3>
            <p className="mt-3 text-base text-gray-500">
              {t("activeTripReturnOrderInstructions" as any)}
            </p>
          </div>

          <input
            className={ui.field}
            placeholder={t("activeTripEnterOrderId" as any)}
            value={orderRef}
            onChange={(e) => setOrderRef(e.target.value)}
          />

          <button
            type="button"
            className={`${ui.btn} w-full`}
            disabled={!orderRef.trim() || busy !== null}
            onClick={() =>
              run("CONFIRM_RETURN", {
                vendorOrderRef: orderRef,
              })
            }
          >
            {t("activeTripOrderReturnedToStore" as any)}
          </button>
        </section>
      )}

      {/* CUSTOMER PICKUP / DROP ACTIONS */}
      {atStop && stop.type !== "VENDOR" && stop.type !== "RETURN" && (
        <section className={`${cardClass} space-y-7`}>
          <div>
            <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
              {t("activeTripStopNumber" as any)} {order.currentStopIndex + 1}
            </p>
            <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
              {t("activeTripCompleteThis" as any)} {word}
            </h3>
            <p className="mt-3 text-base text-gray-500">
              {t("activeTripRequiredVerification" as any)}
            </p>
          </div>

          <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

          {pinNeeded && (
            <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-6">
              <PinPanel
                title={t("activeTripCustomerPin" as any)}
                hint={
                  stop.type === "PICKUP"
                    ? t("activeTripPickupPinHint" as any)
                    : t("activeTripDropPinHint" as any)
                }
                verified={!!stop.pinVerified}
                busy={busy === "VERIFY_PIN"}
                onVerify={(pin) => run("VERIFY_PIN", { pin })}
              />
            </div>
          )}

          {photoNeeded && (
            <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-6">
              <PhotoCapture
                label={t("activeTripPhotoProof" as any)}
                folder={`trip-${order.id}-${order.currentStopIndex}`}
                urls={photos}
                onChange={setPhotos}
              />
            </div>
          )}

          <div className="border-t border-[#F0E5DC] pt-7">
            <button
              type="button"
              className={`${ui.btn} w-full`}
              disabled={!ready || busy !== null}
              onClick={() => run("COMPLETE_STOP", { photoUrls: photos })}
            >
              {completeLabel}
            </button>

            {!ready && (
              <p className="mt-3 text-center text-sm font-medium text-[#A18A77]">
                {t("activeTripCompleteVerificationToContinue" as any)}
              </p>
            )}
          </div>

          {isCart && stop.type === "DROP" && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <button
                type="button"
                className={`${ui.btn2} w-full`}
                disabled={busy !== null}
                onClick={() =>
                  run("RETURN_TO_STORE", {
                    reason: "CUSTOMER_UNREACHABLE",
                  })
                }
              >
                {t("activeTripCustomerNotAnswering" as any)}
              </button>

              <p className="mt-3 text-sm leading-6 text-amber-800">
                {t("activeTripCallCustomerAndWait" as any)} (
                {order.fareSnapshot.waitFreeMinutes}{" "}
                {t("activeTripMinutes" as any)}).{" "}
                {t("activeTripCompanyPaysForTrip" as any)}
              </p>
            </div>
          )}
        </section>
      )}

      {/* CUSTOMER CONTACT */}
      {showContact && (
        <section className={cardClass}>
          <div className="mb-6">
            <h3 className="text-lg font-extrabold text-[#142B49]">
              {t("activeTripCustomerDetails" as any)}
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              {t("activeTripContactCustomerWhenNeeded" as any)}
            </p>
          </div>

          <CustomerContactCard
            orderId={order.id}
            customerName={order.customerName}
          />
        </section>
      )}

      {/* ADDITIONAL CHARGES */}
      {showExtras && (
        <section className={cardClass}>
          <div className="mb-6">
            <h3 className="text-lg font-extrabold text-[#142B49]">
              {t("activeTripAdditionalCharges" as any)}
            </h3>
          </div>

          <ExtrasPanel
            order={order}
            busy={busy === "UPDATE_EXTRAS"}
            onSave={(p) => run("UPDATE_EXTRAS", p)}
          />
        </section>
      )}

      {/* PAYMENT COLLECTION */}
      {s === "AWAITING_PAYMENT" && (
        <section className={`${cardClass} border-[#F0D7C1] bg-[#FFF5EA]`}>
          <div className="mb-6">
            <p className="text-sm font-black uppercase tracking-wider text-[#D96510]">
              {t("activeTripPayment" as any)}
            </p>
            <h3 className="mt-3 text-2xl font-extrabold text-[#142B49]">
              {t("activeTripCollectPayment" as any)}
            </h3>
          </div>

          <PaymentPanel
            order={order}
            busy={busy}
            onCollect={(stage, method) =>
              run("COLLECT_PAYMENT", { stage, method })
            }
          />
        </section>
      )}

      {/* FARE BREAKDOWN */}
      <section className={cardClass}>
        <h3 className="mb-6 text-lg font-extrabold text-[#142B49]">
          {t("activeTripFareBreakdown" as any)}
        </h3>
        <FareBreakdown snapshot={order.fareSnapshot} />
      </section>

      {/* CANCELLATION */}
      {canCancel && (
        <section className={`${cardClass} border-red-100`}>
          <h3 className="mb-6 text-lg font-extrabold text-[#142B49]">
            {t("activeTripNeedToCancel" as any)}
          </h3>

          <CancelPanel
            order={order}
            busy={busy === "CANCEL"}
            onCancel={(reason) => run("CANCEL", { reason })}
          />
        </section>
      )}
    </main>
  );
}

/* MAIN ACTIVE TRIP PAGE */

export default function ActiveTripPage() {
  const router = useRouter();

  const { order, target, loading, dismiss } = useActiveTrip();
  const act = useTripAction(order?.id);

  useEffect(() => {
    if (!order) return;

    const p = activePathFor(order.service, order.rental?.mode);

    if (p !== "/captain/ride/active") {
      router.replace(p);
    }
  }, [order, router]);

  return (
    <div className="relative min-h-screen w-full bg-[#FFFAF6]">
      <TripGate
        order={order}
        loading={loading}
        home="/captain/ride/incoming"
        onDone={() => {
          dismiss();
          router.replace("/captain/ride/incoming");
        }}
      >
        {(o) => (
          <RideBody
            key={`${o.id}:${o.currentStopIndex}:${o.status}`}
            order={o}
            target={target}
            {...act}
          />
        )}
      </TripGate>

      {/* KEEP EXISTING NAVIGATION BACKGROUND */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-20 bg-[#142B49]" />
    </div>
  );
}
