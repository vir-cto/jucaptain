
// // "use client";
// // /* eslint-disable @next/next/no-img-element */
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import Link from "next/link";
// // import { useEffect, useRef, useState, type ReactNode } from "react";
// // import { httpsCallable } from "firebase/functions";
// // import { functions } from "@/lib/firebase";
// // import { uploadCaptainFile } from "@/components/registration/DocumentsStep";
// // import {
// //   TERMINAL,
// //   errMsg,
// //   type ActiveOrder,
// //   type FareSnapshot,
// //   type RunFn,
// //   type TripStop,
// // } from "@/hooks/useActiveTrip";
// // import type { NavTarget } from "@/store/activeTripStore";
// // import DeliveryStepper, { stopWord } from "@/components/trip/DeliveryStepper";
// // import ExternalNavButton, { modeForVehicle } from "@/components/map/ExternalNavButton";
// // import { fareLines, formatPaise, rupeesToPaise } from "@/utils/currency";
// // import SosButton from "@/components/safety/SosButton";
// // import BatchRouteBar from "@/components/trip/BatchRouteBar";
// // import type { StopType } from "@/lib/service-vehicle-map";

// // export const ui = {
// //   btn: "w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3 text-sm font-extrabold text-white shadow-[0_5px_14px_rgba(244,123,32,0.18)] transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40",
// //   btn2: "w-full rounded-xl border border-[#E9D7C7] bg-white py-3 text-sm font-bold text-[#142B49] transition-colors hover:border-[#F47B20] hover:bg-[#FFF7F0] disabled:cursor-not-allowed disabled:opacity-40",
// //   field: "w-full min-w-0 rounded-xl border border-[#E9E2DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#A49A91] focus:border-[#F47B20] focus:ring-4 focus:ring-[#F47B20]/10",
// // };

// // export interface BodyProps {
// //   order: ActiveOrder;
// //   run: RunFn;
// //   busy: string | null;
// //   error: string | null;
// //   clearError: () => void;
// //   target: NavTarget | null;
// // }

// // export function Card({
// //   title,
// //   children,
// // }: {
// //   title?: string;
// //   children: ReactNode;
// // }) {
// //   return (
// //     <section className="min-w-0 space-y-4 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.045)] sm:rounded-3xl sm:p-5">
// //       {title && (
// //         <div className="flex items-center gap-3 border-b border-[#F0E5DC] pb-3">
// //           <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
// //           <h2 className="text-sm font-extrabold text-[#142B49] sm:text-base">
// //             {title}
// //           </h2>
// //         </div>
// //       )}
// //       {children}
// //     </section>
// //   );
// // }

// // export function ErrorBanner({
// //   message,
// //   onClose,
// // }: {
// //   message: string | null;
// //   onClose?: () => void;
// // }) {
// //   if (!message) return null;

// //   return (
// //     <div className="flex items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">
// //       <div className="flex min-w-0 items-start gap-2">
// //         <span className="shrink-0">⚠️</span>
// //         <span className="break-words">{message}</span>
// //       </div>
// //       {onClose && (
// //         <button
// //           type="button"
// //           onClick={onClose}
// //           className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold underline underline-offset-2"
// //         >
// //           Dismiss
// //         </button>
// //       )}
// //     </div>
// //   );
// // }

// // const STATUS_LABEL: Record<string, string> = {
// //   SCHEDULED: "Scheduled",
// //   SEARCHING_CAPTAIN: "Searching",
// //   ASSIGNED: "Head to pickup",
// //   AT_STOP: "At stop",
// //   IN_TRANSIT: "In transit",
// //   AWAITING_PAYMENT: "Collect payment",
// //   RETURNING_TO_STORE: "Returning to store",
// //   RETURNED_TO_STORE: "Returned to store",
// //   VEHICLE_RESERVED: "Vehicle reserved",
// //   RENTAL_ACTIVE: "Rental active",
// //   RENTAL_RETURNED: "Vehicle returned",
// //   COMPLETED: "Completed",
// //   CANCELLED: "Cancelled",
// //   NO_CAPTAIN_FOUND: "No captain",
// // };

// // export const StatusPill = ({ status }: { status: string }) => {
// //   const isComplete = ["COMPLETED", "RETURNED_TO_STORE", "RENTAL_RETURNED"].includes(status);
// //   const isCancelled = status === "CANCELLED";

// //   return (
// //     <span
// //       className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold ${
// //         isComplete
// //           ? "border-emerald-200 bg-emerald-50 text-emerald-700"
// //           : isCancelled
// //             ? "border-red-200 bg-red-50 text-red-700"
// //             : "border-[#F4D4BB] bg-[#FFF3E9] text-[#C65B13]"
// //       }`}
// //     >
// //       <span className="h-1.5 w-1.5 rounded-full bg-current" />
// //       {STATUS_LABEL[status] ?? status}
// //     </span>
// //   );
// // };

// // export function FareBreakdown({ snapshot }: { snapshot: FareSnapshot }) {
// //   const { t } = useLanguage();
// //   return (
// //     <Card title="Fare breakdown">
// //       <p className="text-[10px] font-bold uppercase tracking-wider text-[#A18A77]">
// //         Fare set by the ERP
// //       </p>
// //       <dl className="space-y-3 text-sm">
// //         {fareLines(snapshot,t).map((l) => (
// //           <div
// //             key={l.label}
// //             className={`flex items-start justify-between gap-3 ${
// //               l.kind === "total"
// //                 ? "mt-2 border-t border-[#E9E2DC] pt-3 font-extrabold text-[#142B49]"
// //                 : l.kind === "note"
// //                   ? "text-xs text-[#888078]"
// //                   : "text-[#5F554D]"
// //             }`}
// //           >
// //             <dt>{l.label}</dt>
// //             <dd className="shrink-0 text-right">{l.value}</dd>
// //           </div>
// //         ))}
// //       </dl>
// //     </Card>
// //   );
// // }

// // function useNowTick(on: boolean) {
// //   const [now, setNow] = useState(() => Date.now());

// //   useEffect(() => {
// //     if (!on) return;
// //     const t = setInterval(() => setNow(Date.now()), 1000);
// //     return () => clearInterval(t);
// //   }, [on]);

// //   return now;
// // }

// // /** Display only. The server prices waiting time from the ERP snapshot. */
// // export function WaitingMeter({
// //   stop,
// //   snapshot,
// // }: {
// //   stop: TripStop;
// //   snapshot: FareSnapshot;
// // }) {
// //   const now = useNowTick(!!stop.arrivedAtMs);

// //   if (!stop.arrivedAtMs) return null;

// //   const secs = Math.max(0, Math.floor((now - stop.arrivedAtMs) / 1000));
// //   const freeLeft = Math.max(0, snapshot.waitFreeMinutes * 60 - secs);
// //   const mm = String(Math.floor(freeLeft / 60)).padStart(2, "0");
// //   const ss = String(freeLeft % 60).padStart(2, "0");

// //   return (
// //     <div
// //       className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
// //         freeLeft > 0
// //           ? "border-[#F3D9C4] bg-[#FFF7F0] text-[#81512D]"
// //           : "border-amber-200 bg-amber-50 text-amber-800"
// //       }`}
// //     >
// //       <span className="text-lg">⏱️</span>
// //       <div>
// //         {freeLeft > 0 ? (
// //           <>
// //             <p className="font-bold">Free waiting time</p>
// //             <p className="mt-1">
// //               Remaining:{" "}
// //               <b className="text-lg tabular-nums text-[#142B49]">
// //                 {mm}:{ss}
// //               </b>
// //             </p>
// //           </>
// //         ) : (
// //           <>
// //             <p className="font-bold">Free waiting time is over</p>
// //             <p className="mt-1">
// //               Waiting is now charged at{" "}
// //               <b>{formatPaise(snapshot.waitPerMinutePaise)}/min.</b>
// //             </p>
// //           </>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export function SlideToConfirm({
// //   label,
// //   disabled,
// //   onConfirm,
// // }: {
// //   label: string;
// //   disabled?: boolean;
// //   onConfirm: () => void;
// // }) {
// //   const [v, setV] = useState(0);
// //   const fired = useRef(false);

// //   return (
// //     <div
// //       className={`relative select-none overflow-hidden rounded-2xl border border-[#D96510] bg-gradient-to-r from-[#F47B20] to-[#D96510] text-center text-white shadow-[0_5px_14px_rgba(244,123,32,0.20)] ${
// //         disabled ? "opacity-40" : ""
// //       }`}
// //     >
// //       <div className="pointer-events-none py-4 text-sm font-extrabold">
// //         ⇢ &nbsp; Slide to {label}
// //       </div>
// //       <input
// //         type="range"
// //         min={0}
// //         max={100}
// //         value={v}
// //         disabled={disabled}
// //         aria-label={label}
// //         className="absolute inset-0 h-full w-full cursor-pointer opacity-40"
// //         onChange={(e) => {
// //           const n = Number(e.target.value);
// //           if (n >= 98 && !fired.current) {
// //             fired.current = true;
// //             setV(0);
// //             onConfirm();
// //           } else if (!fired.current) {
// //             setV(n);
// //           }
// //         }}
// //         onPointerUp={() => {
// //           setV(0);
// //           fired.current = false;
// //         }}
// //         onKeyUp={() => {
// //           fired.current = false;
// //         }}
// //       />
// //     </div>
// //   );
// // }

// // export function PinPanel({
// //   title,
// //   hint,
// //   verified,
// //   busy,
// //   onVerify,
// // }: {
// //   title: string;
// //   hint?: string;
// //   verified: boolean;
// //   busy: boolean;
// //   onVerify: (pin: string) => Promise<boolean>;
// // }) {
// //   const [pin, setPin] = useState("");

// //   if (verified) {
// //     return (
// //       <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
// //         <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
// //           ✓
// //         </span>
// //         {title} verified
// //       </div>
// //     );
// //   }

// //   return (
// //     <Card title={title}>
// //       {hint && <p className="text-xs leading-5 text-[#888078]">{hint}</p>}
// //       <div className="flex flex-col gap-2 sm:flex-row">
// //         <input
// //           className={`${ui.field} tracking-[0.3em]`}
// //           inputMode="numeric"
// //           maxLength={6}
// //           placeholder="Enter PIN"
// //           value={pin}
// //           onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
// //         />
// //         <button
// //           type="button"
// //           disabled={busy || pin.length < 4}
// //           className="rounded-xl bg-[#142B49] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#193653] disabled:opacity-40 sm:w-auto"
// //           onClick={async () => {
// //             if (await onVerify(pin)) setPin("");
// //           }}
// //         >
// //           {busy ? "Verifying..." : "Verify"}
// //         </button>
// //       </div>
// //     </Card>
// //   );
// // }

// // async function shrink(file: File, maxSide = 1600): Promise<File> {
// //   if (!file.type.startsWith("image/") || typeof createImageBitmap !== "function") return file;

// //   try {
// //     const bmp = await createImageBitmap(file);
// //     const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
// //     const c = document.createElement("canvas");
// //     c.width = Math.round(bmp.width * k);
// //     c.height = Math.round(bmp.height * k);
// //     c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
// //     const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.82));
// //     return blob ? new File([blob], "photo.jpg", { type: "image/jpeg" }) : file;
// //   } catch {
// //     return file;
// //   }
// // }

// // export function PhotoCapture({
// //   label,
// //   folder,
// //   urls,
// //   onChange,
// //   min = 1,
// //   max = 8,
// // }: {
// //   label: string;
// //   folder: string;
// //   urls: string[];
// //   onChange: (u: string[]) => void;
// //   min?: number;
// //   max?: number;
// // }) {
// //   const [busy, setBusy] = useState(false);
// //   const [err, setErr] = useState<string | null>(null);

// //   const add = async (files: FileList | null) => {
// //     if (!files?.length) return;

// //     setBusy(true);
// //     setErr(null);

// //     try {
// //       const next = [...urls];

// //       for (const f of Array.from(files)) {
// //         if (next.length >= max) break;
// //         next.push(
// //           await uploadCaptainFile(
// //             await shrink(f),
// //             `${folder}-${next.length}-${Math.random().toString(36).slice(2, 6)}`
// //           )
// //         );
// //       }

