// // // // src/app/captain/logistics/active/page.tsx
// // // "use client";

// // // import { useEffect, useMemo, useState } from "react";
// // // import { useRouter } from "next/navigation";
// // // import { doc, onSnapshot } from "firebase/firestore";
// // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // import { db, app } from "@/lib/firebase";
// // // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // // import { formatPaise } from "@/utils/currency";
// // // import { CaptainShell } from "@/components/captain/CaptainShell";
// // // import CaptainLiveMap, { pointLatLng } from "@/components/map/CaptainLiveMap";
// // // import type { OrderDoc } from "@/types/order";

// // // export default function LogisticsActivePage() {
// // //   const router = useRouter();
// // //   const [captainId, setCaptainId] = useState<string | null>(null);
// // //   const [order, setOrder] = useState<OrderDoc | null>(null);
// // //   const [pin, setPin] = useState("");
// // //   const [deliveryOtp, setDeliveryOtp] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const [cashConfirmed, setCashConfirmed] = useState(false);

// // //   useEffect(() => {
// // //     return subscribeCaptainId(setCaptainId);
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!captainId) return;
// // //     let unsubOrder: (() => void) | undefined;

// // //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// // //       const orderId = snap.data()?.currentOrderId;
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
// // //       if (unsubOrder) unsubOrder();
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
// // //     } catch (err: any) {
// // //       setError(err?.message || "Action failed");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }

// // //   const activeJob = useMemo(() => {
// // //     if (!order) return null;
// // //     const pickup = pointLatLng(order.pickup as any);
// // //     if (!pickup) return null;
// // //     return {
// // //       orderId: order.orderId,
// // //       status: order.status,
// // //       serviceType: "JULOGISTICS",
// // //       pickup,
// // //       drop: pointLatLng(order.drop as any) || undefined,
// // //       title: "Parcel Delivery",
// // //     };
// // //   }, [order]);

// // //   // Empty state with Back button to Home
// // //   if (!order) {
// // //     return (
// // //       <CaptainShell
// // //         service="logistics"
// // //         activeNav="home"
// // //         title="Active Delivery"
// // //         subtitle="No parcel delivery in progress"
// // //         showDutyToggle={false}
// // //         onBack={() => router.push("/captain/logistics")}
// // //       >
// // //         <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
// // //           <div className="rounded-full bg-red-100 p-4 text-red-600 mb-4 text-3xl">
// // //             📦
// // //           </div>
// // //           <p className="text-xl font-bold text-gray-900">No active delivery</p>
// // //           <p className="mt-1 text-sm text-gray-500 max-w-xs">
// // //             You currently have no active parcel pickup or shipment to deliver.
// // //           </p>

// // //           <div className="mt-8 flex w-full flex-col gap-3">
// // //             <button
// // //               type="button"
// // //               onClick={() => router.push("/captain/logistics/incoming")}
// // //               className="w-full rounded-xl bg-red-600 py-3.5 font-semibold text-white shadow-sm transition hover:bg-red-700"
// // //             >
// // //               View New Orders
// // //             </button>
// // //             <button
// // //               type="button"
// // //               onClick={() => router.push("/captain/logistics")}
// // //               className="w-full rounded-xl border border-gray-300 bg-white py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50"
// // //             >
// // //               ← Back to Home
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </CaptainShell>
// // //     );
// // //   }

// // //   const status = order.status;

// // //   return (
// // //     <CaptainShell
// // //       service="logistics"
// // //       activeNav="home"
// // //       title="Active Delivery"
// // //       subtitle={`Status: ${status}`}
// // //       showDutyToggle={false}
// // //       onBack={() => router.push("/captain/logistics")}
// // //     >
// // //       <CaptainLiveMap
// // //         isOnline={true}
// // //         activeJob={activeJob}
// // //         className="h-[36vh] w-full border-b border-gray-100"
// // //       />

// // //       <div className="space-y-4 px-4 pt-4">
// // //         {/* Shipment details */}
// // //         <div className="space-y-2 rounded-2xl border bg-white p-5 shadow-sm">
// // //           <div className="flex items-center justify-between">
// // //             <p className="text-xl font-bold text-gray-900">
// // //               {formatPaise(order.financial?.totalPaise ?? 0)}
// // //             </p>
// // //             <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">
// // //               {status}
// // //             </span>
// // //           </div>
// // //           <p className="text-sm text-gray-700">📤 Pickup: {order.pickup?.address || "Sender Location"}</p>
// // //           <p className="text-sm text-gray-700">📥 Drop: {order.drop?.address || "Delivery Address"}</p>
// // //           {order.logistics && (
// // //             <p className="text-xs text-gray-500">
// // //               {order.logistics.packageCount || 1} pkg • {order.logistics.totalWeightKg || "Standard"} kg
// // //             </p>
// // //           )}
// // //         </div>

// // //         {error && (
// // //           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
// // //             {error}
// // //           </div>
// // //         )}

// // //         <div className="space-y-3">
// // //           {/* Step 1: Arrived at sender */}
// // //           {status === "ASSIGNED" && (
// // //             <button
// // //               disabled={loading}
// // //               onClick={() => call("captainArrivedPickup")}
// // //               className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// // //             >
// // //               Arrived at Parcel Pickup
// // //             </button>
// // //           )}

// // //           {/* Step 2: Sender pickup PIN */}
// // //           {(status === "ARRIVED_PICKUP" || (status as string) === "ARRIVED") && (
// // //             <div className="space-y-3 rounded-2xl border bg-white p-5">
// // //               <p className="font-semibold text-gray-900">Verify Sender Pickup PIN</p>
// // //               <input
// // //                 type="text"
// // //                 maxLength={6}
// // //                 className="w-full rounded-xl border p-3 text-center text-2xl tracking-widest font-mono"
// // //                 placeholder="4-digit PIN"
// // //                 value={pin}
// // //                 onChange={(e) => setPin(e.target.value)}
// // //               />
// // //               <button
// // //                 disabled={loading || pin.length < 4}
// // //                 onClick={() => call("verifyPickupPin", { pin })}
// // //                 className="w-full rounded-xl bg-red-600 py-3.5 font-semibold text-white disabled:opacity-50"
// // //               >
// // //                 Verify & Collect Parcel
// // //               </button>
// // //             </div>
// // //           )}

