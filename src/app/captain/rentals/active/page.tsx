
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { doc, getDoc } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import {
//   useRentalJobs,
//   useTripAction,
//   type ActiveOrder,
// } from "@/hooks/useActiveTrip";
// import { VEHICLE_LABEL } from "@/lib/service-vehicle-map";
// import {
//   Card,
//   ErrorBanner,
//   PaymentPanel,
//   PhotoCapture,
//   PinPanel,
//   StatusPill,
//   ui,
// } from "@/components/trip/TripPanels";
// import { formatPaise, rupeesToPaise } from "@/utils/currency";

// function RentalJob({
//   job,
//   onReturned,
// }: {
//   job: ActiveOrder;
//   onReturned: (o: ActiveOrder) => void;
// }) {
//   const { run, busy, error, clearError } = useTripAction(job.id);
//   const [photos, setPhotos] = useState<string[]>([]);
//   const [odo, setOdo] = useState("");
//   const [fuel, setFuel] = useState("");
//   const [notes, setNotes] = useState("");
//   const [damage, setDamage] = useState("");
//   const [extHours, setExtHours] = useState("");

//   const pkg = job.rental?.package;
//   const h = job.rental?.handover;
//   const ri = job.rental?.returnInspection;
//   const dep = job.deposit;
//   const depositHeld = dep?.status === "HELD";
//   const pin = !!job.stops[0]?.pinVerified;

//   const dueBack = job.rental?.dueBackMs
//     ? new Date(job.rental.dueBackMs).toLocaleString("en-IN")
//     : "—";

//   const handover = async () => {
//     const ok = await run("RENTAL_HANDOVER", {
//       photoUrls: photos,
//       odometerStart: Number(odo),
//       fuelStartPercent: Number(fuel),
//       notes,
//     });

//     if (ok) {
//       setPhotos([]);
//       setOdo("");
//       setFuel("");
//       setNotes("");
//     }
//   };

//   const receive = async () => {
//     const ok = await run("RENTAL_RETURN", {
//       photoUrls: photos,
//       odometerEnd: Number(odo),
//       fuelEndPercent: Number(fuel),
//       damagePaise: rupeesToPaise(damage),
//       damageNotes: notes,
//     });

//     if (ok) {
//       const snap = await getDoc(doc(db, "orders", job.id));

//       if (snap.exists()) {
//         onReturned({
//           id: snap.id,
//           ...(snap.data() as Omit<ActiveOrder, "id">),
//         });
//       }

//       setPhotos([]);
//       setOdo("");
//       setFuel("");
//       setNotes("");
//       setDamage("");
//     }
//   };

//   return (
//     <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-200 hover:border-orange-200 hover:shadow-md">
//       {/* Vehicle heading */}
//       <div className="relative overflow-hidden bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-4 text-white sm:p-5">
//         <div className="absolute bottom-0 left-0 h-1 w-28 rounded-r-full bg-[#F47B20]" />

//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div className="flex min-w-0 items-center gap-3">
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/20 text-2xl">
//               🚗
//             </div>

//             <div className="min-w-0">
//               <p className="text-[11px] font-bold uppercase tracking-wider text-orange-200">
//                 Rental vehicle
//               </p>
//               <h2 className="mt-1 break-words text-base font-bold sm:text-lg">
//                 {job.assignment?.vehicleReg ?? "Vehicle"}
//               </h2>
//               <p className="mt-0.5 text-xs text-blue-100">
//                 {VEHICLE_LABEL[job.vehicleClass]}
//               </p>
//             </div>
//           </div>

//           <StatusPill status={job.status} />
//         </div>

//         <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3">
//           <span className="text-sm">👤</span>
//           <p className="text-sm font-medium text-blue-50">
//             {job.customerName}
//           </p>
//         </div>
//       </div>

//       <div className="space-y-5 p-4 sm:p-5">
//         {/* Package details */}
//         {pkg && (
//           <div className="rounded-2xl border border-orange-100 border-l-4 border-l-[#F47B20] bg-[#FFFAF6] p-4">
//             <div className="mb-3 flex items-center justify-between gap-2">
//               <div>
//                 <p className="text-[11px] font-bold uppercase tracking-wider text-[#D96510]">
//                   Rental package
//                 </p>
//                 <p className="mt-1 text-sm font-bold text-[#142B49]">
//                   {pkg.label}
//                 </p>
//               </div>
//               <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-lg">
//                 📦
//               </span>
//             </div>

//             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//               <div className="rounded-xl border border-orange-50 bg-white p-3">
//                 <p className="text-xs text-gray-500">Duration</p>
//                 <p className="mt-1 text-sm font-bold text-[#142B49]">
//                   {pkg.hours} h
//                 </p>
//               </div>

//               <div className="rounded-xl border border-orange-50 bg-white p-3">
//                 <p className="text-xs text-gray-500">Included distance</p>
//                 <p className="mt-1 text-sm font-bold text-[#142B49]">
//                   {pkg.includedKm} km
//                 </p>
//               </div>

//               <div className="rounded-xl border border-orange-50 bg-white p-3">
//                 <p className="text-xs text-gray-500">Extra km</p>
//                 <p className="mt-1 text-sm font-bold text-[#142B49]">
//                   {formatPaise(pkg.extraKmPaise)}/km
//                 </p>
//               </div>

//               <div className="rounded-xl border border-orange-50 bg-white p-3">
//                 <p className="text-xs text-gray-500">Extra hour</p>
//                 <p className="mt-1 text-sm font-bold text-[#142B49]">
//                   {formatPaise(pkg.extraHourPaise)}/h
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         <ErrorBanner message={error} onClose={clearError} />

//         {/* Reserved vehicle */}
//         {job.status === "VEHICLE_RESERVED" && (
//           <div className="space-y-4">
//             <Card title="1. Security deposit">
//               {depositHeld ? (
//                 <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
//                   <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-lg text-green-700">
//                     ✓
//                   </span>
//                   <div>
//                     <p className="text-sm font-bold text-green-800">
//                       Security deposit received
//                     </p>
//                     <p className="mt-0.5 text-xs text-green-700">
//                       Deposit {formatPaise(dep?.amountPaise)} received
//                     </p>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <p className="mb-3 text-sm text-gray-600">
//                     Collect {formatPaise(dep?.amountPaise)} from the customer.
//                   </p>

//                   <div className="flex flex-col gap-2 sm:flex-row">
//                     <button
//                       type="button"
//                       className={`${ui.btn} flex-1`}
//                       disabled={busy !== null}
//                       onClick={() =>
//                         run("COLLECT_DEPOSIT", { method: "CASH" })
//                       }
//                     >
//                       Cash received
//                     </button>

//                     <button
//                       type="button"
//                       className={`${ui.btn2} flex-1`}
//                       disabled={busy !== null}
//                       onClick={() =>
//                         run("COLLECT_DEPOSIT", {
//                           method: "PHONEPE_PERSONAL",
//                         })
//                       }
//                     >
//                       PhonePe received
//                     </button>
//                   </div>
//                 </>
//               )}
//             </Card>

//             {depositHeld && (
//               <PinPanel
//                 title="2. Customer PIN"
//                 hint="Check the customer's PIN before you hand over the keys."
//                 verified={pin}
//                 busy={busy === "VERIFY_PIN"}
//                 onVerify={(p) => run("VERIFY_PIN", { pin: p })}
//               />
//             )}

//             {depositHeld && pin && (
//               <Card title="3. Vehicle handover">
//                 <div className="space-y-4">
//                   <PhotoCapture
//                     label="Handover photos (all four sides)"
//                     folder={`rent-${job.id}-out`}
//                     urls={photos}
//                     onChange={setPhotos}
//                     min={4}
//                     max={10}
//                   />

//                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                     <input
//                       className={ui.field}
//                       inputMode="numeric"
//                       placeholder="Odometer (km)"
//                       value={odo}
//                       onChange={(e) =>
//                         setOdo(e.target.value.replace(/\D/g, ""))
//                       }
//                     />

//                     <input
//                       className={ui.field}
//                       inputMode="numeric"
//                       placeholder="Fuel %"
//                       value={fuel}
//                       onChange={(e) =>
//                         setFuel(e.target.value.replace(/\D/g, ""))
//                       }
//                     />
//                   </div>

//                   <textarea
//                     className={ui.field}
//                     rows={2}
//                     placeholder="Scratches or notes"
//                     value={notes}
//                     onChange={(e) => setNotes(e.target.value)}
//                   />

//                   <button
//                     type="button"
//                     className={`${ui.btn} w-full`}
//                     disabled={
//                       busy !== null ||
//                       photos.length < 4 ||
//                       !odo ||
//                       !fuel
//                     }
//                     onClick={handover}
//                   >
//                     Hand over the vehicle
//                   </button>
//                 </div>
//               </Card>
//             )}
//           </div>
//         )}

//         {/* Active rental */}
//         {job.status === "RENTAL_ACTIVE" && (
//           <div className="space-y-4">
//             <div className="rounded-2xl border border-orange-100 border-l-4 border-l-[#F47B20] bg-[#FFFAF6] p-4">
//               <div className="mb-4 flex items-center gap-2">
//                 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100">
//                   🕒
//                 </span>
//                 <div>
//                   <p className="text-sm font-bold text-[#142B49]">
//                     Rental information
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     Current booking details
//                   </p>
//                 </div>
//               </div>

//               <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//                 <div className="rounded-xl border border-orange-50 bg-white p-3">
//                   <dt className="text-xs text-gray-500">Due back</dt>
//                   <dd className="mt-1 text-sm font-bold text-[#142B49]">
//                     {dueBack}
//                   </dd>
//                 </div>

//                 <div className="rounded-xl border border-orange-50 bg-white p-3">
//                   <dt className="text-xs text-gray-500">Starting odometer</dt>
//                   <dd className="mt-1 text-sm font-bold text-[#142B49]">
//                     {h?.odometerStart} km
//                   </dd>
//                 </div>

//                 <div className="rounded-xl border border-orange-50 bg-white p-3">
//                   <dt className="text-xs text-gray-500">Starting fuel</dt>
//                   <dd className="mt-1 text-sm font-bold text-[#142B49]">
//                     {h?.fuelStartPercent}%
//                   </dd>
//                 </div>
//               </dl>
//             </div>

//             <Card title="Extend rental">
//               <div className="flex flex-col gap-2 sm:flex-row">
//                 <input
//                   className={ui.field}
//                   inputMode="numeric"
//                   placeholder="Extra hours (1 to 72)"
//                   value={extHours}
//                   onChange={(e) =>
//                     setExtHours(e.target.value.replace(/\D/g, ""))
//                   }
//                 />

//                 <button
//                   type="button"
//                   className={`${ui.btn} shrink-0`}
//                   disabled={
//                     busy !== null ||
//                     !extHours ||
//                     Number(extHours) < 1 ||
//                     Number(extHours) > 72
//                   }
//                   onClick={async () => {
//                     if (
//                       await run("EXTEND_RENTAL", {
//                         hours: Number(extHours),
//                       })
//                     ) {
//                       setExtHours("");
//                     }
//                   }}
//                 >
//                   Extend
//                 </button>
//               </div>

//               <p className="mt-2 text-xs leading-5 text-gray-500">
//                 Extra hours are priced by the ERP rate card (
//                 {pkg ? formatPaise(pkg.extraHourPaise) : "-"}/h).
//               </p>
//             </Card>

//             <Card title="Return inspection">
//               <div className="space-y-4">
//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                   <input
//                     className={ui.field}
//                     inputMode="numeric"
//                     placeholder="Odometer (km)"
//                     value={odo}
//                     onChange={(e) =>
//                       setOdo(e.target.value.replace(/\D/g, ""))
//                     }
//                   />

//                   <input
//                     className={ui.field}
//                     inputMode="numeric"
//                     placeholder="Fuel %"
//                     value={fuel}
//                     onChange={(e) =>
//                       setFuel(e.target.value.replace(/\D/g, ""))
//                     }
//                   />
//                 </div>

//                 <input
//                   className={ui.field}
//                   inputMode="decimal"
//                   placeholder="Damage charge ₹ (if any)"
//                   value={damage}
//                   onChange={(e) => setDamage(e.target.value)}
//                 />

//                 <textarea
//                   className={ui.field}
//                   rows={2}
//                   placeholder="Damage notes (required if a charge is added)"
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                 />

//                 <PhotoCapture
//                   label="Return photos"
//                   folder={`rent-${job.id}-back`}
//                   urls={photos}
//                   onChange={setPhotos}
//                 />

//                 <p className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3 text-xs leading-5 text-gray-500">
//                   Extra-km and late charges are priced by the ERP rate card
//                   when you submit.
//                 </p>

//                 <button
//                   type="button"
//                   className={`${ui.btn} w-full`}
//                   disabled={
//                     busy !== null ||
//                     photos.length === 0 ||
//                     !odo ||
//                     !fuel
//                   }
//                   onClick={receive}
//                 >
//                   Receive vehicle
//                 </button>
//               </div>
//             </Card>
//           </div>
//         )}

//         {/* Returned rental */}
//         {job.status === "RENTAL_RETURNED" && (
//           <div className="space-y-4">
//             {ri && (
//               <div className="rounded-2xl border border-orange-100 border-l-4 border-l-[#F47B20] bg-[#FFFAF6] p-4">
//                 <div className="mb-4 flex items-center gap-2">
//                   <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100">
//                     📋
//                   </span>
//                   <div>
//                     <p className="text-sm font-bold text-[#142B49]">
//                       Return inspection summary
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       Rental charges and deposit details
//                     </p>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//                   <div className="rounded-xl border border-orange-50 bg-white p-3">
//                     <p className="text-xs text-gray-500">Extra km</p>
//                     <p className="mt-1 text-sm font-bold text-[#142B49]">
//                       {formatPaise(ri.extraKmPaise)}
//                     </p>
//                   </div>

//                   <div className="rounded-xl border border-orange-50 bg-white p-3">
//                     <p className="text-xs text-gray-500">Late charges</p>
//                     <p className="mt-1 text-sm font-bold text-[#142B49]">
//                       {formatPaise(ri.latePaise)}
//                     </p>
//                   </div>

//                   <div className="rounded-xl border border-orange-50 bg-white p-3">
//                     <p className="text-xs text-gray-500">Damage</p>
//                     <p className="mt-1 text-sm font-bold text-[#142B49]">
//                       {formatPaise(ri.damagePaise)}
//                     </p>
//                   </div>

//                   {dep?.refundPaise !== undefined && (
//                     <div className="rounded-xl border border-green-100 bg-green-50 p-3">
//                       <p className="text-xs text-green-700">
//                         Deposit to return
//                       </p>
//                       <p className="mt-1 text-sm font-bold text-green-800">
//                         {formatPaise(dep.refundPaise)}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             <PaymentPanel
//               order={job}
//               busy={busy}
//               onCollect={(stage, method) =>
//                 run("COLLECT_PAYMENT", { stage, method })
//               }
//             />
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// export default function RentalsActivePage() {
//   const { jobs } = useRentalJobs();
//   const [summary, setSummary] = useState<ActiveOrder | null>(null);

//   return (
//     <main className="min-h-screen bg-[#FFFAF6] px-3 py-5 pb-28 sm:px-4 sm:py-6">
//       <div className="mx-auto max-w-[1580px] space-y-6">
//         {/* Page heading */}
//         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
//           <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />
//           <div className="absolute right-20 top-0 h-32 w-32 rounded-full bg-orange-400/5 blur-2xl" />

//           <div className="relative flex flex-wrap items-center justify-between gap-4">
//             <div>
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                 <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
//                   JU Rentals
//                 </span>
//               </div>

//               <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
//                 Active Rentals
//               </h1>

//               <div className="mt-2 h-1 w-14 rounded-full bg-[#F47B20]" />

//               <p className="mt-2 text-sm text-blue-100 sm:text-base">
//                 Manage vehicle bookings, handovers and returns.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
//               🚘
//             </div>
//           </div>
//         </section>

//         {/* Information link */}
//         <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F0E5DC] border-l-4 border-l-[#F47B20] bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-5">
//           <div className="flex items-start gap-3">
//             <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//               ℹ️
//             </span>

//             <div>
//               <h2 className="text-sm font-bold text-[#142B49]">
//                 Rental information
//               </h2>
//               <p className="mt-1 max-w-3xl text-sm leading-6 text-gray-500">
//                 Self-drive bookings reserve one of your vehicles automatically.
//                 With-driver rentals arrive as offers and run on the ride screen.
//               </p>
//             </div>
//           </div>

//           <Link
//             href="/captain/ride/incoming"
//             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#F47B20] bg-[#F47B20] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:border-[#D96510] hover:bg-[#D96510] hover:shadow-md"
//           >
//             Open ride offers
//             <span>→</span>
//           </Link>
//         </section>

//         {/* Returned vehicle summary */}
//         {summary && (
//           <Card title="Vehicle returned">
//             <div className="space-y-4">
//               <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
//                 <div className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
//                   <p className="text-xs text-gray-500">Extra km</p>
//                   <p className="mt-1 font-bold text-[#142B49]">
//                     {formatPaise(
//                       summary.rental?.returnInspection?.extraKmPaise
//                     )}
//                   </p>
//                 </div>

//                 <div className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
//                   <p className="text-xs text-gray-500">Late charges</p>
//                   <p className="mt-1 font-bold text-[#142B49]">
//                     {formatPaise(
//                       summary.rental?.returnInspection?.latePaise
//                     )}
//                   </p>
//                 </div>

//                 <div className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
//                   <p className="text-xs text-gray-500">Damage</p>
//                   <p className="mt-1 font-bold text-[#142B49]">
//                     {formatPaise(
//                       summary.rental?.returnInspection?.damagePaise
//                     )}
//                   </p>
//                 </div>

//                 <div className="rounded-xl border border-green-100 bg-green-50 p-3">
//                   <p className="text-xs text-green-700">Deposit refund</p>
//                   <p className="mt-1 font-bold text-green-800">
//                     {formatPaise(summary.deposit?.refundPaise)}
//                   </p>
//                 </div>
//               </div>

//               <p className="text-xs leading-5 text-gray-500">
//                 Late, extra-km and damage charges were sent to the ERP.
//                 The deposit refund is finished there.
//               </p>

//               <button
//                 type="button"
//                 className={`${ui.btn2} w-full`}
//                 onClick={() => setSummary(null)}
//               >
//                 Dismiss
//               </button>
//             </div>
//           </Card>
//         )}

//         {/* Loading */}
//         {jobs === null && (
//           <div className="rounded-2xl border border-[#F0E5DC] bg-white p-10 text-center shadow-sm">
//             <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
//               🚘
//             </div>
//             <p className="text-sm font-semibold text-[#142B49]">
//               Loading your rentals...
//             </p>
//             <p className="mt-1 text-xs text-gray-500">
//               Please wait while we fetch your bookings.
//             </p>
//           </div>
//         )}

//         {/* Empty state */}
//         {jobs?.length === 0 && !summary && (
//           <div className="rounded-3xl border border-dashed border-orange-200 bg-white px-5 py-14 text-center shadow-sm transition-all hover:border-[#F47B20]">
//             <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E3] text-3xl ring-4 ring-orange-50">
//               🚗
//             </div>

//             <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#F47B20]" />

//             <h2 className="text-lg font-bold text-[#142B49]">
//               No active rentals
//             </h2>

//             <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
//               No vehicles are reserved or out right now. New bookings will
//               appear here.
//             </p>
//           </div>
//         )}

//         {/* Rental jobs */}
//         {jobs?.map((j) => (
//           <RentalJob key={j.id} job={j} onReturned={setSummary} />
//         ))}
//       </div>
//     </main>
//   );
// }

























"use client";

import { useState } from "react";
import Link from "next/link";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  useRentalJobs,
  useTripAction,
  type ActiveOrder,
} from "@/hooks/useActiveTrip";
import { VEHICLE_LABEL } from "@/lib/service-vehicle-map";
import {
  Card,
  ErrorBanner,
  PaymentPanel,
  PhotoCapture,
  PinPanel,
  StatusPill,
  ui,
} from "@/components/trip/TripPanels";
import { formatPaise, rupeesToPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";

function RentalJob({
  job,
  onReturned,
}: {
  job: ActiveOrder;
  onReturned: (o: ActiveOrder) => void;
}) {
  const { t } = useLanguage();
  const { run, busy, error, clearError } = useTripAction(job.id);

  const [photos, setPhotos] = useState<string[]>([]);
  const [odo, setOdo] = useState("");
  const [fuel, setFuel] = useState("");
  const [notes, setNotes] = useState("");
  const [damage, setDamage] = useState("");
  const [extHours, setExtHours] = useState("");

  const pkg = job.rental?.package;
  const h = job.rental?.handover;
  const ri = job.rental?.returnInspection;
  const dep = job.deposit;
  const depositHeld = dep?.status === "HELD";
  const pin = !!job.stops[0]?.pinVerified;

  const dueBack = job.rental?.dueBackMs
    ? new Date(job.rental.dueBackMs).toLocaleString("en-IN")
    : "—";

  const handover = async () => {
    const ok = await run("RENTAL_HANDOVER", {
      photoUrls: photos,
      odometerStart: Number(odo),
      fuelStartPercent: Number(fuel),
      notes,
    });

    if (ok) {
      setPhotos([]);
      setOdo("");
      setFuel("");
      setNotes("");
    }
  };

  const receive = async () => {
    const ok = await run("RENTAL_RETURN", {
      photoUrls: photos,
      odometerEnd: Number(odo),
      fuelEndPercent: Number(fuel),
      damagePaise: rupeesToPaise(damage),
      damageNotes: notes,
    });

    if (ok) {
      const snap = await getDoc(doc(db, "orders", job.id));

      if (snap.exists()) {
        onReturned({
          id: snap.id,
          ...(snap.data() as Omit<ActiveOrder, "id">),
        });
      }

      setPhotos([]);
      setOdo("");
      setFuel("");
      setNotes("");
      setDamage("");
    }
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-200 hover:border-orange-200 hover:shadow-md">
      {/* Vehicle heading */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-4 text-white sm:p-5">
        <div className="absolute bottom-0 left-0 h-1 w-28 rounded-r-full bg-[#F47B20]" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/20 text-2xl">
              🚗
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-orange-200">
                {t("rentalsVehicleLabel")}
              </p>
              <h2 className="mt-1 break-words text-base font-bold sm:text-lg">
                {job.assignment?.vehicleReg ?? t("rentalsVehicleFallback")}
              </h2>
              <p className="mt-0.5 text-xs text-blue-100">
                {VEHICLE_LABEL[job.vehicleClass]}
              </p>
            </div>
          </div>

          <StatusPill status={job.status} />
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3">
          <span className="text-sm">👤</span>
          <p className="text-sm font-medium text-blue-50">
            {job.customerName}
          </p>
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-5">
        {/* Package details */}
        {pkg && (
          <div className="rounded-2xl border border-orange-100 border-l-4 border-l-[#F47B20] bg-[#FFFAF6] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D96510]">
                  {t("rentalsPackage")}
                </p>
                <p className="mt-1 text-sm font-bold text-[#142B49]">
                  {pkg.label}
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-lg">
                📦
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-orange-50 bg-white p-3">
                <p className="text-xs text-gray-500">{t("rentalsDuration")}</p>
                <p className="mt-1 text-sm font-bold text-[#142B49]">
                  {pkg.hours} h
                </p>
              </div>

              <div className="rounded-xl border border-orange-50 bg-white p-3">
                <p className="text-xs text-gray-500">
                  {t("rentalsIncludedDistance")}
                </p>
                <p className="mt-1 text-sm font-bold text-[#142B49]">
                  {pkg.includedKm} km
                </p>
              </div>

              <div className="rounded-xl border border-orange-50 bg-white p-3">
                <p className="text-xs text-gray-500">{t("rentalsExtraKm")}</p>
                <p className="mt-1 text-sm font-bold text-[#142B49]">
                  {formatPaise(pkg.extraKmPaise)}/km
                </p>
              </div>

              <div className="rounded-xl border border-orange-50 bg-white p-3">
                <p className="text-xs text-gray-500">
                  {t("rentalsExtraHour")}
                </p>
                <p className="mt-1 text-sm font-bold text-[#142B49]">
                  {formatPaise(pkg.extraHourPaise)}/h
                </p>
              </div>
            </div>
          </div>
        )}

        <ErrorBanner message={error} onClose={clearError} />

        {/* Reserved vehicle */}
        {job.status === "VEHICLE_RESERVED" && (
          <div className="space-y-4">
            <Card title={`1. ${t("rentalsSecurityDeposit")}`}>
              {depositHeld ? (
                <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-lg text-green-700">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm font-bold text-green-800">
                      {t("rentalsDepositReceived")}
                    </p>
                    <p className="mt-0.5 text-xs text-green-700">
                      {t("rentalsDepositAmountReceived")}{" "}
                      {formatPaise(dep?.amountPaise)}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <p className="mb-3 text-sm text-gray-600">
                    {t("rentalsCollectDeposit")}{" "}
                    {formatPaise(dep?.amountPaise)}.
                  </p>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      className={`${ui.btn} flex-1`}
                      disabled={busy !== null}
                      onClick={() =>
                        run("COLLECT_DEPOSIT", { method: "CASH" })
                      }
                    >
                      {t("rentalsCashReceived")}
                    </button>

                    <button
                      type="button"
                      className={`${ui.btn2} flex-1`}
                      disabled={busy !== null}
                      onClick={() =>
                        run("COLLECT_DEPOSIT", {
                          method: "PHONEPE_PERSONAL",
                        })
                      }
                    >
                      {t("rentalsPhonePeReceived")}
                    </button>
                  </div>
                </>
              )}
            </Card>

            {depositHeld && (
              <PinPanel
                title={`2. ${t("rentalsCustomerPin")}`}
                hint={t("rentalsCustomerPinHint")}
                verified={pin}
                busy={busy === "VERIFY_PIN"}
                onVerify={(p) => run("VERIFY_PIN", { pin: p })}
              />
            )}

            {depositHeld && pin && (
              <Card title={`3. ${t("rentalsVehicleHandover")}`}>
                <div className="space-y-4">
                  <PhotoCapture
                    label={t("rentalsHandoverPhotos")}
                    folder={`rent-${job.id}-out`}
                    urls={photos}
                    onChange={setPhotos}
                    min={4}
                    max={10}
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      className={ui.field}
                      inputMode="numeric"
                      placeholder={t("rentalsOdometerPlaceholder")}
                      value={odo}
                      onChange={(e) =>
                        setOdo(e.target.value.replace(/\D/g, ""))
                      }
                    />

                    <input
                      className={ui.field}
                      inputMode="numeric"
                      placeholder={t("rentalsFuelPlaceholder")}
                      value={fuel}
                      onChange={(e) =>
                        setFuel(e.target.value.replace(/\D/g, ""))
                      }
                    />
                  </div>

                  <textarea
                    className={ui.field}
                    rows={2}
                    placeholder={t("rentalsScratchesNotesPlaceholder")}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />

                  <button
                    type="button"
                    className={`${ui.btn} w-full`}
                    disabled={
                      busy !== null ||
                      photos.length < 4 ||
                      !odo ||
                      !fuel
                    }
                    onClick={handover}
                  >
                    {t("rentalsHandOverVehicle")}
                  </button>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Active rental */}
        {job.status === "RENTAL_ACTIVE" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-orange-100 border-l-4 border-l-[#F47B20] bg-[#FFFAF6] p-4">
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100">
                  🕒
                </span>
                <div>
                  <p className="text-sm font-bold text-[#142B49]">
                    {t("rentalsInformation")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t("rentalsCurrentBookingDetails")}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-orange-50 bg-white p-3">
                  <dt className="text-xs text-gray-500">
                    {t("rentalsDueBack")}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#142B49]">
                    {dueBack}
                  </dd>
                </div>

                <div className="rounded-xl border border-orange-50 bg-white p-3">
                  <dt className="text-xs text-gray-500">
                    {t("rentalsStartingOdometer")}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#142B49]">
                    {h?.odometerStart} km
                  </dd>
                </div>

                <div className="rounded-xl border border-orange-50 bg-white p-3">
                  <dt className="text-xs text-gray-500">
                    {t("rentalsStartingFuel")}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#142B49]">
                    {h?.fuelStartPercent}%
                  </dd>
                </div>
              </dl>
            </div>

            <Card title={t("rentalsExtendRental")}>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  className={ui.field}
                  inputMode="numeric"
                  placeholder={t("rentalsExtraHoursPlaceholder")}
                  value={extHours}
                  onChange={(e) =>
                    setExtHours(e.target.value.replace(/\D/g, ""))
                  }
                />

                <button
                  type="button"
                  className={`${ui.btn} shrink-0`}
                  disabled={
                    busy !== null ||
                    !extHours ||
                    Number(extHours) < 1 ||
                    Number(extHours) > 72
                  }
                  onClick={async () => {
                    if (
                      await run("EXTEND_RENTAL", {
                        hours: Number(extHours),
                      })
                    ) {
                      setExtHours("");
                    }
                  }}
                >
                  {t("rentalsExtend")}
                </button>
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                {t("rentalsExtraHoursRate")} (
                {pkg ? formatPaise(pkg.extraHourPaise) : "-"}/h).
              </p>
            </Card>

            <Card title={t("rentalsReturnInspection")}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    className={ui.field}
                    inputMode="numeric"
                    placeholder={t("rentalsOdometerPlaceholder")}
                    value={odo}
                    onChange={(e) =>
                      setOdo(e.target.value.replace(/\D/g, ""))
                    }
                  />

                  <input
                    className={ui.field}
                    inputMode="numeric"
                    placeholder={t("rentalsFuelPlaceholder")}
                    value={fuel}
                    onChange={(e) =>
                      setFuel(e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>

                <input
                  className={ui.field}
                  inputMode="decimal"
                  placeholder={t("rentalsDamageChargePlaceholder")}
                  value={damage}
                  onChange={(e) => setDamage(e.target.value)}
                />

                <textarea
                  className={ui.field}
                  rows={2}
                  placeholder={t("rentalsDamageNotesPlaceholder")}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />

                <PhotoCapture
                  label={t("rentalsReturnPhotos")}
                  folder={`rent-${job.id}-back`}
                  urls={photos}
                  onChange={setPhotos}
                />

                <p className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3 text-xs leading-5 text-gray-500">
                  {t("rentalsExtraChargesNote")}
                </p>

                <button
                  type="button"
                  className={`${ui.btn} w-full`}
                  disabled={
                    busy !== null ||
                    photos.length === 0 ||
                    !odo ||
                    !fuel
                  }
                  onClick={receive}
                >
                  {t("rentalsReceiveVehicle")}
                </button>
              </div>
            </Card>
          </div>
        )}

        {/* Returned rental */}
        {job.status === "RENTAL_RETURNED" && (
          <div className="space-y-4">
            {ri && (
              <div className="rounded-2xl border border-orange-100 border-l-4 border-l-[#F47B20] bg-[#FFFAF6] p-4">
                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100">
                    📋
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#142B49]">
                      {t("rentalsReturnInspectionSummary")}
                    </p>
                    <p className="text-xs text-gray-500">
                      {t("rentalsChargesDepositDetails")}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-orange-50 bg-white p-3">
                    <p className="text-xs text-gray-500">
                      {t("rentalsExtraKm")}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#142B49]">
                      {formatPaise(ri.extraKmPaise)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-orange-50 bg-white p-3">
                    <p className="text-xs text-gray-500">
                      {t("rentalsLateCharges")}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#142B49]">
                      {formatPaise(ri.latePaise)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-orange-50 bg-white p-3">
                    <p className="text-xs text-gray-500">
                      {t("rentalsDamage")}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#142B49]">
                      {formatPaise(ri.damagePaise)}
                    </p>
                  </div>

                  {dep?.refundPaise !== undefined && (
                    <div className="rounded-xl border border-green-100 bg-green-50 p-3">
                      <p className="text-xs text-green-700">
                        {t("rentalsDepositToReturn")}
                      </p>
                      <p className="mt-1 text-sm font-bold text-green-800">
                        {formatPaise(dep.refundPaise)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <PaymentPanel
              order={job}
              busy={busy}
              onCollect={(stage, method) =>
                run("COLLECT_PAYMENT", { stage, method })
              }
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default function RentalsActivePage() {
  const { t } = useLanguage();
  const { jobs } = useRentalJobs();
  const [summary, setSummary] = useState<ActiveOrder | null>(null);

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-3 py-5 pb-28 sm:px-4 sm:py-6">
      <div className="mx-auto max-w-[1580px] space-y-6">
        {/* Page heading */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
          <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />
          <div className="absolute right-20 top-0 h-32 w-32 rounded-full bg-orange-400/5 blur-2xl" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                  JU {t("rentalsServiceName")}
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t("rentalsActiveRentals")}
              </h1>

              <div className="mt-2 h-1 w-14 rounded-full bg-[#F47B20]" />

              <p className="mt-2 text-sm text-blue-100 sm:text-base">
                {t("rentalsPageDescription")}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
              🚘
            </div>
          </div>
        </section>

        {/* Information link */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F0E5DC] border-l-4 border-l-[#F47B20] bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
              ℹ️
            </span>

            <div>
              <h2 className="text-sm font-bold text-[#142B49]">
                {t("rentalsInformation")}
              </h2>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-gray-500">
                {t("rentalsInformationDescription")}
              </p>
            </div>
          </div>

          <Link
            href="/captain/ride/incoming"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#F47B20] bg-[#F47B20] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:border-[#D96510] hover:bg-[#D96510] hover:shadow-md"
          >
            {t("rentalsOpenRideOffers")}
            <span>→</span>
          </Link>
        </section>

        {/* Returned vehicle summary */}
        {summary && (
          <Card title={t("rentalsVehicleReturned")}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
                  <p className="text-xs text-gray-500">
                    {t("rentalsExtraKm")}
                  </p>
                  <p className="mt-1 font-bold text-[#142B49]">
                    {formatPaise(
                      summary.rental?.returnInspection?.extraKmPaise
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
                  <p className="text-xs text-gray-500">
                    {t("rentalsLateCharges")}
                  </p>
                  <p className="mt-1 font-bold text-[#142B49]">
                    {formatPaise(
                      summary.rental?.returnInspection?.latePaise
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
                  <p className="text-xs text-gray-500">
                    {t("rentalsDamage")}
                  </p>
                  <p className="mt-1 font-bold text-[#142B49]">
                    {formatPaise(
                      summary.rental?.returnInspection?.damagePaise
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-green-100 bg-green-50 p-3">
                  <p className="text-xs text-green-700">
                    {t("rentalsDepositRefund")}
                  </p>
                  <p className="mt-1 font-bold text-green-800">
                    {formatPaise(summary.deposit?.refundPaise)}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-5 text-gray-500">
                {t("rentalsSettlementNote")}
              </p>

              <button
                type="button"
                className={`${ui.btn2} w-full`}
                onClick={() => setSummary(null)}
              >
                {t("rentalsDismiss")}
              </button>
            </div>
          </Card>
        )}

        {/* Loading */}
        {jobs === null && (
          <div className="rounded-2xl border border-[#F0E5DC] bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
              🚘
            </div>
            <p className="text-sm font-semibold text-[#142B49]">
              {t("rentalsLoading")}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {t("rentalsLoadingDescription")}
            </p>
          </div>
        )}

        {/* Empty state */}
        {jobs?.length === 0 && !summary && (
          <div className="rounded-3xl border border-dashed border-orange-200 bg-white px-5 py-14 text-center shadow-sm transition-all hover:border-[#F47B20]">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E3] text-3xl ring-4 ring-orange-50">
              🚗
            </div>

            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#F47B20]" />

            <h2 className="text-lg font-bold text-[#142B49]">
              {t("rentalsNoActiveRentals")}
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              {t("rentalsNoActiveRentalsDescription")}
            </p>
          </div>
        )}

        {/* Rental jobs */}
        {jobs?.map((j) => (
          <RentalJob key={j.id} job={j} onReturned={setSummary} />
        ))}
      </div>
    </main>
  );
}