// //       onChange(next);
// //     } catch (e) {
// //       setErr(e instanceof Error ? e.message : "Upload failed");
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   return (
// //     <Card title={label}>
// //       <div className="flex flex-wrap gap-3">
// //         {urls.map((u, i) => (
// //           <div
// //             key={u}
// //             className="group relative overflow-hidden rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-1"
// //           >
// //             <img
// //               src={u}
// //               alt={`${label} ${i + 1}`}
// //               className="h-20 w-20 rounded-lg object-cover"
// //             />
// //             <button
// //               type="button"
// //               aria-label="Remove photo"
// //               onClick={() => onChange(urls.filter((x) => x !== u))}
// //               className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white shadow"
// //             >
// //               ×
// //             </button>
// //           </div>
// //         ))}

// //         {urls.length < max && (
// //           <label className="flex h-[88px] w-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#E8CBB5] bg-[#FFFAF6] text-xs font-extrabold text-[#A95616] transition hover:border-[#F47B20] hover:bg-[#FFF2E7]">
// //             <span className="text-xl">{busy ? "…" : "+"}</span>
// //             {busy ? "Uploading" : "Add photo"}
// //             <input
// //               type="file"
// //               accept="image/*"
// //               capture="environment"
// //               multiple
// //               className="hidden"
// //               disabled={busy}
// //               onChange={(e) => {
// //                 void add(e.target.files);
// //                 e.target.value = "";
// //               }}
// //             />
// //           </label>
// //         )}
// //       </div>

// //       {min > 0 && (
// //         <p className="text-xs text-[#888078]">
// //           {urls.length}/{min} required
// //         </p>
// //       )}
// //       {err && <p className="text-xs text-red-600">{err}</p>}
// //     </Card>
// //   );
// // }

// // export function SignaturePad({
// //   folder,
// //   url,
// //   onChange,
// // }: {
// //   folder: string;
// //   url: string;
// //   onChange: (u: string) => void;
// // }) {
// //   const ref = useRef<HTMLCanvasElement>(null);
// //   const drawing = useRef(false);
// //   const [dirty, setDirty] = useState(false);
// //   const [busy, setBusy] = useState(false);
// //   const [err, setErr] = useState<string | null>(null);

// //   const paintWhite = () => {
// //     const c = ref.current;
// //     if (!c) return;
// //     const g = c.getContext("2d")!;
// //     g.fillStyle = "#fff";
// //     g.fillRect(0, 0, c.width, c.height);
// //   };

// //   useEffect(paintWhite, [url]);

// //   const pt = (e: React.PointerEvent<HTMLCanvasElement>) => {
// //     const c = ref.current!;
// //     const r = c.getBoundingClientRect();
// //     return {
// //       x: (e.clientX - r.left) * (c.width / r.width),
// //       y: (e.clientY - r.top) * (c.height / r.height),
// //     };
// //   };

// //   const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
// //     drawing.current = true;
// //     e.currentTarget.setPointerCapture(e.pointerId);
// //     const g = ref.current!.getContext("2d")!;
// //     const p = pt(e);
// //     g.beginPath();
// //     g.moveTo(p.x, p.y);
// //   };

// //   const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
// //     if (!drawing.current) return;
// //     const g = ref.current!.getContext("2d")!;
// //     const p = pt(e);
// //     g.lineWidth = 3;
// //     g.lineCap = "round";
// //     g.strokeStyle = "#142B49";
// //     g.lineTo(p.x, p.y);
// //     g.stroke();
// //     setDirty(true);
// //   };

// //   const clear = () => {
// //     paintWhite();
// //     setDirty(false);
// //     onChange("");
// //   };

// //   const save = () => {
// //     setBusy(true);
// //     setErr(null);

// //     ref.current!.toBlob(async (blob) => {
// //       try {
// //         if (!blob) throw new Error("Could not read the signature");
// //         onChange(
// //           await uploadCaptainFile(
// //             new File([blob], "signature.png", { type: "image/png" }),
// //             `${folder}-sig`
// //           )
// //         );
// //       } catch (e) {
// //         setErr(e instanceof Error ? e.message : "Upload failed");
// //       } finally {
// //         setBusy(false);
// //       }
// //     }, "image/png");
// //   };

// //   return (
// //     <Card title="Receiver's signature">
// //       {url ? (
// //         <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
// //           <span className="flex items-center gap-2">
// //             <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
// //               ✓
// //             </span>
// //             Signature saved
// //           </span>
// //           <button
// //             type="button"
// //             className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-800"
// //             onClick={clear}
// //           >
// //             Redo
// //           </button>
// //         </div>
// //       ) : (
// //         <>
// //           <p className="text-xs text-[#888078]">
// //             Ask the receiver to sign in the box below.
// //           </p>
// //           <canvas
// //             ref={ref}
// //             width={600}
// //             height={240}
// //             className="h-40 w-full touch-none rounded-xl border border-[#E9E2DC] bg-white"
// //             onPointerDown={down}
// //             onPointerMove={move}
// //             onPointerUp={() => {
// //               drawing.current = false;
// //             }}
// //             onPointerLeave={() => {
// //               drawing.current = false;
// //             }}
// //           />
// //           <div className="flex gap-2">
// //             <button type="button" className={ui.btn2} onClick={clear}>
// //               Clear
// //             </button>
// //             <button
// //               type="button"
// //               className={ui.btn}
// //               disabled={!dirty || busy}
// //               onClick={save}
// //             >
// //               {busy ? "Saving..." : "Save signature"}
// //             </button>
// //           </div>
// //         </>
// //       )}
// //       {err && <p className="text-xs text-red-600">{err}</p>}
// //     </Card>
// //   );
// // }

// // /** Mirrors the server rule in tripLifecycle COLLECT_PAYMENT. The server still has the last word. */
// // export function isStageDue(o: ActiveOrder, key: string): boolean {
// //   if (key === "PICKUP") return o.stops[0]?.status !== "PENDING";
// //   const s = o.stops[o.currentStopIndex];
// //   return (
// //     o.status === "AWAITING_PAYMENT" ||
// //     o.status === "RENTAL_RETURNED" ||
// //     (s?.type === "DROP" && s.status === "ARRIVED")
// //   );
// // }

// // const STAGE_LABEL: Record<string, string> = {
// //   PICKUP: "At pickup (50%)",
// //   DROP: "At handover (50%)",
// //   FINAL: "Trip payment",
// // };

// // export function PaymentPanel({
// //   order,
// //   busy,
// //   onCollect,
// // }: {
// //   order: ActiveOrder;
// //   busy: string | null;
// //   onCollect: (stage: string, method: "CASH" | "PHONEPE_PERSONAL") => void;
// // }) {
// //   const stages = Object.entries(order.payment.stages);

// //   return (
// //     <Card title="Payment">
// //       <ul className="space-y-4">
// //         {stages.map(([key, st]) => {
// //           const online = st.method === "CASHFREE";

// //           return (
// //             <li
// //               key={key}
// //               className="space-y-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-4"
// //             >
// //               <div className="flex flex-wrap items-center justify-between gap-2">
// //                 <span className="text-sm font-extrabold text-[#142B49]">
// //                   {STAGE_LABEL[key] ?? key}
// //                 </span>
// //                 <span className="text-sm font-black tabular-nums text-[#142B49]">
// //                   {formatPaise(st.amountPaise)}
// //                 </span>
// //               </div>

// //               {st.status === "PAID" && (
// //                 <p className="text-xs font-bold text-emerald-700">
// //                   ✓ Paid online
// //                 </p>
// //               )}

// //               {st.status === "COLLECTED" && (
// //                 <p className="text-xs font-bold text-emerald-700">
// //                   ✓ Collected ({st.method === "CASH" ? "cash" : "PhonePe"})
// //                 </p>
// //               )}

// //               {st.status === "PENDING" && online && (
// //                 <p className="text-xs text-[#888078]">
// //                   Waiting for the customer's online payment...
// //                 </p>
// //               )}

// //               {st.status === "PENDING" && !online && !isStageDue(order, key) && (
// //                 <p className="text-xs text-[#888078]">Not due yet.</p>
// //               )}

// //               {st.status === "PENDING" && !online && isStageDue(order, key) && (
// //                 <div className="flex flex-col gap-2 sm:flex-row">
// //                   <button
// //                     type="button"
// //                     disabled={busy !== null}
// //                     className={ui.btn}
// //                     onClick={() => onCollect(key, "CASH")}
// //                   >
// //                     Cash received
// //                   </button>
// //                   <button
// //                     type="button"
// //                     disabled={busy !== null}
// //                     className={ui.btn2}
// //                     onClick={() => onCollect(key, "PHONEPE_PERSONAL")}
// //                   >
// //                     PhonePe received
// //                   </button>
// //                 </div>
// //               )}
// //             </li>
// //           );
// //         })}
// //       </ul>

// //       {order.payment.method !== "CASHFREE" && (
// //         <p className="rounded-xl bg-[#FFFAF6] p-3 text-xs leading-5 text-[#777777]">
// //           Cash and personal PhonePe are held by you. The platform fee, GST and
// //           commission are added to your dues in the weekly settlement.
// //         </p>
// //       )}
// //     </Card>
// //   );
// // }

// // export function ExtrasPanel({
// //   order,
// //   busy,
// //   onSave,
// // }: {
// //   order: ActiveOrder;
// //   busy: boolean;
// //   onSave: (p: { tollPaise: number; parkingPaise: number; receiptUrl?: string }) => void;
// // }) {
// //   const ex = order.extras;
// //   const [toll, setToll] = useState(ex?.tollPaise ? String(ex.tollPaise / 100) : "");
// //   const [parking, setParking] = useState(ex?.parkingPaise ? String(ex.parkingPaise / 100) : "");
// //   const [receipt, setReceipt] = useState<string[]>(ex?.receiptUrl ? [ex.receiptUrl] : []);

// //   return (
// //     <Card title="Toll & parking">
// //       {ex && ex.waitingMinutes > 0 && (
// //         <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#77716B]">
// //           Waiting so far: {ex.waitingMinutes} min · {formatPaise(ex.waitingPaise)}
// //           {" "}(priced by the ERP)
// //         </div>
// //       )}

// //       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //         <label className="space-y-1.5">
// //           <span className="text-xs font-bold text-[#526174]">Toll amount</span>
// //           <input
// //             className={ui.field}
// //             inputMode="decimal"
// //             placeholder="Toll ₹"
// //             value={toll}
// //             onChange={(e) => setToll(e.target.value)}
// //           />
// //         </label>
// //         <label className="space-y-1.5">
// //           <span className="text-xs font-bold text-[#526174]">Parking amount</span>
// //           <input
// //             className={ui.field}
// //             inputMode="decimal"
// //             placeholder="Parking ₹"
// //             value={parking}
// //             onChange={(e) => setParking(e.target.value)}
// //           />
// //         </label>
// //       </div>

// //       <PhotoCapture
// //         label="Receipt (optional)"
// //         folder={`trip-${order.id}-receipt`}
// //         urls={receipt}
// //         onChange={setReceipt}
// //         min={0}
// //         max={1}
// //       />

// //       <button
// //         type="button"
// //         disabled={busy}
// //         className={ui.btn2}
// //         onClick={() =>
// //           onSave({
// //             tollPaise: rupeesToPaise(toll),
// //             parkingPaise: rupeesToPaise(parking),
// //             receiptUrl: receipt[0],
// //           })
// //         }
// //       >
// //         {busy ? "Saving..." : "Save toll & parking"}
// //       </button>
// //     </Card>
// //   );
// // }

// // const REASONS: Array<[string, string]> = [
// //   ["CUSTOMER_NO_SHOW", "Customer did not show up"],
// //   ["WRONG_ADDRESS", "Wrong address"],
// //   ["VEHICLE_PROBLEM", "Vehicle problem"],
// //   ["PERSONAL_EMERGENCY", "Personal emergency"],
// //   ["OTHER", "Other"],
// // ];

// // export function CancelPanel({
// //   order,
// //   busy,
// //   onCancel,
// // }: {
// //   order: ActiveOrder;
// //   busy: boolean;
// //   onCancel: (reason: string) => Promise<boolean>;
// // }) {
// //   const [open, setOpen] = useState(false);
// //   const [reason, setReason] = useState("");
// //   const arrived = order.stops[0]?.status === "ARRIVED";
// //   const fee = formatPaise(order.fareSnapshot.cancelFeePaise);

// //   if (!open) {
// //     return (
// //       <button
// //         type="button"
// //         className="w-full rounded-xl py-3 text-center text-sm font-bold text-red-600 transition hover:bg-red-50"
// //         onClick={() => setOpen(true)}
// //       >
// //         Cancel this trip
// //       </button>
// //     );
// //   }

// //   return (
// //     <Card title="Cancel trip">
// //       <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-xs leading-5 text-red-700">
// //         Please select the reason for cancelling this trip.
// //       </div>

// //       <select
// //         className={ui.field}
// //         value={reason}
// //         onChange={(e) => setReason(e.target.value)}
// //       >
// //         <option value="">Choose a reason</option>
// //         {REASONS.map(([v, l]) => (
// //           <option key={v} value={v}>
// //             {l}
// //           </option>
// //         ))}
// //       </select>

// //       <div className="rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#777777]">
// //         {reason === "CUSTOMER_NO_SHOW"
// //           ? `After the free wait, the customer is charged a ${fee} cancel fee and it is credited to you.`
// //           : arrived
// //             ? `Cancelling after you arrived adds a ${fee} fee to your dues. The order goes to another captain.`
// //             : "No fee before you arrive. The order goes to another captain."}
// //       </div>

// //       <div className="flex flex-col gap-2 sm:flex-row">
// //         <button
// //           type="button"
// //           className={ui.btn2}
// //           onClick={() => setOpen(false)}
// //         >
// //           Keep trip
// //         </button>
// //         <button
// //           type="button"
// //           disabled={!reason || busy}
// //           className="w-full rounded-xl bg-red-600 py-3 text-sm font-extrabold text-white transition hover:bg-red-700 disabled:opacity-40"
// //           onClick={async () => {
// //             if (window.confirm("Cancel this trip?")) await onCancel(reason);
// //           }}
// //         >
// //           {busy ? "Cancelling..." : "Confirm cancel"}
// //         </button>
// //       </div>
// //     </Card>
// //   );
// // }

// // /** Header shared by every active-trip screen: title, stepper, and the current target with its navigation button. */
// // export function TripHeader({
// //   title,
// //   order,
// //   target,
// // }: {
// //   title: string;
// //   order: ActiveOrder;
// //   target: NavTarget | null;
// // }) {
// //   const { t: translate } = useLanguage();
// //   const stop = order.stops[order.currentStopIndex];
// //   const t =
// //     target ??
// //     (stop
// //       ? { name: stop.name, address: stop.address, lat: stop.lat, lng: stop.lng }
// //       : null);

// //   return (
// //     <>
// //       <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5">
// //         <div className="min-w-0">
// //           <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
// //             JUONE CAPTAIN
// //           </p>
// //           <h1 className="mt-1 break-words text-lg font-black text-[#142B49] sm:text-xl">
// //             {title}
// //           </h1>
// //         </div>

// //         <div className="flex items-center gap-2">
// //           <SosButton orderId={order.id} />
// //           <StatusPill status={order.status} />
// //         </div>
// //       </div>

// //       {order.batchId && (
// //         <BatchRouteBar batchId={order.batchId} currentOrderId={order.id} />
// //       )}

// //       {order.schedule && (
// //         <p className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#6F6258]">
// //           <b className="text-[#142B49]">Scheduled pickup:</b>{" "}
// //           {new Date(order.schedule.pickupAtMs).toLocaleString("en-IN")}
// //         </p>
// //       )}

// //       {order.outstation && (
// //         <Card title="Outstation trip">
// //           <p className="text-sm leading-6 text-[#526174]">
// //             To{" "}
// //             <b className="text-[#142B49]">{order.outstation.destinationName}</b>
// //             {" "}· {order.outstation.days} day
// //             {order.outstation.days > 1 ? "s" : ""}
// //             {order.outstation.roundTrip ? " · round trip" : " · one way"}
// //           </p>
// //           {order.outstation.returnAtMs && (
// //             <p className="text-xs text-[#888078]">
// //               Return: {new Date(order.outstation.returnAtMs).toLocaleString("en-IN")}
// //             </p>
// //           )}
// //         </Card>
// //       )}

// //       <DeliveryStepper
// //         stops={order.stops}
// //         currentIndex={order.currentStopIndex}
// //         status={order.status}
// //         service={order.service}
// //         category={order.category}
// //       />

// //       {t && stop && (
// //         <Card>
// //           <div className="flex items-center gap-2">
// //             <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1E5] text-sm">
// //               📍
// //             </span>
// //             <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
// //               Go to {stopWord(order.service, order.category, stop.type, translate)}
// //             </div>
// //           </div>

// //           <div className="text-base font-extrabold text-[#142B49]">
// //             {t.name}
// //           </div>
// //           <div className="text-sm leading-5 text-[#888078]">{t.address}</div>

// //           <ExternalNavButton
// //             lat={t.lat}
// //             lng={t.lng}
// //             mode={modeForVehicle(order.vehicleClass)}
// //             label="Open in Maps"
// //             className="w-full"
// //           />
// //         </Card>
// //       )}
// //     </>
// //   );
// // }

// // export const helperTaskAt = (
// //   o: ActiveOrder,
// //   t: StopType
// // ): "loading" | "unloading" | null =>
// //   o.helpers && t === "PICKUP" && o.helpers.loading
// //     ? "loading"
// //     : o.helpers && t === "DROP" && o.helpers.unloading
// //       ? "unloading"
// //       : null;

// // export function HelperTask({
// //   order,
// //   stop,
// //   done,
// //   onChange,
// // }: {
// //   order: ActiveOrder;
// //   stop: TripStop;
// //   done: boolean;
// //   onChange: (v: boolean) => void;
// // }) {
// //   const task = helperTaskAt(order, stop.type);
// //   if (!task) return null;

// //   return (
// //     <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm font-semibold text-[#142B49] shadow-sm transition hover:border-[#F3C5A4]">
// //       <input
// //         type="checkbox"
// //         checked={done}
// //         onChange={(e) => onChange(e.target.checked)}
// //         className="h-5 w-5 accent-[#F47B20]"
// //       />
// //       <span className="flex-1">
// //         {order.helpers!.count} helper{order.helpers!.count > 1 ? "s" : ""}{" "}
// //         {task === "loading" ? "loaded" : "unloaded"} the goods
// //       </span>
// //     </label>
// //   );
// // }

// // const Stars = ({
// //   value,
// //   disabled,
// //   onPick,
// // }: {
// //   value: number;
// //   disabled: boolean;
// //   onPick: (n: number) => void;
// // }) => (
// //   <div className="flex justify-center gap-2">
// //     {[1, 2, 3, 4, 5].map((n) => (
// //       <button
// //         key={n}
// //         type="button"
// //         disabled={disabled}
// //         aria-label={`${n} star`}
// //         onClick={() => onPick(n)}
// //         className={`text-3xl transition hover:scale-110 disabled:cursor-not-allowed ${
// //           n <= value ? "text-amber-500" : "text-[#D8CEC5]"
// //         }`}
// //       >
// //         ★
// //       </button>
// //     ))}
// //   </div>
// // );

// // export { Stars };

// // export function TripSummary({
// //   order,
// //   onDone,
// // }: {
// //   order: ActiveOrder;
// //   onDone: () => void;
// // }) {
// //   const [stars, setStars] = useState(order.captainRating?.stars ?? 0);
// //   const [saved, setSaved] = useState(!!order.captainRating);
// //   const [busy, setBusy] = useState(false);
// //   const [err, setErr] = useState<string | null>(null);
// //   const st = order.settlement;

// //   const rate = async (n: number) => {
// //     setStars(n);
// //     setBusy(true);
// //     setErr(null);

// //     try {
// //       await httpsCallable(functions, "rateCustomer")({
// //         orderId: order.id,
// //         stars: n,
// //       });
// //       setSaved(true);
// //     } catch (e) {
// //       setErr(errMsg(e));
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const title =
// //     order.status === "COMPLETED"
// //       ? "Trip completed"
// //       : order.status === "CANCELLED"
// //         ? "Trip cancelled"
// //         : order.status === "RETURNED_TO_STORE"
// //           ? "Order returned to store"
// //           : "Trip ended";

// //   return (
// //     <main className="mx-auto w-full max-w-3xl space-y-5 bg-[#FFFAF6] px-3 pb-8 pt-3 sm:px-5">
// //       <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#0C1D34] via-[#142B49] to-[#193653] p-5 text-white shadow-lg sm:p-7">
// //         <div className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //         <div className="flex items-center gap-4">
// //           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-2xl">
// //             {order.status === "COMPLETED" ? "✓" : "🧾"}
// //           </div>
// //           <div>
// //             <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFB77F]">
// //               JUONE CAPTAIN
// //             </p>
// //             <h1 className="mt-1 text-xl font-black sm:text-2xl">{title}</h1>
// //           </div>
// //         </div>
// //       </section>

// //       {order.status === "CANCELLED" && order.cancel?.by === "VENDOR" && (
// //         <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
// //           The store cancelled this order. You are free to take new orders.
// //         </div>
// //       )}

// //       {order.status === "CANCELLED" &&
// //         order.cancel &&
// //         order.cancel.by !== "VENDOR" && (
// //           <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
// //             {order.cancel.feePaise > 0
// //               ? `A cancel fee of ${formatPaise(order.cancel.feePaise)} was ${
// //                   order.cancel.chargedTo === "CUSTOMER"
// //                     ? "charged to the customer and credited to you"
// //                     : "added to your dues"
// //                 }.`
// //               : "No fee was charged."}
// //           </div>
// //         )}

// //       {order.status === "RETURNED_TO_STORE" && (
// //         <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
// //           The customer could not be reached. The company pays the trip fare.
// //         </div>
// //       )}

// //       {st && (
// //         <Card title="Settlement">
// //           <dl className="space-y-3 text-sm">
// //             <div className="flex justify-between gap-3">
// //               <dt className="text-[#777777]">Credited to wallet</dt>
// //               <dd className="font-extrabold text-emerald-700">
// //                 {formatPaise(st.creditPaise)}
// //               </dd>
// //             </div>
// //             <div className="flex justify-between gap-3">
// //               <dt className="text-[#777777]">Added to your dues</dt>
// //               <dd className="font-extrabold text-[#C9560A]">
// //                 {formatPaise(st.duePaise)}
// //               </dd>
// //             </div>
// //             <div className="flex flex-col gap-2 border-t border-[#F0E5DC] pt-3 text-xs text-[#888078] sm:flex-row sm:justify-between">
// //               <dt>Commission · Platform fee · GST</dt>
// //               <dd className="font-semibold tabular-nums">
// //                 {formatPaise(st.commissionPaise)} ·{" "}
// //                 {formatPaise(st.platformFeePaise)} · {formatPaise(st.gstPaise)}
// //               </dd>
// //             </div>
// //           </dl>
// //         </Card>
// //       )}

// //       {order.deposit?.refundPaise !== undefined &&
// //         order.deposit.status === "REFUND_PENDING_ERP" && (
// //           <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4 text-sm text-[#5F554D]">
// //             Security deposit to return to the customer:{" "}
// //             <b className="text-[#142B49]">
// //               {formatPaise(order.deposit.refundPaise)}
// //             </b>
// //           </div>
// //         )}

// //       {order.status === "COMPLETED" && (
// //         <Card title="Rate the customer">
// //           <p className="text-center text-xs text-[#888078]">
// //             How was your experience with the customer?
// //           </p>
// //           <Stars value={stars} disabled={busy || saved} onPick={rate} />
// //           {saved && (
// //             <p className="text-center text-xs font-bold text-emerald-700">
// //               Thanks for rating.
// //             </p>
// //           )}
// //           {busy && (
// //             <p className="text-center text-xs text-[#C9560A]">Saving rating...</p>
// //           )}
// //           {err && <p className="text-xs text-red-600">{err}</p>}
// //         </Card>
// //       )}

// //       <Link
// //         href={`/support?orderId=${order.id}&category=REFUND&returnTo=/captain/ride/incoming`}
// //         className="block rounded-xl border border-[#E9D7C7] bg-white p-3 text-center text-sm font-bold text-[#A95616] transition hover:bg-[#FFF7F0]"
// //       >
// //         Report a problem or request a refund for this trip
// //       </Link>

// //       <button type="button" className={ui.btn} onClick={onDone}>
// //         Done
// //       </button>
// //     </main>
// //   );
// // }

// // /** Loading, no trip, and finished-trip screens. The body only renders for a live order. */
// // export function TripGate({
// //   order,
// //   loading,
// //   home,
// //   onDone,
// //   children,
// // }: {
// //   order: ActiveOrder | null;
// //   loading: boolean;
// //   home: string;
// //   onDone: () => void;
// //   children: (o: ActiveOrder) => ReactNode;
// // }) {
// //   if (loading) {
// //     return (
// //       <main className="flex min-h-[250px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-6 text-center">
// //         <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#F6D5BE] border-t-[#F47B20]" />
// //         <p className="text-sm font-semibold text-[#526174]">Loading trip...</p>
// //       </main>
// //     );
// //   }

// //   if (!order) {
// //     return (
// //       <main className="mx-auto flex min-h-[300px] w-full max-w-3xl flex-col items-center justify-center gap-4 rounded-3xl border border-[#E9E2DC] bg-white p-6 text-center">
// //         <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E5] text-3xl">
// //           🛵
// //         </div>
// //         <div>
// //           <h1 className="text-xl font-black text-[#142B49]">No active trip</h1>
// //           <p className="mt-1 text-sm text-[#888078]">
// //             You currently don't have an active trip.
// //           </p>
// //         </div>
// //         <Link
// //           href={home}
// //           className="inline-block rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:brightness-105"
// //         >
// //           Look for orders
// //         </Link>
// //       </main>
// //     );
// //   }

// //   if (TERMINAL.includes(order.status)) {
// //     return <TripSummary order={order} onDone={onDone} />;
// //   }

// //   return <>{children(order)}</>;
// // }





















// "use client";

// /* eslint-disable @next/next/no-img-element */

// import { useLanguage } from "@/i18n/LanguageContext";
// import type { TranslationKey } from "@/i18n";
// import Link from "next/link";
// import { useEffect, useRef, useState, type ReactNode } from "react";
// import { httpsCallable } from "firebase/functions";
// import { functions } from "@/lib/firebase";
// import { uploadCaptainFile } from "@/components/registration/DocumentsStep";

// import {
//   TERMINAL,
//   errMsg,
//   type ActiveOrder,
//   type FareSnapshot,
//   type RunFn,
//   type TripStop,
// } from "@/hooks/useActiveTrip";

// import type { NavTarget } from "@/store/activeTripStore";

// import DeliveryStepper, {
//   stopWord,
// } from "@/components/trip/DeliveryStepper";

// import ExternalNavButton, {
//   modeForVehicle,
// } from "@/components/map/ExternalNavButton";

// import {
//   fareLines,
//   formatPaise,
//   rupeesToPaise,
// } from "@/utils/currency";

// import SosButton from "@/components/safety/SosButton";
// import BatchRouteBar from "@/components/trip/BatchRouteBar";
// import type { StopType } from "@/lib/service-vehicle-map";

// export const ui = {
//   btn: "w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3 text-sm font-extrabold text-white shadow-[0_5px_14px_rgba(244,123,32,0.18)] transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40",

//   btn2: "w-full rounded-xl border border-[#E9D7C7] bg-white py-3 text-sm font-bold text-[#142B49] transition-colors hover:border-[#F47B20] hover:bg-[#FFF7F0] disabled:cursor-not-allowed disabled:opacity-40",

//   field: "w-full min-w-0 rounded-xl border border-[#E9E2DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#A49A91] focus:border-[#F47B20] focus:ring-4 focus:ring-[#F47B20]/10",
// };

// export interface BodyProps {
//   order: ActiveOrder;
//   run: RunFn;
//   busy: string | null;
//   error: string | null;
//   clearError: () => void;
//   target: NavTarget | null;
// }

// // --------------------------------------------------
// // COMMON CARD
// // --------------------------------------------------

// export function Card({
//   title,
//   children,
// }: {
//   title?: string;
//   children: ReactNode;
// }) {
//   return (
//     <section className="min-w-0 space-y-4 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.045)] sm:rounded-3xl sm:p-5">
//       {title && (
//         <div className="flex items-center gap-3 border-b border-[#F0E5DC] pb-3">
//           <span className="h-5 w-1 rounded-full bg-[#F47B20]" />

//           <h2 className="text-sm font-extrabold text-[#142B49] sm:text-base">
//             {title}
//           </h2>
//         </div>
//       )}

//       {children}
//     </section>
//   );
// }

// // --------------------------------------------------
// // ERROR BANNER
// // --------------------------------------------------

// export function ErrorBanner({
//   message,
//   onClose,
// }: {
//   message: string | null;
//   onClose?: () => void;
// }) {
//   const { t } = useLanguage();

//   if (!message) return null;

//   return (
//     <div className="flex items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">
//       <div className="flex min-w-0 items-start gap-2">
//         <span className="shrink-0">⚠️</span>

//         <span className="break-words">{message}</span>
//       </div>

//       {onClose && (
//         <button
//           type="button"
//           onClick={onClose}
//           className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold underline underline-offset-2"
//         >
//           {t("dismiss" as TranslationKey)}
//         </button>
//       )}
//     </div>
//   );
// }

// // --------------------------------------------------
// // ORDER STATUS
// // --------------------------------------------------

// const STATUS_KEYS: Record<string, TranslationKey> = {
//   SCHEDULED: "scheduled" as TranslationKey,
//   SEARCHING_CAPTAIN: "searching" as TranslationKey,
//   ASSIGNED: "headToPickup" as TranslationKey,
//   AT_STOP: "atStop" as TranslationKey,
//   IN_TRANSIT: "inTransit" as TranslationKey,
//   AWAITING_PAYMENT: "collectPayment" as TranslationKey,
//   RETURNING_TO_STORE: "returningToStore" as TranslationKey,
//   RETURNED_TO_STORE: "returnedToStore" as TranslationKey,
//   VEHICLE_RESERVED: "vehicleReserved" as TranslationKey,
//   RENTAL_ACTIVE: "rentalActive" as TranslationKey,
//   RENTAL_RETURNED: "vehicleReturned" as TranslationKey,
//   COMPLETED: "completed" as TranslationKey,
//   CANCELLED: "cancelled" as TranslationKey,
//   NO_CAPTAIN_FOUND: "noCaptain" as TranslationKey,
// };

// export const StatusPill = ({
//   status,
// }: {
//   status: string;
// }) => {
//   const { t } = useLanguage();

//   const isComplete = [
//     "COMPLETED",
//     "RETURNED_TO_STORE",
//     "RENTAL_RETURNED",
//   ].includes(status);

//   const isCancelled = status === "CANCELLED";

//   const translationKey = STATUS_KEYS[status];

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold ${
//         isComplete
//           ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//           : isCancelled
//             ? "border-red-200 bg-red-50 text-red-700"
//             : "border-[#F4D4BB] bg-[#FFF3E9] text-[#C65B13]"
//       }`}
//     >
//       <span className="h-1.5 w-1.5 rounded-full bg-current" />

//       {translationKey ? t(translationKey) : status}
//     </span>
//   );
// };

// // --------------------------------------------------
// // FARE BREAKDOWN
// // --------------------------------------------------

// export function FareBreakdown({
//   snapshot,
// }: {
//   snapshot: FareSnapshot;
// }) {
//   const { t } = useLanguage();

//   return (
//     <Card title={t("fareBreakdownTitle" as TranslationKey)}>
//       <p className="text-[10px] font-bold uppercase tracking-wider text-[#A18A77]">
//         {t("fareSetByERP" as TranslationKey)}
//       </p>

//       <dl className="space-y-3 text-sm">
//         {fareLines(snapshot, t).map((l) => (
//           <div
//             key={l.label}
//             className={`flex items-start justify-between gap-3 ${
//               l.kind === "total"
//                 ? "mt-2 border-t border-[#E9E2DC] pt-3 font-extrabold text-[#142B49]"
//                 : l.kind === "note"
//                   ? "text-xs text-[#888078]"
//                   : "text-[#5F554D]"
//             }`}
//           >
//             <dt>{l.label}</dt>

//             <dd className="shrink-0 text-right">
//               {l.value}
//             </dd>
//           </div>
//         ))}
//       </dl>
//     </Card>
//   );
// }

// // --------------------------------------------------
// // TIMER
// // --------------------------------------------------

// function useNowTick(on: boolean) {
//   const [now, setNow] = useState(() => Date.now());

//   useEffect(() => {
//     if (!on) return;

//     const timer = setInterval(() => {
//       setNow(Date.now());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [on]);

//   return now;
// }

// // --------------------------------------------------
// // WAITING TIME
// // --------------------------------------------------

// export function WaitingMeter({
//   stop,
//   snapshot,
// }: {
//   stop: TripStop;
//   snapshot: FareSnapshot;
// }) {
//   const { t } = useLanguage();

//   const now = useNowTick(!!stop.arrivedAtMs);

//   if (!stop.arrivedAtMs) return null;

//   const secs = Math.max(
//     0,
//     Math.floor((now - stop.arrivedAtMs) / 1000),
//   );

//   const freeLeft = Math.max(
//     0,
//     snapshot.waitFreeMinutes * 60 - secs,
//   );

//   const mm = String(
//     Math.floor(freeLeft / 60),
//   ).padStart(2, "0");

//   const ss = String(
//     freeLeft % 60,
//   ).padStart(2, "0");

//   return (
//     <div
//       className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
//         freeLeft > 0
//           ? "border-[#F3D9C4] bg-[#FFF7F0] text-[#81512D]"
//           : "border-amber-200 bg-amber-50 text-amber-800"
//       }`}
//     >
//       <span className="text-lg">⏱️</span>

//       <div>
//         {freeLeft > 0 ? (
//           <>
//             <p className="font-bold">
//               {t("freeWaitingTime" as TranslationKey)}
//             </p>

//             <p className="mt-1">
//               {t("remaining" as TranslationKey)}:{" "}

//               <b className="text-lg tabular-nums text-[#142B49]">
//                 {mm}:{ss}
//               </b>
//             </p>
//           </>
//         ) : (
//           <>
//             <p className="font-bold">
//               {t("freeWaitingTimeOver" as TranslationKey)}
//             </p>

//             <p className="mt-1">
//               {t("waitingChargedAt" as TranslationKey)}{" "}

//               <b>
//                 {formatPaise(snapshot.waitPerMinutePaise)}/min.
//               </b>
//             </p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// // --------------------------------------------------
// // SLIDE TO CONFIRM
// // --------------------------------------------------

// export function SlideToConfirm({
//   label,
//   disabled,
//   onConfirm,
// }: {
//   label: string;
//   disabled?: boolean;
//   onConfirm: () => void;
// }) {
//   const { t } = useLanguage();

//   const [v, setV] = useState(0);
//   const fired = useRef(false);

//   return (
//     <div
//       className={`relative select-none overflow-hidden rounded-2xl border border-[#D96510] bg-gradient-to-r from-[#F47B20] to-[#D96510] text-center text-white shadow-[0_5px_14px_rgba(244,123,32,0.20)] ${
//         disabled ? "opacity-40" : ""
//       }`}
//     >
//       <div className="pointer-events-none py-4 text-sm font-extrabold">
//         ⇢ &nbsp; {t("slideTo" as TranslationKey)} {label}
//       </div>

//       <input
//         type="range"
//         min={0}
//         max={100}
//         value={v}
//         disabled={disabled}
//         aria-label={label}
//         className="absolute inset-0 h-full w-full cursor-pointer opacity-40"
//         onChange={(e) => {
//           const n = Number(e.target.value);

//           if (n >= 98 && !fired.current) {
//             fired.current = true;
//             setV(0);
//             onConfirm();
//           } else if (!fired.current) {
//             setV(n);
//           }
//         }}
//         onPointerUp={() => {
//           setV(0);
//           fired.current = false;
//         }}
//         onKeyUp={() => {
//           fired.current = false;
//         }}
//       />
//     </div>
//   );
// }

// export function PinPanel({
//   title,
//   hint,
//   verified,
//   busy,
//   onVerify,
// }: {
//   title: string;
//   hint?: string;
//   verified: boolean;
//   busy: boolean;
//   onVerify: (pin: string) => Promise<boolean>;
// }) {
//   const { t } = useLanguage();
//   const [pin, setPin] = useState("");

//   if (verified) {
//     return (
//       <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
//         <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
//           ✓
//         </span>
//         {title} {t("verified" as TranslationKey)}
//       </div>
//     );
//   }

//   return (
//     <Card title={title}>
//       {hint && <p className="text-xs leading-5 text-[#888078]">{hint}</p>}

//       <div className="flex flex-col gap-2 sm:flex-row">
//         <input
//           className={`${ui.field} tracking-[0.3em]`}
//           inputMode="numeric"
//           maxLength={6}
//           placeholder={t("enterPIN" as TranslationKey)}
//           value={pin}
//           onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
//         />

//         <button
//           type="button"
//           disabled={busy || pin.length < 4}
//           className="rounded-xl bg-[#142B49] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#193653] disabled:opacity-40 sm:w-auto"
//           onClick={async () => {
//             if (await onVerify(pin)) setPin("");
//           }}
//         >
//           {busy
//             ? t("verifying" as TranslationKey)
//             : t("verify" as TranslationKey)}
//         </button>
//       </div>
//     </Card>
//   );
// }

// async function shrink(file: File, maxSide = 1600): Promise<File> {
//   if (
//     !file.type.startsWith("image/") ||
//     typeof createImageBitmap !== "function"
//   ) {
//     return file;
//   }

//   try {
//     const bmp = await createImageBitmap(file);
//     const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));

//     const c = document.createElement("canvas");
//     c.width = Math.round(bmp.width * k);
//     c.height = Math.round(bmp.height * k);

//     c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);

//     const blob = await new Promise<Blob | null>((r) =>
//       c.toBlob(r, "image/jpeg", 0.82)
//     );

//     return blob
//       ? new File([blob], "photo.jpg", { type: "image/jpeg" })
//       : file;
//   } catch {
//     return file;
//   }
// }

// export function PhotoCapture({
//   label,
//   folder,
//   urls,
//   onChange,
//   min = 1,
//   max = 8,
// }: {
//   label: string;
//   folder: string;
//   urls: string[];
//   onChange: (u: string[]) => void;
//   min?: number;
//   max?: number;
// }) {
//   const { t } = useLanguage();

//   const [busy, setBusy] = useState(false);
//   const [err, setErr] = useState<string | null>(null);

//   const add = async (files: FileList | null) => {
//     if (!files?.length) return;

//     setBusy(true);
//     setErr(null);

//     try {
//       const next = [...urls];

//       for (const f of Array.from(files)) {
//         if (next.length >= max) break;

//         next.push(
//           await uploadCaptainFile(
//             await shrink(f),
//             `${folder}-${next.length}-${Math.random().toString(36).slice(2, 6)}`
//           )
//         );
//       }

//       onChange(next);
//     } catch (e) {
//       setErr(
//         e instanceof Error
//           ? e.message
//           : t("uploadFailed" as TranslationKey)
//       );
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <Card title={label}>
//       <div className="flex flex-wrap gap-3">
//         {urls.map((u, i) => (
//           <div
//             key={u}
//             className="group relative overflow-hidden rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-1"
//           >
//             <img
//               src={u}
//               alt={`${label} ${i + 1}`}
//               className="h-20 w-20 rounded-lg object-cover"
//             />

//             <button
//               type="button"
//               aria-label={t("removePhoto" as TranslationKey)}
//               onClick={() => onChange(urls.filter((x) => x !== u))}
//               className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white shadow"
//             >
//               ×
//             </button>
//           </div>
//         ))}

//         {urls.length < max && (
//           <label className="flex h-[88px] w-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#E8CBB5] bg-[#FFFAF6] text-xs font-extrabold text-[#A95616] transition hover:border-[#F47B20] hover:bg-[#FFF2E7]">
//             <span className="text-xl">{busy ? "…" : "+"}</span>

//             {busy
//               ? t("uploading" as TranslationKey)
//               : t("addPhoto" as TranslationKey)}

//             <input
//               type="file"
//               accept="image/*"
//               capture="environment"
//               multiple
//               className="hidden"
//               disabled={busy}
//               onChange={(e) => {
//                 void add(e.target.files);
//                 e.target.value = "";
//               }}
//             />
//           </label>
//         )}
//       </div>

//       {min > 0 && (
//         <p className="text-xs text-[#888078]">
//           {urls.length}/{min} {t("required" as TranslationKey)}
//         </p>
//       )}

//       {err && <p className="text-xs text-red-600">{err}</p>}
//     </Card>
//   );
// }

// export function SignaturePad({
//   folder,
//   url,
//   onChange,
// }: {
//   folder: string;
//   url: string;
//   onChange: (u: string) => void;
// }) {
//   const { t } = useLanguage();

//   const ref = useRef<HTMLCanvasElement>(null);
//   const drawing = useRef(false);

//   const [dirty, setDirty] = useState(false);
//   const [busy, setBusy] = useState(false);
//   const [err, setErr] = useState<string | null>(null);

//   const paintWhite = () => {
//     const c = ref.current;
//     if (!c) return;

//     const g = c.getContext("2d")!;
//     g.fillStyle = "#fff";
//     g.fillRect(0, 0, c.width, c.height);
//   };

//   useEffect(paintWhite, [url]);

//   const pt = (e: React.PointerEvent<HTMLCanvasElement>) => {
//     const c = ref.current!;
//     const r = c.getBoundingClientRect();

//     return {
//       x: (e.clientX - r.left) * (c.width / r.width),
//       y: (e.clientY - r.top) * (c.height / r.height),
//     };
//   };

//   const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
//     drawing.current = true;
//     e.currentTarget.setPointerCapture(e.pointerId);

//     const g = ref.current!.getContext("2d")!;
//     const p = pt(e);

//     g.beginPath();
//     g.moveTo(p.x, p.y);
//   };

//   const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
//     if (!drawing.current) return;

//     const g = ref.current!.getContext("2d")!;
//     const p = pt(e);

//     g.lineWidth = 3;
//     g.lineCap = "round";
//     g.strokeStyle = "#142B49";
//     g.lineTo(p.x, p.y);
//     g.stroke();

//     setDirty(true);
//   };

//   const clear = () => {
//     paintWhite();
//     setDirty(false);
//     onChange("");
//   };

//   const save = () => {
//     setBusy(true);
//     setErr(null);

//     ref.current!.toBlob(async (blob) => {
//       try {
//         if (!blob) {
//           throw new Error(
//             t("couldNotReadSignature" as TranslationKey)
//           );
//         }

//         onChange(
//           await uploadCaptainFile(
//             new File([blob], "signature.png", {
//               type: "image/png",
//             }),
//             `${folder}-sig`
//           )
//         );
//       } catch (e) {
//         setErr(
//           e instanceof Error
//             ? e.message
//             : t("uploadFailed" as TranslationKey)
//         );
//       } finally {
//         setBusy(false);
//       }
//     }, "image/png");
//   };

//   return (
//     <Card title={t("receiverSignature" as TranslationKey)}>
//       {url ? (
//         <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
//           <span className="flex items-center gap-2">
//             <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
//               ✓
//             </span>

//             {t("signatureSaved" as TranslationKey)}
//           </span>

//           <button
//             type="button"
//             className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-800"
//             onClick={clear}
//           >
//             {t("redo" as TranslationKey)}
//           </button>
//         </div>
//       ) : (
//         <>
//           <p className="text-xs text-[#888078]">
//             {t("askReceiverToSign" as TranslationKey)}
//           </p>

//           <canvas
//             ref={ref}
//             width={600}
//             height={240}
//             className="h-40 w-full touch-none rounded-xl border border-[#E9E2DC] bg-white"
//             onPointerDown={down}
//             onPointerMove={move}
//             onPointerUp={() => {
//               drawing.current = false;
//             }}
//             onPointerLeave={() => {
//               drawing.current = false;
//             }}
//           />

//           <div className="flex gap-2">
//             <button
//               type="button"
//               className={ui.btn2}
//               onClick={clear}
//             >
//               {t("clear" as TranslationKey)}
//             </button>

//             <button
//               type="button"
//               className={ui.btn}
//               disabled={!dirty || busy}
//               onClick={save}
//             >
//               {busy
//                 ? t("saving" as TranslationKey)
//                 : t("saveSignature" as TranslationKey)}
//             </button>
//           </div>
//         </>
//       )}

//       {err && <p className="text-xs text-red-600">{err}</p>}
//     </Card>
//   );
// }

// const STAGE_KEYS: Record<string, TranslationKey> = {
//   PICKUP: "atPickup50" as TranslationKey,
//   DROP: "atHandover50" as TranslationKey,
//   FINAL: "tripPayment" as TranslationKey,
// };
// function isStageDue(order: ActiveOrder, stage: string): boolean {
//   const status = order.status;

//   if (stage === "PICKUP") {
//     return [
//       "AT_STOP",
//       "IN_TRANSIT",
//       "AWAITING_PAYMENT",
//       "COMPLETED",
//     ].includes(status);
//   }

//   if (stage === "DROP") {
//     return [
//       "AWAITING_PAYMENT",
//       "COMPLETED",
//     ].includes(status);
//   }

//   if (stage === "FINAL") {
//     return status === "COMPLETED";
//   }

//   return false;
// }

// export function PaymentPanel({
//   order,
//   busy,
//   onCollect,
// }: {
//   order: ActiveOrder;
//   busy: string | null;
//   onCollect: (stage: string, method: "CASH" | "PHONEPE_PERSONAL") => void;
// }) {
//   const { t } = useLanguage();
//   const stages = Object.entries(order.payment.stages);

//   return (
//     <Card title={t("payment" as TranslationKey)}>
//       <ul className="space-y-4">
//         {stages.map(([key, st]) => {
//           const online = st.method === "CASHFREE";

//           return (
//             <li
//               key={key}
//               className="space-y-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-4"
//             >
//               <div className="flex flex-wrap items-center justify-between gap-2">
//                 <span className="text-sm font-extrabold text-[#142B49]">
//                   {STAGE_KEYS[key] ? t(STAGE_KEYS[key]) : key}
//                 </span>

//                 <span className="text-sm font-black tabular-nums text-[#142B49]">
//                   {formatPaise(st.amountPaise)}
//                 </span>
//               </div>

//               {st.status === "PAID" && (
//                 <p className="text-xs font-bold text-emerald-700">
//                   ✓ {t("paidOnline" as TranslationKey)}
//                 </p>
//               )}

//               {st.status === "COLLECTED" && (
//                 <p className="text-xs font-bold text-emerald-700">
//                   ✓ {t("collected" as TranslationKey)} (
//                   {st.method === "CASH"
//                     ? t("cash" as TranslationKey)
//                     : "PhonePe"}
//                   )
//                 </p>
//               )}

//               {st.status === "PENDING" && online && (
//                 <p className="text-xs text-[#888078]">
//                   {t("waitingOnlinePayment" as TranslationKey)}
//                 </p>
//               )}

//               {st.status === "PENDING" &&
//                 !online &&
//                 !isStageDue(order, key) && (
//                   <p className="text-xs text-[#888078]">
//                     {t("notDueYet" as TranslationKey)}
//                   </p>
//                 )}

//               {st.status === "PENDING" &&
//                 !online &&
//                 isStageDue(order, key) && (
//                   <div className="flex flex-col gap-2 sm:flex-row">
//                     <button
//                       type="button"
//                       disabled={busy !== null}
//                       className={ui.btn}
//                       onClick={() => onCollect(key, "CASH")}
//                     >
//                       {t("cashReceived" as TranslationKey)}
//                     </button>

//                     <button
//                       type="button"
//                       disabled={busy !== null}
//                       className={ui.btn2}
//                       onClick={() =>
//                         onCollect(key, "PHONEPE_PERSONAL")
//                       }
//                     >
//                       {t("phonePeReceived" as TranslationKey)}
//                     </button>
//                   </div>
//                 )}
//             </li>
//           );
//         })}
//       </ul>

//       {order.payment.method !== "CASHFREE" && (
//         <p className="rounded-xl bg-[#FFFAF6] p-3 text-xs leading-5 text-[#777777]">
//           {t("cashSettlementExplanation" as TranslationKey)}
//         </p>
//       )}
//     </Card>
//   );
// }

// export function ExtrasPanel({
//   order,
//   busy,
//   onSave,
// }: {
//   order: ActiveOrder;
//   busy: boolean;
//   onSave: (p: {
//     tollPaise: number;
//     parkingPaise: number;
//     receiptUrl?: string;
//   }) => void;
// }) {
//   const { t } = useLanguage();

//   const ex = order.extras;

//   const [toll, setToll] = useState(
//     ex?.tollPaise ? String(ex.tollPaise / 100) : ""
//   );

//   const [parking, setParking] = useState(
//     ex?.parkingPaise ? String(ex.parkingPaise / 100) : ""
//   );

//   const [receipt, setReceipt] = useState<string[]>(
//     ex?.receiptUrl ? [ex.receiptUrl] : []
//   );

//   return (
//     <Card title={t("tollParking" as TranslationKey)}>
//       {ex && ex.waitingMinutes > 0 && (
//         <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#77716B]">
//           {t("waitingSoFar" as TranslationKey)}:{" "}
//           {ex.waitingMinutes} min · {formatPaise(ex.waitingPaise)}{" "}
//           ({t("pricedByERP" as TranslationKey)})
//         </div>
//       )}

//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         <label className="space-y-1.5">
//           <span className="text-xs font-bold text-[#526174]">
//             {t("tollAmount" as TranslationKey)}
//           </span>

//           <input
//             className={ui.field}
//             inputMode="decimal"
//             placeholder={t("tollRupees" as TranslationKey)}
//             value={toll}
//             onChange={(e) => setToll(e.target.value)}
//           />
//         </label>

//         <label className="space-y-1.5">
//           <span className="text-xs font-bold text-[#526174]">
//             {t("parkingAmount" as TranslationKey)}
//           </span>

//           <input
//             className={ui.field}
//             inputMode="decimal"
//             placeholder={t("parkingRupees" as TranslationKey)}
//             value={parking}
//             onChange={(e) => setParking(e.target.value)}
//           />
//         </label>
//       </div>

//       <PhotoCapture
//         label={t("receiptOptional" as TranslationKey)}
//         folder={`trip-${order.id}-receipt`}
//         urls={receipt}
//         onChange={setReceipt}
//         min={0}
//         max={1}
//       />

//       <button
//         type="button"
//         disabled={busy}
//         className={ui.btn2}
//         onClick={() =>
//           onSave({
//             tollPaise: rupeesToPaise(toll),
//             parkingPaise: rupeesToPaise(parking),
//             receiptUrl: receipt[0],
//           })
//         }
//       >
//         {busy
//           ? t("saving" as TranslationKey)
//           : t("saveTollParking" as TranslationKey)}
//       </button>
//     </Card>
//   );
// }

// const REASONS: Array<[string, TranslationKey]> = [
//   ["CUSTOMER_NO_SHOW", "customerDidNotShow" as TranslationKey],
//   ["WRONG_ADDRESS", "wrongAddress" as TranslationKey],
//   ["VEHICLE_PROBLEM", "vehicleProblem" as TranslationKey],
//   ["PERSONAL_EMERGENCY", "personalEmergency" as TranslationKey],
//   ["OTHER", "other" as TranslationKey],
// ];

// export function CancelPanel({
//   order,
//   busy,
//   onCancel,
// }: {
//   order: ActiveOrder;
//   busy: boolean;
//   onCancel: (reason: string) => Promise<boolean>;
// }) {
//   const { t } = useLanguage();

//   const [open, setOpen] = useState(false);
//   const [reason, setReason] = useState("");

//   const arrived = order.stops[0]?.status === "ARRIVED";
//   const fee = formatPaise(order.fareSnapshot.cancelFeePaise);

//   if (!open) {
//     return (
//       <button
//         type="button"
//         className="w-full rounded-xl py-3 text-center text-sm font-bold text-red-600 transition hover:bg-red-50"
//         onClick={() => setOpen(true)}
//       >
//         {t("cancelThisTrip" as TranslationKey)}
//       </button>
//     );
//   }

//   return (
//     <Card title={t("cancelTrip" as TranslationKey)}>
//       <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-xs leading-5 text-red-700">
//         {t("selectCancellationReason" as TranslationKey)}
//       </div>

//       <select
//         className={ui.field}
//         value={reason}
//         onChange={(e) => setReason(e.target.value)}
//       >
//         <option value="">
//           {t("chooseReason" as TranslationKey)}
//         </option>

//         {REASONS.map(([value, key]) => (
//           <option key={value} value={value}>
//             {t(key)}
//           </option>
//         ))}
//       </select>

//       <div className="rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#777777]">
//         {reason === "CUSTOMER_NO_SHOW"
//           ? `${t("customerNoShowFeeMessage" as TranslationKey)} ${fee} ${t("cancelFeeCreditedToYou" as TranslationKey)}`
//           : arrived
//             ? `${t("cancelAfterArrivalMessage" as TranslationKey)} ${fee} ${t("orderGoesToAnotherCaptain" as TranslationKey)}`
//             : t("noCancellationFeeBeforeArrival" as TranslationKey)}
//       </div>

//       <div className="flex flex-col gap-2 sm:flex-row">
//         <button
//           type="button"
//           className={ui.btn2}
//           onClick={() => setOpen(false)}
//         >
//           {t("keepTrip" as TranslationKey)}
//         </button>

//         <button
//           type="button"
//           disabled={!reason || busy}
//           className="w-full rounded-xl bg-red-600 py-3 text-sm font-extrabold text-white transition hover:bg-red-700 disabled:opacity-40"
//           onClick={async () => {
//             if (window.confirm(t("confirmCancelTrip" as TranslationKey))) {
//               const cancelled = await onCancel(reason);

//               if (cancelled) {
//                 setOpen(false);
//                 setReason("");
//               }
//             }
//           }}
//         >
//           {busy
//             ? t("cancelling" as TranslationKey)
//             : t("confirmCancel" as TranslationKey)}
//         </button>
//       </div>
//     </Card>
//   );
// }

// export function TripHeader({
//   title,
//   order,
//   target,
// }: {
//   title: string;
//   order: ActiveOrder;
//   target: NavTarget | null;
// }) {
//   const { t } = useLanguage();

//   const stop = order.stops[order.currentStopIndex];

//   const destination =
//     target ??
//     (stop
//       ? {
//           name: stop.name,
//           address: stop.address,
//           lat: stop.lat,
//           lng: stop.lng,
//         }
//       : null);

//   return (
//     <>
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5">
//         <div className="min-w-0">
//           <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//             JUONE CAPTAIN
//           </p>

//           <h1 className="mt-1 break-words text-lg font-black text-[#142B49] sm:text-xl">
//             {title}
//           </h1>
//         </div>

//         <div className="flex items-center gap-2">
//           <SosButton orderId={order.id} />
//           <StatusPill status={order.status} />
//         </div>
//       </div>

//       {order.batchId && (
//         <BatchRouteBar
//           batchId={order.batchId}
//           currentOrderId={order.id}
//         />
//       )}

//       {order.schedule && (
//         <p className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#6F6258]">
//           <b className="text-[#142B49]">
//             {t("scheduledPickup" as TranslationKey)}:
//           </b>{" "}
//           {new Date(order.schedule.pickupAtMs).toLocaleString("en-IN")}
//         </p>
//       )}

//       {order.outstation && (
//         <Card title={t("outstationTrip" as TranslationKey)}>
//           <p className="text-sm leading-6 text-[#526174]">
//             {t("to" as TranslationKey)}{" "}
//             <b className="text-[#142B49]">
//               {order.outstation.destinationName}
//             </b>
//             {" "}· {order.outstation.days}{" "}
//             {order.outstation.days > 1
//               ? t("days" as TranslationKey)
//               : t("day" as TranslationKey)}
//             {order.outstation.roundTrip
//               ? ` · ${t("roundTrip" as TranslationKey)}`
//               : ` · ${t("oneWay" as TranslationKey)}`}
//           </p>

//           {order.outstation.returnAtMs && (
//             <p className="text-xs text-[#888078]">
//               {t("return" as TranslationKey)}:{" "}
//               {new Date(
//                 order.outstation.returnAtMs
//               ).toLocaleString("en-IN")}
//             </p>
//           )}
//         </Card>
//       )}

//       <DeliveryStepper
//         stops={order.stops}
//         currentIndex={order.currentStopIndex}
//         status={order.status}
//         service={order.service}
//         category={order.category}
//       />

//       {destination && stop && (
//         <Card>
//           <div className="flex items-center gap-2">
//             <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1E5] text-sm">
//               📍
//             </span>

//             <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
//               {t("goTo" as TranslationKey)}{" "}
//               {stopWord(
//                 order.service,
//                 order.category,
//                 stop.type,
//                 t
//               )}
//             </div>
//           </div>

//           <div className="text-base font-extrabold text-[#142B49]">
//             {destination.name}
//           </div>

//           <div className="text-sm leading-5 text-[#888078]">
//             {destination.address}
//           </div>

//           <ExternalNavButton
//             lat={destination.lat}
//             lng={destination.lng}
//             mode={modeForVehicle(order.vehicleClass)}
//             label={t("openInMaps" as TranslationKey)}
//             className="w-full"
//           />
//         </Card>
//       )}
//     </>
//   );
// }

// export const helperTaskAt = (
//   o: ActiveOrder,
//   t: StopType
// ): "loading" | "unloading" | null =>
//   o.helpers && t === "PICKUP" && o.helpers.loading
//     ? "loading"
//     : o.helpers && t === "DROP" && o.helpers.unloading
//       ? "unloading"
//       : null;

// export function HelperTask({
//   order,
//   stop,
//   done,
//   onChange,
// }: {
//   order: ActiveOrder;
//   stop: TripStop;
//   done: boolean;
//   onChange: (v: boolean) => void;
// }) {
//   const { t } = useLanguage();

//   const task = helperTaskAt(order, stop.type);

//   if (!task) return null;

//   return (
//     <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm font-semibold text-[#142B49] shadow-sm transition hover:border-[#F3C5A4]">
//       <input
//         type="checkbox"
//         checked={done}
//         onChange={(e) => onChange(e.target.checked)}
//         className="h-5 w-5 accent-[#F47B20]"
//       />

//       <span className="flex-1">
//         {order.helpers!.count}{" "}
//         {order.helpers!.count > 1
//           ? t("helpers" as TranslationKey)
//           : t("helper" as TranslationKey)}{" "}
//         {task === "loading"
//           ? t("loaded" as TranslationKey)
//           : t("unloaded" as TranslationKey)}{" "}
//         {t("theGoods" as TranslationKey)}
//       </span>
//     </label>
//   );
// }

// const Stars = ({
//   value,
//   disabled,
//   onPick,
// }: {
//   value: number;
//   disabled: boolean;
//   onPick: (n: number) => void;
// }) => (
//   <div className="flex justify-center gap-2">
//     {[1, 2, 3, 4, 5].map((n) => (
//       <button
//         key={n}
//         type="button"
//         disabled={disabled}
//         aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
//         onClick={() => onPick(n)}
//         className={`text-3xl transition hover:scale-110 disabled:cursor-not-allowed ${
//           n <= value
//             ? "text-amber-500"
//             : "text-[#D8CEC5]"
//         }`}
//       >
//         ★
//       </button>
//     ))}
//   </div>
// );

// export { Stars };

// export function TripSummary({
//   order,
//   onDone,
// }: {
//   order: ActiveOrder;
//   onDone: () => void;
// }) {
//   const { t } = useLanguage();

//   const [stars, setStars] = useState(order.captainRating?.stars ?? 0);
//   const [saved, setSaved] = useState(!!order.captainRating);
//   const [busy, setBusy] = useState(false);
//   const [err, setErr] = useState<string | null>(null);

//   const st = order.settlement;

//   const rate = async (n: number) => {
//     setStars(n);
//     setBusy(true);
//     setErr(null);

//     try {
//       await httpsCallable(functions, "rateCustomer")({
//         orderId: order.id,
//         stars: n,
//       });

//       setSaved(true);
//     } catch (e) {
//       setErr(errMsg(e));
//     } finally {
//       setBusy(false);
//     }
//   };

//   const title =
//     order.status === "COMPLETED"
//       ? t("tripCompleted" as TranslationKey)
//       : order.status === "CANCELLED"
//         ? t("tripCancelled" as TranslationKey)
//         : order.status === "RETURNED_TO_STORE"
//           ? t("orderReturnedToStore" as TranslationKey)
//           : t("tripEnded" as TranslationKey);

//   return (
//     <main className="mx-auto w-full max-w-3xl space-y-5 bg-[#FFFAF6] px-3 pb-8 pt-3 sm:px-5">
//       <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#0C1D34] via-[#142B49] to-[#193653] p-5 text-white shadow-lg sm:p-7">
//         <div className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />

//         <div className="flex items-center gap-4">
//           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-2xl">
//             {order.status === "COMPLETED" ? "✓" : "🧾"}
//           </div>

//           <div>
//             <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFB77F]">
//               JUONE CAPTAIN
//             </p>

//             <h1 className="mt-1 text-xl font-black sm:text-2xl">
//               {title}
//             </h1>
//           </div>
//         </div>
//       </section>

//       {order.status === "CANCELLED" &&
//         order.cancel?.by === "VENDOR" && (
//           <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
//             {t("storeCancelledOrder" as TranslationKey)}
//           </div>
//         )}

//       {order.status === "CANCELLED" &&
//         order.cancel &&
//         order.cancel.by !== "VENDOR" && (
//           <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
//             {order.cancel.feePaise > 0
//               ? `${t("cancelFeeOf" as TranslationKey)} ${formatPaise(
//                   order.cancel.feePaise
//                 )} ${
//                   order.cancel.chargedTo === "CUSTOMER"
//                     ? t("chargedToCustomerCreditedToYou" as TranslationKey)
//                     : t("addedToYourDues" as TranslationKey)
//                 }.`
//               : t("noFeeCharged" as TranslationKey)}
//           </div>
//         )}

//       {order.status === "RETURNED_TO_STORE" && (
//         <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
//           {t("customerCouldNotBeReached" as TranslationKey)}
//         </div>
//       )}

//       {st && (
//         <Card title={t("settlement" as TranslationKey)}>
//           <dl className="space-y-3 text-sm">
//             <div className="flex justify-between gap-3">
//               <dt className="text-[#777777]">
//                 {t("creditedToWallet" as TranslationKey)}
//               </dt>

//               <dd className="font-extrabold text-emerald-700">
//                 {formatPaise(st.creditPaise)}
//               </dd>
//             </div>

//             <div className="flex justify-between gap-3">
//               <dt className="text-[#777777]">
//                 {t("addedToYourDues" as TranslationKey)}
//               </dt>

//               <dd className="font-extrabold text-[#C9560A]">
//                 {formatPaise(st.duePaise)}
//               </dd>
//             </div>

//             <div className="flex flex-col gap-2 border-t border-[#F0E5DC] pt-3 text-xs text-[#888078] sm:flex-row sm:justify-between">
//               <dt>
//                 {t("commissionPlatformFeeGST" as TranslationKey)}
//               </dt>

//               <dd className="font-semibold tabular-nums">
//                 {formatPaise(st.commissionPaise)} ·{" "}
//                 {formatPaise(st.platformFeePaise)} ·{" "}
//                 {formatPaise(st.gstPaise)}
//               </dd>
//             </div>
//           </dl>
//         </Card>
//       )}

//       {order.deposit?.refundPaise !== undefined &&
//         order.deposit.status === "REFUND_PENDING_ERP" && (
//           <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4 text-sm text-[#5F554D]">
//             {t("securityDepositReturn" as TranslationKey)}:{" "}

//             <b className="text-[#142B49]">
//               {formatPaise(order.deposit.refundPaise)}
//             </b>
//           </div>
//         )}

//       {order.status === "COMPLETED" && (
//         <Card title={t("rateCustomer" as TranslationKey)}>
//           <p className="text-center text-xs text-[#888078]">
//             {t("customerExperienceQuestion" as TranslationKey)}
//           </p>

//           <Stars
//             value={stars}
//             disabled={busy || saved}
//             onPick={rate}
//           />

//           {saved && (
//             <p className="text-center text-xs font-bold text-emerald-700">
//               {t("thanksForRating" as TranslationKey)}
//             </p>
//           )}

//           {busy && (
//             <p className="text-center text-xs text-[#C9560A]">
//               {t("savingRating" as TranslationKey)}
//             </p>
//           )}

//           {err && (
//             <p className="text-xs text-red-600">{err}</p>
//           )}
//         </Card>
//       )}

//       <Link
//         href={`/support?orderId=${order.id}&category=REFUND&returnTo=/captain/ride/incoming`}
//         className="block rounded-xl border border-[#E9D7C7] bg-white p-3 text-center text-sm font-bold text-[#A95616] transition hover:bg-[#FFF7F0]"
//       >
//         {t("reportProblemOrRefund" as TranslationKey)}
//       </Link>

//       <button
//         type="button"
//         className={ui.btn}
//         onClick={onDone}
//       >
//         {t("done" as TranslationKey)}
//       </button>
//     </main>
//   );
// }

// /** Loading, no trip, and finished-trip screens. The body only renders for a live order. */
// export function TripGate({
//   order,
//   loading,
//   home,
//   onDone,
//   children,
// }: {
//   order: ActiveOrder | null;
//   loading: boolean;
//   home: string;
//   onDone: () => void;
//   children: (o: ActiveOrder) => ReactNode;
// }) {
//   const { t } = useLanguage();

//   if (loading) {
//     return (
//       <main className="flex min-h-[250px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-6 text-center">
//         <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#F6D5BE] border-t-[#F47B20]" />

//         <p className="text-sm font-semibold text-[#526174]">
//           {t("loadingTrip" as TranslationKey)}
//         </p>
//       </main>
//     );
//   }

//   if (!order) {
//     return (
//       <main className="mx-auto flex min-h-[300px] w-full max-w-3xl flex-col items-center justify-center gap-4 rounded-3xl border border-[#E9E2DC] bg-white p-6 text-center">
//         <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E5] text-3xl">
//           🛵
//         </div>

//         <div>
//           <h1 className="text-xl font-black text-[#142B49]">
//             {t("noActiveTrip" as TranslationKey)}
//           </h1>

//           <p className="mt-1 text-sm text-[#888078]">
//             {t("noActiveTripDescription" as TranslationKey)}
//           </p>
//         </div>

//         <Link
//           href={home}
//           className="inline-block rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:brightness-105"
//         >
//           {t("lookForOrders" as TranslationKey)}
//         </Link>
//       </main>
//     );
//   }

//   if (TERMINAL.includes(order.status)) {
//     return <TripSummary order={order} onDone={onDone} />;
//   }

//   return <>{children(order)}</>;
// }



















"use client";

/* eslint-disable @next/next/no-img-element */

import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "@/lib/firebase";
import { uploadCaptainFile } from "@/components/registration/DocumentsStep";

import {
  TERMINAL,
  errMsg,
  type ActiveOrder,
  type FareSnapshot,
  type RunFn,
  type TripStop,
} from "@/hooks/useActiveTrip";

import type { NavTarget } from "@/store/activeTripStore";

import DeliveryStepper, {
  stopWord,
} from "@/components/trip/DeliveryStepper";

import ExternalNavButton, {
  modeForVehicle,
} from "@/components/map/ExternalNavButton";

import {
  fareLines,
  formatPaise,
  rupeesToPaise,
} from "@/utils/currency";

import SosButton from "@/components/safety/SosButton";
import BatchRouteBar from "@/components/trip/BatchRouteBar";
import type { StopType } from "@/lib/service-vehicle-map";

export const ui = {
  btn: "w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3 text-sm font-extrabold text-white shadow-[0_5px_14px_rgba(244,123,32,0.18)] transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40",

  btn2: "w-full rounded-xl border border-[#E9D7C7] bg-white py-3 text-sm font-bold text-[#142B49] transition-colors hover:border-[#F47B20] hover:bg-[#FFF7F0] disabled:cursor-not-allowed disabled:opacity-40",

  field: "w-full min-w-0 rounded-xl border border-[#E9E2DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#A49A91] focus:border-[#F47B20] focus:ring-4 focus:ring-[#F47B20]/10",
};

export interface BodyProps {
  order: ActiveOrder;
  run: RunFn;
  busy: string | null;
  error: string | null;
  clearError: () => void;
  target: NavTarget | null;
}

// --------------------------------------------------
// COMMON CARD
// --------------------------------------------------

export function Card({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 space-y-4 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.045)] sm:rounded-3xl sm:p-5">
      {title && (
        <div className="flex items-center gap-3 border-b border-[#F0E5DC] pb-3">
          <span className="h-5 w-1 rounded-full bg-[#F47B20]" />

          <h2 className="text-sm font-extrabold text-[#142B49] sm:text-base">
            {title}
          </h2>
        </div>
      )}

      {children}
    </section>
  );
}