// // //           {/* Step 3: Start delivery transit */}
// // //           {(status === "PIN_VERIFIED" || (status as string) === "PICKUP_VERIFIED") && (
// // //             <button
// // //               disabled={loading}
// // //               onClick={() => call("startTrip")}
// // //               className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// // //             >
// // //               Start Delivery to Recipient
// // //             </button>
// // //           )}

// // //           {/* Step 4: Arrived at recipient drop location */}
// // //           {status === "IN_PROGRESS" && (
// // //             <button
// // //               disabled={loading}
// // //               onClick={() => call("arrivedAtDrop")}
// // //               className="w-full rounded-xl bg-red-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// // //             >
// // //               Arrived at Delivery Address
// // //             </button>
// // //           )}

// // //           {/* Step 5: Recipient delivery confirmation / OTP */}
// // //           {(status === "ARRIVED_DROP" || (status as string) === "ARRIVED_AT_DROP") && (
// // //             <div className="space-y-3 rounded-2xl border bg-white p-5">
// // //               <p className="font-semibold text-gray-900">Recipient Delivery Confirmation</p>
// // //               <input
// // //                 type="text"
// // //                 maxLength={6}
// // //                 className="w-full rounded-xl border p-3 text-center text-2xl tracking-widest font-mono"
// // //                 placeholder="Delivery OTP"
// // //                 value={deliveryOtp}
// // //                 onChange={(e) => setDeliveryOtp(e.target.value)}
// // //               />
// // //               <button
// // //                 disabled={loading}
// // //                 onClick={() => call("completeTrip", { otp: deliveryOtp })}
// // //                 className="w-full rounded-xl bg-green-600 py-3.5 font-semibold text-white disabled:opacity-50"
// // //               >
// // //                 Confirm Delivery Complete
// // //               </button>
// // //             </div>
// // //           )}

// // //           {/* Cash / COD collection */}
// // //           {status === "COMPLETED" &&
// // //             order.paymentMethod === "CASH" &&
// // //             order.paymentStatus !== "CASH_CONFIRMED" && (
// // //               <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
// // //                 <p className="font-semibold text-amber-900">
// // //                   Collect {formatPaise(order.financial?.totalPaise ?? 0)} Cash on Delivery (COD)
// // //                 </p>
// // //                 <label className="flex items-center gap-2 cursor-pointer">
// // //                   <input
// // //                     type="checkbox"
// // //                     checked={cashConfirmed}
// // //                     onChange={(e) => setCashConfirmed(e.target.checked)}
// // //                   />
// // //                   <span className="text-sm text-amber-900">COD cash received from recipient</span>
// // //                 </label>
// // //                 <button
// // //                   disabled={loading || !cashConfirmed}
// // //                   onClick={() => call("confirmCashPayment")}
// // //                   className="w-full rounded-xl bg-amber-600 py-3.5 font-semibold text-white disabled:opacity-50"
// // //                 >
// // //                   Confirm COD Received
// // //                 </button>
// // //               </div>
// // //             )}

// // //           {(status === "PAID" || order.paymentStatus === "CASH_CONFIRMED") && (
// // //             <div className="rounded-2xl bg-red-50 p-5 text-center">
// // //               <p className="font-semibold text-red-800">
// // //                 Parcel delivered successfully!
// // //               </p>
// // //               <button
// // //                 onClick={() => router.push("/captain/logistics")}
// // //                 className="mt-4 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm"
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
















// // "use client";
// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { useActiveTrip, useTripAction } from "@/hooks/useActiveTrip";
// // import { VEHICLE_LABEL, activePathFor } from "@/lib/service-vehicle-map";
// // import CustomerContactCard from "@/components/trip/CustomerContactCard";
// // import { stopWord } from "@/components/trip/DeliveryStepper";
// // import {
// //   BodyProps, Card, CancelPanel, ErrorBanner, ExtrasPanel, FareBreakdown, PaymentPanel, PhotoCapture, PinPanel,
// //   SignaturePad, TripGate, TripHeader, WaitingMeter, ui,
// // } from "@/components/trip/TripPanels";
// // import { formatPaise } from "@/utils/currency";

// // function LogisticsBody({ order, run, busy, error, clearError, target }: BodyProps) {
// //   const [photos, setPhotos] = useState<string[]>([]);
// //   const [pkgCount, setPkgCount] = useState(order.parcel?.packageCount ? String(order.parcel.packageCount) : "");
// //   const [signature, setSignature] = useState("");
// //   const [notes, setNotes] = useState("");
// //   const s = order.status;
// //   const stop = order.stops[order.currentStopIndex];
// //   const first = order.currentStopIndex === 0;
// //   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";
// //   const stageOk = (k: string) => order.payment.stages[k]?.status !== "PENDING";
// //   const parcel = order.parcel;
// //   const canCancel = s === "ASSIGNED" || (s === "AT_STOP" && first);

// //   const pickupReady = photos.length > 0 && Number(pkgCount) > 0 && stageOk("PICKUP");
// //   const dropReady = !!stop?.pinVerified && photos.length > 0 && !!signature && stageOk("DROP");

// //   return (
// //     <main className="mx-auto max-w-md space-y-4 p-4 pb-24">
// //       <TripHeader title="Logistics job" order={order} target={target} />
// //       <ErrorBanner message={error} onClose={clearError} />

// //       <Card title="Shipment">
// //         <dl className="space-y-1 text-sm">
// //           {parcel?.weightKg !== undefined && <div className="flex justify-between"><dt>Weight</dt><dd>{parcel.weightKg} kg → {VEHICLE_LABEL[order.vehicleClass]}</dd></div>}
// //           {!!parcel?.declaredValuePaise && <div className="flex justify-between"><dt>Declared value</dt><dd>{formatPaise(parcel.declaredValuePaise)}{parcel.insured ? " · insured" : ""}</dd></div>}
// //           <div className="flex justify-between"><dt>Stops</dt><dd>{order.stops.length}</dd></div>
// //         </dl>
// //       </Card>

