// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import {
// //   collection,
// //   doc,
// //   getDoc,
// //   updateDoc,
// //   onSnapshot,
// // } from "firebase/firestore";

// // import { db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import type { CaptainService } from "@/components/common/BottomNav";

// // interface Props {
// //   service: CaptainService;
// // }

// // export interface WorkZoneConfig {
// //   id: string;
// //   name: string;
// //   cluster: string;
// //   localities: string[];
// //   centerLat: number;
// //   centerLng: number;
// //   radiusKm: number;
// //   demandLevel: "NORMAL" | "HIGH" | "VERY_HIGH" | "SURGE";
// //   surgeMultiplier?: number;
// //   incentiveBonusPaise?: number;
// //   activeStatus: boolean;
// //   eligibleServices: string[];
// //   eligibleVehicles: string[];
// // }

// // /**
// //  * Real Hyderabad Operating Zones as specified by JU ERP
// //  */
// // export const HYDERABAD_ERP_ZONES: WorkZoneConfig[] = [
// //   {
// //     id: "HYD_ALL",
// //     name: "Your live area",
// //     cluster: "All Clusters",
// //     localities: [
// //       "All Greater Hyderabad Municipal Localities",
// //       "ORR Environs",
// //       "Cyberabad",
// //       "Secunderabad",
// //     ],
// //     centerLat: 17.385,
// //     centerLng: 78.4867,
// //     radiusKm: 35,
// //     demandLevel: "HIGH",
// //     activeStatus: true,
// //     eligibleServices: [
// //       "JURIDE",
// //       "JUCART",
// //       "JUPARCEL",
// //       "JULOGISTICS",
// //       "JUPACKERS",
// //       "JURENTALS",
// //     ],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
// //   },
// //   {
// //     id: "HYD_ZONE_1",
// //     name: "Zone 1: Kukatpally & North-West",
// //     cluster: "North-West Hyderabad",
// //     localities: [
// //       "KPHB Colony",
// //       "Kukatpally",
// //       "JNTU",
// //       "Nizampet",
// //       "Pragathi Nagar",
// //       "Miyapur",
// //       "Bachupally",
// //       "Moosapet",
// //     ],
// //     centerLat: 17.4947,
// //     centerLng: 78.3996,
// //     radiusKm: 8,
// //     demandLevel: "SURGE",
// //     surgeMultiplier: 1.25,
// //     incentiveBonusPaise: 2500,
// //     activeStatus: true,
// //     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS"],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
// //   },
// //   {
// //     id: "HYD_ZONE_2",
// //     name: "Zone 2: HITEC City & Madhapur",
// //     cluster: "IT Corridor Cyberabad",
// //     localities: [
// //       "HITEC City",
// //       "Madhapur",
// //       "Raidurg",
// //       "Kondapur",
// //       "Kothaguda",
// //       "Hafeezpet",
// //     ],
// //     centerLat: 17.4435,
// //     centerLng: 78.3772,
// //     radiusKm: 6,
// //     demandLevel: "SURGE",
// //     surgeMultiplier: 1.35,
// //     incentiveBonusPaise: 3500,
// //     activeStatus: true,
// //     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR"],
// //   },
// //   {
// //     id: "HYD_ZONE_3",
// //     name: "Zone 3: Gachibowli & Financial District",
// //     cluster: "Financial District",
// //     localities: [
// //       "Gachibowli",
// //       "Nanakramguda",
// //       "Financial District",
// //       "Khajaguda",
// //       "Narsingi",
// //       "Manikonda",
// //     ],
// //     centerLat: 17.4239,
// //     centerLng: 78.3428,
// //     radiusKm: 7,
// //     demandLevel: "SURGE",
// //     surgeMultiplier: 1.3,
// //     incentiveBonusPaise: 3000,
// //     activeStatus: true,
// //     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR"],
// //   },
// //   {
// //     id: "HYD_ZONE_4",
// //     name: "Zone 4: Jubilee Hills & Banjara Hills",
// //     cluster: "Central Premium",
// //     localities: [
// //       "Jubilee Hills",
// //       "Banjara Hills",
// //       "Film Nagar",
// //       "Shaikpet",
// //       "Yousufguda",
// //     ],
// //     centerLat: 17.4319,
// //     centerLng: 78.4073,
// //     radiusKm: 6,
// //     demandLevel: "HIGH",
// //     surgeMultiplier: 1.2,
// //     activeStatus: true,
// //     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR"],
// //   },
// //   {
// //     id: "HYD_ZONE_5",
// //     name: "Zone 5: Central Hyderabad",
// //     cluster: "Core Commercial",
// //     localities: [
// //       "Ameerpet",
// //       "Begumpet",
// //       "Somajiguda",
// //       "Punjagutta",
// //       "Himayatnagar",
// //       "Abids",
// //     ],
// //     centerLat: 17.4375,
// //     centerLng: 78.4482,
// //     radiusKm: 7,
// //     demandLevel: "VERY_HIGH",
// //     surgeMultiplier: 1.2,
// //     activeStatus: true,
// //     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS"],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
// //   },
// //   {
// //     id: "HYD_ZONE_6",
// //     name: "Zone 6: Secunderabad & North",
// //     cluster: "Twin City North",
// //     localities: [
// //       "Secunderabad",
// //       "Paradise",
// //       "Marredpally",
// //       "Tarnaka",
// //       "Malkajgiri",
// //       "Alwal",
// //       "Kompally",
// //       "Jeedimetla",
// //     ],
// //     centerLat: 17.4399,
// //     centerLng: 78.4983,
// //     radiusKm: 10,
// //     demandLevel: "HIGH",
// //     activeStatus: true,
// //     eligibleServices: [
// //       "JURIDE",
// //       "JUCART",
// //       "JUPARCEL",
// //       "JULOGISTICS",
// //       "JUPACKERS",
// //     ],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
// //   },
// //   {
// //     id: "HYD_ZONE_7",
// //     name: "Zone 7: East Hyderabad",
// //     cluster: "East Industrial & Residential",
// //     localities: [
// //       "Uppal",
// //       "Habsiguda",
// //       "Nacharam",
// //       "Nagole",
// //       "Dilsukhnagar",
// //       "LB Nagar",
// //       "Vanasthalipuram",
// //     ],
// //     centerLat: 17.4018,
// //     centerLng: 78.5602,
// //     radiusKm: 9,
// //     demandLevel: "NORMAL",
// //     activeStatus: true,
// //     eligibleServices: [
// //       "JURIDE",
// //       "JUCART",
// //       "JUPARCEL",
// //       "JULOGISTICS",
// //       "JUPACKERS",
// //     ],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
// //   },
// //   {
// //     id: "HYD_ZONE_8",
// //     name: "Zone 8: South Hyderabad & Airport Side",
// //     cluster: "Airport & Old City Environs",
// //     localities: [
// //       "Mehdipatnam",
// //       "Tolichowki",
// //       "Attapur",
// //       "Rajendra Nagar",
// //       "Shamshabad",
// //     ],
// //     centerLat: 17.3204,
// //     centerLng: 78.4116,
// //     radiusKm: 12,
// //     demandLevel: "HIGH",
// //     surgeMultiplier: 1.15,
// //     activeStatus: true,
// //     eligibleServices: [
// //       "JURIDE",
// //       "JUCART",
// //       "JUPARCEL",
// //       "JULOGISTICS",
// //       "JURENTALS",
// //     ],
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
// //   },
// // ];

// // export function WorkZoneView({ service }: Props) {
// //   const router = useRouter();
// //   const { t } = useLanguage();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [zones, setZones] = useState<WorkZoneConfig[]>(
// //     HYDERABAD_ERP_ZONES
// //   );
// //   const [selectedZoneId, setSelectedZoneId] = useState<string>("HYD_ALL");
// //   const [expandedZoneId, setExpandedZoneId] = useState<string | null>(
// //     "HYD_ZONE_1"
// //   );
// //   const [loading, setLoading] = useState(false);
// //   const [savedSuccess, setSavedSuccess] = useState(false);
// //   const [errorMessage, setErrorMessage] = useState("");

// //   // Captain authentication
// //   useEffect(() => {
// //     return subscribeCaptainId((id) => setCaptainId(id));
// //   }, []);

