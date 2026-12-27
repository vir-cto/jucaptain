// // // src/app/captain/packers/active/page.tsx
// // "use client";

// // import { useEffect, useMemo, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { doc, onSnapshot } from "firebase/firestore";
// // import { getFunctions, httpsCallable } from "firebase/functions";
// // import { db, app } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { formatPaise } from "@/utils/currency";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import CaptainLiveMap, { pointLatLng } from "@/components/map/CaptainLiveMap";
// // import type { OrderDoc } from "@/types/order";

// // const PACKERS_STEPS = [
// //   { id: "ARRIVED_PICKUP", label: "Arrived at Pickup" },
// //   { id: "PIN_VERIFIED", label: "PIN Verified" },
// //   { id: "PACKING", label: "Packing in Progress" },
// //   { id: "LOADING", label: "Loading onto Truck" },
// //   { id: "TRANSPORT", label: "In Transit" },
// //   { id: "UNLOADING", label: "Unloading at Destination" },
// //   { id: "REASSEMBLY", label: "Reassembly & Placement" },
// //   { id: "COMPLETED", label: "Job Completed" },
// // ];

// // export default function PackersActivePage() {
// //   const router = useRouter();
// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [order, setOrder] = useState<OrderDoc | null>(null);
// //   const [pin, setPin] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [cashConfirmed, setCashConfirmed] = useState(false);

// //   useEffect(() => {
// //     return subscribeCaptainId(setCaptainId);
// //   }, []);

// //   useEffect(() => {
// //     if (!captainId) return;
// //     let unsubOrder: (() => void) | undefined;

// //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// //       const orderId = snap.data()?.currentOrderId;
// //       if (unsubOrder) {
// //         unsubOrder();
// //         unsubOrder = undefined;
// //       }
// //       if (!orderId) {
// //         setOrder(null);
// //         return;
// //       }
// //       unsubOrder = onSnapshot(doc(db, "orders", orderId), (oSnap) => {
// //         if (oSnap.exists()) {
// //           setOrder({ orderId: oSnap.id, ...oSnap.data() } as OrderDoc);
// //         } else {
// //           setOrder(null);
// //         }
// //       });
// //     });

// //     return () => {
// //       unsubCap();
// //       if (unsubOrder) unsubOrder();
// //     };
// //   }, [captainId]);

