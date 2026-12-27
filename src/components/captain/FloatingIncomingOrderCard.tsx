// // // // // // src/components/captain/FloatingIncomingOrderCard.tsx
// // // // // "use client";

// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useRouter } from "next/navigation";
// // // // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // // // import { app } from "@/lib/firebase";
// // // // // import { formatPaise } from "@/utils/currency";
// // // // // import { formatDistanceMeters } from "@/utils/haversine";

// // // // // export interface IncomingOffer {
// // // // //   offerId: string;
// // // // //   orderId: string;
// // // // //   serviceType?: string;
// // // // //   vehicleType?: string;
// // // // //   totalPaise: number;
// // // // //   distanceMeters: number;
// // // // //   pickup?: { address?: string; lat?: number; lng?: number; latitude?: number; longitude?: number };
// // // // //   drop?: { address?: string; lat?: number; lng?: number; latitude?: number; longitude?: number };
// // // // //   expiresAt?: { seconds: number };
// // // // //   status: string;
// // // // //   notes?: string;
// // // // // }

// // // // // export type OrderCategoryFilter =
// // // // //   | "ALL"
// // // // //   | "RIDES"
// // // // //   | "FOOD"
// // // // //   | "GROCERY"
// // // // //   | "PHARMACY"
// // // // //   | "PARCEL";

// // // // // export function getOfferCategoryKey(
// // // // //   serviceType?: string,
// // // // //   notes?: string
// // // // // ): "RIDES" | "FOOD" | "GROCERY" | "PHARMACY" | "PARCEL" {
// // // // //   const cat = getOrderCategoryMeta(serviceType, notes).categoryKey;
// // // // //   if (cat === "FOOD") return "FOOD";
// // // // //   if (cat === "GROCERY") return "GROCERY";
// // // // //   if (cat === "PHARMACY") return "PHARMACY";
// // // // //   if (cat === "PARCEL") return "PARCEL";
// // // // //   return "RIDES";
// // // // // }

// // // // // export function getOrderCategoryMeta(serviceType?: string, notes?: string) {
// // // // //   const type = (serviceType || "JURIDE").toUpperCase();
// // // // //   if (type === "JUFOOD" || type.includes("FOOD")) {
// // // // //     return {
// // // // //       categoryKey: "FOOD" as const,
// // // // //       notificationTitle: "New Food Delivery Request",
// // // // //       label: "JUCART | Food Delivery",
// // // // //       icon: "🍔",
// // // // //       badgeColor: "bg-orange-100 text-orange-800 border-orange-200",
// // // // //     };
// // // // //   }
// // // // //   if (type.includes("GROCERY")) {
// // // // //     return {
// // // // //       categoryKey: "GROCERY" as const,
// // // // //       notificationTitle: "New Grocery Delivery Request",
// // // // //       label: "JUCART | Grocery Delivery",
// // // // //       icon: "🛒",
// // // // //       badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
// // // // //     };
// // // // //   }
// // // // //   if (type.includes("PHARMACY")) {
// // // // //     return {
// // // // //       categoryKey: "PHARMACY" as const,
// // // // //       notificationTitle: "New Pharmacy Delivery Request",
// // // // //       label: "JUCART | Pharmacy Delivery",
// // // // //       icon: "💊",
// // // // //       badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
// // // // //     };
// // // // //   }
// // // // //   if (type === "JUPARCEL" || (type === "JULOGISTICS" && notes?.includes("10")) || type.includes("PARCEL")) {
// // // // //     return {
// // // // //       categoryKey: "PARCEL" as const,
// // // // //       notificationTitle: "New Small Parcel Request",
// // // // //       label: "JUPARCEL | Parcel Delivery (<10 kg)",
// // // // //       icon: "📦",
// // // // //       badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
// // // // //     };
// // // // //   }
// // // // //   if (type === "JURENTALS" || type.includes("RENTAL")) {
// // // // //     return {
// // // // //       categoryKey: "OTHER" as const,
// // // // //       notificationTitle: "New Vehicle Rental Request",
// // // // //       label: "JURENTALS | Vehicle Rental",
// // // // //       icon: "🚘",
// // // // //       badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
// // // // //     };
// // // // //   }
// // // // //   if (type === "JUPACKERS" || type.includes("PACKER")) {
// // // // //     return {
// // // // //       categoryKey: "OTHER" as const,
// // // // //       notificationTitle: "New Packers & Movers Request",
// // // // //       label: "JUPACKERS | Shifting & Moving",
// // // // //       icon: "🚛",
// // // // //       badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
// // // // //     };
// // // // //   }
// // // // //   if (type === "JULOGISTICS" || type.includes("LOGISTICS")) {
// // // // //     return {
// // // // //       categoryKey: "OTHER" as const,
// // // // //       notificationTitle: "New Cargo Freight Request",
// // // // //       label: "JULOGISTICS | Cargo Freight",
// // // // //       icon: "🚚",
// // // // //       badgeColor: "bg-red-100 text-red-800 border-red-200",
// // // // //     };
// // // // //   }
// // // // //   return {
// // // // //     categoryKey: "RIDES" as const,
// // // // //     notificationTitle: "New Passenger Ride Request",
// // // // //     label: "JURIDE | Passenger Ride",
// // // // //     icon: "🚗",
// // // // //     badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
// // // // //   };
// // // // // }

// // // // // interface Props {
// // // // //   offers: IncomingOffer[];
// // // // //   onActionComplete?: () => void;
// // // // // }

// // // // // export function FloatingIncomingOrderCard({ offers, onActionComplete }: Props) {
// // // // //   const router = useRouter();
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [now, setNow] = useState(Date.now());

// // // // //   useEffect(() => {
// // // // //     const t = setInterval(() => setNow(Date.now()), 1000);
// // // // //     return () => clearInterval(t);
// // // // //   }, []);

// // // // //   if (!offers || offers.length === 0) return null;

// // // // //   const topOffer = offers[0];
// // // // //   const meta = getOrderCategoryMeta(topOffer.serviceType, topOffer.notes);

// // // // //   const expiresIn = topOffer.expiresAt
// // // // //     ? Math.max(0, Math.floor((topOffer.expiresAt.seconds * 1000 - now) / 1000))
// // // // //     : 30;

// // // // //   const respond = async (action: "ACCEPT" | "REJECT") => {
// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const functions = getFunctions(app, "asia-south1");
// // // // //       const fn = httpsCallable(functions, "respondToOffer");
// // // // //       await fn({ offerId: topOffer.offerId, action });

// // // // //       if (action === "ACCEPT") {
// // // // //         const type = (topOffer.serviceType || "JURIDE").toUpperCase();
// // // // //         if (type === "JUPACKERS" || type.includes("PACKER")) {
// // // // //           router.push(`/captain/packers/active?orderId=${topOffer.orderId}`);
// // // // //         } else if (type === "JURENTALS" || type.includes("RENTAL")) {
// // // // //           router.push(`/captain/rentals/active?orderId=${topOffer.orderId}`);
// // // // //         } else if (
// // // // //           type === "JULOGISTICS" ||
// // // // //           type === "JUPARCEL" ||
// // // // //           type.includes("PARCEL") ||
// // // // //           type.includes("LOGISTICS")
// // // // //         ) {
// // // // //           router.push(`/captain/logistics/active?orderId=${topOffer.orderId}`);
// // // // //         } else {
// // // // //           // JURIDE or JUCART (Food, Grocery, Pharmacy)
// // // // //           router.push(`/captain/ride/active?orderId=${topOffer.orderId}`);
// // // // //         }
// // // // //       }
// // // // //       if (onActionComplete) onActionComplete();
// // // // //     } catch (err: unknown) {
// // // // //       console.error(err);
// // // // //       alert(err instanceof Error ? err.message : "Action failed");
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="fixed inset-x-0 bottom-20 z-40 px-4 max-w-md mx-auto pointer-events-auto animate-in slide-in-from-bottom-5 duration-300">
// // // // //       <div className="overflow-hidden rounded-3xl border-2 border-yellow-400 bg-white p-5 shadow-2xl ring-4 ring-yellow-400/20">
// // // // //         {/* Header with Category Badge and Countdown */}
// // // // //         <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
// // // // //           <div className="flex items-center gap-2">
// // // // //             <span className="text-xl">{meta.icon}</span>
// // // // //             <span
// // // // //               className={`rounded-full border px-2.5 py-0.5 text-xs font-black uppercase tracking-wide ${meta.badgeColor}`}
// // // // //             >
// // // // //               {meta.label}
// // // // //             </span>
// // // // //           </div>

// // // // //           <div className="flex items-center gap-1.5 shrink-0">
// // // // //             <span
// // // // //               className={`rounded-full px-2.5 py-0.5 text-xs font-black ${
// // // // //                 expiresIn <= 10
// // // // //                   ? "bg-red-500 text-white animate-pulse"
// // // // //                   : "bg-gray-100 text-gray-800"
// // // // //               }`}
// // // // //             >
// // // // //               ⏱ {expiresIn}s
// // // // //             </span>
// // // // //             {offers.length > 1 && (
// // // // //               <span className="text-[11px] font-bold text-gray-400">
// // // // //                 +{offers.length - 1} more
// // // // //               </span>
// // // // //             )}
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Prominent Incoming Notification State */}
// // // // //         <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-1.5 border border-amber-500/25">
// // // // //           <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-ping shrink-0" />
// // // // //           <p className="text-xs font-black uppercase tracking-wider text-amber-950">
// // // // //             {meta.notificationTitle}
// // // // //           </p>
// // // // //         </div>

// // // // //         {/* Fare and Distance */}
// // // // //         <div className="flex items-baseline justify-between pt-3">
// // // // //           <div>
// // // // //             <p className="text-2xl font-black text-gray-900 tracking-tight">
// // // // //               {formatPaise(topOffer.totalPaise)}
// // // // //             </p>
// // // // //             <p className="text-xs font-semibold text-emerald-700">
// // // // //               Guaranteed fare including bonus
// // // // //             </p>
// // // // //           </div>
// // // // //           <div className="text-right">
// // // // //             <p className="text-sm font-black text-gray-900">
// // // // //               {formatDistanceMeters(topOffer.distanceMeters)}
// // // // //             </p>
// // // // //             <p className="text-xs text-gray-500 font-medium">Trip distance</p>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Pickup and Drop Details */}
// // // // //         <div className="mt-3.5 space-y-2 rounded-2xl bg-gray-50 p-3 text-xs font-semibold text-gray-700">
// // // // //           <div className="flex items-start gap-2">
// // // // //             <span className="text-emerald-600 mt-0.5">🟢</span>
// // // // //             <p className="truncate font-medium text-gray-900">
// // // // //               <span className="font-bold text-gray-500">Pickup: </span>
// // // // //               {topOffer.pickup?.address || "Customer Location"}
// // // // //             </p>
// // // // //           </div>
// // // // //           <div className="flex items-start gap-2">
// // // // //             <span className="text-red-500 mt-0.5">🏁</span>
// // // // //             <p className="truncate font-medium text-gray-900">
// // // // //               <span className="font-bold text-gray-500">Drop: </span>
// // // // //               {topOffer.drop?.address || "Destination Address"}
// // // // //             </p>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Action Buttons (Rapido yellow/green style) */}
// // // // //         <div className="mt-4 flex items-center gap-3">
// // // // //           <button
// // // // //             type="button"
// // // // //             disabled={loading}
// // // // //             onClick={() => respond("REJECT")}
// // // // //             className="flex-1 rounded-2xl border border-gray-300 bg-gray-100 py-3.5 text-xs font-extrabold text-gray-700 hover:bg-gray-200 transition active:scale-95 disabled:opacity-50"
// // // // //           >
// // // // //             Decline
// // // // //           </button>

// // // // //           <button
// // // // //             type="button"
// // // // //             disabled={loading}
// // // // //             onClick={() => respond("ACCEPT")}
// // // // //             className="flex-2 rounded-2xl bg-linear-to-r from-yellow-400 to-amber-500 py-3.5 text-sm font-black text-gray-950 shadow-md hover:from-yellow-500 hover:to-amber-600 transition active:scale-95 disabled:opacity-50"
// // // // //           >
// // // // //             {loading ? "Accepting…" : "Accept Order →"}
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }























// // // // // "use client";
// // // // // import { useState } from "react";
// // // // // import { usePathname, useRouter } from "next/navigation";
// // // // // import { useCrewResources, useIncomingPings, type Ping } from "@/hooks/useIncomingPings";
// // // // // import { CART_CATEGORY_LABEL, SERVICE_LABEL, activePathFor } from "@/lib/service-vehicle-map";
// // // // // import { fareLines, formatKm, formatPaise } from "@/utils/currency";

// // // // // const titleOf = (p: Ping) => (p.service === "JUCART" ? `${CART_CATEGORY_LABEL[p.category ?? "FOOD"]} delivery` : SERVICE_LABEL[p.service]);
// // // // // const storeWord = (p: Ping) => (p.category === "FOOD" ? "Restaurant" : p.category === "PHARMACY" ? "Pharmacy" : "Store"); // MART reads as a grocery store

// // // // // /** inline = full card with the fare breakdown (incoming page). Default = compact card pinned to the bottom of the screen. */
// // // // // export default function FloatingIncomingOrderCard({ inline = false }: { inline?: boolean }) {
// // // // //   const router = useRouter();
// // // // //   const pathname = usePathname();
// // // // //   const { pings, now, accept, decline, busy, error, clearError } = useIncomingPings();
// // // // //   const ping = pings[0];
// // // // //   const { trucks, maxCrew } = useCrewResources(!!ping?.packers);
// // // // //   const [truckId, setTruckId] = useState("");
// // // // //   const [crew, setCrew] = useState(1);

// // // // //   if (!inline && pathname?.startsWith("/captain/ride/incoming")) return null;
// // // // //   if (!ping) return inline ? <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">Waiting for new orders…</p> : null;

// // // // //   const f = ping.fareSnapshot;
// // // // //   const secondsLeft = Math.max(0, Math.ceil((ping.expiresAtMs - now) / 1000));
// // // // //   const span = ping.expiresAtMs - ping.createdAtMs || 30000;
// // // // //   const pct = Math.max(0, Math.min(100, ((ping.expiresAtMs - now) / span) * 100));
// // // // //   const isCart = ping.service === "JUCART";
// // // // //   const needsAssignment = !!ping.packers;
// // // // //   const canAccept = !needsAssignment || (!!truckId && crew >= 1 && crew <= maxCrew);
// // // // //   const working = busy === ping.id;