// //       {s === "ASSIGNED" && first && (
// //         <>
// //           <CustomerContactCard orderId={order.id} customerName={order.customerName} confirmation confirmedAtMs={order.confirmationCallAtMs} />
// //           <button type="button" className={ui.btn} disabled={busy !== null || !order.confirmationCallAtMs} onClick={() => run("ARRIVE")}>
// //             {order.confirmationCallAtMs ? "I've arrived at pickup" : "Make the confirmation call first"}
// //           </button>
// //         </>
// //       )}
// //       {(s === "IN_TRANSIT") && (
// //         <button type="button" className={ui.btn} disabled={busy !== null} onClick={() => run("ARRIVE")}>I've arrived at the {stop ? stopWord(order.service, order.category, stop.type) : "stop"}</button>
// //       )}

// //       {atStop && stop.type === "PICKUP" && (
// //         <div className="space-y-3">
// //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />
// //           <input className={ui.field} inputMode="numeric" placeholder="Number of packages" value={pkgCount} onChange={(e) => setPkgCount(e.target.value.replace(/\D/g, ""))} />
// //           <PhotoCapture label="Package photo" folder={`log-${order.id}-pickup`} urls={photos} onChange={setPhotos} />
// //           <PaymentPanel order={order} busy={busy} onCollect={(stage, method) => run("COLLECT_PAYMENT", { stage, method })} />
// //           <button type="button" className={ui.btn} disabled={!pickupReady || busy !== null} onClick={() => run("COMPLETE_STOP", { photoUrls: photos, packageCount: Number(pkgCount) })}>
// //             {stageOk("PICKUP") ? "Pickup done: start transit" : "Collect the 50% payment to continue"}
// //           </button>
// //         </div>
// //       )}

// //       {atStop && stop.type === "EXTRA" && (
// //         <div className="space-y-3">
// //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />
// //           <PhotoCapture label="Photo (optional)" folder={`log-${order.id}-stop${order.currentStopIndex}`} urls={photos} onChange={setPhotos} min={0} />
// //           <button type="button" className={ui.btn} disabled={busy !== null} onClick={() => run("COMPLETE_STOP", { photoUrls: photos })}>Done at this stop</button>
// //         </div>
// //       )}

// //       {atStop && stop.type === "DROP" && (
// //         <div className="space-y-3">
// //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />
// //           <PinPanel title="Customer PIN" hint="The receiver's PIN is checked on the server before handover." verified={!!stop.pinVerified} busy={busy === "VERIFY_PIN"} onVerify={(pin) => run("VERIFY_PIN", { pin })} />
// //           <PhotoCapture label="Delivery photo" folder={`log-${order.id}-drop`} urls={photos} onChange={setPhotos} />
// //           <SignaturePad folder={`log-${order.id}`} url={signature} onChange={setSignature} />
// //           <textarea className={ui.field} rows={2} maxLength={500} placeholder="Damage or notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
// //           <PaymentPanel order={order} busy={busy} onCollect={(stage, method) => run("COLLECT_PAYMENT", { stage, method })} />
// //           <button type="button" className={ui.btn} disabled={!dropReady || busy !== null} onClick={() => run("COMPLETE_STOP", { photoUrls: photos, signatureUrl: signature, damageNotes: notes })}>
// //             {stageOk("DROP") ? "Handover complete" : "Collect the final 50% to continue"}
// //           </button>
// //         </div>
// //       )}

// //       {["ASSIGNED", "AT_STOP", "IN_TRANSIT"].includes(s) && !(s === "ASSIGNED" && first) && <CustomerContactCard orderId={order.id} customerName={order.customerName} />}
// //       {["AT_STOP", "IN_TRANSIT"].includes(s) && <ExtrasPanel order={order} busy={busy === "UPDATE_EXTRAS"} onSave={(p) => run("UPDATE_EXTRAS", p)} />}
// //       {!atStop && <PaymentPanel order={order} busy={busy} onCollect={(stage, method) => run("COLLECT_PAYMENT", { stage, method })} />}
// //       <FareBreakdown snapshot={order.fareSnapshot} />
// //       {canCancel && <CancelPanel order={order} busy={busy === "CANCEL"} onCancel={(reason) => run("CANCEL", { reason })} />}
// //     </main>
// //   );
// // }

// // export default function LogisticsActivePage() {
// //   const router = useRouter();
// //   const { order, target, loading, dismiss } = useActiveTrip();
// //   const act = useTripAction(order?.id);
// //   useEffect(() => {
// //     if (!order) return;
// //     const p = activePathFor(order.service, order.rental?.mode);
// //     if (p !== "/captain/logistics/active") router.replace(p);
// //   }, [order, router]);
// //   return (
// //     <TripGate order={order} loading={loading} home="/captain/logistics" onDone={() => { dismiss(); router.replace("/captain/logistics"); }}>
// //       {(o) => <LogisticsBody key={`${o.id}:${o.currentStopIndex}:${o.status}`} order={o} target={target} {...act} />}
// //     </TripGate>
// //   );
// // }
















// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useActiveTrip, useTripAction } from "@/hooks/useActiveTrip";
// import { VEHICLE_LABEL, activePathFor } from "@/lib/service-vehicle-map";
// import CustomerContactCard from "@/components/trip/CustomerContactCard";
// import { stopWord } from "@/components/trip/DeliveryStepper";
// import {
//   BodyProps,
//   CancelPanel,
//   ErrorBanner,
//   ExtrasPanel,
//   FareBreakdown,
//   PaymentPanel,
//   PhotoCapture,
//   PinPanel,
//   SignaturePad,
//   TripGate,
//   TripHeader,
//   WaitingMeter,
//   ui,
//   helperTaskAt,
//   HelperTask,
// } from "@/components/trip/TripPanels";
// import { formatPaise } from "@/utils/currency";