// --------------------------------------------------
// ERROR BANNER
// --------------------------------------------------

export function ErrorBanner({
  message,
  onClose,
}: {
  message: string | null;
  onClose?: () => void;
}) {
  const { t } = useLanguage();

  if (!message) return null;

  return (
    <div className="flex items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:p-4">
      <div className="flex min-w-0 items-start gap-2">
        <span className="shrink-0">⚠️</span>

        <span className="break-words">{message}</span>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold underline underline-offset-2"
        >
          {t("dismiss" as TranslationKey)}
        </button>
      )}
    </div>
  );
}

// --------------------------------------------------
// ORDER STATUS
// --------------------------------------------------

const STATUS_KEYS: Record<string, TranslationKey> = {
  SCHEDULED: "scheduled" as TranslationKey,
  SEARCHING_CAPTAIN: "searching" as TranslationKey,
  ASSIGNED: "headToPickup" as TranslationKey,
  AT_STOP: "atStop" as TranslationKey,
  IN_TRANSIT: "inTransit" as TranslationKey,
  AWAITING_PAYMENT: "collectPaymentStatus" as TranslationKey,
  RETURNING_TO_STORE: "returningToStore" as TranslationKey,
  RETURNED_TO_STORE: "returnedToStore" as TranslationKey,
  VEHICLE_RESERVED: "vehicleReserved" as TranslationKey,
  RENTAL_ACTIVE: "rentalActive" as TranslationKey,
  RENTAL_RETURNED: "vehicleReturned" as TranslationKey,
  COMPLETED: "tripCompleted" as TranslationKey,
  CANCELLED: "cancelled" as TranslationKey,
  NO_CAPTAIN_FOUND: "noCaptain" as TranslationKey,
};