// //   // Sync real-time ERP Work Zones from Firestore
// //   useEffect(() => {
// //     const unsub = onSnapshot(
// //       collection(db, "workZones"),
// //       (snapshot) => {
// //         if (!snapshot.empty) {
// //           const erpZones: WorkZoneConfig[] = snapshot.docs.map(
// //             (docSnap) => ({
// //               id: docSnap.id,
// //               ...(docSnap.data() as any),
// //             })
// //           );

// //           setZones(erpZones);
// //         } else {
// //           setZones(HYDERABAD_ERP_ZONES);
// //         }
// //       },
// //       (err) => {
// //         console.warn(
// //           "WorkZone listener fallback to Hyderabad defaults:",
// //           err
// //         );
// //         setZones(HYDERABAD_ERP_ZONES);
// //       }
// //     );

// //     return () => unsub();
// //   }, []);

// //   // Fetch Captain's current selected zone
// //   useEffect(() => {
// //     if (!captainId) {
// //       if (typeof window !== "undefined") {
// //         const local = localStorage.getItem(`ju_work_zone_${service}`);
// //         if (local) setSelectedZoneId(local);
// //       }
// //       return;
// //     }

// //     getDoc(doc(db, "captains", captainId)).then((snap) => {
// //       if (snap.exists()) {
// //         const data = snap.data();
// //         const saved = data?.workZone || data?.activeWorkZoneId;

// //         if (saved) {
// //           setSelectedZoneId(saved);
// //         }
// //       }
// //     });
// //   }, [captainId, service]);

// //   // Save selected work zone
// //   const handleSave = async (zone: WorkZoneConfig) => {
// //     if (!zone.activeStatus) {
// //       setErrorMessage(
// //         "This work zone is temporarily disabled by ERP Admin."
// //       );
// //       setTimeout(() => setErrorMessage(""), 3500);
// //       return;
// //     }

// //     setSelectedZoneId(zone.id);
// //     setLoading(true);
// //     setErrorMessage("");

// //     try {
// //       if (captainId) {
// //         await updateDoc(doc(db, "captains", captainId), {
// //           workZone: null,
// //           activeWorkZoneId: null,
// //           workZoneName: "Live GPS",
// //           workZoneLocalities: [],
// //           workZoneUpdatedAt: new Date().toISOString(),
// //         });
// //       }

// //       if (typeof window !== "undefined") {
// //         localStorage.setItem(`ju_work_zone_${service}`, zone.id);
// //         localStorage.setItem("ju_work_zone_name", zone.name);
// //       }

// //       setSavedSuccess(true);
// //       setTimeout(() => setSavedSuccess(false), 2500);
// //     } catch (e: any) {
// //       console.error(e);
// //       setErrorMessage("Failed to update work zone. Please retry.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const currentZone =
// //     zones.find((z) => z.id === selectedZoneId) || zones[0];

// //   const getDemandStyle = (level: WorkZoneConfig["demandLevel"]) => {
// //     switch (level) {
// //       case "SURGE":
// //         return "bg-orange-50 text-orange-700 border-orange-200";
// //       case "VERY_HIGH":
// //         return "bg-red-50 text-red-700 border-red-200";
// //       case "HIGH":
// //         return "bg-amber-50 text-amber-700 border-amber-200";
// //       default:
// //         return "bg-emerald-50 text-emerald-700 border-emerald-200";
// //     }
// //   };

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="home"
// //       title={t("workZone") || "Operating Work Zone"}
// //       subtitle="Choose where you want to work"
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}`)}
// //     >
// //       <main className="min-h-screen w-full bg-[#FFFAF6] px-3 py-5 pb-28 sm:px-6 sm:py-7 lg:px-8">
// //         <div className="mx-auto w-full max-w-[1500px] space-y-7">

// //           {/* PAGE HEADER */}
// //           <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
// //             <div>
// //               <div className="flex items-center gap-2">
// //                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D96510] sm:text-xs">
// //                   YOUR SERVICE AREA
// //                 </p>
// //               </div>

// //               <h2 className="mt-2 text-2xl font-black tracking-tight text-[#172B49] sm:text-3xl lg:text-4xl">
// //                 Hyderabad Work Zones
// //               </h2>

// //               <p className="mt-2 max-w-2xl text-sm leading-6 text-[#777] sm:text-base">
// //                 Select your preferred operating area. Dispatch prioritizes
// //                 pickup requests within your selected zone.
// //               </p>
// //             </div>

// //             <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
// //               <span className="h-2 w-2 rounded-full bg-emerald-500" />
// //               <span className="text-xs font-extrabold text-emerald-700">
// //                 ERP Authorized
// //               </span>
// //             </div>
// //           </section>

// //           {/* CURRENT ACTIVE ZONE */}
// //           <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#172B49] via-[#193653] to-[#10243D] p-5 text-white shadow-lg sm:p-7 lg:p-8">
// //             <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //             <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

// //             <div className="relative flex flex-wrap items-start justify-between gap-4">
// //               <div>
// //                 <div className="flex items-center gap-2">
// //                   <span className="h-2 w-2 rounded-full bg-[#FFAA64]" />
// //                   <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-orange-200">
// //                     CURRENT ACTIVE ZONE
// //                   </p>
// //                 </div>

// //                 <h3 className="mt-3 text-xl font-black sm:text-2xl lg:text-3xl">
// //                   {currentZone?.name || "Your live area"}
// //                 </h3>

// //                 <p className="mt-2 text-sm text-slate-300">
// //                   {currentZone?.cluster}
// //                 </p>
// //               </div>

// //               <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl">
// //                 📍
// //               </div>
// //             </div>

// //             <div className="relative mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
// //               <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
// //                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
// //                   Coverage radius
// //                 </p>
// //                 <p className="mt-2 text-2xl font-black">
// //                   {currentZone?.radiusKm ?? 0} km
// //                 </p>
// //               </div>

// //               <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
// //                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
// //                   Localities covered
// //                 </p>
// //                 <p className="mt-2 text-2xl font-black">
// //                   {currentZone?.localities.length ?? 0}
// //                 </p>
// //               </div>

// //               <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.08] p-4 sm:col-span-1">
// //                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
// //                   Demand level
// //                 </p>
// //                 <p className="mt-2 text-xl font-black">
// //                   {currentZone?.demandLevel?.replace("_", " ") || "NORMAL"}
// //                 </p>
// //               </div>
// //             </div>

// //             {currentZone?.surgeMultiplier &&
// //               currentZone.surgeMultiplier > 1 && (
// //                 <div className="relative mt-4 flex items-center gap-3 rounded-2xl border border-orange-300/20 bg-[#F47B20]/15 p-4">
// //                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47B20]/20 text-xl">
// //                     ⚡
// //                   </div>
// //                   <div>
// //                     <p className="text-sm font-black">
// //                       {currentZone.surgeMultiplier}x Surge
// //                     </p>
// //                     <p className="mt-1 text-xs text-orange-100">
// //                       Active zone fare multiplier
// //                     </p>
// //                   </div>
// //                 </div>
// //               )}

// //             <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
// //           </section>

// //           {/* SUCCESS MESSAGE */}
// //           {savedSuccess && (
// //             <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
// //               <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100">
// //                 ✓
// //               </span>
// //               Work Zone saved successfully!
// //             </div>
// //           )}

// //           {/* ERROR MESSAGE */}
// //           {errorMessage && (
// //             <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
// //               <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100">
// //                 ⚠
// //               </span>
// //               {errorMessage}
// //             </div>
// //           )}

// //           {/* AVAILABLE ZONES */}
// //           <section>
// //             <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
// //               <div>
// //                 <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D96510]">
// //                   EXPLORE YOUR AREAS
// //                 </p>
// //                 <h3 className="mt-2 text-xl font-black text-[#172B49] sm:text-2xl">
// //                   Available Work Zones
// //                 </h3>
// //                 <p className="mt-1 text-sm text-[#888]">
// //                   Select an area to explore its coverage and details.
// //                 </p>
// //               </div>

// //               <span className="w-fit rounded-xl border border-[#F0DFD1] bg-white px-4 py-2.5 text-xs font-extrabold text-[#D96510]">
// //                 {zones.length} Zones Available
// //               </span>
// //             </div>

// //             <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
// //               {zones.map((zone) => {
// //                 const isSelected = selectedZoneId === zone.id;
// //                 const isExpanded = expandedZoneId === zone.id;

// //                 return (
// //                   <article
// //                     key={zone.id}
// //                     className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
// //                       isSelected
// //                         ? "border-[#F47B20] shadow-md shadow-orange-100"
// //                         : !zone.activeStatus
// //                           ? "border-gray-200 opacity-60"
// //                           : "border-[#F0E5DC] shadow-sm hover:border-[#F5C49F] hover:shadow-md"
// //                     }`}
// //                   >
// //                     {/* ZONE HEADER */}
// //                     <div
// //                       className="flex min-h-[104px] cursor-pointer items-center justify-between gap-3 p-4 sm:p-5"
// //                       onClick={() =>
// //                         setExpandedZoneId(isExpanded ? null : zone.id)
// //                       }
// //                     >
// //                       <div className="flex min-w-0 items-center gap-3">
// //                         <button
// //                           type="button"
// //                           aria-label={`Select ${zone.name}`}
// //                           onClick={(e) => {
// //                             e.stopPropagation();
// //                             handleSave(zone);
// //                           }}
// //                           disabled={loading || !zone.activeStatus}
// //                           className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
// //                             isSelected
// //                               ? "border-[#F47B20] bg-[#F47B20] text-white"
// //                               : "border-gray-300 bg-white hover:border-[#F47B20]"
// //                           }`}
// //                         >
// //                           {isSelected && (
// //                             <span className="text-sm font-bold">✓</span>
// //                           )}
// //                         </button>