// function Section({
//   title,
//   subtitle,
//   children,
// }: {
//   title: string;
//   subtitle?: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_5px_22px_rgba(41,37,36,0.045)] transition-shadow duration-200 hover:shadow-md sm:rounded-3xl">
//       <div className="flex items-start gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFF5EC] to-[#FFFCF9] px-4 py-4 sm:px-6 sm:py-5 lg:px-7">
//         <div className="mt-1 h-8 w-1 shrink-0 rounded-full bg-[#F47B20]" />

//         <div className="min-w-0">
//           <h2 className="text-base font-extrabold tracking-tight text-[#07152D] sm:text-lg">
//             {title}
//           </h2>

//           {subtitle && (
//             <p className="mt-1 text-xs leading-5 text-[#777777] sm:text-sm">
//               {subtitle}
//             </p>
//           )}
//         </div>
//       </div>

//       <div className="space-y-5 p-4 sm:p-6 lg:p-7">
//         {children}
//       </div>
//     </section>
//   );
// }

// function LogisticsBody({
//   order,
//   run,
//   busy,
//   error,
//   clearError,
//   target,
// }: BodyProps) {
//   const [photos, setPhotos] = useState<string[]>([]);
//   const [pkgCount, setPkgCount] = useState(
//     order.parcel?.packageCount
//       ? String(order.parcel.packageCount)
//       : ""
//   );
//   const [signature, setSignature] = useState("");
//   const [notes, setNotes] = useState("");
//   const [helpersDone, setHelpersDone] = useState(false);

//   const s = order.status;
//   const stop = order.stops[order.currentStopIndex];
//   const first = order.currentStopIndex === 0;
//   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";

//   const stageOk = (k: string) =>
//     order.payment.stages[k]?.status !== "PENDING";

//   const parcel = order.parcel;

//   const canCancel =
//     s === "ASSIGNED" || (s === "AT_STOP" && first);

//   const needHelp =
//     !!stop && !!helperTaskAt(order, stop.type);

//   const pickupReady =
//     photos.length > 0 &&
//     Number(pkgCount) > 0 &&
//     stageOk("PICKUP") &&
//     (!needHelp || helpersDone);

//   const dropReady =
//     !!stop?.pinVerified &&
//     photos.length > 0 &&
//     !!signature &&
//     stageOk("DROP") &&
//     (!needHelp || helpersDone);

//   return (
//     <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[#FFF9F3] px-3 py-5 pb-28 sm:px-6 sm:py-7 lg:px-10 xl:px-12">
//       <div className="w-full max-w-none space-y-6 sm:space-y-8">

//         {/* TRIP HEADER */}
//         <div className="relative w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//           <div className="h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent" />

//           <div className="p-1 sm:p-2">
//             <TripHeader
//               title="Logistics job"
//               order={order}
//               target={target}
//             />
//           </div>
//         </div>

//         {/* ERROR MESSAGE */}
//         <ErrorBanner
//           message={error}
//           onClose={clearError}
//         />

//         {/* SHIPMENT DETAILS */}
//         <Section
//           title="Shipment details"
//           subtitle="Check the parcel information before proceeding"
//         >
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div className="group rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] p-4 transition hover:border-orange-200 hover:bg-[#FFF5EC]">
//               <div className="flex items-center justify-between gap-3">
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
//                   Total stops
//                 </p>
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                   📍
//                 </span>
//               </div>

//               <p className="mt-3 text-2xl font-black text-[#07152D]">
//                 {order.stops.length}
//               </p>
//             </div>

//             <div className="group rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] p-4 transition hover:border-orange-200 hover:bg-[#FFF5EC]">
//               <div className="flex items-center justify-between gap-3">
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
//                   Vehicle
//                 </p>
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                   🚚
//                 </span>
//               </div>

//               <p className="mt-3 text-base font-extrabold text-[#07152D]">
//                 {VEHICLE_LABEL[order.vehicleClass]}
//               </p>
//             </div>
//           </div>

//           <div className="divide-y divide-[#F0E5DC] rounded-2xl border border-[#F0E5DC] px-4 text-sm">
//             {parcel?.weightKg !== undefined && (
//               <div className="flex justify-between gap-3 py-4">
//                 <span className="text-[#777777]">Parcel weight</span>
//                 <span className="font-bold text-[#07152D]">
//                   {parcel.weightKg} kg
//                 </span>
//               </div>
//             )}

//             {!!parcel?.declaredValuePaise && (
//               <div className="flex justify-between gap-3 py-4">
//                 <span className="text-[#777777]">
//                   Declared value
//                 </span>
//                 <span className="text-right font-bold text-[#07152D]">
//                   {formatPaise(parcel.declaredValuePaise)}
//                   {parcel.insured ? " · Insured" : ""}
//                 </span>
//               </div>
//             )}
//           </div>
//         </Section>

//         {/* PICKUP CONFIRMATION */}
//         {s === "ASSIGNED" && first && (
//           <Section
//             title="Pickup location"
//             subtitle="Complete the confirmation call before arriving"
//           >
//             <CustomerContactCard
//               orderId={order.id}
//               customerName={order.customerName}
//               confirmation
//               confirmedAtMs={order.confirmationCallAtMs}
//             />

//             <button
//               type="button"
//               className={`${ui.btn} w-full rounded-xl`}
//               disabled={
//                 busy !== null ||
//                 !order.confirmationCallAtMs
//               }
//               onClick={() => run("ARRIVE")}
//             >
//               {order.confirmationCallAtMs
//                 ? "I've arrived at pickup"
//                 : "Make the confirmation call first"}
//             </button>
//           </Section>
//         )}

//         {/* EN ROUTE */}
//         {s === "IN_TRANSIT" && (
//           <Section
//             title="On the way"
//             subtitle="Reach the next destination to continue the job"
//           >
//             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] p-4 sm:p-5">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#07152D] text-xl text-white shadow-sm">
//                   📍
//                 </div>

//                 <div className="min-w-0">
//                   <p className="font-extrabold text-[#07152D]">
//                     Next destination
//                   </p>