// // // // //   const onAccept = async () => {
// // // // //     const ok = await accept(ping, needsAssignment ? { vehicleId: truckId, crewCount: crew } : undefined);
// // // // //     if (ok) router.push(activePathFor(ping.service, ping.rentalMode ?? undefined));
// // // // //   };

// // // // //   return (
// // // // //     <div className={inline ? "space-y-3" : "fixed inset-x-0 bottom-0 z-50 p-3"}>
// // // // //       <div className="mx-auto max-w-md space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
// // // // //         <div className="flex items-start justify-between">
// // // // //           <div>
// // // // //             <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium">{titleOf(ping)}</span>
// // // // //             <div className="mt-1 text-2xl font-semibold">{formatPaise(f.farePaise)}</div>
// // // // //             <div className="text-xs text-gray-500">Trip fare · {formatKm(ping.distanceToPickupKm)} to {isCart ? storeWord(ping).toLowerCase() : "pickup"}</div>
// // // // //           </div>
// // // // //           <div className="text-2xl font-semibold tabular-nums">{secondsLeft}s</div>
// // // // //         </div>
// // // // //         <div className="h-1 rounded bg-gray-100"><div className="h-1 rounded bg-black" style={{ width: `${pct}%` }} /></div>

// // // // //         <ol className="space-y-2 text-sm">
// // // // //           {isCart ? (
// // // // //             <>
// // // // //               {(ping.vendorNames.length ? ping.vendorNames : [ping.pickup.name]).map((n, i) => (
// // // // //                 <li key={`${n}-${i}`}><b>{storeWord(ping)}{ping.vendorNames.length > 1 ? ` ${i + 1}` : ""}:</b> {n}{i === 0 && <span className="block text-xs text-gray-500">{ping.pickup.address}</span>}</li>
// // // // //               ))}
// // // // //               <li><b>Customer:</b> {ping.drop.address || ping.drop.name}</li>
// // // // //             </>
// // // // //           ) : (
// // // // //             <>
// // // // //               <li><b>Pickup:</b> {ping.pickup.name}<span className="block text-xs text-gray-500">{ping.pickup.address}</span></li>
// // // // //               {ping.stopCount > 2 && <li className="text-xs text-gray-500">+ {ping.stopCount - 2} more stop{ping.stopCount - 2 > 1 ? "s" : ""}</li>}
// // // // //               <li><b>Drop:</b> {ping.drop.name}<span className="block text-xs text-gray-500">{ping.drop.address}</span></li>
// // // // //             </>
// // // // //           )}
// // // // //         </ol>

// // // // //         {inline && (
// // // // //           <dl className="space-y-1 rounded-lg bg-gray-50 p-3 text-sm">
// // // // //             {fareLines(f).map((l) => (
// // // // //               <div key={l.label} className={`flex justify-between ${l.kind === "total" ? "border-t pt-1 font-semibold" : l.kind === "note" ? "text-xs text-gray-500" : ""}`}>
// // // // //                 <dt>{l.label}</dt><dd>{l.value}</dd>
// // // // //               </div>
// // // // //             ))}
// // // // //           </dl>
// // // // //         )}

// // // // //         {ping.cashToCollectPaise > 0 && <p className="rounded-lg bg-yellow-50 p-2 text-sm text-yellow-900">Cash order: collect {formatPaise(ping.cashToCollectPaise)} from the customer.</p>}
// // // // //         {ping.service === "JUPACKERS" && ping.packers && (
// // // // //           <p className="text-xs text-gray-600">{ping.packers.scope === "INTERCITY" ? "Intercity" : "Local"} move · {ping.packers.goods.map((g) => `${g.qty}× ${g.name}`).join(", ") || "goods list not provided"}</p>
// // // // //         )}

// // // // //         {needsAssignment && (
// // // // //           <div className="space-y-2">
// // // // //             <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={truckId} onChange={(e) => setTruckId(e.target.value)}>
// // // // //               <option value="">Choose truck</option>
// // // // //               {trucks.map((t) => <option key={t.id} value={t.id}>{t.registrationNumber} · {t.capacityKg} kg · {t.driverName}</option>)}
// // // // //             </select>
// // // // //             <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" type="number" min={1} max={maxCrew || undefined} value={crew}
// // // // //               onChange={(e) => setCrew(Number(e.target.value))} placeholder={`Crew on this job (max ${maxCrew})`} />
// // // // //           </div>
// // // // //         )}

// // // // //         {error && <p className="flex justify-between rounded-lg bg-red-50 p-2 text-xs text-red-700"><span>{error}</span><button type="button" className="underline" onClick={clearError}>OK</button></p>}
// // // // //         <div className="flex gap-2">
// // // // //           <button type="button" disabled={working} onClick={() => decline(ping)} className="w-full rounded-xl border border-gray-300 py-3 text-sm font-medium disabled:opacity-40">Decline</button>
// // // // //           <button type="button" disabled={working || !canAccept} onClick={onAccept} className="w-full rounded-xl bg-black py-3 text-sm font-medium text-white disabled:opacity-40">{working ? "Please wait…" : "Accept"}</button>
// // // // //         </div>
// // // // //         {pings.length > 1 && <p className="text-center text-xs text-gray-500">{pings.length - 1} more offer{pings.length > 2 ? "s" : ""} waiting</p>}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }













// // // // "use client";
// // // // import { useState } from "react";
// // // // import { usePathname, useRouter } from "next/navigation";
// // // // import { useCrewResources, useIncomingPings, type Ping } from "@/hooks/useIncomingPings";
// // // // import { CART_CATEGORY_LABEL, SERVICE_LABEL, activePathFor } from "@/lib/service-vehicle-map";
// // // // import { fareLines, formatKm, formatPaise } from "@/utils/currency";

// // // // const titleOf = (p: Ping) => (p.service === "JUCART" ? `${CART_CATEGORY_LABEL[p.category ?? "FOOD"]} delivery` : SERVICE_LABEL[p.service]);
// // // // const storeWord = (p: Ping) => (p.category === "FOOD" ? "Restaurant" : p.category === "PHARMACY" ? "Pharmacy" : "Store"); // MART reads as a grocery store

// // // // /** inline = full card with the fare breakdown (incoming page). Default = compact card pinned to the bottom of the screen. */
// // // // export default function FloatingIncomingOrderCard({ inline = false }: { inline?: boolean }) {
// // // //   const router = useRouter();
// // // //   const pathname = usePathname();
// // // //   const { pings, now, accept, decline, busy, error, clearError } = useIncomingPings();
// // // //   const ping = pings[0];
// // // //   const { trucks, maxCrew } = useCrewResources(!!ping?.packers);
// // // //   const [truckId, setTruckId] = useState("");
// // // //   const [crew, setCrew] = useState(1);

// // // //   if (!inline && pathname?.startsWith("/captain/ride/incoming")) return null;
// // // //   if (!ping) return inline ? <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">Waiting for new orders…</p> : null;

// // // //   const f = ping.fareSnapshot;
// // // //   const secondsLeft = Math.max(0, Math.ceil((ping.expiresAtMs - now) / 1000));
// // // //   const span = ping.expiresAtMs - ping.createdAtMs || 30000;
// // // //   const pct = Math.max(0, Math.min(100, ((ping.expiresAtMs - now) / span) * 100));
// // // //   const isCart = ping.service === "JUCART";
// // // //   const needsAssignment = !!ping.packers;
// // // //   const canAccept = !needsAssignment || (!!truckId && crew >= 1 && crew <= maxCrew);
// // // //   const working = busy === ping.id;

// // // //   const onAccept = async () => {
// // // //     const ok = await accept(ping, needsAssignment ? { vehicleId: truckId, crewCount: crew } : undefined);
// // // //     if (ok) router.push(activePathFor(ping.service, ping.rentalMode ?? undefined));
// // // //   };

// // // //   return (
// // // //     <div className={inline ? "space-y-3" : "fixed inset-x-0 bottom-0 z-50 p-3"}>
// // // //       <div className="mx-auto max-w-md space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
// // // //         <div className="flex items-start justify-between">
// // // //           <div>
// // // //             <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium">{titleOf(ping)}</span>
// // // //             <div className="mt-1 text-2xl font-semibold">{formatPaise(f.farePaise)}</div>
// // // //             <div className="text-xs text-gray-500">Trip fare · {formatKm(ping.distanceToPickupKm)} to {isCart ? storeWord(ping).toLowerCase() : "pickup"}</div>
// // // //           </div>
// // // //           <div className="text-2xl font-semibold tabular-nums">{secondsLeft}s</div>
// // // //         </div>
// // // //         <div className="h-1 rounded bg-gray-100"><div className="h-1 rounded bg-black" style={{ width: `${pct}%` }} /></div>

// // // //         <ol className="space-y-2 text-sm">
// // // //           {isCart ? (
// // // //             <>
// // // //               {(ping.vendorNames.length ? ping.vendorNames : [ping.pickup.name]).map((n, i) => (
// // // //                 <li key={`${n}-${i}`}><b>{storeWord(ping)}{ping.vendorNames.length > 1 ? ` ${i + 1}` : ""}:</b> {n}{i === 0 && <span className="block text-xs text-gray-500">{ping.pickup.address}</span>}</li>
// // // //               ))}
// // // //               <li><b>Customer:</b> {ping.drop.address || ping.drop.name}</li>
// // // //             </>
// // // //           ) : (
// // // //             <>
// // // //               <li><b>Pickup:</b> {ping.pickup.name}<span className="block text-xs text-gray-500">{ping.pickup.address}</span></li>
// // // //               {ping.stopCount > 2 && <li className="text-xs text-gray-500">+ {ping.stopCount - 2} more stop{ping.stopCount - 2 > 1 ? "s" : ""}</li>}
// // // //               <li><b>Drop:</b> {ping.drop.name}<span className="block text-xs text-gray-500">{ping.drop.address}</span></li>
// // // //             </>
// // // //           )}
// // // //         </ol>

// // // //         {/* Conditional metadata indicators added right below the stops list */}
// // // //         {ping.batchAddTo && (
// // // //           <p className="rounded-lg bg-blue-50 p-2 text-sm text-blue-900">
// // // //             Add to your current delivery (order {ping.batchSize} in your batch).
// // // //           </p>
// // // //         )}
// // // //         {ping.tripType === "OUTSTATION" && ping.outstation && (
// // // //           <p className="rounded-lg bg-purple-50 p-2 text-sm text-purple-900">
// // // //             Outstation to {ping.outstation.destinationName} · {ping.outstation.days} day(s)
// // // //             {ping.outstation.roundTrip ? " · round trip" : " · one way"}
// // // //           </p>
// // // //         )}
// // // //         {ping.scheduledAtMs && (
// // // //           <p className="text-xs text-gray-600">
// // // //             Scheduled pickup: {new Date(ping.scheduledAtMs).toLocaleString("en-IN")}
// // // //           </p>
// // // //         )}
// // // //         {!!ping.helperCount && (
// // // //           <p className="text-xs text-gray-600">
// // // //             {ping.helperCount} helper(s) requested. Arrange them before pickup.
// // // //           </p>
// // // //         )}

// // // //         {inline && (
// // // //           <dl className="space-y-1 rounded-lg bg-gray-50 p-3 text-sm">
// // // //             {fareLines(f).map((l) => (
// // // //               <div key={l.label} className={`flex justify-between ${l.kind === "total" ? "border-t pt-1 font-semibold" : l.kind === "note" ? "text-xs text-gray-500" : ""}`}>
// // // //                 <dt>{l.label}</dt><dd>{l.value}</dd>
// // // //               </div>
// // // //             ))}
// // // //           </dl>
// // // //         )}

// // // //         {ping.cashToCollectPaise > 0 && <p className="rounded-lg bg-yellow-50 p-2 text-sm text-yellow-900">Cash order: collect {formatPaise(ping.cashToCollectPaise)} from the customer.</p>}
// // // //         {ping.service === "JUPACKERS" && ping.packers && (
// // // //           <p className="text-xs text-gray-600">{ping.packers.scope === "INTERCITY" ? "Intercity" : "Local"} move · {ping.packers.goods.map((g) => `${g.qty}× ${g.name}`).join(", ") || "goods list not provided"}</p>
// // // //         )}

// // // //         {needsAssignment && (
// // // //           <div className="space-y-2">
// // // //             <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={truckId} onChange={(e) => setTruckId(e.target.value)}>
// // // //               <option value="">Choose truck</option>
// // // //               {trucks.map((t) => <option key={t.id} value={t.id}>{t.registrationNumber} · {t.capacityKg} kg · {t.driverName}</option>)}
// // // //             </select>
// // // //             <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" type="number" min={1} max={maxCrew || undefined} value={crew}
// // // //               onChange={(e) => setCrew(Number(e.target.value))} placeholder={`Crew on this job (max ${maxCrew})`} />
// // // //           </div>
// // // //         )}

// // // //         {error && <p className="flex justify-between rounded-lg bg-red-50 p-2 text-xs text-red-700"><span>{error}</span><button type="button" className="underline" onClick={clearError}>OK</button></p>}
// // // //         <div className="flex gap-2">
// // // //           <button type="button" disabled={working} onClick={() => decline(ping)} className="w-full rounded-xl border border-gray-300 py-3 text-sm font-medium disabled:opacity-40">Decline</button>
// // // //           <button type="button" disabled={working || !canAccept} onClick={onAccept} className="w-full rounded-xl bg-black py-3 text-sm font-medium text-white disabled:opacity-40">{working ? "Please wait…" : "Accept"}</button>
// // // //         </div>
// // // //         {pings.length > 1 && <p className="text-center text-xs text-gray-500">{pings.length - 1} more offer{pings.length > 2 ? "s" : ""} waiting</p>}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // } 












// // // // "use client";
// // // // import { useState } from "react";
// // // // import { usePathname, useRouter } from "next/navigation";
// // // // import { useCrewResources, useIncomingPings, type Ping } from "@/hooks/useIncomingPings";
// // // // import { CART_CATEGORY_LABEL, SERVICE_LABEL, activePathFor } from "@/lib/service-vehicle-map";
// // // // import { fareLines, formatKm, formatPaise } from "@/utils/currency";

// // // // const titleOf = (p: Ping) => (p.service === "JUCART" ? `${CART_CATEGORY_LABEL[p.category ?? "FOOD"]} delivery` : SERVICE_LABEL[p.service]);
// // // // const storeWord = (p: Ping) => (p.category === "FOOD" ? "Restaurant" : p.category === "PHARMACY" ? "Pharmacy" : "Store"); // MART reads as a grocery store