// //                         <div className="min-w-0">
// //                           <div className="flex flex-wrap items-center gap-2">
// //                             <h4 className="text-sm font-extrabold leading-5 text-[#172B49] sm:text-base">
// //                               {zone.name}
// //                             </h4>

// //                             {isSelected && (
// //                               <span className="rounded-full bg-[#FFF1E7] px-2 py-1 text-[9px] font-black tracking-wide text-[#D96510]">
// //                                 SELECTED
// //                               </span>
// //                             )}
// //                           </div>

// //                           <p className="mt-1.5 text-xs text-[#888] sm:text-sm">
// //                             {zone.cluster}
// //                           </p>

// //                           <p className="mt-1 text-xs font-semibold text-[#777]">
// //                             {zone.radiusKm} km coverage radius
// //                           </p>
// //                         </div>
// //                       </div>

// //                       <div className="flex shrink-0 flex-col items-end gap-2">
// //                         {zone.surgeMultiplier &&
// //                           zone.surgeMultiplier > 1 && (
// //                             <span className="rounded-lg bg-orange-50 px-2.5 py-1.5 text-[10px] font-black text-[#D96510]">
// //                               ⚡ {zone.surgeMultiplier}x
// //                             </span>
// //                           )}

// //                         <span
// //                           className={`rounded-lg border px-2 py-1 text-[9px] font-extrabold ${getDemandStyle(zone.demandLevel)}`}
// //                         >
// //                           {zone.demandLevel.replace("_", " ")}
// //                         </span>

// //                         <span className="text-xs text-[#D96510]">
// //                           {isExpanded ? "▲" : "▼"}
// //                         </span>
// //                       </div>
// //                     </div>

// //                     {/* EXPANDED ZONE DETAILS */}
// //                     {isExpanded && (
// //                       <div className="space-y-5 border-t border-[#F0E5DC] bg-[#FFFAF6] p-4 sm:p-5">
// //                         {/* Localities */}
// //                         <div>
// //                           <div className="mb-3 flex items-center justify-between gap-2">
// //                             <p className="text-[10px] font-black uppercase tracking-wider text-[#777]">
// //                               Included Localities
// //                             </p>
// //                             <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#888]">
// //                               {zone.localities.length} Areas
// //                             </span>
// //                           </div>

// //                           <div className="flex flex-wrap gap-2">
// //                             {zone.localities.map((loc) => (
// //                               <span
// //                                 key={loc}
// //                                 className="rounded-xl border border-[#F0E5DC] bg-white px-3 py-2 text-xs font-semibold text-[#555]"
// //                               >
// //                                 📍 {loc}
// //                               </span>
// //                             ))}
// //                           </div>
// //                         </div>

// //                         {/* Zone specifications */}
// //                         <div className="grid grid-cols-2 gap-3">
// //                           <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4">
// //                             <p className="text-[9px] font-black uppercase tracking-wider text-[#999]">
// //                               Coordinates
// //                             </p>
// //                             <p className="mt-2 font-mono text-xs font-semibold text-[#444]">
// //                               {zone.centerLat.toFixed(4)}° N
// //                             </p>
// //                             <p className="mt-1 font-mono text-xs font-semibold text-[#444]">
// //                               {zone.centerLng.toFixed(4)}° E
// //                             </p>
// //                           </div>

// //                           <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4">
// //                             <p className="text-[9px] font-black uppercase tracking-wider text-[#999]">
// //                               Operating Range
// //                             </p>
// //                             <p className="mt-2 text-2xl font-black text-[#D96510]">
// //                               {zone.radiusKm} km
// //                             </p>
// //                             <p className="mt-1 text-xs text-[#888]">
// //                               Coverage radius
// //                             </p>
// //                           </div>
// //                         </div>

// //                         {/* Incentive information */}
// //                         {zone.incentiveBonusPaise &&
// //                           zone.incentiveBonusPaise > 0 && (
// //                             <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
// //                               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl">
// //                                 🎁
// //                               </div>
// //                               <div>
// //                                 <p className="text-sm font-extrabold text-emerald-800">
// //                                   Incentive Bonus
// //                                 </p>
// //                                 <p className="mt-1 text-xs text-emerald-700">
// //                                   ₹
// //                                   {(
// //                                     zone.incentiveBonusPaise / 100
// //                                   ).toFixed(0)}{" "}
// //                                   bonus configured for this zone
// //                                 </p>
// //                               </div>
// //                             </div>
// //                           )}

// //                         {/* Zone selection button */}
// //                         <button
// //                           type="button"
// //                           onClick={() => handleSave(zone)}
// //                           disabled={
// //                             loading ||
// //                             isSelected ||
// //                             !zone.activeStatus
// //                           }
// //                           className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-extrabold transition-all sm:text-sm ${
// //                             isSelected
// //                               ? "cursor-default bg-emerald-600 text-white"
// //                               : !zone.activeStatus
// //                                 ? "cursor-not-allowed bg-gray-200 text-gray-500"
// //                                 : "bg-[#F47B20] text-white shadow-md shadow-orange-100 hover:bg-[#D96510] active:scale-[0.99]"
// //                           }`}
// //                         >
// //                           {loading
// //                             ? "Saving..."
// //                             : isSelected
// //                               ? "✓ Currently Selected"
// //                               : !zone.activeStatus
// //                                 ? "Zone Disabled by ERP"
// //                                 : "Select This Work Zone →"}
// //                         </button>
// //                       </div>
// //                     )}
// //                   </article>
// //                 );
// //               })}
// //             </div>
// //           </section>

// //           {/* INFORMATION NOTE */}
// //           <section className="flex items-start gap-3 rounded-2xl border border-[#F5D2B8] bg-[#FFF1E7] p-4">
// //             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg">
// //               ℹ️
// //             </span>
// //             <div>
// //               <p className="text-xs font-extrabold text-[#9A5A2A]">
// //                 Work Zone Information
// //               </p>
// //               <p className="mt-1 text-xs leading-6 text-[#9A5A2A]">
// //                 Work zone availability and operating permissions are managed
// //                 by JU ERP. Disabled zones cannot be selected.
// //               </p>
// //             </div>
// //           </section>
// //         </div>
// //       </main>
// //     </CaptainShell>
// //   );
// // }

// // export default WorkZoneView;



// "use client";

// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import {
//   collection,
//   doc,
//   getDoc,
//   updateDoc,
//   onSnapshot,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import { useLanguage } from "@/i18n/LanguageContext";
// import type { CaptainService } from "@/components/common/BottomNav";

// interface Props {
//   service: CaptainService;
// }

// export interface WorkZoneConfig {
//   id: string;
//   name: string;
//   cluster: string;
//   localities: string[];
//   centerLat: number;
//   centerLng: number;
//   radiusKm: number;
//   demandLevel: "NORMAL" | "HIGH" | "VERY_HIGH" | "SURGE";
//   surgeMultiplier?: number;
//   incentiveBonusPaise?: number;
//   activeStatus: boolean;
//   eligibleServices: string[];
//   eligibleVehicles: string[];
// }