//                   <p className="mt-1 text-sm text-[#777777]">
//                     {stop
//                       ? stopWord(
//                           order.service,
//                           order.category,
//                           stop.type
//                         )
//                       : "Next stop"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <button
//               type="button"
//               className={`${ui.btn} w-full rounded-xl`}
//               disabled={busy !== null}
//               onClick={() => run("ARRIVE")}
//             >
//               I've arrived at the stop
//             </button>
//           </Section>
//         )}

//         {/* PICKUP WORKFLOW */}
//         {atStop && stop.type === "PICKUP" && (
//           <Section
//             title="Pickup process"
//             subtitle="Complete all pickup requirements to start transit"
//           >
//             <WaitingMeter
//               stop={stop}
//               snapshot={order.fareSnapshot}
//             />

//             <div>
//               <label className="mb-2 block text-sm font-bold text-[#07152D]">
//                 Number of packages
//               </label>

//               <input
//                 className={`${ui.field} w-full rounded-xl`}
//                 inputMode="numeric"
//                 placeholder="Enter package count"
//                 value={pkgCount}
//                 onChange={(e) =>
//                   setPkgCount(
//                     e.target.value.replace(/\D/g, "")
//                   )
//                 }
//               />
//             </div>

//             <PhotoCapture
//               label="Package photo"
//               folder={`log-${order.id}-pickup`}
//               urls={photos}
//               onChange={setPhotos}
//             />

//             <HelperTask
//               order={order}
//               stop={stop}
//               done={helpersDone}
//               onChange={setHelpersDone}
//             />

//             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4 sm:p-5">
//               <p className="mb-4 text-sm font-extrabold text-[#07152D]">
//                 Pickup payment
//               </p>

//               <PaymentPanel
//                 order={order}
//                 busy={busy}
//                 onCollect={(stage, method) =>
//                   run("COLLECT_PAYMENT", { stage, method })
//                 }
//               />
//             </div>

//             <button
//               type="button"
//               className={`${ui.btn} w-full rounded-xl`}
//               disabled={
//                 !pickupReady ||
//                 busy !== null ||
//                 (needHelp && !helpersDone)
//               }
//               onClick={() =>
//                 run("COMPLETE_STOP", {
//                   photoUrls: photos,
//                   packageCount: Number(pkgCount),
//                   helpersDone,
//                 })
//               }
//             >
//               {stageOk("PICKUP")
//                 ? "Pickup done — start transit"
//                 : "Collect the 50% payment to continue"}
//             </button>

//             <p className="text-center text-xs leading-5 text-[#777777]">
//               Package photo, package count and required payment must be completed.
//             </p>
//           </Section>
//         )}

//         {/* EXTRA STOP WORKFLOW */}
//         {atStop && stop.type === "EXTRA" && (
//           <Section
//             title="Additional stop"
//             subtitle="Complete this stop to continue the delivery"
//           >
//             <WaitingMeter
//               stop={stop}
//               snapshot={order.fareSnapshot}
//             />

//             <PhotoCapture
//               label="Stop photo (optional)"
//               folder={`log-${order.id}-stop${order.currentStopIndex}`}
//               urls={photos}
//               onChange={setPhotos}
//               min={0}
//             />

//             <button
//               type="button"
//               className={`${ui.btn} w-full rounded-xl`}
//               disabled={busy !== null}
//               onClick={() =>
//                 run("COMPLETE_STOP", {
//                   photoUrls: photos,
//                 })
//               }
//             >
//               Done at this stop
//             </button>
//           </Section>
//         )}

//         {/* DELIVERY WORKFLOW */}
//         {atStop && stop.type === "DROP" && (
//           <Section
//             title="Delivery and handover"
//             subtitle="Verify the receiver and complete the delivery"
//           >
//             <WaitingMeter
//               stop={stop}
//               snapshot={order.fareSnapshot}
//             />

//             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4 sm:p-5">
//               <PinPanel
//                 title="Customer PIN"
//                 hint="The receiver's PIN is checked on the server before handover."
//                 verified={!!stop.pinVerified}
//                 busy={busy === "VERIFY_PIN"}
//                 onVerify={(pin) =>
//                   run("VERIFY_PIN", { pin })
//                 }
//               />
//             </div>

//             <PhotoCapture
//               label="Delivery photo"
//               folder={`log-${order.id}-drop`}
//               urls={photos}
//               onChange={setPhotos}
//             />

//             <div>
//               <p className="mb-2 text-sm font-bold text-[#07152D]">
//                 Receiver signature
//               </p>

//               <SignaturePad
//                 folder={`log-${order.id}`}
//                 url={signature}
//                 onChange={setSignature}
//               />
//             </div>

//             <div>
//               <label className="mb-2 block text-sm font-bold text-[#07152D]">
//                 Damage or delivery notes
//               </label>

//               <textarea
//                 className={`${ui.field} w-full rounded-xl`}
//                 rows={3}
//                 maxLength={500}
//                 placeholder="Enter notes if required (optional)"
//                 value={notes}
//                 onChange={(e) => setNotes(e.target.value)}
//               />
//             </div>

//             <HelperTask
//               order={order}
//               stop={stop}
//               done={helpersDone}
//               onChange={setHelpersDone}
//             />

//             <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4 sm:p-5">
//               <p className="mb-4 text-sm font-extrabold text-[#07152D]">
//                 Final payment
//               </p>

//               <PaymentPanel
//                 order={order}
//                 busy={busy}
//                 onCollect={(stage, method) =>
//                   run("COLLECT_PAYMENT", { stage, method })
//                 }
//               />
//             </div>

//             <button
//               type="button"
//               className={`${ui.btn} w-full rounded-xl`}
//               disabled={
//                 !dropReady ||
//                 busy !== null ||
//                 (needHelp && !helpersDone)
//               }
//               onClick={() =>
//                 run("COMPLETE_STOP", {
//                   photoUrls: photos,
//                   signatureUrl: signature,
//                   damageNotes: notes,
//                   helpersDone,
//                 })
//               }
//             >
//               {stageOk("DROP")
//                 ? "Complete handover"
//                 : "Collect the final 50% to continue"}
//             </button>