// //   async function call(fnName: string, payload: Record<string, unknown> = {}) {
// //     if (!order?.orderId) return;
// //     setLoading(true);
// //     setError("");
// //     try {
// //       const functions = getFunctions(app, "asia-south1");
// //       const fn = httpsCallable(functions, fnName);
// //       await fn({ orderId: order.orderId, ...payload });
// //     } catch (err: any) {
// //       setError(err?.message || "Action failed");
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   const activeJob = useMemo(() => {
// //     if (!order) return null;
// //     const pickup = pointLatLng(order.pickup as any);
// //     if (!pickup) return null;
// //     return {
// //       orderId: order.orderId,
// //       status: order.status,
// //       serviceType: "JUPACKERS",
// //       pickup,
// //       drop: pointLatLng(order.drop as any) || undefined,
// //       title: "Relocation Job",
// //     };
// //   }, [order]);

// //   // Empty state with Back button to Home
// //   if (!order) {
// //     return (
// //       <CaptainShell
// //         service="packers"
// //         activeNav="home"
// //         title="Active Job"
// //         subtitle="No shifting job in progress"
// //         showDutyToggle={false}
// //         onBack={() => router.push("/captain/packers")}
// //       >
// //         <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
// //           <div className="rounded-full bg-orange-100 p-4 text-orange-600 mb-4 text-3xl">
// //             📦
// //           </div>
// //           <p className="text-xl font-bold text-gray-900">No active job</p>
// //           <p className="mt-1 text-sm text-gray-500 max-w-xs">
// //             You currently have no active relocation or shifting assignment.
// //           </p>

// //           <div className="mt-8 flex w-full flex-col gap-3">
// //             <button
// //               type="button"
// //               onClick={() => router.push("/captain/packers/incoming")}
// //               className="w-full rounded-xl bg-orange-600 py-3.5 font-semibold text-white shadow-sm transition hover:bg-orange-700"
// //             >
// //               View New Jobs
// //             </button>
// //             <button
// //               type="button"
// //               onClick={() => router.push("/captain/packers")}
// //               className="w-full rounded-xl border border-gray-300 bg-white py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50"
// //             >
// //               ← Back to Home
// //             </button>
// //           </div>
// //         </div>
// //       </CaptainShell>
// //     );
// //   }

// //   const status = order.status;
// //   const currentIndex = PACKERS_STEPS.findIndex((s) => s.id === status);
// //   const nextStep = currentIndex >= 0 ? PACKERS_STEPS[currentIndex + 1] : null;

// //   return (
// //     <CaptainShell
// //       service="packers"
// //       activeNav="home"
// //       title="Job in Progress"
// //       subtitle={`Status: ${status}`}
// //       showDutyToggle={false}
// //       onBack={() => router.push("/captain/packers")}
// //     >
// //       <CaptainLiveMap
// //         isOnline={true}
// //         activeJob={activeJob}
// //         className="h-[36vh] w-full border-b border-gray-100"
// //       />

// //       <div className="space-y-4 px-4 pt-4">
// //         {/* Job summary */}
// //         <div className="space-y-2 rounded-2xl border bg-white p-5 shadow-sm">
// //           <div className="flex items-center justify-between">
// //             <p className="text-xl font-bold text-gray-900">
// //               {formatPaise(order.financial?.totalPaise ?? 0)}
// //             </p>
// //             <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
// //               {status}
// //             </span>
// //           </div>
// //           <p className="text-sm text-gray-700">📦 Origin: {order.pickup?.address || "Pickup House"}</p>
// //           <p className="text-sm text-gray-700">🏠 Destination: {order.drop?.address || "Drop House"}</p>
// //         </div>

// //         {/* Stepper overview */}
// //         <div className="rounded-2xl border bg-white p-5 shadow-sm">
// //           <p className="text-xs font-semibold uppercase text-gray-500 mb-3">Relocation Steps</p>
// //           <div className="space-y-2">
// //             {PACKERS_STEPS.map((s, idx) => {
// //               const isPast = idx < currentIndex;
// //               const isCurrent = idx === currentIndex;
// //               return (
// //                 <div key={s.id} className="flex items-center gap-3 text-sm">
// //                   <span
// //                     className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
// //                       isPast
// //                         ? "bg-green-500 text-white"
// //                         : isCurrent
// //                         ? "bg-orange-500 text-white ring-2 ring-orange-200"
// //                         : "bg-gray-100 text-gray-400"
// //                     }`}
// //                   >
// //                     {isPast ? "✓" : idx + 1}
// //                   </span>
// //                   <span className={isCurrent ? "font-bold text-orange-950" : isPast ? "text-gray-500" : "text-gray-400"}>
// //                     {s.label}
// //                   </span>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>

// //         {error && (
// //           <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
// //             {error}
// //           </div>
// //         )}

// //         {/* Step Actions */}
// //         <div className="space-y-3">
// //           {status === "ASSIGNED" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("captainArrivedPickup")}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Arrived at Origin
// //             </button>
// //           )}

// //           {(status === "ARRIVED_PICKUP" || (status as string) === "ARRIVED") && (
// //             <div className="space-y-3 rounded-2xl border bg-white p-5">
// //               <p className="font-semibold text-gray-900">Enter Customer Start PIN</p>
// //               <input
// //                 type="text"
// //                 maxLength={6}
// //                 className="w-full rounded-xl border p-3 text-center text-2xl tracking-widest font-mono"
// //                 placeholder="4-digit PIN"
// //                 value={pin}
// //                 onChange={(e) => setPin(e.target.value)}
// //               />
// //               <button
// //                 disabled={loading || pin.length < 4}
// //                 onClick={() => call("verifyPickupPin", { pin })}
// //                 className="w-full rounded-xl bg-orange-600 py-3.5 font-semibold text-white disabled:opacity-50"
// //               >
// //                 Verify PIN & Start Shifting
// //               </button>
// //             </div>
// //           )}

// //           {status === "PIN_VERIFIED" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("updatePackersStep", { step: "PACKING" })}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Start Packing Items
// //             </button>
// //           )}

// //           {status === "PACKING" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("updatePackersStep", { step: "LOADING" })}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Packing Done → Start Loading Truck
// //             </button>
// //           )}

// //           {status === "LOADING" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("startTrip")}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Loading Complete → Start Transit
// //             </button>
// //           )}

// //           {status === "IN_PROGRESS" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("arrivedAtDrop")}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Arrived at Destination
// //             </button>
// //           )}

// //           {(status === "ARRIVED_DROP" || (status as string) === "ARRIVED_AT_DROP") && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("updatePackersStep", { step: "UNLOADING" })}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Start Unloading Items
// //             </button>
// //           )}

// //           {status === "UNLOADING" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("updatePackersStep", { step: "REASSEMBLY" })}
// //               className="w-full rounded-xl bg-orange-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Unloading Done → Start Placement / Reassembly
// //             </button>
// //           )}

// //           {status === "REASSEMBLY" && (
// //             <button
// //               disabled={loading}
// //               onClick={() => call("completeTrip")}
// //               className="w-full rounded-xl bg-green-600 py-4 font-semibold text-white shadow-sm disabled:opacity-50"
// //             >
// //               Reassembly Complete → Complete Job
// //             </button>
// //           )}

// //           {/* Cash collection */}
// //           {status === "COMPLETED" &&
// //             order.paymentMethod === "CASH" &&
// //             order.paymentStatus !== "CASH_CONFIRMED" && (
// //               <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
// //                 <p className="font-semibold text-amber-900">
// //                   Collect {formatPaise(order.financial?.totalPaise ?? 0)} Cash
// //                 </p>
// //                 <label className="flex items-center gap-2 cursor-pointer">
// //                   <input
// //                     type="checkbox"
// //                     checked={cashConfirmed}
// //                     onChange={(e) => setCashConfirmed(e.target.checked)}
// //                   />
// //                   <span className="text-sm text-amber-900">I have received cash payment</span>
// //                 </label>
// //                 <button
// //                   disabled={loading || !cashConfirmed}
// //                   onClick={() => call("confirmCashPayment")}
// //                   className="w-full rounded-xl bg-amber-600 py-3.5 font-semibold text-white disabled:opacity-50"
// //                 >
// //                   Confirm Cash Received
// //                 </button>
// //               </div>
// //             )}

// //           {(status === "PAID" || order.paymentStatus === "CASH_CONFIRMED") && (
// //             <div className="rounded-2xl bg-orange-50 p-5 text-center">
// //               <p className="font-semibold text-orange-800">
// //                 Relocation job completed successfully!
// //               </p>
// //               <button
// //                 onClick={() => router.push("/captain/packers")}
// //                 className="mt-4 rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm"
// //               >
// //                 Back to Dashboard
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </CaptainShell>
// //   );
// // }



























// // "use client";
// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { useActiveTrip, useTripAction } from "@/hooks/useActiveTrip";
// // import { activePathFor } from "@/lib/service-vehicle-map";
// // import CustomerContactCard from "@/components/trip/CustomerContactCard";
// // import {
// //   BodyProps, Card, CancelPanel, ErrorBanner, ExtrasPanel, FareBreakdown, PaymentPanel, PhotoCapture, PinPanel,
// //   TripGate, TripHeader, WaitingMeter, ui,
// // } from "@/components/trip/TripPanels";

// // function PackersBody({ order, run, busy, error, clearError, target }: BodyProps) {
// //   const [photos, setPhotos] = useState<string[]>([]);
// //   const [ticked, setTicked] = useState<number[]>([]);
// //   const [notes, setNotes] = useState("");
// //   const s = order.status;
// //   const stop = order.stops[order.currentStopIndex];
// //   const first = order.currentStopIndex === 0;
// //   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";
// //   const p = order.packers;
// //   const goods = p?.goods ?? [];
// //   const allChecked = goods.length === 0 || ticked.length === goods.length;
// //   const stageOk = (k: string) => order.payment.stages[k]?.status !== "PENDING";
// //   const canCancel = s === "ASSIGNED" || (s === "AT_STOP" && first);
// //   const floor = (n?: number, lift?: boolean) => (n === undefined ? "—" : `floor ${n}${lift ? ", lift" : ", no lift"}`);
// //   const Checklist = ({ label }: { label: string }) => (
// //     <Card title={label}>
// //       {goods.length === 0 && <p className="text-xs text-gray-500">No goods list was given. Count the load with the customer.</p>}
// //       {goods.map((g, i) => (
// //         <label key={i} className="flex items-center gap-3 text-sm">
// //           <input type="checkbox" checked={ticked.includes(i)} onChange={(e) => setTicked(e.target.checked ? [...ticked, i] : ticked.filter((x) => x !== i))} />
// //           {g.qty} × {g.name}
// //         </label>
// //       ))}
// //     </Card>
// //   );

// //   return (
// //     <main className="mx-auto max-w-md space-y-4 p-4 pb-24">
// //       <TripHeader title="Packers & Movers job" order={order} target={target} />
// //       <ErrorBanner message={error} onClose={clearError} />

// //       <Card title="Job details">
// //         <dl className="space-y-1 text-sm">
// //           <div className="flex justify-between"><dt>Move</dt><dd>{p?.scope === "INTERCITY" ? "Intercity" : "Local city"}</dd></div>
// //           <div className="flex justify-between"><dt>Loading at</dt><dd>{floor(p?.floorFrom, p?.liftFrom)}</dd></div>
// //           <div className="flex justify-between"><dt>Unloading at</dt><dd>{floor(p?.floorTo, p?.liftTo)}</dd></div>
// //           <div className="flex justify-between"><dt>Packing material</dt><dd>{p?.packingMaterial ? "Needed" : "Not needed"}</dd></div>
// //           {p?.estimatedWeightKg !== undefined && <div className="flex justify-between"><dt>Estimated load</dt><dd>{p.estimatedWeightKg} kg</dd></div>}
// //           {order.assignment && (
// //             <>
// //               <div className="flex justify-between"><dt>Truck</dt><dd>{order.assignment.vehicleReg}</dd></div>
// //               <div className="flex justify-between"><dt>Driver</dt><dd>{order.assignment.driverName}</dd></div>
// //               <div className="flex justify-between"><dt>Crew on job</dt><dd>{order.assignment.crewCount}</dd></div>
// //             </>
// //           )}
// //         </dl>
// //       </Card>

// //       {s === "ASSIGNED" && first && (
// //         <>
// //           <CustomerContactCard orderId={order.id} customerName={order.customerName} confirmation confirmedAtMs={order.confirmationCallAtMs} />
// //           <button type="button" className={ui.btn} disabled={busy !== null || !order.confirmationCallAtMs} onClick={() => run("ARRIVE")}>
// //             {order.confirmationCallAtMs ? "Team has reached the loading address" : "Make the confirmation call first"}
// //           </button>
// //         </>
// //       )}
// //       {s === "IN_TRANSIT" && <button type="button" className={ui.btn} disabled={busy !== null} onClick={() => run("ARRIVE")}>Truck has reached the unloading address</button>}

// //       {atStop && stop.type === "PICKUP" && (
// //         <div className="space-y-3">
// //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />
// //           <PinPanel title="Start PIN" hint="The customer reads this PIN from their app before loading starts." verified={!!stop.pinVerified} busy={busy === "VERIFY_PIN"} onVerify={(pin) => run("VERIFY_PIN", { pin })} />
// //           <Checklist label="Goods loaded" />
// //           <PhotoCapture label="Photos before the move" folder={`pm-${order.id}-before`} urls={photos} onChange={setPhotos} />
// //           <PaymentPanel order={order} busy={busy} onCollect={(stage, method) => run("COLLECT_PAYMENT", { stage, method })} />
// //           <button type="button" className={ui.btn} disabled={busy !== null || !stop.pinVerified || !allChecked || photos.length === 0 || !stageOk("PICKUP")}
// //             onClick={() => run("COMPLETE_STOP", { photoUrls: photos, goodsChecked: true })}>
// //             {stageOk("PICKUP") ? "Loading done: start the move" : "Collect the 50% payment to continue"}
// //           </button>
// //         </div>
// //       )}

// //       {atStop && stop.type === "DROP" && (
// //         <div className="space-y-3">
// //           <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />
// //           <PinPanel title="End PIN" hint="The customer reads the end PIN once the goods are unloaded." verified={!!stop.pinVerified} busy={busy === "VERIFY_PIN"} onVerify={(pin) => run("VERIFY_PIN", { pin })} />
// //           <Checklist label="Cross-check goods with the customer" />
// //           <PhotoCapture label="Photos after the move" folder={`pm-${order.id}-after`} urls={photos} onChange={setPhotos} />
// //           <textarea className={ui.field} rows={2} maxLength={500} placeholder="Damage or notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
// //           <PaymentPanel order={order} busy={busy} onCollect={(stage, method) => run("COLLECT_PAYMENT", { stage, method })} />
// //           <button type="button" className={ui.btn} disabled={busy !== null || !stop.pinVerified || !allChecked || photos.length === 0 || !stageOk("DROP")}
// //             onClick={() => run("COMPLETE_STOP", { photoUrls: photos, goodsChecked: true, damageNotes: notes })}>
// //             {stageOk("DROP") ? "Unloading done: finish job" : "Collect the final 50% to continue"}
// //           </button>
// //         </div>
// //       )}

// //       {["ASSIGNED", "AT_STOP", "IN_TRANSIT"].includes(s) && !(s === "ASSIGNED" && first) && <CustomerContactCard orderId={order.id} customerName={order.customerName} />}
// //       {["AT_STOP", "IN_TRANSIT"].includes(s) && <ExtrasPanel order={order} busy={busy === "UPDATE_EXTRAS"} onSave={(x) => run("UPDATE_EXTRAS", x)} />}
// //       {!atStop && <PaymentPanel order={order} busy={busy} onCollect={(stage, method) => run("COLLECT_PAYMENT", { stage, method })} />}
// //       <FareBreakdown snapshot={order.fareSnapshot} />
// //       {canCancel && <CancelPanel order={order} busy={busy === "CANCEL"} onCancel={(reason) => run("CANCEL", { reason })} />}
// //     </main>
// //   );
// // }

// // export default function PackersActivePage() {
// //   const router = useRouter();
// //   const { order, target, loading, dismiss } = useActiveTrip();
// //   const act = useTripAction(order?.id);
// //   useEffect(() => {
// //     if (!order) return;
// //     const p = activePathFor(order.service, order.rental?.mode);
// //     if (p !== "/captain/packers/active") router.replace(p);
// //   }, [order, router]);
// //   return (
// //     <TripGate order={order} loading={loading} home="/captain/packers" onDone={() => { dismiss(); router.replace("/captain/packers"); }}>
// //       {(o) => <PackersBody key={`${o.id}:${o.currentStopIndex}:${o.status}`} order={o} target={target} {...act} />}
// //     </TripGate>
// //   );
// // }








// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useActiveTrip, useTripAction } from "@/hooks/useActiveTrip";
// import { activePathFor } from "@/lib/service-vehicle-map";
// import CustomerContactCard from "@/components/trip/CustomerContactCard";
// import {
//   BodyProps,
//   Card,
//   CancelPanel,
//   ErrorBanner,
//   ExtrasPanel,
//   FareBreakdown,
//   HelperTask,
//   helperTaskAt,
//   PaymentPanel,
//   PhotoCapture,
//   PinPanel,
//   TripGate,
//   TripHeader,
//   WaitingMeter,
//   ui,
// } from "@/components/trip/TripPanels";

// function PackersBody({
//   order,
//   run,
//   busy,
//   error,
//   clearError,
//   target,
// }: BodyProps) {
//   const [photos, setPhotos] = useState<string[]>([]);
//   const [ticked, setTicked] = useState<number[]>([]);
//   const [notes, setNotes] = useState("");
//   const [helpersDone, setHelpersDone] = useState(false);

//   const s = order.status;
//   const stop = order.stops[order.currentStopIndex];
//   const first = order.currentStopIndex === 0;
//   const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";
//   const p = order.packers;
//   const goods = p?.goods ?? [];
//   const allChecked = goods.length === 0 || ticked.length === goods.length;

//   const stageOk = (k: string) =>
//     order.payment.stages[k]?.status !== "PENDING";

//   const canCancel = s === "ASSIGNED" || (s === "AT_STOP" && first);
//   const needHelp = !!stop && !!helperTaskAt(order, stop.type);

//   const floor = (n?: number, lift?: boolean) =>
//     n === undefined ? "—" : `floor ${n}${lift ? ", lift" : ", no lift"}`;

//   const Checklist = ({ label }: { label: string }) => (
//     <Card title={label}>
//       {goods.length === 0 && (
//         <p className="text-xs text-gray-500">
//           No goods list was given. Count the load with the customer.
//         </p>
//       )}

//       {goods.map((g, i) => (
//         <label
//           key={i}
//           className="flex items-center gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-sm font-medium text-[#242424]"
//         >
//           <input
//             type="checkbox"
//             checked={ticked.includes(i)}
//             onChange={(e) =>
//               setTicked(
//                 e.target.checked
//                   ? [...ticked, i]
//                   : ticked.filter((x) => x !== i)
//               )
//             }
//             className="h-4 w-4 accent-[#F47B20]"
//           />
//           {g.qty} × {g.name}
//         </label>
//       ))}
//     </Card>
//   );

//   const stageLabel =
//     atStop && stop?.type === "PICKUP"
//       ? "Pickup and loading"
//       : atStop && stop?.type === "DROP"
//         ? "Drop and unloading"
//         : s === "IN_TRANSIT"
//           ? "Job in transit"
//           : s === "ASSIGNED"
//             ? "Job assigned"
//             : "Active shifting job";

//   return (
//     <main className="box-border min-h-screen w-full min-w-0 bg-[#FFFAF6] px-4 py-5 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-[1500px] space-y-6 pb-28">

//         {/* PAGE INTRODUCTION */}
//         <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-md sm:p-7 lg:p-8">
//           <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
//           <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

//           <div className="relative flex items-center justify-between gap-5">
//             <div className="min-w-0">
//               <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
//                 JU Captain · Packers
//               </p>

//               <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
//                 Active Shifting Job
//               </h1>

//               <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
//                 Manage your pickup, movement and delivery.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-4xl">
//               🚚
//             </div>
//           </div>

//           <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5">
//             <span className="h-2.5 w-2.5 rounded-full bg-[#F4A261]" />
//             <span className="text-xs font-bold text-white">
//               {stageLabel}
//             </span>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
//         </section>

//         {/* TRIP HEADER */}
//         <TripHeader
//           title="Packers & Movers job"
//           order={order}
//           target={target}
//         />

//         <ErrorBanner message={error} onClose={clearError} />

//         {/* JOB DETAILS */}
//         <Card title="Job details">
//           <dl className="grid grid-cols-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2 xl:grid-cols-3">

//             <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//               <dt className="text-gray-500">Move type</dt>
//               <dd className="text-right font-semibold text-[#142B49]">
//                 {p?.scope === "INTERCITY" ? "Intercity" : "Local city"}
//               </dd>
//             </div>

//             <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//               <dt className="text-gray-500">Loading floor</dt>
//               <dd className="text-right font-semibold text-[#142B49]">
//                 {floor(p?.floorFrom, p?.liftFrom)}
//               </dd>
//             </div>

//             <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//               <dt className="text-gray-500">Unloading floor</dt>
//               <dd className="text-right font-semibold text-[#142B49]">
//                 {floor(p?.floorTo, p?.liftTo)}
//               </dd>
//             </div>

//             <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//               <dt className="text-gray-500">Packing material</dt>
//               <dd className="text-right font-semibold text-[#142B49]">
//                 {p?.packingMaterial ? "Needed" : "Not needed"}
//               </dd>
//             </div>

//             {p?.estimatedWeightKg !== undefined && (
//               <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//                 <dt className="text-gray-500">Estimated load</dt>
//                 <dd className="text-right font-semibold text-[#142B49]">
//                   {p.estimatedWeightKg} kg
//                 </dd>
//               </div>
//             )}

//             {order.assignment && (
//               <>
//                 <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//                   <dt className="text-gray-500">Truck</dt>
//                   <dd className="text-right font-semibold text-[#142B49]">
//                     {order.assignment.vehicleReg}
//                   </dd>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//                   <dt className="text-gray-500">Driver</dt>
//                   <dd className="text-right font-semibold text-[#142B49]">
//                     {order.assignment.driverName}
//                   </dd>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
//                   <dt className="text-gray-500">Crew on job</dt>
//                   <dd className="text-right font-semibold text-[#142B49]">
//                     {order.assignment.crewCount}
//                   </dd>
//                 </div>
//               </>
//             )}
//           </dl>
//         </Card>

//         {/* ASSIGNED JOB */}
//         {s === "ASSIGNED" && first && (
//           <section className="space-y-4">
//             <CustomerContactCard
//               orderId={order.id}
//               customerName={order.customerName}
//               confirmation
//               confirmedAtMs={order.confirmationCallAtMs}
//             />

//             <button
//               type="button"
//               className={ui.btn}
//               disabled={busy !== null || !order.confirmationCallAtMs}
//               onClick={() => run("ARRIVE")}
//             >
//               {order.confirmationCallAtMs
//                 ? "Team has reached the loading address"
//                 : "Make the confirmation call first"}
//             </button>
//           </section>
//         )}

//         {/* IN TRANSIT */}
//         {s === "IN_TRANSIT" && (
//           <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
//             <div className="mb-4 flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                 🚛
//               </div>

//               <div>
//                 <h3 className="font-extrabold text-[#142B49]">
//                   On the way
//                 </h3>

//                 <p className="text-xs text-gray-500">
//                   Proceed to the unloading address.
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               className={ui.btn}
//               disabled={busy !== null}
//               onClick={() => run("ARRIVE")}
//             >
//               Truck has reached the unloading address
//             </button>
//           </section>
//         )}

//         {/* PICKUP WORKFLOW */}
//         {atStop && stop.type === "PICKUP" && (
//           <section className="space-y-4">
//             <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
//               <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
//                 Current stop
//               </p>

//               <h2 className="mt-1 text-lg font-black text-[#142B49]">
//                 Pickup and loading
//               </h2>

//               <p className="mt-1 text-sm text-gray-600">
//                 Complete the required steps before starting the move.
//               </p>
//             </div>

//             <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

//             <PinPanel
//               title="Start PIN"
//               hint="The customer reads this PIN from their app before loading starts."
//               verified={!!stop.pinVerified}
//               busy={busy === "VERIFY_PIN"}
//               onVerify={(pin) => run("VERIFY_PIN", { pin })}
//             />

//             <Checklist label="Goods loaded" />

//             <PhotoCapture
//               label="Photos before the move"
//               folder={`pm-${order.id}-before`}
//               urls={photos}
//               onChange={setPhotos}
//             />

//             <HelperTask
//               order={order}
//               stop={stop}
//               done={helpersDone}
//               onChange={setHelpersDone}
//             />

//             <PaymentPanel
//               order={order}
//               busy={busy}
//               onCollect={(stage, method) =>
//                 run("COLLECT_PAYMENT", { stage, method })
//               }
//             />

//             <button
//               type="button"
//               className={ui.btn}
//               disabled={
//                 busy !== null ||
//                 !stop.pinVerified ||
//                 !allChecked ||
//                 photos.length === 0 ||
//                 !stageOk("PICKUP") ||
//                 (needHelp && !helpersDone)
//               }
//               onClick={() =>
//                 run("COMPLETE_STOP", {
//                   photoUrls: photos,
//                   goodsChecked: true,
//                   helpersDone,
//                 })
//               }
//             >
//               {stageOk("PICKUP")
//                 ? "Loading done: start the move"
//                 : "Collect the 50% payment to continue"}
//             </button>
//           </section>
//         )}

//         {/* DROP WORKFLOW */}
//         {atStop && stop.type === "DROP" && (
//           <section className="space-y-4">
//             <div className="rounded-2xl border border-orange-100 bg-[#FFF5EC] p-5">
//               <p className="text-xs font-extrabold uppercase tracking-wider text-[#D96510]">
//                 Current stop
//               </p>

//               <h2 className="mt-1 text-lg font-black text-[#142B49]">
//                 Drop and unloading
//               </h2>

//               <p className="mt-1 text-sm text-gray-600">
//                 Verify the goods and complete the delivery.
//               </p>
//             </div>

//             <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

//             <PinPanel
//               title="End PIN"
//               hint="The customer reads the end PIN once the goods are unloaded."
//               verified={!!stop.pinVerified}
//               busy={busy === "VERIFY_PIN"}
//               onVerify={(pin) => run("VERIFY_PIN", { pin })}
//             />

//             <Checklist label="Cross-check goods with the customer" />

//             <PhotoCapture
//               label="Photos after the move"
//               folder={`pm-${order.id}-after`}
//               urls={photos}
//               onChange={setPhotos}
//             />

//             <Card title="Damage or additional notes">
//               <textarea
//                 className={ui.field}
//                 rows={3}
//                 maxLength={500}
//                 placeholder="Damage or notes (optional)"
//                 value={notes}
//                 onChange={(e) => setNotes(e.target.value)}
//               />

//               <p className="mt-1 text-right text-xs text-gray-400">
//                 {notes.length}/500 characters
//               </p>
//             </Card>

//             <HelperTask
//               order={order}
//               stop={stop}
//               done={helpersDone}
//               onChange={setHelpersDone}
//             />

//             <PaymentPanel
//               order={order}
//               busy={busy}
//               onCollect={(stage, method) =>
//                 run("COLLECT_PAYMENT", { stage, method })
//               }
//             />

//             <button
//               type="button"
//               className={ui.btn}
//               disabled={
//                 busy !== null ||
//                 !stop.pinVerified ||
//                 !allChecked ||
//                 photos.length === 0 ||
//                 !stageOk("DROP") ||
//                 (needHelp && !helpersDone)
//               }
//               onClick={() =>
//                 run("COMPLETE_STOP", {
//                   photoUrls: photos,
//                   goodsChecked: true,
//                   damageNotes: notes,
//                   helpersDone,
//                 })
//               }
//             >
//               {stageOk("DROP")
//                 ? "Unloading done: finish job"
//                 : "Collect the final 50% to continue"}
//             </button>
//           </section>
//         )}

//         {/* CUSTOMER CONTACT */}
//         {["ASSIGNED", "AT_STOP", "IN_TRANSIT"].includes(s) &&
//           !(s === "ASSIGNED" && first) && (
//             <CustomerContactCard
//               orderId={order.id}
//               customerName={order.customerName}
//             />
//           )}

//         {/* ADDITIONAL CHARGES */}
//         {["AT_STOP", "IN_TRANSIT"].includes(s) && (
//           <ExtrasPanel
//             order={order}
//             busy={busy === "UPDATE_EXTRAS"}
//             onSave={(x) => run("UPDATE_EXTRAS", x)}
//           />
//         )}

//         {/* PAYMENT */}
//         {!atStop && (
//           <PaymentPanel
//             order={order}
//             busy={busy}
//             onCollect={(stage, method) =>
//               run("COLLECT_PAYMENT", { stage, method })
//             }
//           />
//         )}

//         {/* FARE DETAILS */}
//         <FareBreakdown snapshot={order.fareSnapshot} />

//         {/* CANCELLATION */}
//         {canCancel && (
//           <CancelPanel
//             order={order}
//             busy={busy === "CANCEL"}
//             onCancel={(reason) => run("CANCEL", { reason })}
//           />
//         )}
//       </div>
//     </main>
//   );
// }

// export default function PackersActivePage() {
//   const router = useRouter();
//   const { order, target, loading, dismiss } = useActiveTrip();
//   const act = useTripAction(order?.id);

//   useEffect(() => {
//     if (!order) return;

//     const p = activePathFor(order.service, order.rental?.mode);

//     if (p !== "/captain/packers/active") {
//       router.replace(p);
//     }
//   }, [order, router]);

//   return (
//     <TripGate
//       order={order}
//       loading={loading}
//       home="/captain/packers"
//       onDone={() => {
//         dismiss();
//         router.replace("/captain/packers");
//       }}
//     >
//       {(o) => (
//         <PackersBody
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
import { activePathFor } from "@/lib/service-vehicle-map";
import CustomerContactCard from "@/components/trip/CustomerContactCard";
import {
  BodyProps,
  Card,
  CancelPanel,
  ErrorBanner,
  ExtrasPanel,
  FareBreakdown,
  HelperTask,
  helperTaskAt,
  PaymentPanel,
  PhotoCapture,
  PinPanel,
  TripGate,
  TripHeader,
  WaitingMeter,
  ui,
} from "@/components/trip/TripPanels";
import { useLanguage } from "@/i18n/LanguageContext";

function PackersBody({
  order,
  run,
  busy,
  error,
  clearError,
  target,
}: BodyProps) {
  const { t } = useLanguage();

  const [photos, setPhotos] = useState<string[]>([]);
  const [ticked, setTicked] = useState<number[]>([]);
  const [notes, setNotes] = useState("");
  const [helpersDone, setHelpersDone] = useState(false);

  const s = order.status;
  const stop = order.stops[order.currentStopIndex];
  const first = order.currentStopIndex === 0;
  const atStop = s === "AT_STOP" && stop?.status === "ARRIVED";
  const p = order.packers;
  const goods = p?.goods ?? [];
  const allChecked = goods.length === 0 || ticked.length === goods.length;

  const stageOk = (k: string) =>
    order.payment.stages[k]?.status !== "PENDING";

  const canCancel = s === "ASSIGNED" || (s === "AT_STOP" && first);
  const needHelp = !!stop && !!helperTaskAt(order, stop.type);

  const floor = (n?: number, lift?: boolean) =>
    n === undefined
      ? "—"
      : `${t("packersFloor")} ${n}${lift ? `, ${t("packersLiftAvailable")}` : `, ${t("packersNoLift")}`}`;

  const Checklist = ({ label }: { label: string }) => (
    <Card title={label}>
      {goods.length === 0 && (
        <p className="text-xs text-gray-500">
          {t("packersNoGoodsList")}
        </p>
      )}

      {goods.map((g, i) => (
        <label
          key={i}
          className="flex items-center gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-sm font-medium text-[#242424]"
        >
          <input
            type="checkbox"
            checked={ticked.includes(i)}
            onChange={(e) =>
              setTicked(
                e.target.checked
                  ? [...ticked, i]
                  : ticked.filter((x) => x !== i)
              )
            }
            className="h-4 w-4 accent-[#F47B20]"
          />
          {g.qty} × {g.name}
        </label>
      ))}
    </Card>
  );

  const stageLabel =
    atStop && stop?.type === "PICKUP"
      ? t("packersPickupAndLoading")
      : atStop && stop?.type === "DROP"
        ? t("packersDropAndUnloading")
        : s === "IN_TRANSIT"
          ? t("packersJobInTransit")
          : s === "ASSIGNED"
            ? t("packersJobAssigned")
            : t("packersActiveShiftingJob");

  return (
    <main className="box-border min-h-screen w-full min-w-0 bg-[#FFFAF6] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1500px] space-y-6 pb-28">

        {/* PAGE INTRODUCTION */}
        <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-md sm:p-7 lg:p-8">
          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

          <div className="relative flex items-center justify-between gap-5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
                JU Captain · {t("packersServiceName")}
              </p>

              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                {t("packersActiveShiftingJob")}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                {t("packersManagePickupMovementDelivery")}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-4xl">
              🚚
            </div>
          </div>

          <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4A261]" />
            <span className="text-xs font-bold text-white">
              {stageLabel}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
        </section>

        {/* TRIP HEADER */}
        <TripHeader
          title={t("packersJobTitle")}
          order={order}
          target={target}
        />

        <ErrorBanner message={error} onClose={clearError} />

        {/* JOB DETAILS */}
        <Card title={t("packersJobDetails")}>
          <dl className="grid grid-cols-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2 xl:grid-cols-3">

            <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
              <dt className="text-gray-500">{t("packersMoveType")}</dt>
              <dd className="text-right font-semibold text-[#142B49]">
                {p?.scope === "INTERCITY"
                  ? t("packersIntercity")
                  : t("packersLocalCity")}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
              <dt className="text-gray-500">{t("packersLoadingFloor")}</dt>
              <dd className="text-right font-semibold text-[#142B49]">
                {floor(p?.floorFrom, p?.liftFrom)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
              <dt className="text-gray-500">{t("packersUnloadingFloor")}</dt>
              <dd className="text-right font-semibold text-[#142B49]">
                {floor(p?.floorTo, p?.liftTo)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
              <dt className="text-gray-500">{t("packersPackingMaterial")}</dt>
              <dd className="text-right font-semibold text-[#142B49]">
                {p?.packingMaterial
                  ? t("packersNeeded")
                  : t("packersNotNeeded")}
              </dd>
            </div>

            {p?.estimatedWeightKg !== undefined && (
              <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
                <dt className="text-gray-500">{t("packersEstimatedLoad")}</dt>
                <dd className="text-right font-semibold text-[#142B49]">
                  {p.estimatedWeightKg} kg
                </dd>
              </div>
            )}

            {order.assignment && (
              <>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
                  <dt className="text-gray-500">{t("packersTruck")}</dt>
                  <dd className="text-right font-semibold text-[#142B49]">
                    {order.assignment.vehicleReg}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
                  <dt className="text-gray-500">{t("packersDriver")}</dt>
                  <dd className="text-right font-semibold text-[#142B49]">
                    {order.assignment.driverName}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] pb-3">
                  <dt className="text-gray-500">{t("packersCrewOnJob")}</dt>
                  <dd className="text-right font-semibold text-[#142B49]">
                    {order.assignment.crewCount}
                  </dd>
                </div>
              </>
            )}
          </dl>
        </Card>

        {/* ASSIGNED JOB */}
        {s === "ASSIGNED" && first && (
          <section className="space-y-4">
            <CustomerContactCard
              orderId={order.id}
              customerName={order.customerName}
              confirmation
              confirmedAtMs={order.confirmationCallAtMs}
            />

            <button
              type="button"
              className={ui.btn}
              disabled={busy !== null || !order.confirmationCallAtMs}
              onClick={() => run("ARRIVE")}
            >
              {order.confirmationCallAtMs
                ? t("packersTeamReachedLoadingAddress")
                : t("packersMakeConfirmationCallFirst")}
            </button>
          </section>
        )}

        {/* IN TRANSIT */}
        {s === "IN_TRANSIT" && (
          <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                🚛
              </div>

              <div>
                <h3 className="font-extrabold text-[#142B49]">
                  {t("packersOnTheWay")}
                </h3>

                <p className="text-xs text-gray-500">
                  {t("packersProceedToUnloadingAddress")}
                </p>
              </div>
            </div>

            <button
              type="button"
              className={ui.btn}
              disabled={busy !== null}
              onClick={() => run("ARRIVE")}
            >
              {t("packersTruckReachedUnloadingAddress")}
            </button>
          </section>
        )}

        {/* PICKUP WORKFLOW */}
        {atStop && stop.type === "PICKUP" && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                {t("packersCurrentStop")}
              </p>

              <h2 className="mt-1 text-lg font-black text-[#142B49]">
                {t("packersPickupAndLoading")}
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                {t("packersCompleteRequiredStepsBeforeMove")}
              </p>
            </div>

            <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

            <PinPanel
              title={t("packersStartPin")}
              hint={t("packersStartPinHint")}
              verified={!!stop.pinVerified}
              busy={busy === "VERIFY_PIN"}
              onVerify={(pin) => run("VERIFY_PIN", { pin })}
            />

            <Checklist label={t("packersGoodsLoaded")} />

            <PhotoCapture
              label={t("packersPhotosBeforeMove")}
              folder={`pm-${order.id}-before`}
              urls={photos}
              onChange={setPhotos}
            />

            <HelperTask
              order={order}
              stop={stop}
              done={helpersDone}
              onChange={setHelpersDone}
            />

            <PaymentPanel
              order={order}
              busy={busy}
              onCollect={(stage, method) =>
                run("COLLECT_PAYMENT", { stage, method })
              }
            />

            <button
              type="button"
              className={ui.btn}
              disabled={
                busy !== null ||
                !stop.pinVerified ||
                !allChecked ||
                photos.length === 0 ||
                !stageOk("PICKUP") ||
                (needHelp && !helpersDone)
              }
              onClick={() =>
                run("COMPLETE_STOP", {
                  photoUrls: photos,
                  goodsChecked: true,
                  helpersDone,
                })
              }
            >
              {stageOk("PICKUP")
                ? t("packersLoadingDoneStartMove")
                : t("packersCollectFirstPaymentToContinue")}
            </button>
          </section>
        )}

        {/* DROP WORKFLOW */}
        {atStop && stop.type === "DROP" && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-orange-100 bg-[#FFF5EC] p-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#D96510]">
                {t("packersCurrentStop")}
              </p>

              <h2 className="mt-1 text-lg font-black text-[#142B49]">
                {t("packersDropAndUnloading")}
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                {t("packersVerifyGoodsCompleteDelivery")}
              </p>
            </div>

            <WaitingMeter stop={stop} snapshot={order.fareSnapshot} />

            <PinPanel
              title={t("packersEndPin")}
              hint={t("packersEndPinHint")}
              verified={!!stop.pinVerified}
              busy={busy === "VERIFY_PIN"}
              onVerify={(pin) => run("VERIFY_PIN", { pin })}
            />

            <Checklist label={t("packersCrossCheckGoods")} />

            <PhotoCapture
              label={t("packersPhotosAfterMove")}
              folder={`pm-${order.id}-after`}
              urls={photos}
              onChange={setPhotos}
            />

            <Card title={t("packersDamageOrAdditionalNotes")}>
              <textarea
                className={ui.field}
                rows={3}
                maxLength={500}
                placeholder={t("packersDamageNotesPlaceholder")}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {notes.length}/500 {t("packersCharacters")}
              </p>
            </Card>

            <HelperTask
              order={order}
              stop={stop}
              done={helpersDone}
              onChange={setHelpersDone}
            />

            <PaymentPanel
              order={order}
              busy={busy}
              onCollect={(stage, method) =>
                run("COLLECT_PAYMENT", { stage, method })
              }
            />

            <button
              type="button"
              className={ui.btn}
              disabled={
                busy !== null ||
                !stop.pinVerified ||
                !allChecked ||
                photos.length === 0 ||
                !stageOk("DROP") ||
                (needHelp && !helpersDone)
              }
              onClick={() =>
                run("COMPLETE_STOP", {
                  photoUrls: photos,
                  goodsChecked: true,
                  damageNotes: notes,
                  helpersDone,
                })
              }
            >
              {stageOk("DROP")
                ? t("packersUnloadingDoneFinishJob")
                : t("packersCollectFinalPaymentToContinue")}
            </button>
          </section>
        )}

        {/* CUSTOMER CONTACT */}
        {["ASSIGNED", "AT_STOP", "IN_TRANSIT"].includes(s) &&
          !(s === "ASSIGNED" && first) && (
            <CustomerContactCard
              orderId={order.id}
              customerName={order.customerName}
            />
          )}

        {/* ADDITIONAL CHARGES */}
        {["AT_STOP", "IN_TRANSIT"].includes(s) && (
          <ExtrasPanel
            order={order}
            busy={busy === "UPDATE_EXTRAS"}
            onSave={(x) => run("UPDATE_EXTRAS", x)}
          />
        )}

        {/* PAYMENT */}
        {!atStop && (
          <PaymentPanel
            order={order}
            busy={busy}
            onCollect={(stage, method) =>
              run("COLLECT_PAYMENT", { stage, method })
            }
          />
        )}

        {/* FARE DETAILS */}
        <FareBreakdown snapshot={order.fareSnapshot} />

        {/* CANCELLATION */}
        {canCancel && (
          <CancelPanel
            order={order}
            busy={busy === "CANCEL"}
            onCancel={(reason) => run("CANCEL", { reason })}
          />
        )}
      </div>
    </main>
  );
}

export default function PackersActivePage() {
  const router = useRouter();
  const { order, target, loading, dismiss } = useActiveTrip();
  const act = useTripAction(order?.id);

  useEffect(() => {
    if (!order) return;

    const p = activePathFor(order.service, order.rental?.mode);

    if (p !== "/captain/packers/active") {
      router.replace(p);
    }
  }, [order, router]);

  return (
    <TripGate
      order={order}
      loading={loading}
      home="/captain/packers"
      onDone={() => {
        dismiss();
        router.replace("/captain/packers");
      }}
    >
      {(o) => (
        <PackersBody
          key={`${o.id}:${o.currentStopIndex}:${o.status}`}
          order={o}
          target={target}
          {...act}
        />
      )}
    </TripGate>
  );
}