// /**
//  * Real Hyderabad Operating Zones as specified by JU ERP
//  */
// export const HYDERABAD_ERP_ZONES: WorkZoneConfig[] = [
//   {
//     id: "HYD_ALL",
//     name: "Your live area",
//     cluster: "All Clusters",
//     localities: [
//       "All Greater Hyderabad Municipal Localities",
//       "ORR Environs",
//       "Cyberabad",
//       "Secunderabad",
//     ],
//     centerLat: 17.385,
//     centerLng: 78.4867,
//     radiusKm: 35,
//     demandLevel: "HIGH",
//     activeStatus: true,
//     eligibleServices: [
//       "JURIDE",
//       "JUCART",
//       "JUPARCEL",
//       "JULOGISTICS",
//       "JUPACKERS",
//       "JURENTALS",
//     ],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
//   },
//   {
//     id: "HYD_ZONE_1",
//     name: "Zone 1: Kukatpally & North-West",
//     cluster: "North-West Hyderabad",
//     localities: [
//       "KPHB Colony",
//       "Kukatpally",
//       "JNTU",
//       "Nizampet",
//       "Pragathi Nagar",
//       "Miyapur",
//       "Bachupally",
//       "Moosapet",
//     ],
//     centerLat: 17.4947,
//     centerLng: 78.3996,
//     radiusKm: 8,
//     demandLevel: "SURGE",
//     surgeMultiplier: 1.25,
//     incentiveBonusPaise: 2500,
//     activeStatus: true,
//     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS"],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
//   },
//   {
//     id: "HYD_ZONE_2",
//     name: "Zone 2: HITEC City & Madhapur",
//     cluster: "IT Corridor Cyberabad",
//     localities: [
//       "HITEC City",
//       "Madhapur",
//       "Raidurg",
//       "Kondapur",
//       "Kothaguda",
//       "Hafeezpet",
//     ],
//     centerLat: 17.4435,
//     centerLng: 78.3772,
//     radiusKm: 6,
//     demandLevel: "SURGE",
//     surgeMultiplier: 1.35,
//     incentiveBonusPaise: 3500,
//     activeStatus: true,
//     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR"],
//   },
//   {
//     id: "HYD_ZONE_3",
//     name: "Zone 3: Gachibowli & Financial District",
//     cluster: "Financial District",
//     localities: [
//       "Gachibowli",
//       "Nanakramguda",
//       "Financial District",
//       "Khajaguda",
//       "Narsingi",
//       "Manikonda",
//     ],
//     centerLat: 17.4239,
//     centerLng: 78.3428,
//     radiusKm: 7,
//     demandLevel: "SURGE",
//     surgeMultiplier: 1.3,
//     incentiveBonusPaise: 3000,
//     activeStatus: true,
//     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR"],
//   },
//   {
//     id: "HYD_ZONE_4",
//     name: "Zone 4: Jubilee Hills & Banjara Hills",
//     cluster: "Central Premium",
//     localities: [
//       "Jubilee Hills",
//       "Banjara Hills",
//       "Film Nagar",
//       "Shaikpet",
//       "Yousufguda",
//     ],
//     centerLat: 17.4319,
//     centerLng: 78.4073,
//     radiusKm: 6,
//     demandLevel: "HIGH",
//     surgeMultiplier: 1.2,
//     activeStatus: true,
//     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR"],
//   },
//   {
//     id: "HYD_ZONE_5",
//     name: "Zone 5: Central Hyderabad",
//     cluster: "Core Commercial",
//     localities: [
//       "Ameerpet",
//       "Begumpet",
//       "Somajiguda",
//       "Punjagutta",
//       "Himayatnagar",
//       "Abids",
//     ],
//     centerLat: 17.4375,
//     centerLng: 78.4482,
//     radiusKm: 7,
//     demandLevel: "VERY_HIGH",
//     surgeMultiplier: 1.2,
//     activeStatus: true,
//     eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS"],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
//   },
//   {
//     id: "HYD_ZONE_6",
//     name: "Zone 6: Secunderabad & North",
//     cluster: "Twin City North",
//     localities: [
//       "Secunderabad",
//       "Paradise",
//       "Marredpally",
//       "Tarnaka",
//       "Malkajgiri",
//       "Alwal",
//       "Kompally",
//       "Jeedimetla",
//     ],
//     centerLat: 17.4399,
//     centerLng: 78.4983,
//     radiusKm: 10,
//     demandLevel: "HIGH",
//     activeStatus: true,
//     eligibleServices: [
//       "JURIDE",
//       "JUCART",
//       "JUPARCEL",
//       "JULOGISTICS",
//       "JUPACKERS",
//     ],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
//   },
//   {
//     id: "HYD_ZONE_7",
//     name: "Zone 7: East Hyderabad",
//     cluster: "East Industrial & Residential",
//     localities: [
//       "Uppal",
//       "Habsiguda",
//       "Nacharam",
//       "Nagole",
//       "Dilsukhnagar",
//       "LB Nagar",
//       "Vanasthalipuram",
//     ],
//     centerLat: 17.4018,
//     centerLng: 78.5602,
//     radiusKm: 9,
//     demandLevel: "NORMAL",
//     activeStatus: true,
//     eligibleServices: [
//       "JURIDE",
//       "JUCART",
//       "JUPARCEL",
//       "JULOGISTICS",
//       "JUPACKERS",
//     ],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
//   },
//   {
//     id: "HYD_ZONE_8",
//     name: "Zone 8: South Hyderabad & Airport Side",
//     cluster: "Airport & Old City Environs",
//     localities: [
//       "Mehdipatnam",
//       "Tolichowki",
//       "Attapur",
//       "Rajendra Nagar",
//       "Shamshabad",
//     ],
//     centerLat: 17.3204,
//     centerLng: 78.4116,
//     radiusKm: 12,
//     demandLevel: "HIGH",
//     surgeMultiplier: 1.15,
//     activeStatus: true,
//     eligibleServices: [
//       "JURIDE",
//       "JUCART",
//       "JUPARCEL",
//       "JULOGISTICS",
//       "JURENTALS",
//     ],
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
//   },
// ];

// export function WorkZoneView({ service }: Props) {
//   const router = useRouter();
//   const { t } = useLanguage();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [zones, setZones] = useState<WorkZoneConfig[]>(
//     HYDERABAD_ERP_ZONES
//   );
//   const [selectedZoneId, setSelectedZoneId] = useState<string>("HYD_ALL");
//   const [expandedZoneId, setExpandedZoneId] = useState<string | null>(
//     "HYD_ZONE_1"
//   );
//   const [loading, setLoading] = useState(false);
//   const [savedSuccess, setSavedSuccess] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   // Captain authentication
//   useEffect(() => {
//     return subscribeCaptainId((id) => setCaptainId(id));
//   }, []);

//   // Sync real-time ERP Work Zones from Firestore
//   useEffect(() => {
//     const unsub = onSnapshot(
//       collection(db, "workZones"),
//       (snapshot) => {
//         if (!snapshot.empty) {
//           const erpZones: WorkZoneConfig[] = snapshot.docs.map(
//             (docSnap) => ({
//               id: docSnap.id,
//               ...(docSnap.data() as any),
//             })
//           );

//           setZones(erpZones);
//         } else {
//           setZones(HYDERABAD_ERP_ZONES);
//         }
//       },
//       (err) => {
//         console.warn(
//           "WorkZone listener fallback to Hyderabad defaults:",
//           err
//         );
//         setZones(HYDERABAD_ERP_ZONES);
//       }
//     );

//     return () => unsub();
//   }, []);

//   // Fetch Captain's current selected zone
//   useEffect(() => {
//     if (!captainId) {
//       if (typeof window !== "undefined") {
//         const local = localStorage.getItem(`ju_work_zone_${service}`);
//         if (local) setSelectedZoneId(local);
//       }
//       return;
//     }

//     getDoc(doc(db, "captains", captainId)).then((snap) => {
//       if (snap.exists()) {
//         const data = snap.data();
//         const saved = data?.workZone || data?.activeWorkZoneId;

//         if (saved) {
//           setSelectedZoneId(saved);
//         }
//       }
//     });
//   }, [captainId, service]);

//   // Save selected work zone
//   const handleSave = async (zone: WorkZoneConfig) => {
//     if (!zone.activeStatus) {
//       setErrorMessage(
//         "This work zone is temporarily disabled by ERP Admin."
//       );
//       setTimeout(() => setErrorMessage(""), 3500);
//       return;
//     }