//             <p className="text-center text-xs leading-5 text-[#777777]">
//               Customer PIN, delivery photo, signature and required payment must be completed.
//             </p>
//           </Section>
//         )}

//         {/* CUSTOMER CONTACT */}
//         {["ASSIGNED", "AT_STOP", "IN_TRANSIT"].includes(s) &&
//           !(s === "ASSIGNED" && first) && (
//             <Section
//               title="Customer contact"
//               subtitle="Customer information for this logistics job"
//             >
//               <CustomerContactCard
//                 orderId={order.id}
//                 customerName={order.customerName}
//               />
//             </Section>
//           )}

//         {/* ADDITIONAL CHARGES */}
//         {["AT_STOP", "IN_TRANSIT"].includes(s) && (
//           <Section
//             title="Additional charges"
//             subtitle="Update extra charges when applicable"
//           >
//             <ExtrasPanel
//               order={order}
//               busy={busy === "UPDATE_EXTRAS"}
//               onSave={(p) => run("UPDATE_EXTRAS", p)}
//             />
//           </Section>
//         )}

//         {/* PAYMENT PANEL */}
//         {!atStop && (
//           <Section
//             title="Payment details"
//             subtitle="Review and manage payment collection"
//           >
//             <PaymentPanel
//               order={order}
//               busy={busy}
//               onCollect={(stage, method) =>
//                 run("COLLECT_PAYMENT", { stage, method })
//               }
//             />
//           </Section>
//         )}

//         {/* FARE BREAKDOWN */}
//         <Section
//           title="Fare breakdown"
//           subtitle="Review the job fare details"
//         >
//           <FareBreakdown snapshot={order.fareSnapshot} />
//         </Section>

//         {/* CANCELLATION */}
//         {canCancel && (
//           <Section
//             title="Cancel logistics job"
//             subtitle="Cancellation is available only at the permitted stages"
//           >
//             <CancelPanel
//               order={order}
//               busy={busy === "CANCEL"}
//               onCancel={(reason) =>
//                 run("CANCEL", { reason })
//               }
//             />
//           </Section>
//         )}

//         <p className="pb-3 text-center text-xs font-medium text-[#999999]">
//           JU Captain · Logistics
//         </p>
//       </div>
//     </main>
//   );
// }

// export default function LogisticsActivePage() {
//   const router = useRouter();
//   const { order, target, loading, dismiss } = useActiveTrip();
//   const act = useTripAction(order?.id);

//   useEffect(() => {
//     if (!order) return;

//     const p = activePathFor(
//       order.service,
//       order.rental?.mode
//     );

//     if (p !== "/captain/logistics/active") {
//       router.replace(p);
//     }
//   }, [order, router]);

//   return (
//     <TripGate
//       order={order}
//       loading={loading}
//       home="/captain/logistics"
//       onDone={() => {
//         dismiss();
//         router.replace("/captain/logistics");
//       }}
//     >
//       {(o) => (
//         <LogisticsBody
//           key={`${o.id}:${o.currentStopIndex}:${o.status}`}
//           order={o}
//           target={target}
//           {...act}
//         />
//       )}
//     </TripGate>
//   );
// }


















"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useActiveTrip, useTripAction } from "@/hooks/useActiveTrip";
import { VEHICLE_LABEL, activePathFor } from "@/lib/service-vehicle-map";
import CustomerContactCard from "@/components/trip/CustomerContactCard";
import { stopWord } from "@/components/trip/DeliveryStepper";
import {
  BodyProps,
  CancelPanel,
  ErrorBanner,
  ExtrasPanel,
  FareBreakdown,
  PaymentPanel,
  PhotoCapture,
  PinPanel,
  SignaturePad,
  TripGate,
  TripHeader,
  WaitingMeter,
  ui,
  helperTaskAt,
  HelperTask,
} from "@/components/trip/TripPanels";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_5px_22px_rgba(41,37,36,0.045)] transition-shadow duration-200 hover:shadow-md sm:rounded-3xl">
      <div className="flex items-start gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFF5EC] to-[#FFFCF9] px-4 py-4 sm:px-6 sm:py-5 lg:px-7">
        <div className="mt-1 h-8 w-1 shrink-0 rounded-full bg-[#F47B20]" />

        <div className="min-w-0">
          <h2 className="text-base font-extrabold tracking-tight text-[#07152D] sm:text-lg">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-xs leading-5 text-[#777777] sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6 lg:p-7">
        {children}
      </div>
    </section>
  );
}