// // // // /** inline = full card with the fare breakdown (incoming page). Default = compact card pinned to the bottom of the screen. */
// // // // export default function FloatingIncomingOrderCard({ inline = false }: { inline?: boolean }) {
// // // //   const router = useRouter();
// // // //   const pathname = usePathname();
// // // //   const { pings, now, accept, decline, busy, error, clearError } = useIncomingPings();
// // // //   const ping = pings[0];
// // // //   const { trucks, maxCrew } = useCrewResources(!!ping?.packers);
// // // //   const [truckId, setTruckId] = useState("");
// // // //   const [crew, setCrew] = useState(1);

// // // //   if (!inline && pathname?.startsWith("/captain/ride/incoming")) return null;
// // // //   if (!ping) return inline ? <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">Waiting for new orders…</p> : null;

// // // //   const f = ping.fareSnapshot;
// // // //   const secondsLeft = Math.max(0, Math.ceil((ping.expiresAtMs - now) / 1000));
// // // //   const span = ping.expiresAtMs - ping.createdAtMs || 30000;
// // // //   const pct = Math.max(0, Math.min(100, ((ping.expiresAtMs - now) / span) * 100));
// // // //   const isCart = ping.service === "JUCART";
// // // //   const needsAssignment = !!ping.packers;
// // // //   const canAccept = !needsAssignment || (!!truckId && crew >= 1 && crew <= maxCrew);
// // // //   const working = busy === ping.id;

// // // //   const onAccept = async () => {
// // // //     const ok = await accept(ping, needsAssignment ? { vehicleId: truckId, crewCount: crew } : undefined);
// // // //     if (ok) router.push(activePathFor(ping.service, ping.rentalMode ?? undefined));
// // // //   };

// // // //   return (
// // // //     <div className={inline ? "space-y-3" : "fixed inset-x-0 bottom-0 z-50 p-3"}>
// // // //       <div className="mx-auto max-w-md space-y-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl">
// // // //         <div className="flex items-start justify-between">
// // // //           <div>
// // // //             <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium">{titleOf(ping)}</span>
// // // //             <div className="mt-1 text-2xl font-semibold">{formatPaise(f.farePaise)}</div>
// // // //             <div className="text-xs text-gray-500">Trip fare · {formatKm(ping.distanceToPickupKm)} to {isCart ? storeWord(ping).toLowerCase() : "pickup"}</div>
// // // //           </div>
// // // //           <div className="text-2xl font-semibold tabular-nums">{secondsLeft}s</div>
// // // //         </div>
// // // //         <div className="h-1 rounded bg-gray-100"><div className="h-1 rounded bg-black" style={{ width: `${pct}%` }} /></div>

// // // //         <ol className="space-y-2 text-sm">
// // // //           {isCart ? (
// // // //             <>
// // // //               {(ping.vendorNames.length ? ping.vendorNames : [ping.pickup.name]).map((n, i) => (
// // // //                 <li key={`${n}-${i}`}><b>{storeWord(ping)}{ping.vendorNames.length > 1 ? ` ${i + 1}` : ""}:</b> {n}{i === 0 && <span className="block text-xs text-gray-500">{ping.pickup.address}</span>}</li>
// // // //               ))}
// // // //               <li><b>Customer:</b> {ping.drop.address || ping.drop.name}</li>
// // // //             </>
// // // //           ) : (
// // // //             <>
// // // //               <li><b>Pickup:</b> {ping.pickup.name}<span className="block text-xs text-gray-500">{ping.pickup.address}</span></li>
// // // //               {ping.stopCount > 2 && <li className="text-xs text-gray-500">+ {ping.stopCount - 2} more stop{ping.stopCount - 2 > 1 ? "s" : ""}</li>}
// // // //               <li><b>Drop:</b> {ping.drop.name}<span className="block text-xs text-gray-500">{ping.drop.address}</span></li>
// // // //             </>
// // // //           )}
// // // //         </ol>

// // // //         {/* Conditional metadata indicators added right below the stops list */}
// // // //         {ping.batchAddTo && (
// // // //           <p className="rounded-lg bg-blue-50 p-2 text-sm text-blue-900">
// // // //             Add to your current delivery (order {ping.batchSize} in your batch).
// // // //           </p>
// // // //         )}
// // // //         {ping.tripType === "OUTSTATION" && ping.outstation && (
// // // //           <p className="rounded-lg bg-purple-50 p-2 text-sm text-purple-900">
// // // //             Outstation to {ping.outstation.destinationName} · {ping.outstation.days} day(s)
// // // //             {ping.outstation.roundTrip ? " · round trip" : " · one way"}
// // // //           </p>
// // // //         )}
// // // //         {ping.scheduledAtMs && (
// // // //           <p className="text-xs text-gray-600">
// // // //             Scheduled pickup: {new Date(ping.scheduledAtMs).toLocaleString("en-IN")}
// // // //           </p>
// // // //         )}
// // // //         {!!ping.helperCount && (
// // // //           <p className="text-xs text-gray-600">
// // // //             {ping.helperCount} helper(s) requested. Arrange them before pickup.
// // // //           </p>
// // // //         )}

// // // //         {inline && (
// // // //           <dl className="space-y-1 rounded-lg bg-gray-50 p-3 text-sm">
// // // //             {fareLines(f).map((l) => (
// // // //               <div key={l.label} className={`flex justify-between ${l.kind === "total" ? "border-t pt-1 font-semibold" : l.kind === "note" ? "text-xs text-gray-500" : ""}`}>
// // // //                 <dt>{l.label}</dt><dd>{l.value}</dd>
// // // //               </div>
// // // //             ))}
// // // //           </dl>
// // // //         )}

// // // //         {ping.cashToCollectPaise > 0 && <p className="rounded-lg bg-yellow-50 p-2 text-sm text-yellow-900">Cash order: collect {formatPaise(ping.cashToCollectPaise)} from the customer.</p>}
// // // //         {ping.service === "JUPACKERS" && ping.packers && (
// // // //           <p className="text-xs text-gray-600">{ping.packers.scope === "INTERCITY" ? "Intercity" : "Local"} move · {ping.packers.goods.map((g) => `${g.qty}× ${g.name}`).join(", ") || "goods list not provided"}</p>
// // // //         )}

// // // //         {needsAssignment && (
// // // //           <div className="space-y-2">
// // // //             <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={truckId} onChange={(e) => setTruckId(e.target.value)}>
// // // //               <option value="">Choose truck</option>
// // // //               {trucks.map((t) => <option key={t.id} value={t.id}>{t.registrationNumber} · {t.capacityKg} kg · {t.driverName}</option>)}
// // // //             </select>
// // // //             <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" type="number" min={1} max={maxCrew || undefined} value={crew}
// // // //               onChange={(e) => setCrew(Number(e.target.value))} placeholder={`Crew on this job (max ${maxCrew})`} />
// // // //           </div>
// // // //         )}

// // // //         {error && <p className="flex justify-between rounded-lg bg-red-50 p-2 text-xs text-red-700"><span>{error}</span><button type="button" className="underline" onClick={clearError}>OK</button></p>}
// // // //         <div className="flex gap-2">
// // // //           <button type="button" disabled={working} onClick={() => decline(ping)} className="w-full rounded-xl border border-gray-300 py-3 text-sm font-medium disabled:opacity-40">Decline</button>
// // // //           <button type="button" disabled={working || !canAccept} onClick={onAccept} className="w-full rounded-xl bg-black py-3 text-sm font-medium text-white disabled:opacity-40">{working ? "Please wait…" : "Accept"}</button>
// // // //         </div>
// // // //         {pings.length > 1 && <p className="text-center text-xs text-gray-500">{pings.length - 1} more offer{pings.length > 2 ? "s" : ""} waiting</p>}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }



















// // // "use client";

// // // import { useState } from "react";
// // // import { usePathname, useRouter } from "next/navigation";
// // // import {
// // //   useCrewResources,
// // //   useIncomingPings,
// // //   type Ping,
// // // } from "@/hooks/useIncomingPings";
// // // import {
// // //   CART_CATEGORY_LABEL,
// // //   SERVICE_LABEL,
// // //   activePathFor,
// // // } from "@/lib/service-vehicle-map";
// // // import { fareLines, formatKm, formatPaise } from "@/utils/currency";

// // // export type OrderCategoryFilter =
// // //   | "ALL"
// // //   | "RIDES"
// // //   | "FOOD"
// // //   | "GROCERY"
// // //   | "PHARMACY"
// // //   | "PARCEL";

// // // export type OfferCategoryKey = Exclude<OrderCategoryFilter, "ALL">;

// // // export interface IncomingOffer {
// // //   offerId: string;
// // //   orderId?: string;
// // //   serviceType?: string;
// // //   vehicleType?: string;
// // //   totalPaise?: number;
// // //   distanceMeters?: number;
// // //   pickup?: { name?: string; address?: string };
// // //   drop?: { name?: string; address?: string };
// // //   expiresAt?: { seconds: number; nanoseconds?: number };
// // //   status?: string;
// // //   notes?: string;
// // // }

// // // export function getOfferCategoryKey(
// // //   serviceType?: string,
// // //   notes?: string,
// // // ): OfferCategoryKey {
// // //   const type = (serviceType ?? "").toUpperCase();
// // //   const note = (notes ?? "").toUpperCase();
// // //   const blob = `${type} ${note}`;

// // //   if (blob.includes("PHARM")) return "PHARMACY";
// // //   if (blob.includes("GROCERY") || blob.includes("MART")) return "GROCERY";
// // //   if (blob.includes("FOOD") || blob.includes("RESTAURANT")) return "FOOD";

// // //   if (
// // //     type === "JUPARCEL" ||
// // //     type === "JULOGISTICS" ||
// // //     type.includes("PARCEL") ||
// // //     type.includes("LOGISTIC") ||
// // //     note.includes("PARCEL")
// // //   ) {
// // //     return "PARCEL";
// // //   }

// // //   if (type === "JUCART" || type.includes("CART")) return "FOOD";

// // //   return "RIDES";
// // // }

// // // export function getOrderCategoryMeta(serviceType?: string, notes?: string) {
// // //   const key = getOfferCategoryKey(serviceType, notes);

// // //   const meta = {
// // //     RIDES: {
// // //       label: "Ride",
// // //       icon: "🚗",
// // //       badgeColor: "border-blue-200 bg-blue-50 text-blue-800",
// // //     },
// // //     FOOD: {
// // //       label: "Food",
// // //       icon: "🍔",
// // //       badgeColor: "border-orange-200 bg-orange-50 text-orange-800",
// // //     },
// // //     GROCERY: {
// // //       label: "Grocery",
// // //       icon: "🛒",
// // //       badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800",
// // //     },
// // //     PHARMACY: {
// // //       label: "Pharmacy",
// // //       icon: "💊",
// // //       badgeColor: "border-rose-200 bg-rose-50 text-rose-800",
// // //     },
// // //     PARCEL: {
// // //       label: "Parcel",
// // //       icon: "📦",
// // //       badgeColor: "border-teal-200 bg-teal-50 text-teal-800",
// // //     },
// // //   } as const;

// // //   return { key, ...meta[key] };
// // // }

// // // const titleOf = (p: Ping) =>
// // //   p.service === "JUCART"
// // //     ? `${CART_CATEGORY_LABEL[p.category ?? "FOOD"]} delivery`
// // //     : SERVICE_LABEL[p.service];

// // // const storeWord = (p: Ping) =>
// // //   p.category === "FOOD"
// // //     ? "Restaurant"
// // //     : p.category === "PHARMACY"
// // //       ? "Pharmacy"
// // //       : "Store";

// // // function DetailRow({
// // //   icon,
// // //   label,
// // //   value,
// // //   subValue,
// // // }: {
// // //   icon: string;
// // //   label: string;
// // //   value?: string;
// // //   subValue?: string;
// // // }) {
// // //   return (
// // //     <div className="flex items-start gap-3">
// // //       <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-sm shadow-sm">
// // //         {icon}
// // //       </span>
// // //       <div className="min-w-0 flex-1">
// // //         <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999]">
// // //           {label}
// // //         </p>
// // //         <p className="mt-1 break-words text-xs font-bold leading-5 text-[#172B49]">
// // //           {value || "Location not provided"}
// // //         </p>
// // //         {subValue && (
// // //           <p className="mt-0.5 break-words text-[11px] leading-5 text-[#777]">
// // //             {subValue}
// // //           </p>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // /**
// // //  * inline = full card with fare breakdown (incoming page).
// // //  * Default = compact card pinned to the bottom of the screen.
// // //  */
// // // export function FloatingIncomingOrderCard({
// // //   inline = false,
// // //   offers: _offers,
// // // }: {
// // //   inline?: boolean;
// // //   offers?: IncomingOffer[];
// // // }) {
// // //   const router = useRouter();
// // //   const pathname = usePathname();

// // //   const {
// // //     pings,
// // //     now,
// // //     accept,
// // //     decline,
// // //     busy,
// // //     error,
// // //     clearError,
// // //   } = useIncomingPings();

// // //   const ping = pings[0];

// // //   const { trucks, maxCrew } = useCrewResources(!!ping?.packers);

// // //   const [truckId, setTruckId] = useState("");
// // //   const [crew, setCrew] = useState(1);

// // //   if (!inline && pathname?.startsWith("/captain/ride/incoming")) {
// // //     return null;
// // //   }

// // //   if (!ping) {
// // //     return inline ? (
// // //       <div className="rounded-2xl border border-dashed border-[#E8D7C8] bg-white px-5 py-10 text-center">
// // //         <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1E7] text-2xl">
// // //           📡
// // //         </div>
// // //         <p className="mt-3 text-sm font-extrabold text-[#172B49]">
// // //           Waiting for new orders
// // //         </p>
// // //         <p className="mt-1 text-xs text-[#888]">
// // //           New customer requests will appear here.
// // //         </p>
// // //       </div>
// // //     ) : null;
// // //   }

// // //   const f = ping.fareSnapshot;

// // //   const secondsLeft = Math.max(
// // //     0,
// // //     Math.ceil((ping.expiresAtMs - now) / 1000),
// // //   );

// // //   const span = ping.expiresAtMs - ping.createdAtMs || 30000;

// // //   const pct = Math.max(
// // //     0,
// // //     Math.min(100, ((ping.expiresAtMs - now) / span) * 100),
// // //   );

// // //   const isCart = ping.service === "JUCART";
// // //   const needsAssignment = !!ping.packers;

// // //   const validCrew =
// // //     Number.isInteger(crew) &&
// // //     crew >= 1 &&
// // //     crew <= maxCrew;

// // //   const canAccept =
// // //     !needsAssignment || (!!truckId && validCrew);

// // //   const working = busy === ping.id;