//     setSelectedZoneId(zone.id);
//     setLoading(true);
//     setErrorMessage("");

//     try {
//       if (captainId) {
//         await updateDoc(doc(db, "captains", captainId), {
//           workZone: null,
//           activeWorkZoneId: null,
//           workZoneName: "Live GPS",
//           workZoneLocalities: [],
//           workZoneUpdatedAt: new Date().toISOString(),
//         });
//       }

//       if (typeof window !== "undefined") {
//         localStorage.setItem(`ju_work_zone_${service}`, zone.id);
//         localStorage.setItem("ju_work_zone_name", zone.name);
//       }

//       setSavedSuccess(true);
//       setTimeout(() => setSavedSuccess(false), 2500);
//     } catch (e: any) {
//       console.error(e);
//       setErrorMessage("Failed to update work zone. Please retry.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const currentZone =
//     zones.find((z) => z.id === selectedZoneId) || zones[0];

//   const getDemandStyle = (level: WorkZoneConfig["demandLevel"]) => {
//     switch (level) {
//       case "SURGE":
//         return "bg-orange-50 text-orange-700 border-orange-200";
//       case "VERY_HIGH":
//         return "bg-red-50 text-red-700 border-red-200";
//       case "HIGH":
//         return "bg-amber-50 text-amber-700 border-amber-200";
//       default:
//         return "bg-emerald-50 text-emerald-700 border-emerald-200";
//     }
//   };

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="home"
//       title={t("workZone") || "Operating Work Zone"}
//       subtitle="Choose where you want to work"
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}`)}
//     >
//       <main className="min-h-screen w-full bg-[#FFFAF6] px-3 py-3 pb-24 sm:px-5 sm:py-4 lg:px-6">
//         <div className="mx-auto w-full max-w-[1300px] space-y-4">

//           {/* PAGE HEADER */}
//           <section className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
//             <div>
//               <div className="flex items-center gap-2">
//                 <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                 <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#D96510] sm:text-[10px]">
//                   YOUR SERVICE AREA
//                 </p>
//               </div>

//               <h2 className="mt-1 text-xl font-black tracking-tight text-[#172B49] sm:text-2xl lg:text-3xl">
//                 Hyderabad Work Zones
//               </h2>

//               <p className="mt-1 max-w-2xl text-xs leading-5 text-[#777] sm:text-sm">
//                 Select your preferred operating area. Dispatch prioritizes
//                 pickup requests within your selected zone.
//               </p>
//             </div>

//             <div className="flex w-fit items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//               <span className="text-[10px] font-extrabold text-emerald-700">
//                 ERP Authorized
//               </span>
//             </div>
//           </section>

//           {/* CURRENT ACTIVE ZONE */}
//           <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#172B49] via-[#193653] to-[#10243D] px-3 py-3 text-white shadow-sm sm:px-4 sm:py-4">
//             <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full bg-[#F47B20]/15 blur-2xl" />

//             <div className="relative flex items-start justify-between gap-2">
//               <div className="min-w-0">
//                 <div className="flex items-center gap-1.5">
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#FFAA64]" />
//                   <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-200">
//                     CURRENT ACTIVE ZONE
//                   </p>
//                 </div>

//                 <h3 className="mt-1.5 text-lg font-extrabold leading-tight sm:text-xl">
//                   {currentZone?.name || "Your live area"}
//                 </h3>

//                 <p className="mt-1 text-xs text-slate-300">
//                   {currentZone?.cluster}
//                 </p>
//               </div>

//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-lg">
//                 📍
//               </div>
//             </div>

//             <div className="relative mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
//               <div className="rounded-lg border border-white/10 bg-white/[0.08] px-2.5 py-2">
//                 <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300">
//                   Coverage radius
//                 </p>
//                 <p className="mt-1 text-lg font-extrabold sm:text-xl">
//                   {currentZone?.radiusKm ?? 0} km
//                 </p>
//               </div>

//               <div className="rounded-lg border border-white/10 bg-white/[0.08] px-2.5 py-2">
//                 <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300">
//                   Localities covered
//                 </p>
//                 <p className="mt-1 text-lg font-extrabold sm:text-xl">
//                   {currentZone?.localities.length ?? 0}
//                 </p>
//               </div>

//               <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.08] px-2.5 py-2 sm:col-span-1">
//                 <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300">
//                   Demand level
//                 </p>
//                 <p className="mt-1 text-base font-extrabold sm:text-lg">
//                   {currentZone?.demandLevel?.replace("_", " ") || "NORMAL"}
//                 </p>
//               </div>
//             </div>

//             {currentZone?.surgeMultiplier &&
//               currentZone.surgeMultiplier > 1 && (
//                 <div className="relative mt-2 flex items-center gap-2 rounded-lg border border-orange-300/20 bg-[#F47B20]/15 px-3 py-2">
//                   <span className="text-base">⚡</span>
//                   <div>
//                     <p className="text-xs font-extrabold">
//                       {currentZone.surgeMultiplier}x Surge
//                     </p>
//                     <p className="text-[10px] text-orange-100">
//                       Active zone fare multiplier
//                     </p>
//                   </div>
//                 </div>
//               )}

//             <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
//           </section>

//           {/* SUCCESS MESSAGE */}
//           {savedSuccess && (
//             <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
//               <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100">
//                 ✓
//               </span>
//               Work Zone saved successfully!
//             </div>
//           )}

//           {/* ERROR MESSAGE */}
//           {errorMessage && (
//             <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
//               <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100">
//                 ⚠
//               </span>
//               {errorMessage}
//             </div>
//           )}

//           {/* AVAILABLE ZONES */}
//           <section>
//             <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
//               <div>
//                 <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#D96510]">
//                   EXPLORE YOUR AREAS
//                 </p>
//                 <h3 className="mt-1 text-lg font-black text-[#172B49] sm:text-xl">
//                   Available Work Zones
//                 </h3>
//                 <p className="mt-1 text-xs text-[#888]">
//                   Select an area to explore its coverage and details.
//                 </p>
//               </div>

//               <span className="w-fit rounded-lg border border-[#F0DFD1] bg-white px-3 py-2 text-[10px] font-extrabold text-[#D96510]">
//                 {zones.length} Zones Available
//               </span>
//             </div>

//             <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
//               {zones.map((zone) => {
//                 const isSelected = selectedZoneId === zone.id;
//                 const isExpanded = expandedZoneId === zone.id;

//                 return (
//                   <article
//                     key={zone.id}
//                     className={`overflow-hidden rounded-xl border bg-white transition-all duration-200 ${
//                       isSelected
//                         ? "border-[#F47B20] shadow-sm"
//                         : !zone.activeStatus
//                           ? "border-gray-200 opacity-60"
//                           : "border-[#F0E5DC] shadow-sm hover:border-[#F5C49F] hover:shadow-md"
//                     }`}
//                   >
//                     {/* ZONE HEADER */}
//                     <div
//                       className="flex min-h-[76px] cursor-pointer items-center justify-between gap-2 p-3 sm:p-3.5"
//                       onClick={() =>
//                         setExpandedZoneId(isExpanded ? null : zone.id)
//                       }
//                     >
//                       <div className="flex min-w-0 items-center gap-2.5">
//                         <button
//                           type="button"
//                           aria-label={`Select ${zone.name}`}
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleSave(zone);
//                           }}
//                           disabled={loading || !zone.activeStatus}
//                           className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
//                             isSelected
//                               ? "border-[#F47B20] bg-[#F47B20] text-white"
//                               : "border-gray-300 bg-white hover:border-[#F47B20]"
//                           }`}
//                         >
//                           {isSelected && (
//                             <span className="text-xs font-bold">✓</span>
//                           )}
//                         </button>

//                         <div className="min-w-0">
//                           <div className="flex flex-wrap items-center gap-1.5">
//                             <h4 className="text-xs font-extrabold leading-5 text-[#172B49] sm:text-sm">
//                               {zone.name}
//                             </h4>

//                             {isSelected && (
//                               <span className="rounded-full bg-[#FFF1E7] px-1.5 py-0.5 text-[8px] font-black tracking-wide text-[#D96510]">
//                                 SELECTED
//                               </span>
//                             )}
//                           </div>

//                           <p className="mt-0.5 text-[10px] text-[#888] sm:text-xs">
//                             {zone.cluster}
//                           </p>

//                           <p className="mt-0.5 text-[10px] font-semibold text-[#777]">
//                             {zone.radiusKm} km coverage radius
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex shrink-0 flex-col items-end gap-1.5">
//                         {zone.surgeMultiplier &&
//                           zone.surgeMultiplier > 1 && (
//                             <span className="rounded-md bg-orange-50 px-2 py-1 text-[9px] font-black text-[#D96510]">
//                               ⚡ {zone.surgeMultiplier}x
//                             </span>
//                           )}

//                         <span
//                           className={`rounded-md border px-1.5 py-0.5 text-[8px] font-extrabold ${getDemandStyle(zone.demandLevel)}`}
//                         >
//                           {zone.demandLevel.replace("_", " ")}
//                         </span>

//                         <span className="text-[10px] text-[#D96510]">
//                           {isExpanded ? "▲" : "▼"}
//                         </span>
//                       </div>
//                     </div>

//                     {/* EXPANDED ZONE DETAILS */}
//                     {isExpanded && (
//                       <div className="space-y-3 border-t border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:p-4">
//                         {/* Localities */}
//                         <div>
//                           <div className="mb-2 flex items-center justify-between gap-2">
//                             <p className="text-[9px] font-black uppercase tracking-wider text-[#777]">
//                               Included Localities
//                             </p>
//                             <span className="rounded-full bg-white px-2 py-1 text-[9px] font-bold text-[#888]">
//                               {zone.localities.length} Areas
//                             </span>
//                           </div>

//                           <div className="flex flex-wrap gap-1.5">
//                             {zone.localities.map((loc) => (
//                               <span
//                                 key={loc}
//                                 className="rounded-lg border border-[#F0E5DC] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#555]"
//                               >
//                                 📍 {loc}
//                               </span>
//                             ))}
//                           </div>
//                         </div>

//                         {/* Zone specifications */}
//                         <div className="grid grid-cols-2 gap-2">
//                           <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
//                             <p className="text-[8px] font-black uppercase tracking-wider text-[#999]">
//                               Coordinates
//                             </p>
//                             <p className="mt-1.5 font-mono text-[10px] font-semibold text-[#444]">
//                               {zone.centerLat.toFixed(4)}° N
//                             </p>
//                             <p className="mt-1 font-mono text-[10px] font-semibold text-[#444]">
//                               {zone.centerLng.toFixed(4)}° E
//                             </p>
//                           </div>

//                           <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
//                             <p className="text-[8px] font-black uppercase tracking-wider text-[#999]">
//                               Operating Range
//                             </p>
//                             <p className="mt-1.5 text-xl font-black text-[#D96510]">
//                               {zone.radiusKm} km
//                             </p>
//                             <p className="mt-0.5 text-[10px] text-[#888]">
//                               Coverage radius
//                             </p>
//                           </div>
//                         </div>

//                         {/* Incentive information */}
//                         {zone.incentiveBonusPaise &&
//                           zone.incentiveBonusPaise > 0 && (
//                             <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
//                               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-lg">
//                                 🎁
//                               </div>
//                               <div>
//                                 <p className="text-xs font-extrabold text-emerald-800">
//                                   Incentive Bonus
//                                 </p>
//                                 <p className="mt-0.5 text-[10px] text-emerald-700">
//                                   ₹
//                                   {(
//                                     zone.incentiveBonusPaise / 100
//                                   ).toFixed(0)}{" "}
//                                   bonus configured for this zone
//                                 </p>
//                               </div>
//                             </div>
//                           )}

//                         {/* Zone selection button */}
//                         <button
//                           type="button"
//                           onClick={() => handleSave(zone)}
//                           disabled={
//                             loading ||
//                             isSelected ||
//                             !zone.activeStatus
//                           }
//                           className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[10px] font-extrabold transition-all sm:text-xs ${
//                             isSelected
//                               ? "cursor-default bg-emerald-600 text-white"
//                               : !zone.activeStatus
//                                 ? "cursor-not-allowed bg-gray-200 text-gray-500"
//                                 : "bg-[#F47B20] text-white shadow-sm hover:bg-[#D96510] active:scale-[0.99]"
//                           }`}
//                         >
//                           {loading
//                             ? "Saving..."
//                             : isSelected
//                               ? "✓ Currently Selected"
//                               : !zone.activeStatus
//                                 ? "Zone Disabled by ERP"
//                                 : "Select This Work Zone →"}
//                         </button>
//                       </div>
//                     )}
//                   </article>
//                 );
//               })}
//             </div>
//           </section>

//           {/* INFORMATION NOTE */}
//           <section className="flex items-start gap-2.5 rounded-xl border border-[#F5D2B8] bg-[#FFF1E7] p-3">
//             <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-base">
//               ℹ️
//             </span>
//             <div>
//               <p className="text-[10px] font-extrabold text-[#9A5A2A]">
//                 Work Zone Information
//               </p>
//               <p className="mt-1 text-[10px] leading-5 text-[#9A5A2A]">
//                 Work zone availability and operating permissions are managed
//                 by JU ERP. Disabled zones cannot be selected.
//               </p>
//             </div>
//           </section>
//         </div>
//       </main>
//     </CaptainShell>
//   );
// }

// export default WorkZoneView;


















"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  doc,
  getDoc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import { useLanguage } from "@/i18n/LanguageContext";
import type { CaptainService } from "@/components/common/BottomNav";

interface Props {
  service: CaptainService;
}

export interface WorkZoneConfig {
  id: string;
  name: string;
  cluster: string;
  localities: string[];
  centerLat: number;
  centerLng: number;
  radiusKm: number;
  demandLevel: "NORMAL" | "HIGH" | "VERY_HIGH" | "SURGE";
  surgeMultiplier?: number;
  incentiveBonusPaise?: number;
  activeStatus: boolean;
  eligibleServices: string[];
  eligibleVehicles: string[];
}

export const HYDERABAD_ERP_ZONES: WorkZoneConfig[] = [
  {
    id: "HYD_ALL",
    name: "Your live area",
    cluster: "All Clusters",
    localities: [
      "All Greater Hyderabad Municipal Localities",
      "ORR Environs",
      "Cyberabad",
      "Secunderabad",
    ],
    centerLat: 17.385,
    centerLng: 78.4867,
    radiusKm: 35,
    demandLevel: "HIGH",
    activeStatus: true,
    eligibleServices: [
      "JURIDE",
      "JUCART",
      "JUPARCEL",
      "JULOGISTICS",
      "JUPACKERS",
      "JURENTALS",
    ],
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
  },
  {
    id: "HYD_ZONE_1",
    name: "Zone 1: Kukatpally & North-West",
    cluster: "North-West Hyderabad",
    localities: [
      "KPHB Colony",
      "Kukatpally",
      "JNTU",
      "Nizampet",
      "Pragathi Nagar",
      "Miyapur",
      "Bachupally",
      "Moosapet",
    ],
    centerLat: 17.4947,
    centerLng: 78.3996,
    radiusKm: 8,
    demandLevel: "SURGE",
    surgeMultiplier: 1.25,
    incentiveBonusPaise: 2500,
    activeStatus: true,
    eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS"],
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
  },
  {
    id: "HYD_ZONE_2",
    name: "Zone 2: HITEC City & Madhapur",
    cluster: "IT Corridor Cyberabad",
    localities: [
      "HITEC City",
      "Madhapur",
      "Raidurg",
      "Kondapur",
      "Kothaguda",
      "Hafeezpet",
    ],
    centerLat: 17.4435,
    centerLng: 78.3772,
    radiusKm: 6,
    demandLevel: "SURGE",
    surgeMultiplier: 1.35,
    incentiveBonusPaise: 3500,
    activeStatus: true,
    eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
    eligibleVehicles: ["BIKE", "AUTO", "CAR"],
  },
  {
    id: "HYD_ZONE_3",
    name: "Zone 3: Gachibowli & Financial District",
    cluster: "Financial District",
    localities: [
      "Gachibowli",
      "Nanakramguda",
      "Financial District",
      "Khajaguda",
      "Narsingi",
      "Manikonda",
    ],
    centerLat: 17.4239,
    centerLng: 78.3428,
    radiusKm: 7,
    demandLevel: "SURGE",
    surgeMultiplier: 1.3,
    incentiveBonusPaise: 3000,
    activeStatus: true,
    eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
    eligibleVehicles: ["BIKE", "AUTO", "CAR"],
  },
  {
    id: "HYD_ZONE_4",
    name: "Zone 4: Jubilee Hills & Banjara Hills",
    cluster: "Central Premium",
    localities: [
      "Jubilee Hills",
      "Banjara Hills",
      "Film Nagar",
      "Shaikpet",
      "Yousufguda",
    ],
    centerLat: 17.4319,
    centerLng: 78.4073,
    radiusKm: 6,
    demandLevel: "HIGH",
    surgeMultiplier: 1.2,
    activeStatus: true,
    eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JURENTALS"],
    eligibleVehicles: ["BIKE", "AUTO", "CAR"],
  },
  {
    id: "HYD_ZONE_5",
    name: "Zone 5: Central Hyderabad",
    cluster: "Core Commercial",
    localities: [
      "Ameerpet",
      "Begumpet",
      "Somajiguda",
      "Punjagutta",
      "Himayatnagar",
      "Abids",
    ],
    centerLat: 17.4375,
    centerLng: 78.4482,
    radiusKm: 7,
    demandLevel: "VERY_HIGH",
    surgeMultiplier: 1.2,
    activeStatus: true,
    eligibleServices: ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS"],
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
  },
  {
    id: "HYD_ZONE_6",
    name: "Zone 6: Secunderabad & North",
    cluster: "Twin City North",
    localities: [
      "Secunderabad",
      "Paradise",
      "Marredpally",
      "Tarnaka",
      "Malkajgiri",
      "Alwal",
      "Kompally",
      "Jeedimetla",
    ],
    centerLat: 17.4399,
    centerLng: 78.4983,
    radiusKm: 10,
    demandLevel: "HIGH",
    activeStatus: true,
    eligibleServices: [
      "JURIDE",
      "JUCART",
      "JUPARCEL",
      "JULOGISTICS",
      "JUPACKERS",
    ],
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
  },
  {
    id: "HYD_ZONE_7",
    name: "Zone 7: East Hyderabad",
    cluster: "East Industrial & Residential",
    localities: [
      "Uppal",
      "Habsiguda",
      "Nacharam",
      "Nagole",
      "Dilsukhnagar",
      "LB Nagar",
      "Vanasthalipuram",
    ],
    centerLat: 17.4018,
    centerLng: 78.5602,
    radiusKm: 9,
    demandLevel: "NORMAL",
    activeStatus: true,
    eligibleServices: [
      "JURIDE",
      "JUCART",
      "JUPARCEL",
      "JULOGISTICS",
      "JUPACKERS",
    ],
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
  },
  {
    id: "HYD_ZONE_8",
    name: "Zone 8: South Hyderabad & Airport Side",
    cluster: "Airport & Old City Environs",
    localities: [
      "Mehdipatnam",
      "Tolichowki",
      "Attapur",
      "Rajendra Nagar",
      "Shamshabad",
    ],
    centerLat: 17.3204,
    centerLng: 78.4116,
    radiusKm: 12,
    demandLevel: "HIGH",
    surgeMultiplier: 1.15,
    activeStatus: true,
    eligibleServices: [
      "JURIDE",
      "JUCART",
      "JUPARCEL",
      "JULOGISTICS",
      "JURENTALS",
    ],
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "TRUCK"],
  },
];