function LogisticsBody({
  order,
  run,
  busy,
  error,
  clearError,
  target,
}: BodyProps) {
  const { t } = useLanguage();

  const [photos, setPhotos] = useState<string[]>([]);
  const [pkgCount, setPkgCount] = useState(
    order.parcel?.packageCount
      ? String(order.parcel.packageCount)
      : ""
  );
  const [signature, setSignature] = useState("");
  const [notes, setNotes] = useState("");
  const [helpersDone, setHelpersDone] = useState(false);

  const s = order.status;
  const stop = order.stops[order.currentStopIndex];
  const first = order.currentStopIndex === 0;
  const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";

  const stageOk = (k: string) =>
    order.payment.stages[k]?.status !== "PENDING";

  const parcel = order.parcel;

  const canCancel =
    s === "ASSIGNED" || (s === "AT_STOP" && first);

  const needHelp =
    !!stop && !!helperTaskAt(order, stop.type);

  const pickupReady =
    photos.length > 0 &&
    Number(pkgCount) > 0 &&
    stageOk("PICKUP") &&
    (!needHelp || helpersDone);

  const dropReady =
    !!stop?.pinVerified &&
    photos.length > 0 &&
    !!signature &&
    stageOk("DROP") &&
    (!needHelp || helpersDone);

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[#FFF9F3] px-3 py-5 pb-28 sm:px-6 sm:py-7 lg:px-10 xl:px-12">
      <div className="w-full max-w-none space-y-6 sm:space-y-8">

        {/* TRIP HEADER */}
        <div className="relative w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent" />

          <div className="p-1 sm:p-2">
            <TripHeader
              title={t("logisticsJob")}
              order={order}
              target={target}
            />
          </div>
        </div>

        {/* ERROR MESSAGE */}
        <ErrorBanner
          message={error}
          onClose={clearError}
        />

        {/* SHIPMENT DETAILS */}
        <Section
          title={t("logisticsShipmentDetails")}
          subtitle={t("logisticsShipmentDescription")}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="group rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] p-4 transition hover:border-orange-200 hover:bg-[#FFF5EC]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
                  {t("logisticsTotalStops")}
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  📍
                </span>
              </div>

              <p className="mt-3 text-2xl font-black text-[#07152D]">
                {order.stops.length}
              </p>
            </div>

            <div className="group rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] p-4 transition hover:border-orange-200 hover:bg-[#FFF5EC]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
                  {t("logisticsVehicle")}
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  🚚
                </span>
              </div>

              <p className="mt-3 text-base font-extrabold text-[#07152D]">
                {VEHICLE_LABEL[order.vehicleClass]}
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#F0E5DC] rounded-2xl border border-[#F0E5DC] px-4 text-sm">
            {parcel?.weightKg !== undefined && (
              <div className="flex justify-between gap-3 py-4">
                <span className="text-[#777777]">
                  {t("logisticsParcelWeight")}
                </span>
                <span className="font-bold text-[#07152D]">
                  {parcel.weightKg} kg
                </span>
              </div>
            )}

            {!!parcel?.declaredValuePaise && (
              <div className="flex justify-between gap-3 py-4">
                <span className="text-[#777777]">
                  {t("logisticsDeclaredValue")}
                </span>
                <span className="text-right font-bold text-[#07152D]">
                  {formatPaise(parcel.declaredValuePaise)}
                  {parcel.insured
                    ? ` · ${t("logisticsInsured")}`
                    : ""}
                </span>
              </div>
            )}
          </div>
        </Section>

        {/* PICKUP CONFIRMATION */}
        {s === "ASSIGNED" && first && (
          <Section
            title={t("logisticsPickupLocation")}
            subtitle={t("logisticsPickupConfirmationDescription")}
          >
            <CustomerContactCard
              orderId={order.id}
              customerName={order.customerName}
              confirmation
              confirmedAtMs={order.confirmationCallAtMs}
            />

            <button
              type="button"
              className={`${ui.btn} w-full rounded-xl`}
              disabled={
                busy !== null ||
                !order.confirmationCallAtMs
              }
              onClick={() => run("ARRIVE")}
            >
              {order.confirmationCallAtMs
                ? t("logisticsArrivedAtPickup")
                : t("logisticsMakeConfirmationCall")}
            </button>
          </Section>
        )}

        {/* EN ROUTE */}
        {s === "IN_TRANSIT" && (
          <Section
            title={t("logisticsOnTheWay")}
            subtitle={t("logisticsReachNextDestination")}
          >
            <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#07152D] text-xl text-white shadow-sm">
                  📍
                </div>

                <div className="min-w-0">
                  <p className="font-extrabold text-[#07152D]">
                    {t("logisticsNextDestination")}
                  </p>

                  <p className="mt-1 text-sm text-[#777777]">
                    {stop
                      ? stopWord(
                          order.service,
                          order.category,
                          stop.type,
                          t
                        )
                      : t("logisticsNextStop")}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              className={`${ui.btn} w-full rounded-xl`}
              disabled={busy !== null}
              onClick={() => run("ARRIVE")}
            >
              {t("logisticsArrivedAtStop")}
            </button>
          </Section>
        )}

        {/* PICKUP WORKFLOW */}
        {atStop && stop.type === "PICKUP" && (
          <Section
            title={t("logisticsPickupProcess")}
            subtitle={t("logisticsPickupProcessDescription")}
          >
            <WaitingMeter
              stop={stop}
              snapshot={order.fareSnapshot}
            />

            <div>
              <label className="mb-2 block text-sm font-bold text-[#07152D]">
                {t("logisticsNumberOfPackages")}
              </label>

              <input
                className={`${ui.field} w-full rounded-xl`}
                inputMode="numeric"
                placeholder={t("logisticsEnterPackageCount")}
                value={pkgCount}
                onChange={(e) =>
                  setPkgCount(
                    e.target.value.replace(/\D/g, "")
                  )
                }
              />
            </div>

            <PhotoCapture
              label={t("logisticsPackagePhoto")}
              folder={`log-${order.id}-pickup`}
              urls={photos}
              onChange={setPhotos}
            />

            <HelperTask
              order={order}
              stop={stop}
              done={helpersDone}
              onChange={setHelpersDone}
            />

            <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4 sm:p-5">
              <p className="mb-4 text-sm font-extrabold text-[#07152D]">
                {t("logisticsPickupPayment")}
              </p>

              <PaymentPanel
                order={order}
                busy={busy}
                onCollect={(stage, method) =>
                  run("COLLECT_PAYMENT", { stage, method })
                }
              />
            </div>

            <button
              type="button"
              className={`${ui.btn} w-full rounded-xl`}
              disabled={
                !pickupReady ||
                busy !== null ||
                (needHelp && !helpersDone)
              }
              onClick={() =>
                run("COMPLETE_STOP", {
                  photoUrls: photos,
                  packageCount: Number(pkgCount),
                  helpersDone,
                })
              }
            >
              {stageOk("PICKUP")
                ? t("logisticsPickupDoneStartTransit")
                : t("logisticsCollectHalfPayment")}
            </button>

            <p className="text-center text-xs leading-5 text-[#777777]">
              {t("logisticsPickupRequirements")}
            </p>
          </Section>
        )}

        {/* EXTRA STOP WORKFLOW */}
        {atStop && stop.type === "EXTRA" && (
          <Section
            title={t("logisticsAdditionalStop")}
            subtitle={t("logisticsAdditionalStopDescription")}
          >
            <WaitingMeter
              stop={stop}
              snapshot={order.fareSnapshot}
            />

            <PhotoCapture
              label={t("logisticsOptionalStopPhoto")}
              folder={`log-${order.id}-stop${order.currentStopIndex}`}
              urls={photos}
              onChange={setPhotos}
              min={0}
            />

            <button
              type="button"
              className={`${ui.btn} w-full rounded-xl`}
              disabled={busy !== null}
              onClick={() =>
                run("COMPLETE_STOP", {
                  photoUrls: photos,
                })
              }
            >
              {t("logisticsDoneAtStop")}
            </button>
          </Section>
        )}

        {/* DELIVERY WORKFLOW */}
        {atStop && stop.type === "DROP" && (
          <Section
            title={t("logisticsDeliveryHandover")}
            subtitle={t("logisticsDeliveryHandoverDescription")}
          >
            <WaitingMeter
              stop={stop}
              snapshot={order.fareSnapshot}
            />

            <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4 sm:p-5">
              <PinPanel
                title={t("logisticsCustomerPin")}
                hint={t("logisticsCustomerPinHint")}
                verified={!!stop.pinVerified}
                busy={busy === "VERIFY_PIN"}
                onVerify={(pin) =>
                  run("VERIFY_PIN", { pin })
                }
              />
            </div>

            <PhotoCapture
              label={t("logisticsDeliveryPhoto")}
              folder={`log-${order.id}-drop`}
              urls={photos}
              onChange={setPhotos}
            />

            <div>
              <p className="mb-2 text-sm font-bold text-[#07152D]">
                {t("logisticsReceiverSignature")}
              </p>

              <SignaturePad
                folder={`log-${order.id}`}
                url={signature}
                onChange={setSignature}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#07152D]">
                {t("logisticsDamageDeliveryNotes")}
              </label>

              <textarea
                className={`${ui.field} w-full rounded-xl`}
                rows={3}
                maxLength={500}
                placeholder={t("logisticsEnterOptionalNotes")}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <HelperTask
              order={order}
              stop={stop}
              done={helpersDone}
              onChange={setHelpersDone}
            />

            <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFCF9] p-4 sm:p-5">
              <p className="mb-4 text-sm font-extrabold text-[#07152D]">
                {t("logisticsFinalPayment")}
              </p>

              <PaymentPanel
                order={order}
                busy={busy}
                onCollect={(stage, method) =>
                  run("COLLECT_PAYMENT", { stage, method })
                }
              />
            </div>

            <button
              type="button"
              className={`${ui.btn} w-full rounded-xl`}
              disabled={
                !dropReady ||
                busy !== null ||
                (needHelp && !helpersDone)
              }
              onClick={() =>
                run("COMPLETE_STOP", {
                  photoUrls: photos,
                  signatureUrl: signature,
                  damageNotes: notes,
                  helpersDone,
                })
              }
            >
              {stageOk("DROP")
                ? t("logisticsCompleteHandover")
                : t("logisticsCollectFinalPayment")}
            </button>

            <p className="text-center text-xs leading-5 text-[#777777]">
              {t("logisticsDeliveryRequirements")}
            </p>
          </Section>
        )}

        {/* CUSTOMER CONTACT */}
        {["ASSIGNED", "AT_STOP", "IN_TRANSIT"].includes(s) &&
          !(s === "ASSIGNED" && first) && (
            <Section
              title={t("logisticsCustomerContact")}
              subtitle={t("logisticsCustomerContactDescription")}
            >
              <CustomerContactCard
                orderId={order.id}
                customerName={order.customerName}
              />
            </Section>
          )}

        {/* ADDITIONAL CHARGES */}
        {["AT_STOP", "IN_TRANSIT"].includes(s) && (
          <Section
            title={t("logisticsAdditionalCharges")}
            subtitle={t("logisticsAdditionalChargesDescription")}
          >
            <ExtrasPanel
              order={order}
              busy={busy === "UPDATE_EXTRAS"}
              onSave={(p) => run("UPDATE_EXTRAS", p)}
            />
          </Section>
        )}

        {/* PAYMENT PANEL */}
        {!atStop && (
          <Section
            title={t("logisticsPaymentDetails")}
            subtitle={t("logisticsPaymentDetailsDescription")}
          >
            <PaymentPanel
              order={order}
              busy={busy}
              onCollect={(stage, method) =>
                run("COLLECT_PAYMENT", { stage, method })
              }
            />
          </Section>
        )}

        {/* FARE BREAKDOWN */}
        <Section
          title={t("logisticsFareBreakdown")}
          subtitle={t("logisticsFareBreakdownDescription")}
        >
          <FareBreakdown snapshot={order.fareSnapshot} />
        </Section>

        {/* CANCELLATION */}
        {canCancel && (
          <Section
            title={t("logisticsCancelJob")}
            subtitle={t("logisticsCancelJobDescription")}
          >
            <CancelPanel
              order={order}
              busy={busy === "CANCEL"}
              onCancel={(reason) =>
                run("CANCEL", { reason })
              }
            />
          </Section>
        )}

        <p className="pb-3 text-center text-xs font-medium text-[#999999]">
          JU Captain · {t("logisticsFooter")}
        </p>
      </div>
    </main>
  );
}

export default function LogisticsActivePage() {
  const router = useRouter();
  const { order, target, loading, dismiss } = useActiveTrip();
  const act = useTripAction(order?.id);

  useEffect(() => {
    if (!order) return;

    const p = activePathFor(
      order.service,
      order.rental?.mode
    );

    if (p !== "/captain/logistics/active") {
      router.replace(p);
    }
  }, [order, router]);

  return (
    <TripGate
      order={order}
      loading={loading}
      home="/captain/logistics"
      onDone={() => {
        dismiss();
        router.replace("/captain/logistics");
      }}
    >
      {(o) => (
        <LogisticsBody
          key={`${o.id}:${o.currentStopIndex}:${o.status}`}
          order={o}
          target={target}
          {...act}
        />
      )}
    </TripGate>
  );
}