// // //   const onAccept = async () => {
// // //     if (!canAccept || working) return;

// // //     const ok = await accept(
// // //       ping,
// // //       needsAssignment
// // //         ? {
// // //             vehicleId: truckId,
// // //             crewCount: crew,
// // //           }
// // //         : undefined,
// // //     );

// // //     if (ok) {
// // //       router.push(
// // //         activePathFor(ping.service, ping.rentalMode ?? undefined),
// // //       );
// // //     }
// // //   };

// // //   return (
// // //     <div
// // //       className={
// // //         inline
// // //           ? "w-full space-y-3"
// // //           : "fixed inset-x-0 bottom-0 z-50 p-3"
// // //       }
// // //     >
// // //       <div
// // //         className={`mx-auto w-full space-y-4 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-xl shadow-[#172B49]/10 ${
// // //           inline ? "max-w-none" : "max-w-md"
// // //         }`}
// // //       >
// // //         {/* OFFER HEADER */}
// // //         <div className="relative overflow-hidden bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-4 text-white sm:p-5">
// // //           <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />

// // //           <div className="relative flex items-start justify-between gap-3">
// // //             <div className="min-w-0">
// // //               <div className="flex flex-wrap items-center gap-2">
// // //                 <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#FFB477]">
// // //                   {titleOf(ping)}
// // //                 </span>
// // //                 <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
// // //                   <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
// // //                   New request
// // //                 </span>
// // //               </div>

// // //               <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-300">
// // //                 Trip fare
// // //               </p>

// // //               <div className="mt-0.5 text-3xl font-black tracking-tight text-white">
// // //                 {formatPaise(f.farePaise)}
// // //               </div>

// // //               <p className="mt-1 text-[11px] text-slate-300">
// // //                 {formatKm(ping.distanceToPickupKm)} to{" "}
// // //                 {isCart ? storeWord(ping).toLowerCase() : "pickup"}
// // //               </p>
// // //             </div>

// // //             <div className="shrink-0 rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-center">
// // //               <div className="text-2xl font-black tabular-nums text-[#FFAA64]">
// // //                 {secondsLeft}s
// // //               </div>
// // //               <div className="mt-0.5 text-[9px] font-extrabold uppercase tracking-wider text-slate-300">
// // //                 Remaining
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* COUNTDOWN */}
// // //           <div
// // //             className="relative mt-5 h-2 overflow-hidden rounded-full bg-white/15"
// // //             role="progressbar"
// // //             aria-label="Offer time remaining"
// // //             aria-valuemin={0}
// // //             aria-valuemax={100}
// // //             aria-valuenow={Math.round(pct)}
// // //           >
// // //             <div
// // //               className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFB477] transition-all duration-300"
// // //               style={{ width: `${pct}%` }}
// // //             />
// // //           </div>
// // //         </div>

// // //         <div className="space-y-4 p-4 sm:p-5">

// // //           {/* PICKUP AND DROP */}
// // //           <div>
// // //             <div className="mb-3 flex items-center justify-between">
// // //               <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#172B49]">
// // //                 Trip details
// // //               </h3>
// // //               <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[9px] font-bold text-[#D96510]">
// // //                 LIVE OFFER
// // //               </span>
// // //             </div>

// // //             <div className="space-y-4 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5 sm:p-4">
// // //               {isCart ? (
// // //                 <>
// // //                   {(ping.vendorNames.length
// // //                     ? ping.vendorNames
// // //                     : [ping.pickup.name]
// // //                   ).map((n, i) => (
// // //                     <div key={`${n}-${i}`} className="flex items-start gap-3">
// // //                       <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-sm shadow-sm">
// // //                         🛍️
// // //                       </span>

// // //                       <div className="min-w-0 flex-1">
// // //                         <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999]">
// // //                           {storeWord(ping)}
// // //                           {ping.vendorNames.length > 1
// // //                             ? ` ${i + 1}`
// // //                             : ""}
// // //                         </p>
// // //                         <p className="mt-1 break-words text-xs font-bold leading-5 text-[#172B49]">
// // //                           {n}
// // //                         </p>
// // //                         {i === 0 && (
// // //                           <p className="mt-0.5 break-words text-[11px] leading-5 text-[#777]">
// // //                             {ping.pickup.address}
// // //                           </p>
// // //                         )}
// // //                       </div>
// // //                     </div>
// // //                   ))}

// // //                   <div className="border-t border-dashed border-[#E8D7C8]" />

// // //                   <DetailRow
// // //                     icon="📍"
// // //                     label="Customer"
// // //                     value={ping.drop.address || ping.drop.name}
// // //                   />
// // //                 </>
// // //               ) : (
// // //                 <>
// // //                   <DetailRow
// // //                     icon="🟢"
// // //                     label="Pickup location"
// // //                     value={ping.pickup.name}
// // //                     subValue={ping.pickup.address}
// // //                   />

// // //                   {ping.stopCount > 2 && (
// // //                     <p className="ml-11 text-[11px] font-semibold text-[#D96510]">
// // //                       + {ping.stopCount - 2} more stop
// // //                       {ping.stopCount - 2 > 1 ? "s" : ""}
// // //                     </p>
// // //                   )}

// // //                   <div className="ml-4 h-3 border-l-2 border-dashed border-[#E8D7C8]" />

// // //                   <DetailRow
// // //                     icon="🏁"
// // //                     label="Drop location"
// // //                     value={ping.drop.name}
// // //                     subValue={ping.drop.address}
// // //                   />
// // //                 </>
// // //               )}
// // //             </div>
// // //           </div>

// // //           {/* BATCH DELIVERY */}
// // //           {ping.batchAddTo && (
// // //             <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-3">
// // //               <span className="text-lg">📦</span>
// // //               <p className="text-xs leading-5 text-blue-900">
// // //                 <b>Batch delivery:</b> Add to your current delivery
// // //                 (order {ping.batchSize} in your batch).
// // //               </p>
// // //             </div>
// // //           )}

// // //           {/* OUTSTATION */}
// // //           {ping.tripType === "OUTSTATION" && ping.outstation && (
// // //             <div className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-purple-50 p-3">
// // //               <span className="text-lg">🛣️</span>
// // //               <p className="text-xs leading-5 text-purple-900">
// // //                 <b>Outstation:</b> To{" "}
// // //                 {ping.outstation.destinationName} ·{" "}
// // //                 {ping.outstation.days} day(s)
// // //                 {ping.outstation.roundTrip
// // //                   ? " · round trip"
// // //                   : " · one way"}
// // //               </p>
// // //             </div>
// // //           )}

// // //           {/* SCHEDULED PICKUP */}
// // //           {ping.scheduledAtMs && (
// // //             <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
// // //               <span className="text-lg">🕒</span>
// // //               <p className="text-xs leading-5 text-[#555]">
// // //                 <b className="text-[#172B49]">Scheduled pickup:</b>{" "}
// // //                 {new Date(ping.scheduledAtMs).toLocaleString("en-IN")}
// // //               </p>
// // //             </div>
// // //           )}

// // //           {/* HELPER INFORMATION */}
// // //           {!!ping.helperCount && (
// // //             <div className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-[#FFF5ED] p-3">
// // //               <span className="text-lg">👷</span>
// // //               <p className="text-xs leading-5 text-[#9A4B16]">
// // //                 <b>{ping.helperCount} helper(s) requested.</b>{" "}
// // //                 Arrange them before pickup.
// // //               </p>
// // //             </div>
// // //           )}

// // //           {/* FARE BREAKDOWN */}
// // //           {inline && (
// // //             <div className="overflow-hidden rounded-2xl border border-[#F0E5DC]">
// // //               <div className="border-b border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
// // //                 <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#172B49]">
// // //                   Fare breakdown
// // //                 </h3>
// // //               </div>

// // //               <dl className="space-y-3 p-4 text-sm">
// // //                 {fareLines(f).map((l) => (
// // //                   <div
// // //                     key={l.label}
// // //                     className={`flex justify-between gap-3 ${
// // //                       l.kind === "total"
// // //                         ? "border-t border-[#F0E5DC] pt-3 font-extrabold text-[#172B49]"
// // //                         : l.kind === "note"
// // //                           ? "text-xs text-[#888]"
// // //                           : "text-[#666]"
// // //                     }`}
// // //                   >
// // //                     <dt>{l.label}</dt>
// // //                     <dd className="text-right">{l.value}</dd>
// // //                   </div>
// // //                 ))}
// // //               </dl>
// // //             </div>
// // //           )}

// // //           {/* CASH COLLECTION */}
// // //           {ping.cashToCollectPaise > 0 && (
// // //             <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3">
// // //               <span className="text-lg">💵</span>
// // //               <p className="text-xs leading-5 text-amber-900">
// // //                 <b>Cash order:</b> Collect{" "}
// // //                 {formatPaise(ping.cashToCollectPaise)} from the customer.
// // //               </p>
// // //             </div>
// // //           )}

// // //           {/* PACKERS DETAILS */}
// // //           {ping.service === "JUPACKERS" && ping.packers && (
// // //             <div className="overflow-hidden rounded-2xl border border-[#F0E5DC]">
// // //               <div className="flex items-center gap-3 bg-gradient-to-r from-[#172B49] to-[#213F60] px-4 py-3 text-white">
// // //                 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-lg">
// // //                   📦
// // //                 </span>
// // //                 <div>
// // //                   <h3 className="text-xs font-extrabold">
// // //                     Packers & Movers
// // //                   </h3>
// // //                   <p className="mt-0.5 text-[10px] text-slate-300">
// // //                     Job information
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <div className="space-y-3 bg-[#FFFAF6] p-4">
// // //                 <div>
// // //                   <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999]">
// // //                     Move type
// // //                   </p>
// // //                   <p className="mt-1 text-xs font-bold text-[#172B49]">
// // //                     {ping.packers.scope === "INTERCITY"
// // //                       ? "Intercity"
// // //                       : "Local"}{" "}
// // //                     move
// // //                   </p>
// // //                 </div>

// // //                 <div>
// // //                   <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999]">
// // //                     Goods list
// // //                   </p>
// // //                   <p className="mt-1 text-xs leading-5 text-[#555]">
// // //                     {ping.packers.goods
// // //                       .map((g) => `${g.qty}× ${g.name}`)
// // //                       .join(", ") || "Goods list not provided"}
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}

// // //           {/* PACKERS TRUCK AND CREW ASSIGNMENT */}
// // //           {needsAssignment && (
// // //             <div className="overflow-hidden rounded-2xl border border-[#F0E5DC]">
// // //               <div className="flex items-center gap-3 bg-[#FFF5ED] px-4 py-3">
// // //                 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
// // //                   🚚
// // //                 </span>
// // //                 <div>
// // //                   <h3 className="text-sm font-extrabold text-[#172B49]">
// // //                     Job assignment
// // //                   </h3>
// // //                   <p className="mt-0.5 text-[10px] text-[#888]">
// // //                     Required before accepting this job
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <div className="space-y-4 p-4">
// // //                 <div>
// // //                   <label
// // //                     htmlFor="incoming-truck"
// // //                     className="mb-2 block text-xs font-extrabold text-[#172B49]"
// // //                   >
// // //                     Select truck *
// // //                   </label>

// // //                   <select
// // //                     id="incoming-truck"
// // //                     className="w-full rounded-xl border border-[#E8DED6] bg-[#FFFAF6] px-3 py-3 text-sm text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // //                     value={truckId}
// // //                     onChange={(e) => setTruckId(e.target.value)}
// // //                   >
// // //                     <option value="">Choose truck</option>

// // //                     {trucks.map((t) => (
// // //                       <option key={t.id} value={t.id}>
// // //                         {t.registrationNumber} · {t.capacityKg} kg ·{" "}
// // //                         {t.driverName}
// // //                       </option>
// // //                     ))}
// // //                   </select>

// // //                   {trucks.length === 0 && (
// // //                     <p className="mt-2 text-[11px] font-medium text-red-600">
// // //                       No available trucks found. Please check your vehicle details.
// // //                     </p>
// // //                   )}
// // //                 </div>

// // //                 <div>
// // //                   <label
// // //                     htmlFor="incoming-crew"
// // //                     className="mb-2 block text-xs font-extrabold text-[#172B49]"
// // //                   >
// // //                     Crew members *
// // //                   </label>

// // //                   <input
// // //                     id="incoming-crew"
// // //                     className="w-full rounded-xl border border-[#E8DED6] bg-[#FFFAF6] px-3 py-3 text-sm text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // //                     type="number"
// // //                     min={1}
// // //                     max={maxCrew || undefined}
// // //                     step={1}
// // //                     value={crew}
// // //                     onChange={(e) => {
// // //                       const value = e.target.value;
// // //                       setCrew(value === "" ? 0 : Number(value));
// // //                     }}
// // //                     placeholder={`Enter crew count (max ${maxCrew})`}
// // //                   />

// // //                   <p className="mt-2 text-[11px] text-[#888]">
// // //                     Maximum available crew: {maxCrew}
// // //                   </p>

// // //                   {!validCrew && (
// // //                     <p className="mt-1 text-[11px] font-medium text-red-600">
// // //                       Enter a whole number between 1 and {maxCrew}.
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}

// // //           {/* ERROR MESSAGE */}
// // //           {error && (
// // //             <div
// // //               role="alert"
// // //               className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
// // //             >
// // //               <span>{error}</span>

// // //               <button
// // //                 type="button"
// // //                 className="shrink-0 font-extrabold underline"
// // //                 onClick={clearError}
// // //               >
// // //                 OK
// // //               </button>
// // //             </div>
// // //           )}

// // //           {/* ACCEPT AND DECLINE */}
// // //           <div className="grid grid-cols-2 gap-3 border-t border-[#F0E5DC] pt-4">
// // //             <button
// // //               type="button"
// // //               disabled={working}
// // //               onClick={() => decline(ping)}
// // //               className="rounded-xl border border-[#E8DED6] bg-white py-3.5 text-xs font-extrabold text-[#666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
// // //             >
// // //               Decline
// // //             </button>

// // //             <button
// // //               type="button"
// // //               disabled={working || !canAccept}
// // //               onClick={onAccept}
// // //               className="rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-xs font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
// // //             >
// // //               {working ? "Please wait…" : "Accept Order →"}
// // //             </button>
// // //           </div>

// // //           {/* OTHER WAITING OFFERS */}
// // //           {pings.length > 1 && (
// // //             <p className="text-center text-[11px] font-semibold text-[#888]">
// // //               {pings.length - 1} more offer
// // //               {pings.length > 2 ? "s" : ""} waiting
// // //             </p>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default FloatingIncomingOrderCard;