export const StatusPill = ({
  status,
}: {
  status: string;
}) => {
  const { t } = useLanguage();

  const isComplete = [
    "COMPLETED",
    "RETURNED_TO_STORE",
    "RENTAL_RETURNED",
  ].includes(status);

  const isCancelled = status === "CANCELLED";

  const translationKey = STATUS_KEYS[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-extrabold ${
        isComplete
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : isCancelled
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-[#F4D4BB] bg-[#FFF3E9] text-[#C65B13]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />

      {translationKey ? t(translationKey) : status}
    </span>
  );
};

// --------------------------------------------------
// FARE BREAKDOWN
// --------------------------------------------------

export function FareBreakdown({
  snapshot,
}: {
  snapshot: FareSnapshot;
}) {
  const { t } = useLanguage();

  return (
    <Card title={t("fareBreakdownTitle" as TranslationKey)}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#A18A77]">
        {t("fareSetByErp" as TranslationKey)}
      </p>

      <dl className="space-y-3 text-sm">
        {fareLines(snapshot, t).map((l) => (
          <div
            key={l.label}
            className={`flex items-start justify-between gap-3 ${
              l.kind === "total"
                ? "mt-2 border-t border-[#E9E2DC] pt-3 font-extrabold text-[#142B49]"
                : l.kind === "note"
                  ? "text-xs text-[#888078]"
                  : "text-[#5F554D]"
            }`}
          >
            <dt>{l.label}</dt>

            <dd className="shrink-0 text-right">
              {l.value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

// --------------------------------------------------
// TIMER
// --------------------------------------------------

function useNowTick(on: boolean) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!on) return;

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [on]);

  return now;
}

// --------------------------------------------------
// WAITING TIME
// --------------------------------------------------

export function WaitingMeter({
  stop,
  snapshot,
}: {
  stop: TripStop;
  snapshot: FareSnapshot;
}) {
  const { t } = useLanguage();

  const now = useNowTick(!!stop.arrivedAtMs);

  if (!stop.arrivedAtMs) return null;

  const secs = Math.max(
    0,
    Math.floor((now - stop.arrivedAtMs) / 1000),
  );

  const freeLeft = Math.max(
    0,
    snapshot.waitFreeMinutes * 60 - secs,
  );

  const mm = String(
    Math.floor(freeLeft / 60),
  ).padStart(2, "0");

  const ss = String(
    freeLeft % 60,
  ).padStart(2, "0");

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
        freeLeft > 0
          ? "border-[#F3D9C4] bg-[#FFF7F0] text-[#81512D]"
          : "border-amber-200 bg-amber-50 text-amber-800"
      }`}
    >
      <span className="text-lg">⏱️</span>

      <div>
        {freeLeft > 0 ? (
          <>
            <p className="font-bold">
              {t("freeWaitingTime" as TranslationKey)}
            </p>

            <p className="mt-1">
              {t("remaining" as TranslationKey)}:{" "}

              <b className="text-lg tabular-nums text-[#142B49]">
                {mm}:{ss}
              </b>
            </p>
          </>
        ) : (
          <>
            <p className="font-bold">
              {t("freeWaitingTimeOver" as TranslationKey)}
            </p>

            <p className="mt-1">
              {t("waitingChargedAt" as TranslationKey)}{" "}

              <b>
                {formatPaise(snapshot.waitPerMinutePaise)}/min.
              </b>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------
// SLIDE TO CONFIRM
// --------------------------------------------------

export function SlideToConfirm({
  label,
  disabled,
  onConfirm,
}: {
  label: string;
  disabled?: boolean;
  onConfirm: () => void;
}) {
  const { t } = useLanguage();

  const [v, setV] = useState(0);
  const fired = useRef(false);

  return (
    <div
      className={`relative select-none overflow-hidden rounded-2xl border border-[#D96510] bg-gradient-to-r from-[#F47B20] to-[#D96510] text-center text-white shadow-[0_5px_14px_rgba(244,123,32,0.20)] ${
        disabled ? "opacity-40" : ""
      }`}
    >
      <div className="pointer-events-none py-4 text-sm font-extrabold">
        ⇢ &nbsp; {t("slideTo" as TranslationKey)} {label}
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={v}
        disabled={disabled}
        aria-label={label}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-40"
        onChange={(e) => {
          const n = Number(e.target.value);

          if (n >= 98 && !fired.current) {
            fired.current = true;
            setV(0);
            onConfirm();
          } else if (!fired.current) {
            setV(n);
          }
        }}
        onPointerUp={() => {
          setV(0);
          fired.current = false;
        }}
        onKeyUp={() => {
          fired.current = false;
        }}
      />
    </div>
  );
}

export function PinPanel({
  title,
  hint,
  verified,
  busy,
  onVerify,
}: {
  title: string;
  hint?: string;
  verified: boolean;
  busy: boolean;
  onVerify: (pin: string) => Promise<boolean>;
}) {
    const { t } = useLanguage();
  const [pin, setPin] = useState("");

  if (verified) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
          ✓
        </span>
        {title} {t("verified" as TranslationKey)}
      </div>
    );
  }

  return (
    <Card title={title}>
      {hint && <p className="text-xs leading-5 text-[#888078]">{hint}</p>}

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          className={`${ui.field} tracking-[0.3em]`}
          inputMode="numeric"
          maxLength={6}
          placeholder={t("enterPin" as TranslationKey)}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
        />

        <button
          type="button"
          disabled={busy || pin.length < 4}
          className="rounded-xl bg-[#142B49] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#193653] disabled:opacity-40 sm:w-auto"
          onClick={async () => {
            if (await onVerify(pin)) setPin("");
          }}
        >
          {busy
            ? t("verifying" as TranslationKey)
            : t("verify" as TranslationKey)}
        </button>
      </div>
    </Card>
  );
}

async function shrink(file: File, maxSide = 1600): Promise<File> {
  if (
    !file.type.startsWith("image/") ||
    typeof createImageBitmap !== "function"
  ) {
    return file;
  }

  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));

    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);

    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);

    const blob = await new Promise<Blob | null>((r) =>
      c.toBlob(r, "image/jpeg", 0.82)
    );

    return blob
      ? new File([blob], "photo.jpg", { type: "image/jpeg" })
      : file;
  } catch {
    return file;
  }
}

export function PhotoCapture({
  label,
  folder,
  urls,
  onChange,
  min = 1,
  max = 8,
}: {
  label: string;
  folder: string;
  urls: string[];
  onChange: (u: string[]) => void;
  min?: number;
  max?: number;
}) {
  const { t } = useLanguage();

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const add = async (files: FileList | null) => {
    if (!files?.length) return;

    setBusy(true);
    setErr(null);

    try {
      const next = [...urls];

      for (const f of Array.from(files)) {
        if (next.length >= max) break;

        next.push(
          await uploadCaptainFile(
            await shrink(f),
            `${folder}-${next.length}-${Math.random().toString(36).slice(2, 6)}`
          )
        );
      }

      onChange(next);
    } catch (e) {
      setErr(
        e instanceof Error
          ? e.message
          : t("uploadFailed" as TranslationKey)
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card title={label}>
      <div className="flex flex-wrap gap-3">
        {urls.map((u, i) => (
          <div
            key={u}
            className="group relative overflow-hidden rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-1"
          >
            <img
              src={u}
              alt={`${label} ${i + 1}`}
              className="h-20 w-20 rounded-lg object-cover"
            />

            <button
              type="button"
              aria-label={t("removePhoto" as TranslationKey)}
              onClick={() => onChange(urls.filter((x) => x !== u))}
              className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white shadow"
            >
              ×
            </button>
          </div>
        ))}

        {urls.length < max && (
          <label className="flex h-[88px] w-[88px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#E8CBB5] bg-[#FFFAF6] text-xs font-extrabold text-[#A95616] transition hover:border-[#F47B20] hover:bg-[#FFF2E7]">
            <span className="text-xl">{busy ? "…" : "+"}</span>

            {busy
              ? t("uploading" as TranslationKey)
              : t("addPhoto" as TranslationKey)}

            <input
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              className="hidden"
              disabled={busy}
              onChange={(e) => {
                void add(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        )}
      </div>

      {min > 0 && (
        <p className="text-xs text-[#888078]">
          {urls.length}/{min} {t("required" as TranslationKey)}
        </p>
      )}

      {err && <p className="text-xs text-red-600">{err}</p>}
    </Card>
  );
}

export function SignaturePad({
  folder,
  url,
  onChange,
}: {
  folder: string;
  url: string;
  onChange: (u: string) => void;
}) {
  const { t } = useLanguage();

  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const paintWhite = () => {
    const c = ref.current;
    if (!c) return;

    const g = c.getContext("2d")!;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
  };

  useEffect(paintWhite, [url]);

  const pt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();

    return {
      x: (e.clientX - r.left) * (c.width / r.width),
      y: (e.clientY - r.top) * (c.height / r.height),
    };
  };

  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);

    const g = ref.current!.getContext("2d")!;
    const p = pt(e);

    g.beginPath();
    g.moveTo(p.x, p.y);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;

    const g = ref.current!.getContext("2d")!;
    const p = pt(e);

    g.lineWidth = 3;
    g.lineCap = "round";
    g.strokeStyle = "#142B49";
    g.lineTo(p.x, p.y);
    g.stroke();

    setDirty(true);
  };

  const clear = () => {
    paintWhite();
    setDirty(false);
    onChange("");
  };

  const save = () => {
    setBusy(true);
    setErr(null);

    ref.current!.toBlob(async (blob) => {
      try {
        if (!blob) {
          throw new Error(
            t("couldNotReadSignature" as TranslationKey)
          );
        }

        onChange(
          await uploadCaptainFile(
            new File([blob], "signature.png", {
              type: "image/png",
            }),
            `${folder}-sig`
          )
        );
      } catch (e) {
        setErr(
          e instanceof Error
            ? e.message
            : t("uploadFailed" as TranslationKey)
        );
      } finally {
        setBusy(false);
      }
    }, "image/png");
  };

  return (
    <Card title={t("receiverSignature" as TranslationKey)}>
      {url ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
          <span className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
              ✓
            </span>

            {t("signatureSaved" as TranslationKey)}
          </span>

          <button
            type="button"
            className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-800"
            onClick={clear}
          >
            {t("redo" as TranslationKey)}
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-[#888078]">
            {t("askReceiverToSign" as TranslationKey)}
          </p>

          <canvas
            ref={ref}
            width={600}
            height={240}
            className="h-40 w-full touch-none rounded-xl border border-[#E9E2DC] bg-white"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={() => {
              drawing.current = false;
            }}
            onPointerLeave={() => {
              drawing.current = false;
            }}
          />

          <div className="flex gap-2">
            <button
              type="button"
              className={ui.btn2}
              onClick={clear}
            >
              {t("clear" as TranslationKey)}
            </button>

            <button
              type="button"
              className={ui.btn}
              disabled={!dirty || busy}
              onClick={save}
            >
              {busy
                ? t("saving" as TranslationKey)
                : t("saveSignature" as TranslationKey)}
            </button>
          </div>
        </>
      )}

      {err && <p className="text-xs text-red-600">{err}</p>}
    </Card>
  );
}

const STAGE_KEYS: Record<string, TranslationKey> = {
  PICKUP: "atPickup" as TranslationKey,
  DROP: "atHandover" as TranslationKey,
  FINAL: "tripPayment" as TranslationKey,
};
function isStageDue(order: ActiveOrder, stage: string): boolean {
  const status = order.status;

  if (stage === "PICKUP") {
    return [
      "AT_STOP",
      "IN_TRANSIT",
      "AWAITING_PAYMENT",
      "COMPLETED",
    ].includes(status);
  }

  if (stage === "DROP") {
    return [
      "AWAITING_PAYMENT",
      "COMPLETED",
    ].includes(status);
  }

  if (stage === "FINAL") {
    return status === "COMPLETED";
  }

  return false;
}
export function PaymentPanel({
  order,
  busy,
  onCollect,
}: {
  order: ActiveOrder;
  busy: string | null;
  onCollect: (stage: string, method: "CASH" | "PHONEPE_PERSONAL") => void;
}) {
  const { t } = useLanguage();
  const stages = Object.entries(order.payment.stages);

  return (
    <Card title={t("payment" as TranslationKey)}>
      <ul className="space-y-4">
        {stages.map(([key, st]) => {
          const online = st.method === "CASHFREE";

          return (
            <li
              key={key}
              className="space-y-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-[#142B49]">
                  {STAGE_KEYS[key] ? t(STAGE_KEYS[key]) : key}
                </span>

                <span className="text-sm font-black tabular-nums text-[#142B49]">
                  {formatPaise(st.amountPaise)}
                </span>
              </div>

              {st.status === "PAID" && (
                <p className="text-xs font-bold text-emerald-700">
                  ✓ {t("paidOnline" as TranslationKey)}
                </p>
              )}

              {st.status === "COLLECTED" && (
                <p className="text-xs font-bold text-emerald-700">
                  ✓ {t("collected" as TranslationKey)} (
                  {st.method === "CASH"
                    ? t("cash" as TranslationKey)
                    : "PhonePe"}
                  )
                </p>
              )}

              {st.status === "PENDING" && online && (
                <p className="text-xs text-[#888078]">
                  {t("waitingOnlinePayment" as TranslationKey)}
                </p>
              )}

              {st.status === "PENDING" &&
                !online &&
                !isStageDue(order, key) && (
                  <p className="text-xs text-[#888078]">
                    {t("notDueYet" as TranslationKey)}
                  </p>
                )}

              {st.status === "PENDING" &&
                !online &&
                isStageDue(order, key) && (
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      disabled={busy !== null}
                      className={ui.btn}
                      onClick={() => onCollect(key, "CASH")}
                    >
                      {t("cashReceived" as TranslationKey)}
                    </button>

                    <button
                      type="button"
                      disabled={busy !== null}
                      className={ui.btn2}
                      onClick={() =>
                        onCollect(key, "PHONEPE_PERSONAL")
                      }
                    >
                      {t("phonePeReceived" as TranslationKey)}
                    </button>
                  </div>
                )}
            </li>
          );
        })}
      </ul>

      {order.payment.method !== "CASHFREE" && (
        <p className="rounded-xl bg-[#FFFAF6] p-3 text-xs leading-5 text-[#777777]">
          {t("paymentSettlementInfo" as TranslationKey)}
        </p>
      )}
    </Card>
  );
}

export function ExtrasPanel({
  order,
  busy,
  onSave,
}: {
  order: ActiveOrder;
  busy: boolean;
  onSave: (p: {
    tollPaise: number;
    parkingPaise: number;
    receiptUrl?: string;
  }) => void;
}) {
  const { t } = useLanguage();

  const ex = order.extras;

  const [toll, setToll] = useState(
    ex?.tollPaise ? String(ex.tollPaise / 100) : ""
  );

  const [parking, setParking] = useState(
    ex?.parkingPaise ? String(ex.parkingPaise / 100) : ""
  );

  const [receipt, setReceipt] = useState<string[]>(
    ex?.receiptUrl ? [ex.receiptUrl] : []
  );

  return (
    <Card title={t("tollParking" as TranslationKey)}>
      {ex && ex.waitingMinutes > 0 && (
        <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#77716B]">
          {t("waitingSoFar" as TranslationKey)}:{" "}
          {ex.waitingMinutes} min · {formatPaise(ex.waitingPaise)}{" "}
          ({t("pricedByErp" as TranslationKey)})
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-xs font-bold text-[#526174]">
            {t("tollAmount" as TranslationKey)}
          </span>

          <input
            className={ui.field}
            inputMode="decimal"
            placeholder={t("tollPlaceholder" as TranslationKey)}
            value={toll}
            onChange={(e) => setToll(e.target.value)}
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-xs font-bold text-[#526174]">
            {t("parkingAmount" as TranslationKey)}
          </span>

          <input
            className={ui.field}
            inputMode="decimal"
            placeholder={t("parkingPlaceholder" as TranslationKey)}
            value={parking}
            onChange={(e) => setParking(e.target.value)}
          />
        </label>
      </div>

      <PhotoCapture
        label={t("receiptOptional" as TranslationKey)}
        folder={`trip-${order.id}-receipt`}
        urls={receipt}
        onChange={setReceipt}
        min={0}
        max={1}
      />

      <button
        type="button"
        disabled={busy}
        className={ui.btn2}
        onClick={() =>
          onSave({
            tollPaise: rupeesToPaise(toll),
            parkingPaise: rupeesToPaise(parking),
            receiptUrl: receipt[0],
          })
        }
      >
        {busy
          ? t("saving" as TranslationKey)
          : t("saveTollParking" as TranslationKey)}
      </button>
    </Card>
  );
}

const REASONS: Array<[string, TranslationKey]> = [
  ["CUSTOMER_NO_SHOW", "customerDidNotShow" as TranslationKey],
  ["WRONG_ADDRESS", "wrongAddress" as TranslationKey],
  ["VEHICLE_PROBLEM", "vehicleProblem" as TranslationKey],
  ["PERSONAL_EMERGENCY", "personalEmergency" as TranslationKey],
  ["OTHER", "other" as TranslationKey],
];

export function CancelPanel({
  order,
  busy,
  onCancel,
}: {
  order: ActiveOrder;
  busy: boolean;
  onCancel: (reason: string) => Promise<boolean>;
}) {
  const { t } = useLanguage();

  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");

  const arrived = order.stops[0]?.status === "ARRIVED";
  const fee = formatPaise(order.fareSnapshot.cancelFeePaise);

  if (!open) {
    return (
      <button
        type="button"
        className="w-full rounded-xl py-3 text-center text-sm font-bold text-red-600 transition hover:bg-red-50"
        onClick={() => setOpen(true)}
      >
        {t("cancelThisTrip" as TranslationKey)}
      </button>
    );
  }

  return (
    <Card title={t("cancelTrip" as TranslationKey)}>
      <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-xs leading-5 text-red-700">
        {t("selectCancelReason" as TranslationKey)}
      </div>

      <select
        className={ui.field}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      >
        <option value="">
          {t("chooseReason" as TranslationKey)}
        </option>

        {REASONS.map(([value, key]) => (
          <option key={value} value={value}>
            {t(key)}
          </option>
        ))}
      </select>

      <div className="rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#777777]">
        {reason === "CUSTOMER_NO_SHOW"
          ? t("customerCancelFee" as TranslationKey, { fee })
          : arrived
            ? t("arrivedCancelFee" as TranslationKey, { fee })
            : t("noFeeBeforeArrival" as TranslationKey)}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          className={ui.btn2}
          onClick={() => setOpen(false)}
        >
          {t("keepTrip" as TranslationKey)}
        </button>

        <button
          type="button"
          disabled={!reason || busy}
          className="w-full rounded-xl bg-red-600 py-3 text-sm font-extrabold text-white transition hover:bg-red-700 disabled:opacity-40"
          onClick={async () => {
            if (window.confirm(t("confirmCancelTrip" as TranslationKey))) {
              const cancelled = await onCancel(reason);

              if (cancelled) {
                setOpen(false);
                setReason("");
              }
            }
          }}
        >
          {busy
            ? t("cancelling" as TranslationKey)
            : t("confirmCancel" as TranslationKey)}
        </button>
      </div>
    </Card>
  );
}

export function TripHeader({
  title,
  order,
  target,
}: {
  title: string;
  order: ActiveOrder;
  target: NavTarget | null;
}) {
  const { t } = useLanguage();

  const stop = order.stops[order.currentStopIndex];

  const destination =
    target ??
    (stop
      ? {
          name: stop.name,
          address: stop.address,
          lat: stop.lat,
          lng: stop.lng,
        }
      : null);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5">
        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
            JUONE CAPTAIN
          </p>

          <h1 className="mt-1 break-words text-lg font-black text-[#142B49] sm:text-xl">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <SosButton orderId={order.id} />
          <StatusPill status={order.status} />
        </div>
      </div>

      {order.batchId && (
        <BatchRouteBar
          batchId={order.batchId}
          currentOrderId={order.id}
        />
      )}

      {order.schedule && (
        <p className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#6F6258]">
          <b className="text-[#142B49]">
            {t("scheduledPickup" as TranslationKey)}:
          </b>{" "}
          {new Date(order.schedule.pickupAtMs).toLocaleString("en-IN")}
        </p>
      )}

      {order.outstation && (
        <Card title={t("outstationTrip" as TranslationKey)}>
          <p className="text-sm leading-6 text-[#526174]">
            {t("to" as TranslationKey)}{" "}
            <b className="text-[#142B49]">
              {order.outstation.destinationName}
            </b>
            {" "}· {order.outstation.days}{" "}
            {order.outstation.days > 1
              ? t("days" as TranslationKey)
              : t("oneDay" as TranslationKey)}
            {order.outstation.roundTrip
              ? ` · ${t("roundTrip" as TranslationKey)}`
              : ` · ${t("oneWay" as TranslationKey)}`}
          </p>

          {order.outstation.returnAtMs && (
            <p className="text-xs text-[#888078]">
              {t("returnLabel" as TranslationKey)}:{" "}
              {new Date(
                order.outstation.returnAtMs
              ).toLocaleString("en-IN")}
            </p>
          )}
        </Card>
      )}

      <DeliveryStepper
        stops={order.stops}
        currentIndex={order.currentStopIndex}
        status={order.status}
                service={order.service}
        category={order.category}
      />

      {destination && stop && (
        <Card>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1E5] text-sm">
              📍
            </span>

            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
              {t("goTo" as TranslationKey)}{" "}
              {stopWord(
                order.service,
                order.category,
                stop.type,
                t
              )}
            </div>
          </div>

          <div className="text-base font-extrabold text-[#142B49]">
            {destination.name}
          </div>

          <div className="text-sm leading-5 text-[#888078]">
            {destination.address}
          </div>

          <ExternalNavButton
            lat={destination.lat}
            lng={destination.lng}
            mode={modeForVehicle(order.vehicleClass)}
            label={t("openInMaps" as TranslationKey)}
            className="w-full"
          />
        </Card>
      )}
    </>
  );
}

export const helperTaskAt = (
  o: ActiveOrder,
  t: StopType
): "loading" | "unloading" | null =>
  o.helpers && t === "PICKUP" && o.helpers.loading
    ? "loading"
    : o.helpers && t === "DROP" && o.helpers.unloading
      ? "unloading"
      : null;

export function HelperTask({
  order,
  stop,
  done,
  onChange,
}: {
  order: ActiveOrder;
  stop: TripStop;
  done: boolean;
  onChange: (v: boolean) => void;
}) {
  const { t } = useLanguage();

  const task = helperTaskAt(order, stop.type);

  if (!task) return null;

  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm font-semibold text-[#142B49] shadow-sm transition hover:border-[#F3C5A4]">
      <input
        type="checkbox"
        checked={done}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 accent-[#F47B20]"
      />

      <span className="flex-1">
        {order.helpers!.count}{" "}
        {order.helpers!.count > 1
          ? t("helpers" as TranslationKey)
          : t("helper" as TranslationKey)}{" "}
        {task === "loading"
          ? t("loadingTask" as TranslationKey)
          : t("unloadingTask" as TranslationKey)}{" "}
        {t("goods" as TranslationKey)}
      </span>
    </label>
  );
}

const Stars = ({
  value,
  disabled,
  onPick,
}: {
  value: number;
  disabled: boolean;
  onPick: (n: number) => void;
}) => (
  <div className="flex justify-center gap-2">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        disabled={disabled}
        aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
        onClick={() => onPick(n)}
        className={`text-3xl transition hover:scale-110 disabled:cursor-not-allowed ${
          n <= value
            ? "text-amber-500"
            : "text-[#D8CEC5]"
        }`}
      >
        ★
      </button>
    ))}
  </div>
);

export { Stars };

export function TripSummary({
  order,
  onDone,
}: {
  order: ActiveOrder;
  onDone: () => void;
}) {
  const { t } = useLanguage();

  const [stars, setStars] = useState(order.captainRating?.stars ?? 0);
  const [saved, setSaved] = useState(!!order.captainRating);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const st = order.settlement;

  const rate = async (n: number) => {
    setStars(n);
    setBusy(true);
    setErr(null);

    try {
      await httpsCallable(functions, "rateCustomer")({
        orderId: order.id,
        stars: n,
      });

      setSaved(true);
    } catch (e) {
      setErr(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  const title =
    order.status === "COMPLETED"
      ? t("tripCompleted" as TranslationKey)
      : order.status === "CANCELLED"
        ? t("tripCancelled" as TranslationKey)
        : order.status === "RETURNED_TO_STORE"
          ? t("orderReturnedStore" as TranslationKey)
          : t("tripEnded" as TranslationKey);

  return (
    <main className="mx-auto w-full max-w-3xl space-y-5 bg-[#FFFAF6] px-3 pb-8 pt-3 sm:px-5">
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#0C1D34] via-[#142B49] to-[#193653] p-5 text-white shadow-lg sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-2xl">
            {order.status === "COMPLETED" ? "✓" : "🧾"}
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFB77F]">
              JUONE CAPTAIN
            </p>

            <h1 className="mt-1 text-xl font-black sm:text-2xl">
              {title}
            </h1>
          </div>
        </div>
      </section>

      {order.status === "CANCELLED" &&
        order.cancel?.by === "VENDOR" && (
          <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
            {t("storeCancelledOrder" as TranslationKey)}
          </div>
        )}

      {order.status === "CANCELLED" &&
        order.cancel &&
        order.cancel.by !== "VENDOR" && (
          <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
            {order.cancel.feePaise > 0
              ? order.cancel.chargedTo === "CUSTOMER"
                ? t("customerCancelFee" as TranslationKey, {
                    fee: formatPaise(order.cancel.feePaise),
                  })
                : t("arrivedCancelFee" as TranslationKey, {
                    fee: formatPaise(order.cancel.feePaise),
                  })
              : t("noFeeCharged" as TranslationKey)}
          </div>
        )}

      {order.status === "RETURNED_TO_STORE" && (
        <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 text-sm leading-6 text-[#526174]">
          {t("customerUnreachable" as TranslationKey)}
        </div>
      )}

      {st && (
        <Card title={t("settlement" as TranslationKey)}>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-[#777777]">
                {t("creditedToWallet" as TranslationKey)}
              </dt>

              <dd className="font-extrabold text-emerald-700">
                {formatPaise(st.creditPaise)}
              </dd>
            </div>

            <div className="flex justify-between gap-3">
              <dt className="text-[#777777]">
                {t("addedToDues" as TranslationKey)}
              </dt>

              <dd className="font-extrabold text-[#C9560A]">
                {formatPaise(st.duePaise)}
              </dd>
            </div>

            <div className="flex flex-col gap-2 border-t border-[#F0E5DC] pt-3 text-xs text-[#888078] sm:flex-row sm:justify-between">
              <dt>
                {t("commissionPlatformGst" as TranslationKey)}
              </dt>

              <dd className="font-semibold tabular-nums">
                {formatPaise(st.commissionPaise)} ·{" "}
                {formatPaise(st.platformFeePaise)} ·{" "}
                {formatPaise(st.gstPaise)}
              </dd>
            </div>
          </dl>
        </Card>
      )}

      {order.deposit?.refundPaise !== undefined &&
        order.deposit.status === "REFUND_PENDING_ERP" && (
          <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4 text-sm text-[#5F554D]">
            {t("securityDepositReturn" as TranslationKey)}:{" "}

            <b className="text-[#142B49]">
              {formatPaise(order.deposit.refundPaise)}
            </b>
          </div>
        )}

      {order.status === "COMPLETED" && (
        <Card title={t("rateCustomer" as TranslationKey)}>
          <p className="text-center text-xs text-[#888078]">
            {t("customerExperience" as TranslationKey)}
          </p>

          <Stars
            value={stars}
            disabled={busy || saved}
            onPick={rate}
          />

          {saved && (
            <p className="text-center text-xs font-bold text-emerald-700">
              {t("thanksForRating" as TranslationKey)}
            </p>
          )}

          {busy && (
            <p className="text-center text-xs text-[#C9560A]">
              {t("savingRating" as TranslationKey)}
            </p>
          )}

          {err && (
            <p className="text-xs text-red-600">{err}</p>
          )}
        </Card>
      )}

      <Link
        href={`/support?orderId=${order.id}&category=REFUND&returnTo=/captain/ride/incoming`}
        className="block rounded-xl border border-[#E9D7C7] bg-white p-3 text-center text-sm font-bold text-[#A95616] transition hover:bg-[#FFF7F0]"
      >
        {t("reportProblemRefund" as TranslationKey)}
      </Link>

      <button
        type="button"
        className={ui.btn}
        onClick={onDone}
      >
        {t("done" as TranslationKey)}
      </button>
    </main>
  );
}

/** Loading, no trip, and finished-trip screens. The body only renders for a live order. */
export function TripGate({
  order,
  loading,
  home,
  onDone,
  children,
}: {
  order: ActiveOrder | null;
  loading: boolean;
  home: string;
  onDone: () => void;
  children: (o: ActiveOrder) => ReactNode;
}) {
  const { t } = useLanguage();

  if (loading) {
    return (
      <main className="flex min-h-[250px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-6 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#F6D5BE] border-t-[#F47B20]" />

        <p className="text-sm font-semibold text-[#526174]">
          {t("loadingTrip" as TranslationKey)}
        </p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="mx-auto flex min-h-[300px] w-full max-w-3xl flex-col items-center justify-center gap-4 rounded-3xl border border-[#E9E2DC] bg-white p-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E5] text-3xl">
          🛵
        </div>

        <div>
          <h1 className="text-xl font-black text-[#142B49]">
            {t("noActiveTrip" as TranslationKey)}
          </h1>

          <p className="mt-1 text-sm text-[#888078]">
            {t("noActiveTripDesc" as TranslationKey)}
          </p>
        </div>

        <Link
          href={home}
          className="inline-block rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:brightness-105"
        >
          {t("lookForOrders" as TranslationKey)}
        </Link>
      </main>
    );
  }

  if (TERMINAL.includes(order.status)) {
    return <TripSummary order={order} onDone={onDone} />;
  }

  return <>{children(order)}</>;
}