export function WorkZoneView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [zones, setZones] = useState<WorkZoneConfig[]>(
    HYDERABAD_ERP_ZONES
  );
  const [selectedZoneId, setSelectedZoneId] = useState<string>("HYD_ALL");
  const [expandedZoneId, setExpandedZoneId] = useState<string | null>(
    "HYD_ZONE_1"
  );
  const [loading, setLoading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Captain authentication
  useEffect(() => {
    return subscribeCaptainId((id) => setCaptainId(id));
  }, []);

  // Sync real-time ERP Work Zones from Firestore
  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "workZones"),
      (snapshot) => {
        if (!snapshot.empty) {
          const erpZones: WorkZoneConfig[] = snapshot.docs.map(
            (docSnap) => ({
              id: docSnap.id,
              ...(docSnap.data() as any),
            })
          );

          setZones(erpZones);
        } else {
          setZones(HYDERABAD_ERP_ZONES);
        }
      },
      (err) => {
        console.warn(
          "WorkZone listener fallback to Hyderabad defaults:",
          err
        );
        setZones(HYDERABAD_ERP_ZONES);
      }
    );

    return () => unsub();
  }, []);

  // Fetch Captain's current selected zone
  useEffect(() => {
    if (!captainId) {
      if (typeof window !== "undefined") {
        const local = localStorage.getItem(`ju_work_zone_${service}`);
        if (local) setSelectedZoneId(local);
      }
      return;
    }

    getDoc(doc(db, "captains", captainId)).then((snap) => {
      if (snap.exists()) {
        const data = snap.data();
        const saved = data?.workZone || data?.activeWorkZoneId;

        if (saved) {
          setSelectedZoneId(saved);
        }
      }
    });
  }, [captainId, service]);

  // Save selected work zone
  const handleSave = async (zone: WorkZoneConfig) => {
    if (!zone.activeStatus) {
      setErrorMessage(t("workZoneDisabled"));
      setTimeout(() => setErrorMessage(""), 3500);
      return;
    }

    setSelectedZoneId(zone.id);
    setLoading(true);
    setErrorMessage("");

    try {
      if (captainId) {
        await updateDoc(doc(db, "captains", captainId), {
          workZone: null,
          activeWorkZoneId: null,
          workZoneName: "Live GPS",
          workZoneLocalities: [],
          workZoneUpdatedAt: new Date().toISOString(),
        });
      }

      if (typeof window !== "undefined") {
        localStorage.setItem(`ju_work_zone_${service}`, zone.id);
        localStorage.setItem("ju_work_zone_name", zone.name);
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (e: any) {
      console.error(e);
      setErrorMessage(t("workZoneUpdateFailed"));
    } finally {
      setLoading(false);
    }
  };

  const currentZone =
    zones.find((z) => z.id === selectedZoneId) || zones[0];

  const getDemandStyle = (level: WorkZoneConfig["demandLevel"]) => {
    switch (level) {
      case "SURGE":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "VERY_HIGH":
        return "bg-red-50 text-red-700 border-red-200";
      case "HIGH":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
  };

  const getDemandLabel = (level: WorkZoneConfig["demandLevel"]) => {
    switch (level) {
      case "VERY_HIGH":
        return t("veryHigh");
      case "HIGH":
        return t("high");
      case "SURGE":
        return t("surge");
      default:
        return t("normal");
    }
  };

  return (
    <CaptainShell
      service={service}
      activeNav="home"
      title={t("workZone")}
      subtitle={t("chooseWorkArea")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}`)}
    >
      <main className="min-h-screen w-full bg-[#FFFAF6] px-3 py-3 pb-24 sm:px-5 sm:py-4 lg:px-6">
        <div className="mx-auto w-full max-w-[1300px] space-y-4">

          {/* PAGE HEADER */}
          <section className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#D96510] sm:text-[10px]">
                  {t("yourServiceArea")}
                </p>
              </div>

              <h2 className="mt-1 text-xl font-black tracking-tight text-[#172B49] sm:text-2xl lg:text-3xl">
                {t("hyderabadWorkZones")}
              </h2>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-[#777] sm:text-sm">
                {t("selectPreferredOperatingArea")}
              </p>
            </div>

            <div className="flex w-fit items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-extrabold text-emerald-700">
                {t("erpAuthorized")}
              </span>
            </div>
          </section>

          {/* CURRENT ACTIVE ZONE */}
          <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#172B49] via-[#193653] to-[#10243D] px-3 py-3 text-white shadow-sm sm:px-4 sm:py-4">
            <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full bg-[#F47B20]/15 blur-2xl" />

            <div className="relative flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFAA64]" />
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-orange-200">
                    {t("currentActiveZone")}
                  </p>
                </div>

                <h3 className="mt-1.5 text-lg font-extrabold leading-tight sm:text-xl">
                  {currentZone?.name || t("yourLiveArea")}
                </h3>

                <p className="mt-1 text-xs text-slate-300">
                  {currentZone?.cluster}
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-lg">
                📍
              </div>
            </div>

            <div className="relative mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.08] px-2.5 py-2">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300">
                  {t("coverageRadius")}
                </p>
                <p className="mt-1 text-lg font-extrabold sm:text-xl">
                  {currentZone?.radiusKm ?? 0} km
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.08] px-2.5 py-2">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300">
                  {t("localitiesCovered")}
                </p>
                <p className="mt-1 text-lg font-extrabold sm:text-xl">
                  {currentZone?.localities.length ?? 0}
                </p>
              </div>

              <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.08] px-2.5 py-2 sm:col-span-1">
                <p className="text-[9px] font-bold uppercase tracking-wide text-slate-300">
                  {t("demandLevel")}
                </p>
                <p className="mt-1 text-base font-extrabold sm:text-lg">
                  {currentZone
                    ? getDemandLabel(currentZone.demandLevel)
                    : t("normal")}
                </p>
              </div>
            </div>

            {currentZone?.surgeMultiplier &&
              currentZone.surgeMultiplier > 1 && (
                <div className="relative mt-2 flex items-center gap-2 rounded-lg border border-orange-300/20 bg-[#F47B20]/15 px-3 py-2">
                  <span className="text-base">⚡</span>
                  <div>
                    <p className="text-xs font-extrabold">
                      {currentZone.surgeMultiplier}x {t("surge")}
                    </p>
                    <p className="text-[10px] text-orange-100">
                      {t("activeZoneFareMultiplier")}
                    </p>
                  </div>
                </div>
              )}

            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
          </section>

          {/* SUCCESS MESSAGE */}
          {savedSuccess && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100">
                ✓
              </span>
              {t("workZoneSavedSuccessfully")}
            </div>
          )}

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100">
                ⚠
              </span>
              {errorMessage}
            </div>
          )}

          {/* AVAILABLE ZONES */}
          <section>
            <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#D96510]">
                  {t("exploreYourAreas")}
                </p>
                <h3 className="mt-1 text-lg font-black text-[#172B49] sm:text-xl">
                  {t("availableWorkZones")}
                </h3>
                <p className="mt-1 text-xs text-[#888]">
                  {t("selectAreaToExplore")}
                </p>
              </div>

              <span className="w-fit rounded-lg border border-[#F0DFD1] bg-white px-3 py-2 text-[10px] font-extrabold text-[#D96510]">
                {t("zonesAvailableCount", { count: zones.length })}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
              {zones.map((zone) => {
                const isSelected = selectedZoneId === zone.id;
                const isExpanded = expandedZoneId === zone.id;

                return (
                  <article
                    key={zone.id}
                    className={`overflow-hidden rounded-xl border bg-white transition-all duration-200 ${
                      isSelected
                        ? "border-[#F47B20] shadow-sm"
                        : !zone.activeStatus
                          ? "border-gray-200 opacity-60"
                          : "border-[#F0E5DC] shadow-sm hover:border-[#F5C49F] hover:shadow-md"
                    }`}
                  >
                    {/* ZONE HEADER */}
                    <div
                      className="flex min-h-[76px] cursor-pointer items-center justify-between gap-2 p-3 sm:p-3.5"
                      onClick={() =>
                        setExpandedZoneId(isExpanded ? null : zone.id)
                      }
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <button
                          type="button"
                          aria-label={`${t("select")} ${zone.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSave(zone);
                          }}
                          disabled={loading || !zone.activeStatus}
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                            isSelected
                              ? "border-[#F47B20] bg-[#F47B20] text-white"
                              : "border-gray-300 bg-white hover:border-[#F47B20]"
                          }`}
                        >
                          {isSelected && (
                            <span className="text-xs font-bold">✓</span>
                          )}
                        </button>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className="text-xs font-extrabold leading-5 text-[#172B49] sm:text-sm">
                              {zone.name}
                            </h4>

                            {isSelected && (
                              <span className="rounded-full bg-[#FFF1E7] px-1.5 py-0.5 text-[8px] font-black tracking-wide text-[#D96510]">
                                {t("selected")}
                              </span>
                            )}
                          </div>

                          <p className="mt-0.5 text-[10px] text-[#888] sm:text-xs">
                            {zone.cluster}
                          </p>

                          <p className="mt-0.5 text-[10px] font-semibold text-[#777]">
                            {t("radiusCoverage", { radius: zone.radiusKm })}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        {zone.surgeMultiplier &&
                          zone.surgeMultiplier > 1 && (
                            <span className="rounded-md bg-orange-50 px-2 py-1 text-[9px] font-black text-[#D96510]">
                              ⚡ {zone.surgeMultiplier}x
                            </span>
                          )}

                        <span
                          className={`rounded-md border px-1.5 py-0.5 text-[8px] font-extrabold ${getDemandStyle(zone.demandLevel)}`}
                        >
                          {getDemandLabel(zone.demandLevel)}
                        </span>

                        <span className="text-[10px] text-[#D96510]">
                          {isExpanded ? "▲" : "▼"}
                        </span>
                      </div>
                    </div>

                    {/* EXPANDED ZONE DETAILS */}
                    {isExpanded && (
                      <div className="space-y-3 border-t border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:p-4">
                        {/* Localities */}
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <p className="text-[9px] font-black uppercase tracking-wider text-[#777]">
                              {t("includedLocalities")}
                            </p>
                            <span className="rounded-full bg-white px-2 py-1 text-[9px] font-bold text-[#888]">
                              {t("areasCount", {
                                count: zone.localities.length,
                              })}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {zone.localities.map((loc) => (
                              <span
                                key={loc}
                                className="rounded-lg border border-[#F0E5DC] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#555]"
                              >
                                📍 {loc}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Zone specifications */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
                            <p className="text-[8px] font-black uppercase tracking-wider text-[#999]">
                              {t("coordinates")}
                            </p>
                            <p className="mt-1.5 font-mono text-[10px] font-semibold text-[#444]">
                              {zone.centerLat.toFixed(4)}° N
                            </p>
                            <p className="mt-1 font-mono text-[10px] font-semibold text-[#444]">
                              {zone.centerLng.toFixed(4)}° E
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#F0E5DC] bg-white p-3">
                            <p className="text-[8px] font-black uppercase tracking-wider text-[#999]">
                              {t("operatingRange")}
                            </p>
                            <p className="mt-1.5 text-xl font-black text-[#D96510]">
                              {zone.radiusKm} km
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#888]">
                              {t("coverageRadius")}
                            </p>
                          </div>
                        </div>

                        {/* Incentive information */}
                        {zone.incentiveBonusPaise &&
                          zone.incentiveBonusPaise > 0 && (
                            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-lg">
                                🎁
                              </div>
                              <div>
                                <p className="text-xs font-extrabold text-emerald-800">
                                  {t("incentiveBonus")}
                                </p>
                                <p className="mt-0.5 text-[10px] text-emerald-700">
                                  ₹
                                  {(zone.incentiveBonusPaise / 100).toFixed(0)}{" "}
                                  {t("bonusConfiguredForZone")}
                                </p>
                              </div>
                            </div>
                          )}

                        {/* Zone selection button */}
                        <button
                          type="button"
                          onClick={() => handleSave(zone)}
                          disabled={
                            loading ||
                            isSelected ||
                            !zone.activeStatus
                          }
                          className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[10px] font-extrabold transition-all sm:text-xs ${
                            isSelected
                              ? "cursor-default bg-emerald-600 text-white"
                              : !zone.activeStatus
                                ? "cursor-not-allowed bg-gray-200 text-gray-500"
                                : "bg-[#F47B20] text-white shadow-sm hover:bg-[#D96510] active:scale-[0.99]"
                          }`}
                        >
                          {loading
                            ? t("saving")
                            : isSelected
                              ? `✓ ${t("currentlySelected")}`
                              : !zone.activeStatus
                                ? t("zoneDisabledByERP")
                                : t("selectThisWorkZone")}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* INFORMATION NOTE */}
          <section className="flex items-start gap-2.5 rounded-xl border border-[#F5D2B8] bg-[#FFF1E7] p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-base">
              ℹ️
            </span>
            <div>
              <p className="text-[10px] font-extrabold text-[#9A5A2A]">
                {t("workZoneInformation")}
              </p>
              <p className="mt-1 text-[10px] leading-5 text-[#9A5A2A]">
                {t("workZoneInformationDescription")}
              </p>
            </div>
          </section>
        </div>
      </main>
    </CaptainShell>
  );
}

export default WorkZoneView;