// // "use client";

// // import { useState } from "react";
// // import { usePathname, useRouter } from "next/navigation";
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import {
// //   useCrewResources,
// //   useIncomingPings,
// //   type Ping,
// // } from "@/hooks/useIncomingPings";
// // import {
// //   CART_CATEGORY_LABEL,
// //   SERVICE_LABEL,
// //   activePathFor,
// // } from "@/lib/service-vehicle-map";
// // import { fareLines, formatKm, formatPaise } from "@/utils/currency";

// // export type OrderCategoryFilter =
// //   | "ALL"
// //   | "RIDES"
// //   | "FOOD"
// //   | "GROCERY"
// //   | "PHARMACY"
// //   | "PARCEL";

// // export type OfferCategoryKey = Exclude<OrderCategoryFilter, "ALL">;

// // export interface IncomingOffer {
// //   offerId: string;
// //   orderId?: string;
// //   serviceType?: string;
// //   vehicleType?: string;
// //   totalPaise?: number;
// //   distanceMeters?: number;
// //   pickup?: { name?: string; address?: string };
// //   drop?: { name?: string; address?: string };
// //   expiresAt?: { seconds: number; nanoseconds?: number };
// //   status?: string;
// //   notes?: string;
// // }

// // export function getOfferCategoryKey(
// //   serviceType?: string,
// //   notes?: string,
// // ): OfferCategoryKey {
// //   const type = (serviceType ?? "").toUpperCase();
// //   const note = (notes ?? "").toUpperCase();
// //   const blob = `${type} ${note}`;

// //   if (blob.includes("PHARM")) return "PHARMACY";
// //   if (blob.includes("GROCERY") || blob.includes("MART")) return "GROCERY";
// //   if (blob.includes("FOOD") || blob.includes("RESTAURANT")) return "FOOD";

// //   if (
// //     type === "JUPARCEL" ||
// //     type === "JULOGISTICS" ||
// //     type.includes("PARCEL") ||
// //     type.includes("LOGISTIC") ||
// //     note.includes("PARCEL")
// //   ) {
// //     return "PARCEL";
// //   }

// //   if (type === "JUCART" || type.includes("CART")) return "FOOD";

// //   return "RIDES";
// // }

// // export function getOrderCategoryMeta(serviceType?: string, notes?: string) {
// //   const key = getOfferCategoryKey(serviceType, notes);

// //   const meta = {
// //     RIDES: {
// //       label: "Ride",
// //       icon: "🚗",
// //       badgeColor: "border-blue-200 bg-blue-50 text-blue-800",
// //     },
// //     FOOD: {
// //       label: "Food",
// //       icon: "🍔",
// //       badgeColor: "border-orange-200 bg-orange-50 text-orange-800",
// //     },
// //     GROCERY: {
// //       label: "Grocery",
// //       icon: "🛒",
// //       badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800",
// //     },
// //     PHARMACY: {
// //       label: "Pharmacy",
// //       icon: "💊",
// //       badgeColor: "border-rose-200 bg-rose-50 text-rose-800",
// //     },
// //     PARCEL: {
// //       label: "Parcel",
// //       icon: "📦",
// //       badgeColor: "border-teal-200 bg-teal-50 text-teal-800",
// //     },
// //   } as const;

// //   return { key, ...meta[key] };
// // }

// // const titleOf = (p: Ping) =>
// //   p.service === "JUCART"
// //     ? `${CART_CATEGORY_LABEL[p.category ?? "FOOD"]} delivery`
// //     : SERVICE_LABEL[p.service];

// // const storeWord = (p: Ping) =>
// //   p.category === "FOOD"
// //     ? "Restaurant"
// //     : p.category === "PHARMACY"
// //       ? "Pharmacy"
// //       : "Store";

// // function DetailRow({
// //   icon,
// //   label,
// //   value,
// //   subValue,
// // }: {
// //   icon: string;
// //   label: string;
// //   value?: string;
// //   subValue?: string;
// // }) {
// //   return (
// //     <div className="flex items-start gap-2.5">
// //       <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs shadow-sm">
// //         {icon}
// //       </span>
// //       <div className="min-w-0 flex-1">
// //         <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
// //           {label}
// //         </p>
// //         <p className="mt-0.5 break-words text-xs font-bold leading-4 text-[#172B49]">
// //           {value || "Location not provided"}
// //         </p>
// //         {subValue && (
// //           <p className="mt-0.5 break-words text-[10px] leading-4 text-[#777]">
// //             {subValue}
// //           </p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // /**
// //  * inline = full card with fare breakdown (incoming page).
// //  * Default = compact card pinned to the bottom of the screen.
// //  */
// // export function FloatingIncomingOrderCard({
// //   inline = false,
// //   offers: _offers,
// // }: {
// //   inline?: boolean;
// //   offers?: IncomingOffer[];
// // }) {
// //   const { t } = useLanguage();
// //   const router = useRouter();
// //   const pathname = usePathname();

// //   const {
// //     pings,
// //     now,
// //     accept,
// //     decline,
// //     busy,
// //     error,
// //     clearError,
// //   } = useIncomingPings();

// //   const ping = pings[0];

// //   const { trucks, maxCrew } = useCrewResources(!!ping?.packers);

// //   const [truckId, setTruckId] = useState("");
// //   const [crew, setCrew] = useState(1);

// //   if (!inline && pathname?.startsWith("/captain/ride/incoming")) {
// //     return null;
// //   }

// //   if (!ping) {
// //     return inline ? (
// //       <div className="rounded-xl border border-dashed border-[#E8D7C8] bg-white px-4 py-7 text-center">
// //         <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E7] text-xl">
// //           📡
// //         </div>
// //         <p className="mt-2 text-sm font-extrabold text-[#172B49]">
// //           Waiting for new orders
// //         </p>
// //         <p className="mt-1 text-xs text-[#888]">
// //           New customer requests will appear here.
// //         </p>
// //       </div>
// //     ) : null;
// //   }

// //   const f = ping.fareSnapshot;

// //   const secondsLeft = Math.max(
// //     0,
// //     Math.ceil((ping.expiresAtMs - now) / 1000),
// //   );

// //   const span = ping.expiresAtMs - ping.createdAtMs || 30000;

// //   const pct = Math.max(
// //     0,
// //     Math.min(100, ((ping.expiresAtMs - now) / span) * 100),
// //   );

// //   const isCart = ping.service === "JUCART";
// //   const needsAssignment = !!ping.packers;

// //   const validCrew =
// //     Number.isInteger(crew) &&
// //     crew >= 1 &&
// //     crew <= maxCrew;

// //   const canAccept =
// //     !needsAssignment || (!!truckId && validCrew);

// //   const working = busy === ping.id;

// //   const onAccept = async () => {
// //     if (!canAccept || working) return;

// //     const ok = await accept(
// //       ping,
// //       needsAssignment
// //         ? {
// //             vehicleId: truckId,
// //             crewCount: crew,
// //           }
// //         : undefined,
// //     );

// //     if (ok) {
// //       router.push(
// //         activePathFor(ping.service, ping.rentalMode ?? undefined),
// //       );
// //     }
// //   };

// //   return (
// //     <div
// //       className={
// //         inline
// //           ? "w-full space-y-2"
// //           : "fixed inset-x-0 bottom-0 z-50 p-2 sm:p-3"
// //       }
// //     >
// //       <div
// //         className={`mx-auto w-full space-y-0 overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-xl shadow-[#172B49]/10 ${
// //           inline ? "max-w-none" : "max-w-sm sm:max-w-md"
// //         }`}
// //       >
// //         {/* OFFER HEADER */}
// //         <div className="relative overflow-hidden bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-3 text-white sm:p-4">
// //           <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />

// //           <div className="relative flex items-start justify-between gap-2">
// //             <div className="min-w-0">
// //               <div className="flex flex-wrap items-center gap-1.5">
// //                 <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#FFB477]">
// //                   {titleOf(ping)}
// //                 </span>
// //                 <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
// //                   <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
// //                   New request
// //                 </span>
// //               </div>

// //               <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-300">
// //                 Trip fare
// //               </p>

// //               <div className="mt-0.5 text-2xl font-black tracking-tight text-white sm:text-3xl">
// //                 {formatPaise(f.farePaise)}
// //               </div>

// //               <p className="mt-1 text-[10px] text-slate-300">
// //                 {formatKm(ping.distanceToPickupKm)} to{" "}
// //                 {isCart ? storeWord(ping).toLowerCase() : "pickup"}
// //               </p>
// //             </div>

// //             <div className="shrink-0 rounded-xl border border-white/10 bg-white/10 px-2.5 py-2 text-center">
// //               <div className="text-xl font-black tabular-nums text-[#FFAA64]">
// //                 {secondsLeft}s
// //               </div>
// //               <div className="mt-0.5 text-[8px] font-extrabold uppercase tracking-wider text-slate-300">
// //                 Remaining
// //               </div>
// //             </div>
// //           </div>

// //           {/* COUNTDOWN */}
// //           <div
// //             className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"
// //             role="progressbar"
// //             aria-label="Offer time remaining"
// //             aria-valuemin={0}
// //             aria-valuemax={100}
// //             aria-valuenow={Math.round(pct)}
// //           >
// //             <div
// //               className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFB477] transition-all duration-300"
// //               style={{ width: `${pct}%` }}
// //             />
// //           </div>
// //         </div>

// //         <div className="space-y-3 p-3 sm:p-4">
// //           {/* PICKUP AND DROP */}
// //           <div>
// //             <div className="mb-2 flex items-center justify-between">
// //               <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B49]">
// //                 Trip details
// //               </h3>
// //               <span className="rounded-full bg-[#FFF1E7] px-2 py-1 text-[8px] font-bold text-[#D96510]">
// //                 LIVE OFFER
// //               </span>
// //             </div>

// //             <div className="space-y-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
// //               {isCart ? (
// //                 <>
// //                   {(ping.vendorNames.length
// //                     ? ping.vendorNames
// //                     : [ping.pickup.name]
// //                   ).map((n, i) => (
// //                     <div key={`${n}-${i}`} className="flex items-start gap-2.5">
// //                       <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs shadow-sm">
// //                         🛍️
// //                       </span>

// //                       <div className="min-w-0 flex-1">
// //                         <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
// //                           {storeWord(ping)}
// //                           {ping.vendorNames.length > 1
// //                             ? ` ${i + 1}`
// //                             : ""}
// //                         </p>
// //                         <p className="mt-0.5 break-words text-xs font-bold leading-4 text-[#172B49]">
// //                           {n}
// //                         </p>
// //                         {i === 0 && (
// //                           <p className="mt-0.5 break-words text-[10px] leading-4 text-[#777]">
// //                             {ping.pickup.address}
// //                           </p>
// //                         )}
// //                       </div>
// //                     </div>
// //                   ))}

// //                   <div className="border-t border-dashed border-[#E8D7C8]" />

// //                   <DetailRow
// //                     icon="📍"
// //                     label="Customer"
// //                     value={ping.drop.address || ping.drop.name}
// //                   />
// //                 </>
// //               ) : (
// //                 <>
// //                   <DetailRow
// //                     icon="🟢"
// //                     label="Pickup location"
// //                     value={ping.pickup.name}
// //                     subValue={ping.pickup.address}
// //                   />

// //                   {ping.stopCount > 2 && (
// //                     <p className="ml-9 text-[10px] font-semibold text-[#D96510]">
// //                       + {ping.stopCount - 2} more stop
// //                       {ping.stopCount - 2 > 1 ? "s" : ""}
// //                     </p>
// //                   )}

// //                   <div className="ml-3.5 h-2 border-l-2 border-dashed border-[#E8D7C8]" />

// //                   <DetailRow
// //                     icon="🏁"
// //                     label="Drop location"
// //                     value={ping.drop.name}
// //                     subValue={ping.drop.address}
// //                   />
// //                 </>
// //               )}
// //             </div>
// //           </div>

// //           {/* BATCH DELIVERY */}
// //           {ping.batchAddTo && (
// //             <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50 p-2.5">
// //               <span className="text-base">📦</span>
// //               <p className="text-[11px] leading-4 text-blue-900">
// //                 <b>Batch delivery:</b> Add to your current delivery
// //                 (order {ping.batchSize} in your batch).
// //               </p>
// //             </div>
// //           )}

// //           {/* OUTSTATION */}
// //           {ping.tripType === "OUTSTATION" && ping.outstation && (
// //             <div className="flex items-start gap-2.5 rounded-xl border border-purple-100 bg-purple-50 p-2.5">
// //               <span className="text-base">🛣️</span>
// //               <p className="text-[11px] leading-4 text-purple-900">
// //                 <b>Outstation:</b> To{" "}
// //                 {ping.outstation.destinationName} ·{" "}
// //                 {ping.outstation.days} day(s)
// //                 {ping.outstation.roundTrip
// //                   ? " · round trip"
// //                   : " · one way"}
// //               </p>
// //             </div>
// //           )}

// //           {/* SCHEDULED PICKUP */}
// //           {ping.scheduledAtMs && (
// //             <div className="flex items-center gap-2.5 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-2.5">
// //               <span className="text-base">🕒</span>
// //               <p className="text-[11px] leading-4 text-[#555]">
// //                 <b className="text-[#172B49]">Scheduled pickup:</b>{" "}
// //                 {new Date(ping.scheduledAtMs).toLocaleString("en-IN")}
// //               </p>
// //             </div>
// //           )}

// //           {/* HELPER INFORMATION */}
// //           {!!ping.helperCount && (
// //             <div className="flex items-start gap-2.5 rounded-xl border border-orange-100 bg-[#FFF5ED] p-2.5">
// //               <span className="text-base">👷</span>
// //               <p className="text-[11px] leading-4 text-[#9A4B16]">
// //                 <b>{ping.helperCount} helper(s) requested.</b>{" "}
// //                 Arrange them before pickup.
// //               </p>
// //             </div>
// //           )}

// //           {/* FARE BREAKDOWN */}
// //           {inline && (
// //             <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
// //               <div className="border-b border-[#F0E5DC] bg-[#FFFAF6] px-3 py-2.5">
// //                 <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B49]">
// //                   Fare breakdown
// //                 </h3>
// //               </div>

// //               <dl className="space-y-2 p-3 text-xs">
// //                 {fareLines(f).map((l) => (
// //                   <div
// //                     key={l.label}
// //                     className={`flex justify-between gap-3 ${
// //                       l.kind === "total"
// //                         ? "border-t border-[#F0E5DC] pt-2 font-extrabold text-[#172B49]"
// //                         : l.kind === "note"
// //                           ? "text-[10px] text-[#888]"
// //                           : "text-[#666]"
// //                     }`}
// //                   >
// //                     <dt>{l.label}</dt>
// //                     <dd className="text-right">{l.value}</dd>
// //                   </div>
// //                 ))}
// //               </dl>
// //             </div>
// //           )}

// //           {/* CASH COLLECTION */}
// //           {ping.cashToCollectPaise > 0 && (
// //             <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
// //               <span className="text-base">💵</span>
// //               <p className="text-[11px] leading-4 text-amber-900">
// //                 <b>Cash order:</b> Collect{" "}
// //                 {formatPaise(ping.cashToCollectPaise)} from the customer.
// //               </p>
// //             </div>
// //           )}

// //           {/* PACKERS DETAILS */}
// //           {ping.service === "JUPACKERS" && ping.packers && (
// //             <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
// //               <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#172B49] to-[#213F60] px-3 py-2.5 text-white">
// //                 <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-base">
// //                   📦
// //                 </span>
// //                 <div>
// //                   <h3 className="text-xs font-extrabold">
// //                     Packers & Movers
// //                   </h3>
// //                   <p className="mt-0.5 text-[9px] text-slate-300">
// //                     Job information
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="space-y-2.5 bg-[#FFFAF6] p-3">
// //                 <div>
// //                   <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
// //                     Move type
// //                   </p>
// //                   <p className="mt-0.5 text-xs font-bold text-[#172B49]">
// //                     {ping.packers.scope === "INTERCITY"
// //                       ? "Intercity"
// //                       : "Local"}{" "}
// //                     move
// //                   </p>
// //                 </div>

// //                 <div>
// //                   <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
// //                     Goods list
// //                   </p>
// //                   <p className="mt-0.5 text-[11px] leading-4 text-[#555]">
// //                     {ping.packers.goods
// //                       .map((g) => `${g.qty}× ${g.name}`)
// //                       .join(", ") || "Goods list not provided"}
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           {/* PACKERS TRUCK AND CREW ASSIGNMENT */}
// //           {needsAssignment && (
// //             <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
// //               <div className="flex items-center gap-2.5 bg-[#FFF5ED] px-3 py-2.5">
// //                 <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-base shadow-sm">
// //                   🚚
// //                 </span>
// //                 <div>
// //                   <h3 className="text-xs font-extrabold text-[#172B49]">
// //                     Job assignment
// //                   </h3>
// //                   <p className="mt-0.5 text-[9px] text-[#888]">
// //                     Required before accepting this job
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="space-y-3 p-3">
// //                 <div>
// //                   <label
// //                     htmlFor="incoming-truck"
// //                     className="mb-1.5 block text-[11px] font-extrabold text-[#172B49]"
// //                   >
// //                     Select truck *
// //                   </label>

// //                   <select
// //                     id="incoming-truck"
// //                     className="w-full rounded-lg border border-[#E8DED6] bg-[#FFFAF6] px-3 py-2.5 text-xs text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                     value={truckId}
// //                     onChange={(e) => setTruckId(e.target.value)}
// //                   >
// //                     <option value="">Choose truck</option>

// //                     {trucks.map((t) => (
// //                       <option key={t.id} value={t.id}>
// //                         {t.registrationNumber} · {t.capacityKg} kg ·{" "}
// //                         {t.driverName}
// //                       </option>
// //                     ))}
// //                   </select>

// //                   {trucks.length === 0 && (
// //                     <p className="mt-1.5 text-[10px] font-medium text-red-600">
// //                       No available trucks found. Please check your vehicle details.
// //                     </p>
// //                   )}
// //                 </div>

// //                 <div>
// //                   <label
// //                     htmlFor="incoming-crew"
// //                     className="mb-1.5 block text-[11px] font-extrabold text-[#172B49]"
// //                   >
// //                     Crew members *
// //                   </label>

// //                   <input
// //                     id="incoming-crew"
// //                     className="w-full rounded-lg border border-[#E8DED6] bg-[#FFFAF6] px-3 py-2.5 text-xs text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                     type="number"
// //                     min={1}
// //                     max={maxCrew || undefined}
// //                     step={1}
// //                     value={crew}
// //                     onChange={(e) => {
// //                       const value = e.target.value;
// //                       setCrew(value === "" ? 0 : Number(value));
// //                     }}
// //                     placeholder={`Enter crew count (max ${maxCrew})`}
// //                   />

// //                   <p className="mt-1.5 text-[10px] text-[#888]">
// //                     Maximum available crew: {maxCrew}
// //                   </p>

// //                   {!validCrew && (
// //                     <p className="mt-1 text-[10px] font-medium text-red-600">
// //                       Enter a whole number between 1 and {maxCrew}.
// //                     </p>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           {/* ERROR MESSAGE */}
// //           {error && (
// //             <div
// //               role="alert"
// //               className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-2.5 text-[11px] leading-4 text-red-700"
// //             >
// //               <span>{error}</span>

// //               <button
// //                 type="button"
// //                 className="shrink-0 font-extrabold underline"
// //                 onClick={clearError}
// //               >
// //                 OK
// //               </button>
// //             </div>
// //           )}

// //           {/* ACCEPT AND DECLINE */}
// //           <div className="grid grid-cols-2 gap-2 border-t border-[#F0E5DC] pt-3">
// //             <button
// //               type="button"
// //               disabled={working}
// //               onClick={() => decline(ping)}
// //               className="rounded-lg border border-[#E8DED6] bg-white py-2.5 text-[11px] font-extrabold text-[#666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
// //             >
// //               Decline
// //             </button>

// //             <button
// //               type="button"
// //               disabled={working || !canAccept}
// //               onClick={onAccept}
// //               className="rounded-lg bg-gradient-to-r from-[#F47B20] to-[#D96510] py-2.5 text-[11px] font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
// //             >
// //               {working ? "Please wait…" : "Accept Order →"}
// //             </button>
// //           </div>

// //           {/* OTHER WAITING OFFERS */}
// //           {pings.length > 1 && (
// //             <p className="text-center text-[10px] font-semibold text-[#888]">
// //               {pings.length - 1} more offer
// //               {pings.length > 2 ? "s" : ""} waiting
// //             </p>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default FloatingIncomingOrderCard;


























// "use client";

// import { useState } from "react";
// import { usePathname, useRouter } from "next/navigation";
// import {
//   useCrewResources,
//   useIncomingPings,
//   type Ping,
// } from "@/hooks/useIncomingPings";
// import { activePathFor } from "@/lib/service-vehicle-map";
// import { fareLines, formatKm, formatPaise } from "@/utils/currency";
// import { useLanguage } from "@/i18n/LanguageContext";

// export type OrderCategoryFilter =
//   | "ALL"
//   | "RIDES"
//   | "FOOD"
//   | "GROCERY"
//   | "PHARMACY"
//   | "PARCEL";

// export type OfferCategoryKey = Exclude<OrderCategoryFilter, "ALL">;

// export interface IncomingOffer {
//   offerId: string;
//   orderId?: string;
//   serviceType?: string;
//   vehicleType?: string;
//   totalPaise?: number;
//   distanceMeters?: number;
//   pickup?: { name?: string; address?: string };
//   drop?: { name?: string; address?: string };
//   expiresAt?: { seconds: number; nanoseconds?: number };
//   status?: string;
//   notes?: string;
// }

// export function getOfferCategoryKey(
//   serviceType?: string,
//   notes?: string,
// ): OfferCategoryKey {
//   const type = (serviceType ?? "").toUpperCase();
//   const note = (notes ?? "").toUpperCase();
//   const blob = `${type} ${note}`;

//   if (blob.includes("PHARM")) return "PHARMACY";
//   if (blob.includes("GROCERY") || blob.includes("MART")) return "GROCERY";
//   if (blob.includes("FOOD") || blob.includes("RESTAURANT")) return "FOOD";

//   if (
//     type === "JUPARCEL" ||
//     type === "JULOGISTICS" ||
//     type.includes("PARCEL") ||
//     type.includes("LOGISTIC") ||
//     note.includes("PARCEL")
//   ) {
//     return "PARCEL";
//   }

//   if (type === "JUCART" || type.includes("CART")) return "FOOD";

//   return "RIDES";
// }

// export function getOrderCategoryMeta(
//   serviceType?: string,
//   notes?: string,
// ) {
//   const key = getOfferCategoryKey(serviceType, notes);

//   const meta = {
//     RIDES: {
//       label: "Ride",
//       icon: "🚗",
//       badgeColor: "border-blue-200 bg-blue-50 text-blue-800",
//     },
//     FOOD: {
//       label: "Food",
//       icon: "🍔",
//       badgeColor: "border-orange-200 bg-orange-50 text-orange-800",
//     },
//     GROCERY: {
//       label: "Grocery",
//       icon: "🛒",
//       badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800",
//     },
//     PHARMACY: {
//       label: "Pharmacy",
//       icon: "💊",
//       badgeColor: "border-rose-200 bg-rose-50 text-rose-800",
//     },
//     PARCEL: {
//       label: "Parcel",
//       icon: "📦",
//       badgeColor: "border-teal-200 bg-teal-50 text-teal-800",
//     },
//   } as const;

//   return { key, ...meta[key] };
// }

// // Translated service title
// const titleOf = (p: Ping, t: (key: any) => string) => {
//   if (p.service === "JUCART") {
//     if (p.category === "FOOD") return t("foodDelivery");
//     if (p.category === "MART") return t("groceryDelivery");
//     if (p.category === "PHARMACY") return t("pharmacyDelivery");

//     return t("juCart");
//   }

//   switch (p.service) {
//     case "JURIDE":
//       return t("juRide");

//     case "JUPARCEL":
//       return t("juParcel");

//     case "JULOGISTICS":
//       return t("juLogistics");

//     case "JURENTALS":
//       return t("juRentals");

//     case "JUPACKERS":
//       return t("juPackers");

//     default:
//       return t("juRide");
//   }
// };

// // Translated store label
// const storeWord = (p: Ping, t: (key: any) => string) =>
//   p.category === "FOOD"
//     ? t("restaurant")
//     : p.category === "PHARMACY"
//       ? t("categoryPharmacy")
//       : t("store");

// function DetailRow({
//   icon,
//   label,
//   value,
//   subValue,
// }: {
//   icon: string;
//   label: string;
//   value?: string;
//   subValue?: string;
// }) {
//   const { t } = useLanguage();

//   return (
//     <div className="flex items-start gap-2.5">
//       <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs shadow-sm">
//         {icon}
//       </span>

//       <div className="min-w-0 flex-1">
//         <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
//           {label}
//         </p>

//         <p className="mt-0.5 break-words text-xs font-bold leading-4 text-[#172B49]">
//           {value || t("locationNotProvided")}
//         </p>

//         {subValue && (
//           <p className="mt-0.5 break-words text-[10px] leading-4 text-[#777]">
//             {subValue}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// /**
//  * inline = full card with fare breakdown (incoming page).
//  * Default = compact card pinned to the bottom of the screen.
//  */
// export function FloatingIncomingOrderCard({
//   inline = false,
//   offers: _offers,
// }: {
//   inline?: boolean;
//   offers?: IncomingOffer[];
// }) {
//   const { t } = useLanguage();

//   const router = useRouter();
//   const pathname = usePathname();

//   const {
//     pings,
//     now,
//     accept,
//     decline,
//     busy,
//     error,
//     clearError,
//   } = useIncomingPings();

//   const ping = pings[0];

//   const { trucks, maxCrew } = useCrewResources(!!ping?.packers);

//   const [truckId, setTruckId] = useState("");
//   const [crew, setCrew] = useState(1);

//   if (!inline && pathname?.startsWith("/captain/ride/incoming")) {
//     return null;
//   }

//   if (!ping) {
//     return inline ? (
//       <div className="rounded-xl border border-dashed border-[#E8D7C8] bg-white px-4 py-7 text-center">
//         <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E7] text-xl">
//           📡
//         </div>

//         <p className="mt-2 text-sm font-extrabold text-[#172B49]">
//           {t("waitingForOrders")}
//         </p>

//         <p className="mt-1 text-xs text-[#888]">
//           {t("newCustomerRequests")}
//         </p>
//       </div>
//     ) : null;
//   }

//   const f = ping.fareSnapshot;

//   const secondsLeft = Math.max(
//     0,
//     Math.ceil((ping.expiresAtMs - now) / 1000),
//   );

//   const span = ping.expiresAtMs - ping.createdAtMs || 30000;

//   const pct = Math.max(
//     0,
//     Math.min(100, ((ping.expiresAtMs - now) / span) * 100),
//   );

//   const isCart = ping.service === "JUCART";
//   const needsAssignment = !!ping.packers;

//   const validCrew =
//     Number.isInteger(crew) &&
//     crew >= 1 &&
//     crew <= maxCrew;

//   const canAccept =
//     !needsAssignment || (!!truckId && validCrew);

//   const working = busy === ping.id;

//   const onAccept = async () => {
//     if (!canAccept || working) return;

//     const ok = await accept(
//       ping,
//       needsAssignment
//         ? {
//             vehicleId: truckId,
//             crewCount: crew,
//           }
//         : undefined,
//     );

//     if (ok) {
//       router.push(
//         activePathFor(ping.service, ping.rentalMode ?? undefined),
//       );
//     }
//   };

//   return (
//     <div
//       className={
//         inline
//           ? "w-full space-y-2"
//           : "fixed inset-x-0 bottom-0 z-50 p-2 sm:p-3"
//       }
//     >
//       <div
//         className={`mx-auto w-full space-y-0 overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-xl shadow-[#172B49]/10 ${
//           inline ? "max-w-none" : "max-w-sm sm:max-w-md"
//         }`}
//       >
//         {/* OFFER HEADER */}
//         <div className="relative overflow-hidden bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-3 text-white sm:p-4">
//           <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />

//           <div className="relative flex items-start justify-between gap-2">
//             <div className="min-w-0">
//               <div className="flex flex-wrap items-center gap-1.5">
//                 <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#FFB477]">
//                   {titleOf(ping, t)}
//                 </span>

//                 <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
//                   <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
//                   {t("newRequest")}
//                 </span>
//               </div>

//               <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-300">
//                 {t("tripFare")}
//               </p>

//               <div className="mt-0.5 text-2xl font-black tracking-tight text-white sm:text-3xl">
//                 {formatPaise(f.farePaise)}
//               </div>

//               <p className="mt-1 text-[10px] text-slate-300">
//                 {formatKm(ping.distanceToPickupKm)} {t("toPickup")}
//               </p>
//             </div>

//             <div className="shrink-0 rounded-xl border border-white/10 bg-white/10 px-2.5 py-2 text-center">
//               <div className="text-xl font-black tabular-nums text-[#FFAA64]">
//                 {secondsLeft}s
//               </div>

//               <div className="mt-0.5 text-[8px] font-extrabold uppercase tracking-wider text-slate-300">
//                 {t("remaining")}
//               </div>
//             </div>
//           </div>

//           {/* COUNTDOWN */}
//           <div
//             className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"
//             role="progressbar"
//             aria-label={t("offerTimeRemaining")}
//             aria-valuemin={0}
//             aria-valuemax={100}
//             aria-valuenow={Math.round(pct)}
//           >
//             <div
//               className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFB477] transition-all duration-300"
//               style={{ width: `${pct}%` }}
//             />
//           </div>
//         </div>

//         <div className="space-y-3 p-3 sm:p-4">
//           {/* PICKUP AND DROP */}
//           <div>
//             <div className="mb-2 flex items-center justify-between">
//               <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B49]">
//                 {t("tripDetails")}
//               </h3>

//               <span className="rounded-full bg-[#FFF1E7] px-2 py-1 text-[8px] font-bold text-[#D96510]">
//                 {t("liveOffer")}
//               </span>
//             </div>

//             <div className="space-y-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
//               {isCart ? (
//                 <>
//                   {(ping.vendorNames.length
//                     ? ping.vendorNames
//                     : [ping.pickup.name]
//                   ).map((n, i) => (
//                     <div
//                       key={`${n}-${i}`}
//                       className="flex items-start gap-2.5"
//                     >
//                       <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs shadow-sm">
//                         🛍️
//                       </span>

//                       <div className="min-w-0 flex-1">
//                         <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
//                           {storeWord(ping, t)}
//                           {ping.vendorNames.length > 1
//                             ? ` ${i + 1}`
//                             : ""}
//                         </p>

//                         <p className="mt-0.5 break-words text-xs font-bold leading-4 text-[#172B49]">
//                           {n}
//                         </p>

//                         {i === 0 && (
//                           <p className="mt-0.5 break-words text-[10px] leading-4 text-[#777]">
//                             {ping.pickup.address}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   ))}

//                   <div className="border-t border-dashed border-[#E8D7C8]" />

//                   <DetailRow
//                     icon="📍"
//                     label={t("customer")}
//                     value={ping.drop.address || ping.drop.name}
//                   />
//                 </>
//               ) : (
//                 <>
//                   <DetailRow
//                     icon="🟢"
//                     label={t("pickupLocation")}
//                     value={ping.pickup.name}
//                     subValue={ping.pickup.address}
//                   />

//                   {ping.stopCount > 2 && (
//                     <p className="ml-9 text-[10px] font-semibold text-[#D96510]">
//                       + {ping.stopCount - 2} {t("moreStops")}
//                     </p>
//                   )}

//                   <div className="ml-3.5 h-2 border-l-2 border-dashed border-[#E8D7C8]" />

//                   <DetailRow
//                     icon="🏁"
//                     label={t("dropLocation")}
//                     value={ping.drop.name}
//                     subValue={ping.drop.address}
//                   />
//                 </>
//               )}
//             </div>
//           </div>

//           {/* BATCH DELIVERY */}
//           {ping.batchAddTo && (
//             <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50 p-2.5">
//               <span className="text-base">📦</span>

//               <p className="text-[11px] leading-4 text-blue-900">
//                 <b>{t("batchDelivery")}:</b>{" "}
//                 {t("addToCurrentDelivery")}{" "}
//                 {t("batchOrderInfo", { count: ping.batchSize })}
//               </p>
//             </div>
//           )}

//           {/* OUTSTATION */}
//           {ping.tripType === "OUTSTATION" && ping.outstation && (
//             <div className="flex items-start gap-2.5 rounded-xl border border-purple-100 bg-purple-50 p-2.5">
//               <span className="text-base">🛣️</span>

//               <p className="text-[11px] leading-4 text-purple-900">
//                 <b>{t("outstation")}:</b> To{" "}
//                 {ping.outstation.destinationName} ·{" "}
//                 {ping.outstation.days} day(s)
//                 {ping.outstation.roundTrip
//                   ? ` · ${t("roundTrip")}`
//                   : ` · ${t("oneWay")}`}
//               </p>
//             </div>
//           )}

//           {/* SCHEDULED PICKUP */}
//           {ping.scheduledAtMs && (
//             <div className="flex items-center gap-2.5 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-2.5">
//               <span className="text-base">🕒</span>

//               <p className="text-[11px] leading-4 text-[#555]">
//                 <b className="text-[#172B49]">
//                   {t("scheduledPickup")}:
//                 </b>{" "}
//                 {new Date(ping.scheduledAtMs).toLocaleString("en-IN")}
//               </p>
//             </div>
//           )}

//           {/* HELPER INFORMATION */}
//           {!!ping.helperCount && (
//             <div className="flex items-start gap-2.5 rounded-xl border border-orange-100 bg-[#FFF5ED] p-2.5">
//               <span className="text-base">👷</span>

//               <p className="text-[11px] leading-4 text-[#9A4B16]">
//                 <b>
//                   {ping.helperCount} {t("helperRequested")}
//                 </b>{" "}
//                 {t("arrangeBeforePickup")}
//               </p>
//             </div>
//           )}

//           {/* FARE BREAKDOWN */}
//           {inline && (
//             <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
//               <div className="border-b border-[#F0E5DC] bg-[#FFFAF6] px-3 py-2.5">
//                 <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B49]">
//                   {t("fareBreakdown")}
//                 </h3>
//               </div>

//               <dl className="space-y-2 p-3 text-xs">
//                 {fareLines(f, t).map((l) => (
//                   <div
//                     key={l.label}
//                     className={`flex justify-between gap-3 ${
//                       l.kind === "total"
//                         ? "border-t border-[#F0E5DC] pt-2 font-extrabold text-[#172B49]"
//                         : l.kind === "note"
//                           ? "text-[10px] text-[#888]"
//                           : "text-[#666]"
//                     }`}
//                   >
//                     <dt>{l.label}</dt>
//                     <dd className="text-right">{l.value}</dd>
//                   </div>
//                 ))}
//               </dl>
//             </div>
//           )}

//           {/* CASH COLLECTION */}
//           {ping.cashToCollectPaise > 0 && (
//             <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
//               <span className="text-base">💵</span>

//               <p className="text-[11px] leading-4 text-amber-900">
//                 <b>{t("cashOrder")}:</b> {t("collectFromCustomer")}{" "}
//                 {formatPaise(ping.cashToCollectPaise)}.
//               </p>
//             </div>
//           )}

//           {/* PACKERS DETAILS */}
//           {ping.service === "JUPACKERS" && ping.packers && (
//             <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
//               <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#172B49] to-[#213F60] px-3 py-2.5 text-white">
//                 <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-base">
//                   📦
//                 </span>

//                 <div>
//                   <h3 className="text-xs font-extrabold">
//                     {t("packersAndMovers")}
//                   </h3>

//                   <p className="mt-0.5 text-[9px] text-slate-300">
//                     {t("jobInformation")}
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-2.5 bg-[#FFFAF6] p-3">
//                 <div>
//                   <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
//                     {t("moveType")}
//                   </p>

//                   <p className="mt-0.5 text-xs font-bold text-[#172B49]">
//                     {ping.packers.scope === "INTERCITY"
//                       ? t("intercity")
//                       : t("local")}{" "}
//                     {t("move")}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
//                     {t("goodsList")}
//                   </p>

//                   <p className="mt-0.5 text-[11px] leading-4 text-[#555]">
//                     {ping.packers.goods
//                       .map((g) => `${g.qty}× ${g.name}`)
//                       .join(", ") || t("goodsListNotProvided")}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* PACKERS TRUCK AND CREW ASSIGNMENT */}
//           {needsAssignment && (
//             <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
//               <div className="flex items-center gap-2.5 bg-[#FFF5ED] px-3 py-2.5">
//                 <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-base shadow-sm">
//                   🚚
//                 </span>

//                 <div>
//                   <h3 className="text-xs font-extrabold text-[#172B49]">
//                     {t("jobAssignment")}
//                   </h3>

//                   <p className="mt-0.5 text-[9px] text-[#888]">
//                     {t("requiredBeforeAccepting")}
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-3 p-3">
//                 <div>
//                   <label
//                     htmlFor="incoming-truck"
//                     className="mb-1.5 block text-[11px] font-extrabold text-[#172B49]"
//                   >
//                     {t("selectTruck")} *
//                   </label>

//                   <select
//                     id="incoming-truck"
//                     className="w-full rounded-lg border border-[#E8DED6] bg-[#FFFAF6] px-3 py-2.5 text-xs text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
//                     value={truckId}
//                     onChange={(e) => setTruckId(e.target.value)}
//                   >
//                     <option value="">
//                       {t("chooseTruck")}
//                     </option>

//                     {trucks.map((truck) => (
//                       <option key={truck.id} value={truck.id}>
//                         {truck.registrationNumber} · {truck.capacityKg} kg ·{" "}
//                         {truck.driverName}
//                       </option>
//                     ))}
//                   </select>

//                   {trucks.length === 0 && (
//                     <p className="mt-1.5 text-[10px] font-medium text-red-600">
//                       {t("noAvailableTrucks")}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="incoming-crew"
//                     className="mb-1.5 block text-[11px] font-extrabold text-[#172B49]"
//                   >
//                     {t("crewMembers")} *
//                   </label>

//                   <input
//                     id="incoming-crew"
//                     className="w-full rounded-lg border border-[#E8DED6] bg-[#FFFAF6] px-3 py-2.5 text-xs text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
//                     type="number"
//                     min={1}
//                     max={maxCrew || undefined}
//                     step={1}
//                     value={crew}
//                     onChange={(e) => {
//                       const value = e.target.value;
//                       setCrew(value === "" ? 0 : Number(value));
//                     }}
//                     placeholder={t("enterCrewCount", { max: maxCrew })}
//                   />

//                   <p className="mt-1.5 text-[10px] text-[#888]">
//                     {t("maximumAvailableCrew", { max: maxCrew })}
//                   </p>

//                   {!validCrew && (
//                     <p className="mt-1 text-[10px] font-medium text-red-600">
//                       {t("crewCountValidation", { max: maxCrew })}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* ERROR MESSAGE */}
//           {error && (
//             <div
//               role="alert"
//               className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-2.5 text-[11px] leading-4 text-red-700"
//             >
//               <span>{error}</span>

//               <button
//                 type="button"
//                 className="shrink-0 font-extrabold underline"
//                 onClick={clearError}
//               >
//                 {t("ok")}
//               </button>
//             </div>
//           )}

//           {/* ACCEPT AND DECLINE */}
//           <div className="grid grid-cols-2 gap-2 border-t border-[#F0E5DC] pt-3">
//             <button
//               type="button"
//               disabled={working}
//               onClick={() => decline(ping)}
//               className="rounded-lg border border-[#E8DED6] bg-white py-2.5 text-[11px] font-extrabold text-[#666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               {t("decline")}
//             </button>

//             <button
//               type="button"
//               disabled={working || !canAccept}
//               onClick={onAccept}
//               className="rounded-lg bg-gradient-to-r from-[#F47B20] to-[#D96510] py-2.5 text-[11px] font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               {working
//                 ? t("pleaseWait")
//                 : `${t("acceptOrder")} →`}
//             </button>
//           </div>

//           {/* OTHER WAITING OFFERS */}
//           {pings.length > 1 && (
//             <p className="text-center text-[10px] font-semibold text-[#888]">
//               {pings.length - 1} {t("moreOffersWaiting")}
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default FloatingIncomingOrderCard;



















"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { TranslationKey } from "@/i18n/translations/en";
import {
  useCrewResources,
  useIncomingPings,
  type Ping,
} from "@/hooks/useIncomingPings";
import { activePathFor } from "@/lib/service-vehicle-map";
import { fareLines, formatKm, formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";

export type OrderCategoryFilter =
  | "ALL"
  | "RIDES"
  | "FOOD"
  | "GROCERY"
  | "PHARMACY"
  | "PARCEL";

export type OfferCategoryKey = Exclude<OrderCategoryFilter, "ALL">;

export interface IncomingOffer {
  offerId: string;
  orderId?: string;
  serviceType?: string;
  vehicleType?: string;
  totalPaise?: number;
  distanceMeters?: number;
  pickup?: { name?: string; address?: string };
  drop?: { name?: string; address?: string };
  expiresAt?: { seconds: number; nanoseconds?: number };
  status?: string;
  notes?: string;
}

export function getOfferCategoryKey(
  serviceType?: string,
  notes?: string,
): OfferCategoryKey {
  const type = (serviceType ?? "").toUpperCase();
  const note = (notes ?? "").toUpperCase();
  const blob = `${type} ${note}`;

  if (blob.includes("PHARM")) return "PHARMACY";
  if (blob.includes("GROCERY") || blob.includes("MART")) return "GROCERY";
  if (blob.includes("FOOD") || blob.includes("RESTAURANT")) return "FOOD";

  if (
    type === "JUPARCEL" ||
    type === "JULOGISTICS" ||
    type.includes("PARCEL") ||
    type.includes("LOGISTIC") ||
    note.includes("PARCEL")
  ) {
    return "PARCEL";
  }

  if (type === "JUCART" || type.includes("CART")) return "FOOD";

  return "RIDES";
}

export function getOrderCategoryMeta(
  serviceType?: string,
  notes?: string,
  translate?: (key: TranslationKey) => string
) {
  const key = getOfferCategoryKey(serviceType, notes);

  const meta = {
    RIDES: {
      label: "Ride",
      icon: "🚗",
      badgeColor: "border-blue-200 bg-blue-50 text-blue-800",
    },
    FOOD: {
      label: "Food",
      icon: "🍔",
      badgeColor: "border-orange-200 bg-orange-50 text-orange-800",
    },
    GROCERY: {
      label: "Grocery",
      icon: "🛒",
      badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800",
    },
    PHARMACY: {
      label: "Pharmacy",
      icon: "💊",
      badgeColor: "border-rose-200 bg-rose-50 text-rose-800",
    },
    PARCEL: {
      label: "Parcel",
      icon: "📦",
      badgeColor: "border-teal-200 bg-teal-50 text-teal-800",
    },
  } as const;

  return { key, ...meta[key] };
}

// Translated service title
const titleOf = (p: Ping, t: (key: any) => string) => {
  if (p.service === "JUCART") {
    if (p.category === "FOOD") return t("foodDelivery");
    if (p.category === "MART") return t("groceryDelivery");
    if (p.category === "PHARMACY") return t("pharmacyDelivery");

    return t("juCart");
  }

  switch (p.service) {
    case "JURIDE":
      return t("juRide");

    case "JUPARCEL":
      return t("juParcel");

    case "JULOGISTICS":
      return t("juLogistics");

    case "JURENTALS":
      return t("juRentals");

    case "JUPACKERS":
      return t("juPackers");

    default:
      return t("juRide");
  }
};

// Translated store label
const storeWord = (p: Ping, t: (key: any) => string) =>
  p.category === "FOOD"
    ? t("restaurant")
    : p.category === "PHARMACY"
      ? t("categoryPharmacy")
      : t("store");

function DetailRow({
  icon,
  label,
  value,
  subValue,
}: {
  icon: string;
  label: string;
  value?: string;
  subValue?: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex items-start gap-2.5">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs shadow-sm">
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
          {label}
        </p>

        <p className="mt-0.5 break-words text-xs font-bold leading-4 text-[#172B49]">
          {value || t("locationNotProvided")}
        </p>

        {subValue && (
          <p className="mt-0.5 break-words text-[10px] leading-4 text-[#777]">
            {subValue}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * inline = full card with fare breakdown (incoming page).
 * Default = compact card pinned to the bottom of the screen.
 */
export function FloatingIncomingOrderCard({
  inline = false,
  offers: _offers,
}: {
  inline?: boolean;
  offers?: IncomingOffer[];
}) {
  const { t } = useLanguage();

  const router = useRouter();
  const pathname = usePathname();

  const {
    pings,
    now,
    accept,
    decline,
    busy,
    error,
    clearError,
  } = useIncomingPings();

  const ping = pings[0];

  const { trucks, maxCrew } = useCrewResources(!!ping?.packers);

  const [truckId, setTruckId] = useState("");
  const [crew, setCrew] = useState(1);

  if (!inline && pathname?.startsWith("/captain/ride/incoming")) {
    return null;
  }

  if (!ping) {
    return inline ? (
      <div className="rounded-xl border border-dashed border-[#E8D7C8] bg-white px-4 py-7 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E7] text-xl">
          📡
        </div>

        <p className="mt-2 text-sm font-extrabold text-[#172B49]">
          {t("waitingForOrders")}
        </p>

        <p className="mt-1 text-xs text-[#888]">
          {t("newCustomerRequests")}
        </p>
      </div>
    ) : null;
  }

  const f = ping.fareSnapshot;

  const secondsLeft = Math.max(
    0,
    Math.ceil((ping.expiresAtMs - now) / 1000),
  );

  const span = ping.expiresAtMs - ping.createdAtMs || 30000;

  const pct = Math.max(
    0,
    Math.min(100, ((ping.expiresAtMs - now) / span) * 100),
  );

  const isCart = ping.service === "JUCART";
  const needsAssignment = !!ping.packers;

  const validCrew =
    Number.isInteger(crew) &&
    crew >= 1 &&
    crew <= maxCrew;

  const canAccept =
    !needsAssignment || (!!truckId && validCrew);

  const working = busy === ping.id;

  const onAccept = async () => {
    if (!canAccept || working) return;

    const ok = await accept(
      ping,
      needsAssignment
        ? {
            vehicleId: truckId,
            crewCount: crew,
          }
        : undefined,
    );

    if (ok) {
      router.push(
        activePathFor(ping.service, ping.rentalMode ?? undefined),
      );
    }
  };

  return (
    <div
      className={
        inline
          ? "w-full space-y-2"
          : "fixed inset-x-0 bottom-0 z-50 p-2 sm:p-3"
      }
    >
      <div
        className={`mx-auto w-full space-y-0 overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-xl shadow-[#172B49]/10 ${
          inline ? "max-w-none" : "max-w-sm sm:max-w-md"
        }`}
      >
        {/* OFFER HEADER */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-3 text-white sm:p-4">
          <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-3xl" />

          <div className="relative flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#FFB477]">
                  {titleOf(ping, t)}
                </span>

                <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {t("newRequest")}
                </span>
              </div>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-300">
                {t("tripFare")}
              </p>

              <div className="mt-0.5 text-2xl font-black tracking-tight text-white sm:text-3xl">
                {formatPaise(f.farePaise)}
              </div>

              <p className="mt-1 text-[10px] text-slate-300">
                {formatKm(ping.distanceToPickupKm)} {t("toPickup")}
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-white/10 bg-white/10 px-2.5 py-2 text-center">
              <div className="text-xl font-black tabular-nums text-[#FFAA64]">
                {secondsLeft}s
              </div>

              <div className="mt-0.5 text-[8px] font-extrabold uppercase tracking-wider text-slate-300">
                {t("remaining")}
              </div>
            </div>
          </div>

          {/* COUNTDOWN */}
          <div
            className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-white/15"
            role="progressbar"
            aria-label={t("offerTimeRemaining")}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct)}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFB477] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="space-y-3 p-3 sm:p-4">
          {/* PICKUP AND DROP */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B49]">
                {t("tripDetails")}
              </h3>

              <span className="rounded-full bg-[#FFF1E7] px-2 py-1 text-[8px] font-bold text-[#D96510]">
                {t("liveOffer")}
              </span>
            </div>

            <div className="space-y-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
              {isCart ? (
                <>
                  {(ping.vendorNames.length
                    ? ping.vendorNames
                    : [ping.pickup.name]
                  ).map((n, i) => (
                    <div
                      key={`${n}-${i}`}
                      className="flex items-start gap-2.5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs shadow-sm">
                        🛍️
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
                          {storeWord(ping, t)}
                          {ping.vendorNames.length > 1
                            ? ` ${i + 1}`
                            : ""}
                        </p>

                        <p className="mt-0.5 break-words text-xs font-bold leading-4 text-[#172B49]">
                          {n}
                        </p>

                        {i === 0 && (
                          <p className="mt-0.5 break-words text-[10px] leading-4 text-[#777]">
                            {ping.pickup.address}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-dashed border-[#E8D7C8]" />

                  <DetailRow
                    icon="📍"
                    label={t("customer")}
                    value={ping.drop.address || ping.drop.name}
                  />
                </>
              ) : (
                <>
                  <DetailRow
                    icon="🟢"
                    label={t("pickupLocation")}
                    value={ping.pickup.name}
                    subValue={ping.pickup.address}
                  />

                  {ping.stopCount > 2 && (
                    <p className="ml-9 text-[10px] font-semibold text-[#D96510]">
                      + {ping.stopCount - 2} {t("moreStops")}
                    </p>
                  )}

                  <div className="ml-3.5 h-2 border-l-2 border-dashed border-[#E8D7C8]" />

                  <DetailRow
                    icon="🏁"
                    label={t("dropLocation")}
                    value={ping.drop.name}
                    subValue={ping.drop.address}
                  />
                </>
              )}
            </div>
          </div>

          {/* BATCH DELIVERY */}
          {ping.batchAddTo && (
            <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50 p-2.5">
              <span className="text-base">📦</span>

              <p className="text-[11px] leading-4 text-blue-900">
                <b>{t("batchDelivery")}:</b>{" "}
                {t("addToCurrentDelivery")}{" "}
                {t("batchOrderInfo", {
                  count: ping.batchSize ?? 0,
                })}
              </p>
            </div>
          )}

          {/* OUTSTATION */}
          {ping.tripType === "OUTSTATION" && ping.outstation && (
            <div className="flex items-start gap-2.5 rounded-xl border border-purple-100 bg-purple-50 p-2.5">
              <span className="text-base">🛣️</span>

              <p className="text-[11px] leading-4 text-purple-900">
                <b>{t("outstation")}:</b>{" "}
                {t("to")} {ping.outstation.destinationName} ·{" "}
                {ping.outstation.days} {t("days")}
                {ping.outstation.roundTrip
                  ? ` · ${t("roundTrip")}`
                  : ` · ${t("oneWay")}`}
              </p>
            </div>
          )}

          {/* SCHEDULED PICKUP */}
          {ping.scheduledAtMs && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-2.5">
              <span className="text-base">🕒</span>

              <p className="text-[11px] leading-4 text-[#555]">
                <b className="text-[#172B49]">
                  {t("scheduledPickup")}:
                </b>{" "}
                {new Date(ping.scheduledAtMs).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
          )}

          {/* HELPER INFORMATION */}
          {!!ping.helperCount && (
            <div className="flex items-start gap-2.5 rounded-xl border border-orange-100 bg-[#FFF5ED] p-2.5">
              <span className="text-base">👷</span>

              <p className="text-[11px] leading-4 text-[#9A4B16]">
                <b>
                  {ping.helperCount} {t("helperRequested")}
                </b>{" "}
                {t("arrangeBeforePickup")}
              </p>
            </div>
          )}

          {/* FARE BREAKDOWN */}
          {inline && (
            <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
              <div className="border-b border-[#F0E5DC] bg-[#FFFAF6] px-3 py-2.5">
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B49]">
                  {t("fareBreakdown")}
                </h3>
              </div>

              <dl className="space-y-2 p-3 text-xs">
                {fareLines(f, t).map((l) => (
                  <div
                    key={l.label}
                    className={`flex justify-between gap-3 ${
                      l.kind === "total"
                        ? "border-t border-[#F0E5DC] pt-2 font-extrabold text-[#172B49]"
                        : l.kind === "note"
                          ? "text-[10px] text-[#888]"
                          : "text-[#666]"
                    }`}
                  >
                    <dt>{l.label}</dt>
                    <dd className="text-right">{l.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* CASH COLLECTION */}
          {ping.cashToCollectPaise > 0 && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
              <span className="text-base">💵</span>

              <p className="text-[11px] leading-4 text-amber-900">
                <b>{t("cashOrder")}:</b> {t("collectFromCustomer")}{" "}
                {formatPaise(ping.cashToCollectPaise)}.
              </p>
            </div>
          )}

          {/* PACKERS DETAILS */}
          {ping.service === "JUPACKERS" && ping.packers && (
            <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
              <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#172B49] to-[#213F60] px-3 py-2.5 text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-base">
                  📦
                </span>

                <div>
                  <h3 className="text-xs font-extrabold">
                    {t("packersAndMovers")}
                  </h3>

                  <p className="mt-0.5 text-[9px] text-slate-300">
                    {t("jobInformation")}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 bg-[#FFFAF6] p-3">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
                    {t("moveType")}
                  </p>

                  <p className="mt-0.5 text-xs font-bold text-[#172B49]">
                    {ping.packers.scope === "INTERCITY"
                      ? t("intercity")
                      : t("local")}{" "}
                    {t("move")}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#999]">
                    {t("goodsList")}
                  </p>

                  <p className="mt-0.5 text-[11px] leading-4 text-[#555]">
                    {ping.packers.goods
                      .map((g) => `${g.qty}× ${g.name}`)
                      .join(", ") || t("goodsListNotProvided")}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PACKERS TRUCK AND CREW ASSIGNMENT */}
          {needsAssignment && (
            <div className="overflow-hidden rounded-xl border border-[#F0E5DC]">
              <div className="flex items-center gap-2.5 bg-[#FFF5ED] px-3 py-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-base shadow-sm">
                  🚚
                </span>

                <div>
                  <h3 className="text-xs font-extrabold text-[#172B49]">
                    {t("jobAssignment")}
                  </h3>

                  <p className="mt-0.5 text-[9px] text-[#888]">
                    {t("requiredBeforeAccepting")}
                  </p>
                </div>
              </div>

              <div className="space-y-3 p-3">
                <div>
                  <label
                    htmlFor="incoming-truck"
                    className="mb-1.5 block text-[11px] font-extrabold text-[#172B49]"
                  >
                    {t("selectTruck")} *
                  </label>

                  <select
                    id="incoming-truck"
                    className="w-full rounded-lg border border-[#E8DED6] bg-[#FFFAF6] px-3 py-2.5 text-xs text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
                    value={truckId}
                    onChange={(e) => setTruckId(e.target.value)}
                  >
                    <option value="">
                      {t("chooseTruck")}
                    </option>

                    {trucks.map((truck) => (
                      <option key={truck.id} value={truck.id}>
                        {truck.registrationNumber} · {truck.capacityKg} kg ·{" "}
                        {truck.driverName}
                      </option>
                    ))}
                  </select>

                  {trucks.length === 0 && (
                    <p className="mt-1.5 text-[10px] font-medium text-red-600">
                      {t("noAvailableTrucks")}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="incoming-crew"
                    className="mb-1.5 block text-[11px] font-extrabold text-[#172B49]"
                  >
                    {t("crewMembers")} *
                  </label>

                  <input
                    id="incoming-crew"
                    className="w-full rounded-lg border border-[#E8DED6] bg-[#FFFAF6] px-3 py-2.5 text-xs text-[#333] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
                    type="number"
                    min={1}
                    max={maxCrew || undefined}
                    step={1}
                    value={crew}
                    onChange={(e) => {
                      const value = e.target.value;
                      setCrew(value === "" ? 0 : Number(value));
                    }}
                    placeholder={t("enterCrewCount", { max: maxCrew })}
                  />

                  <p className="mt-1.5 text-[10px] text-[#888]">
                    {t("maximumAvailableCrew", { max: maxCrew })}
                  </p>

                  {!validCrew && (
                    <p className="mt-1 text-[10px] font-medium text-red-600">
                      {t("crewCountValidation", { max: maxCrew })}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-2.5 text-[11px] leading-4 text-red-700"
            >
              <span>{error}</span>

              <button
                type="button"
                className="shrink-0 font-extrabold underline"
                onClick={clearError}
              >
                {t("ok")}
              </button>
            </div>
          )}

          {/* ACCEPT AND DECLINE */}
          <div className="grid grid-cols-2 gap-2 border-t border-[#F0E5DC] pt-3">
            <button
              type="button"
              disabled={working}
              onClick={() => decline(ping)}
              className="rounded-lg border border-[#E8DED6] bg-white py-2.5 text-[11px] font-extrabold text-[#666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("decline")}
            </button>

            <button
              type="button"
              disabled={working || !canAccept}
              onClick={onAccept}
              className="rounded-lg bg-gradient-to-r from-[#F47B20] to-[#D96510] py-2.5 text-[11px] font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {working
                ? t("pleaseWait")
                : `${t("acceptOrder")} →`}
            </button>
          </div>

          {/* OTHER WAITING OFFERS */}
          {pings.length > 1 && (
            <p className="text-center text-[10px] font-semibold text-[#888]">
              {pings.length - 1} {t("moreOffersWaiting")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default FloatingIncomingOrderCard;
