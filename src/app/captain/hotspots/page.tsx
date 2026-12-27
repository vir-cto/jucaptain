
// "use client";

// import { useEffect, useState } from "react";
// import { doc, onSnapshot } from "firebase/firestore";

// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import ExternalNavButton from "@/components/map/ExternalNavButton";

// interface Cell {
//   lat: number;
//   lng: number;
//   orders: number;
//   captains: number;
//   score: number;
// }

// export default function HotspotsPage() {
//   const [id, setId] = useState<string | null>(null);
//   const [cityId, setCityId] = useState<string | null>(null);
//   const [cells, setCells] = useState<Cell[]>([]);
//   const [updatedAtMs, setUpdatedAtMs] = useState(0);

//   useEffect(() => {
//     return subscribeCaptainId(setId);
//   }, []);

//   // Listen to captain details and city
//   useEffect(() => {
//     if (!id) {
//       setCityId(null);
//       return;
//     }

//     return onSnapshot(doc(db, "captains", id), (s) => {
//       setCityId(s.data()?.cityId ?? null);
//     });
//   }, [id]);

//   // Listen to city hotspot data
//   useEffect(() => {
//     if (!cityId) {
//       setCells([]);
//       setUpdatedAtMs(0);
//       return;
//     }

//     return onSnapshot(
//       doc(db, "hotspots", cityId),
//       (s) => {
//         setCells((s.data()?.cells as Cell[]) ?? []);
//         setUpdatedAtMs(Number(s.data()?.updatedAtMs ?? 0));
//       },
//       (error) => {
//         console.error("Hotspots listener error:", error);
//         setCells([]);
//       }
//     );
//   }, [cityId]);

//   // Existing freshness check
//   const stale =
//     !updatedAtMs || Date.now() - updatedAtMs > 15 * 60_000;

//   const list = stale ? [] : cells;

//   const totalOrders = list.reduce(
//     (sum, cell) => sum + Number(cell.orders || 0),
//     0
//   );

//   const totalCaptains = list.reduce(
//     (sum, cell) => sum + Number(cell.captains || 0),
//     0
//   );

//   const getDemand = (score: number) => {
//     if (score >= 3) {
//       return {
//         label: "Very High",
//         icon: "🔥",
//         badge: "border-red-100 bg-red-50 text-red-700",
//         bar: "bg-red-500",
//         width: "100%",
//         description: "Strong demand",
//       };
//     }

//     if (score >= 1.5) {
//       return {
//         label: "High",
//         icon: "📈",
//         badge: "border-orange-100 bg-orange-50 text-[#D96510]",
//         bar: "bg-[#F47B20]",
//         width: "65%",
//         description: "Good demand",
//       };
//     }

//     return {
//       label: "Moderate",
//       icon: "📍",
//       badge: "border-amber-100 bg-amber-50 text-amber-700",
//       bar: "bg-amber-400",
//       width: "35%",
//       description: "Normal demand",
//     };
//   };

//   return (
//     <main className="min-h-screen w-full bg-[#FFF9F3] px-4 py-6 pb-12 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
//       <div className="w-full max-w-none space-y-7">

//         {/* PAGE INTRODUCTION */}
//         <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
//               CAPTAIN WORKSPACE
//             </p>

//             <h1 className="mt-1 text-2xl font-black tracking-tight text-[#172B49] sm:text-3xl">
//               High-Demand Areas
//             </h1>

//             <p className="mt-2 max-w-xl text-sm leading-6 text-[#777777]">
//               Discover busy locations and find areas with more customer demand.
//             </p>
//           </div>

//           <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#697386] shadow-sm">
//             <span
//               className={`h-2 w-2 rounded-full ${
//                 stale ? "bg-amber-400" : "animate-pulse bg-emerald-500"
//               }`}
//             />
//             {stale ? "Data unavailable" : "Live demand data"}
//           </span>
//         </div>

//         {/* NAVY HERO CARD */}
//         <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07152D] via-[#102440] to-[#172B49] p-6 text-white shadow-xl shadow-[#102440]/10 sm:p-9 lg:p-10">
//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

//           <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
//             <div className="max-w-3xl">
//               <div className="flex items-center gap-2">
//                 <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20] shadow-[0_0_12px_#F47B20]" />

//                 <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF984B]">
//                   JUONE CAPTAIN WORKSPACE
//                 </p>
//               </div>

//               <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Find the busiest{" "}
//                 <span className="text-[#FF8A32]">locations</span>
//               </h2>

//               <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
//                 View customer demand, check nearby captain availability and navigate towards recommended areas.
//               </p>

//               <div className="mt-6 flex flex-wrap items-center gap-3">
//                 <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//                   📍 {list.length} Active Areas
//                 </span>

//                 <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//                   {stale ? "Waiting for updates" : "● Live information"}
//                 </span>
//               </div>
//             </div>

//             <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-inner sm:h-24 sm:w-24 sm:self-center">
//               📍
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent" />
//         </section>

//         {/* SUMMARY CARDS */}
//         <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//           <div className="group relative overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
//             <div className="flex items-start justify-between">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
//                   Recent Orders
//                 </p>

//                 <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
//                   {totalOrders}
//                 </p>

//                 <p className="mt-2 text-xs text-[#969EAA]">
//                   Across listed areas
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl transition-transform duration-300 group-hover:scale-110">
//                 📦
//               </div>
//             </div>

//             <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E4]">
//               <div className="h-full w-1/2 rounded-full bg-[#F47B20]" />
//             </div>
//           </div>

//           <div className="group relative overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
//             <div className="flex items-start justify-between">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
//                   Nearby Captains
//                 </p>

//                 <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
//                   {totalCaptains}
//                 </p>

//                 <p className="mt-2 text-xs text-[#969EAA]">
//                   Across listed areas
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-transform duration-300 group-hover:scale-110">
//                 🛵
//               </div>
//             </div>

//             <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-50">
//               <div className="h-full w-1/2 rounded-full bg-emerald-500" />
//             </div>
//           </div>
//         </section>

//         {/* DEMAND GUIDE */}
//         <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//               DEMAND GUIDE
//             </p>

//             <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D]">
//               Understanding Demand
//             </h2>

//             <p className="mt-1 text-xs text-[#858C98]">
//               Demand levels are based on the hotspot score.
//             </p>
//           </div>

//           <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
//             <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50/70 p-4 transition hover:shadow-sm">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                 🔥
//               </div>

//               <div>
//                 <p className="text-sm font-extrabold text-red-700">
//                   Very High
//                 </p>

//                 <p className="mt-1 text-[11px] text-red-500">
//                   Score ≥ 3
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/70 p-4 transition hover:shadow-sm">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                 📈
//               </div>

//               <div>
//                 <p className="text-sm font-extrabold text-[#D96510]">
//                   High
//                 </p>

//                 <p className="mt-1 text-[11px] text-[#D96510]">
//                   Score ≥ 1.5
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/70 p-4 transition hover:shadow-sm">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                 📍
//               </div>

//               <div>
//                 <p className="text-sm font-extrabold text-amber-700">
//                   Moderate
//                 </p>

//                 <p className="mt-1 text-[11px] text-amber-600">
//                   Below 1.5
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* RECOMMENDED LOCATIONS */}
//         <section className="space-y-5">
//           <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
//             <div>
//               <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//                 LOCATION INSIGHTS
//               </p>

//               <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
//                 Recommended Locations
//               </h2>

//               <p className="mt-1 text-xs text-[#858C98]">
//                 Areas ranked by demand score
//               </p>
//             </div>

//             <span className="inline-flex w-fit items-center rounded-full border border-[#F5D9C3] bg-[#FFF0E4] px-4 py-2 text-xs font-extrabold text-[#D96510]">
//               {list.length} Areas
//             </span>
//           </div>

//           {/* EMPTY STATE */}
//           {list.length === 0 && (
//             <div className="rounded-3xl border border-dashed border-[#EBDCCE] bg-white px-5 py-14 text-center shadow-sm">
//               <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF0E4] text-4xl">
//                 🗺️
//               </div>

//               <h3 className="mt-5 text-lg font-extrabold text-[#07152D]">
//                 No Busy Areas Right Now
//               </h3>

//               <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858C98]">
//                 {stale
//                   ? "Hotspot information is not available or is older than 15 minutes. Check again in a few minutes."
//                   : "There are currently no high-demand locations to display. New hotspot information will appear here when available."}
//               </p>
//             </div>
//           )}

//           {/* HOTSPOT CARDS */}
//           <div className="grid w-full grid-cols-1 gap-5 xl:grid-cols-2">
//             {list.map((c, i) => {
//               const demand = getDemand(c.score);

//               return (
//                 <div
//                   key={`${c.lat}-${c.lng}`}
//                   className="group overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F5CBAA] hover:shadow-xl"
//                 >
//                   <div className="p-5 sm:p-6 lg:p-7">
//                     {/* CARD HEADER */}
//                     <div className="flex items-start justify-between gap-3">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#07152D] text-lg font-black text-white shadow-md shadow-[#07152D]/15">
//                           {i + 1}
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F47B20]">
//                             RECOMMENDED LOCATION
//                           </p>

//                           <h3 className="mt-1 text-base font-black text-[#07152D]">
//                             Demand Area #{i + 1}
//                           </h3>
//                         </div>
//                       </div>

//                       <span
//                         className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-extrabold ${demand.badge}`}
//                       >
//                         {demand.icon} {demand.label}
//                       </span>
//                     </div>

//                     {/* DEMAND SCORE PANEL */}
//                     <div className="mt-6 rounded-2xl border border-[#F3E7DD] bg-[#FFF9F3] p-4 sm:p-5">
//                       <div className="flex items-center justify-between gap-3">
//                         <div>
//                           <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#858C98]">
//                             DEMAND SCORE
//                           </p>

//                           <p className="mt-1 text-xs text-[#969EAA]">
//                             {demand.description}
//                           </p>
//                         </div>

//                         <p className="text-2xl font-black tracking-tight text-[#07152D]">
//                           {Number(c.score).toFixed(2)}
//                         </p>
//                       </div>

//                       <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#E8EAF0]">
//                         <div
//                           className={`h-full rounded-full transition-all duration-500 ${demand.bar}`}
//                           style={{ width: demand.width }}
//                         />
//                       </div>
//                     </div>

//                     {/* LOCATION STATISTICS */}
//                     <div className="mt-4 grid grid-cols-2 gap-3">
//                       <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4">
//                         <div className="flex items-center gap-2">
//                           <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4] text-sm">
//                             📦
//                           </span>

//                           <p className="text-[10px] font-bold text-[#858C98]">
//                             Recent Orders
//                           </p>
//                         </div>

//                         <p className="mt-3 text-2xl font-black text-[#07152D]">
//                           {c.orders}
//                         </p>
//                       </div>

//                       <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4">
//                         <div className="flex items-center gap-2">
//                           <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm">
//                             🛵
//                           </span>

//                           <p className="text-[10px] font-bold text-[#858C98]">
//                             Captains Nearby
//                           </p>
//                         </div>

//                         <p className="mt-3 text-2xl font-black text-[#07152D]">
//                           {c.captains}
//                         </p>
//                       </div>
//                     </div>

//                     {/* COORDINATES AND NAVIGATION */}
//                     <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0E5DC] pt-5">
//                       <div className="min-w-0 flex-1">
//                         <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#969EAA]">
//                           Location Coordinates
//                         </p>

//                         <p className="mt-2 break-all text-xs font-bold text-[#697386]">
//                           {c.lat.toFixed(5)}, {c.lng.toFixed(5)}
//                         </p>
//                       </div>

//                       <ExternalNavButton
//                         lat={c.lat}
//                         lng={c.lng}
//                         label="Go"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* LAST UPDATED */}
//         {updatedAtMs > 0 && (
//           <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#F0E5DC] bg-white px-4 py-5 text-center shadow-sm sm:flex-row sm:gap-3">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
//               🕒
//             </span>

//             <div>
//               <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#F47B20]">
//                 LAST UPDATED
//               </p>

//               <p className="mt-1 text-xs font-bold text-[#697386]">
//                 {new Date(updatedAtMs).toLocaleString("en-IN")}
//               </p>
//             </div>

//             {stale && (
//               <p className="mt-1 text-[10px] font-bold text-amber-600 sm:ml-2">
//                 This information may be outdated.
//               </p>
//             )}
//           </div>
//         )}

//       </div>
//     </main>
//   );
// }






























"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";

import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import ExternalNavButton from "@/components/map/ExternalNavButton";
import { useLanguage } from "@/i18n/LanguageContext";

interface Cell {
  lat: number;
  lng: number;
  orders: number;
  captains: number;
  score: number;
}

export default function HotspotsPage() {
  const { t } = useLanguage();

  const [id, setId] = useState<string | null>(null);
  const [cityId, setCityId] = useState<string | null>(null);
  const [cells, setCells] = useState<Cell[]>([]);
  const [updatedAtMs, setUpdatedAtMs] = useState(0);

  useEffect(() => {
    return subscribeCaptainId(setId);
  }, []);

  // Listen to captain details and city
  useEffect(() => {
    if (!id) {
      setCityId(null);
      return;
    }

    return onSnapshot(doc(db, "captains", id), (s) => {
      setCityId(s.data()?.cityId ?? null);
    });
  }, [id]);

  // Listen to city hotspot data
  useEffect(() => {
    if (!cityId) {
      setCells([]);
      setUpdatedAtMs(0);
      return;
    }

    return onSnapshot(
      doc(db, "hotspots", cityId),
      (s) => {
        setCells((s.data()?.cells as Cell[]) ?? []);
        setUpdatedAtMs(Number(s.data()?.updatedAtMs ?? 0));
      },
      (error) => {
        console.error("Hotspots listener error:", error);
        setCells([]);
      }
    );
  }, [cityId]);

  // Existing freshness check
  const stale =
    !updatedAtMs || Date.now() - updatedAtMs > 15 * 60_000;

  const list = stale ? [] : cells;

  const totalOrders = list.reduce(
    (sum, cell) => sum + Number(cell.orders || 0),
    0
  );

  const totalCaptains = list.reduce(
    (sum, cell) => sum + Number(cell.captains || 0),
    0
  );

  const getDemand = (score: number) => {
    if (score >= 3) {
      return {
        label: t("hotspotsVeryHigh"),
        icon: "🔥",
        badge: "border-red-100 bg-red-50 text-red-700",
        bar: "bg-red-500",
        width: "100%",
        description: t("hotspotsStrongDemand"),
      };
    }

    if (score >= 1.5) {
      return {
        label: t("hotspotsHigh"),
        icon: "📈",
        badge: "border-orange-100 bg-orange-50 text-[#D96510]",
        bar: "bg-[#F47B20]",
        width: "65%",
        description: t("hotspotsGoodDemand"),
      };
    }

    return {
      label: t("hotspotsModerate"),
      icon: "📍",
      badge: "border-amber-100 bg-amber-50 text-amber-700",
      bar: "bg-amber-400",
      width: "35%",
      description: t("hotspotsNormalDemand"),
    };
  };

  return (
    <main className="min-h-screen w-full bg-[#FFF9F3] px-4 py-6 pb-12 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
      <div className="w-full max-w-none space-y-7">
        {/* PAGE INTRODUCTION */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
              {t("captainWorkspace")}
            </p>

            <h1 className="mt-1 text-2xl font-black tracking-tight text-[#172B49] sm:text-3xl">
              {t("hotspotsPageTitle")}
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#777777]">
              {t("hotspotsPageDescription")}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#697386] shadow-sm">
            <span
              className={`h-2 w-2 rounded-full ${
                stale ? "bg-amber-400" : "animate-pulse bg-emerald-500"
              }`}
            />
            {stale ? t("hotspotsDataUnavailable") : t("hotspotsLiveDemandData")}
          </span>
        </div>

        {/* NAVY HERO CARD */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07152D] via-[#102440] to-[#172B49] p-6 text-white shadow-xl shadow-[#102440]/10 sm:p-9 lg:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20] shadow-[0_0_12px_#F47B20]" />

                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF984B]">
                  {t("hotspotsWorkspaceLabel")}
                </p>
              </div>

              <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                {t("hotspotsFindBusiest")}{" "}
                <span className="text-[#FF8A32]">
                  {t("hotspotsLocations")}
                </span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                {t("hotspotsHeroDescription")}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                  📍 {list.length} {t("hotspotsActiveAreas")}
                </span>

                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                  {stale
                    ? t("hotspotsWaitingForUpdates")
                    : t("hotspotsLiveInformation")}
                </span>
              </div>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-inner sm:h-24 sm:w-24 sm:self-center">
              📍
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent" />
        </section>

        {/* SUMMARY CARDS */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="group relative overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
                  {t("hotspotsRecentOrders")}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
                  {totalOrders}
                </p>

                <p className="mt-2 text-xs text-[#969EAA]">
                  {t("hotspotsAcrossListedAreas")}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl transition-transform duration-300 group-hover:scale-110">
                📦
              </div>
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E4]">
              <div className="h-full w-1/2 rounded-full bg-[#F47B20]" />
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
                  {t("hotspotsNearbyCaptains")}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
                  {totalCaptains}
                </p>

                <p className="mt-2 text-xs text-[#969EAA]">
                  {t("hotspotsAcrossListedAreas")}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-transform duration-300 group-hover:scale-110">
                🛵
              </div>
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-50">
              <div className="h-full w-1/2 rounded-full bg-emerald-500" />
            </div>
          </div>
        </section>

        {/* DEMAND GUIDE */}
        <section className="rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
              {t("hotspotsDemandGuide")}
            </p>

            <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D]">
              {t("hotspotsUnderstandingDemand")}
            </h2>

            <p className="mt-1 text-xs text-[#858C98]">
              {t("hotspotsDemandScoreDescription")}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50/70 p-4 transition hover:shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                🔥
              </div>

              <div>
                <p className="text-sm font-extrabold text-red-700">
                  {t("hotspotsVeryHigh")}
                </p>

                <p className="mt-1 text-[11px] text-red-500">
                  {t("hotspotsScore")} ≥ 3
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/70 p-4 transition hover:shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                📈
              </div>

              <div>
                <p className="text-sm font-extrabold text-[#D96510]">
                  {t("hotspotsHigh")}
                </p>

                <p className="mt-1 text-[11px] text-[#D96510]">
                  {t("hotspotsScore")} ≥ 1.5
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/70 p-4 transition hover:shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                📍
              </div>

              <div>
                <p className="text-sm font-extrabold text-amber-700">
                  {t("hotspotsModerate")}
                </p>

                <p className="mt-1 text-[11px] text-amber-600">
                  {t("hotspotsBelow")} 1.5
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RECOMMENDED LOCATIONS */}
        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
                {t("hotspotsLocationInsights")}
              </p>

              <h2 className="mt-1 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
                {t("hotspotsRecommendedLocations")}
              </h2>

              <p className="mt-1 text-xs text-[#858C98]">
                {t("hotspotsRankedByDemand")}
              </p>
            </div>

            <span className="inline-flex w-fit items-center rounded-full border border-[#F5D9C3] bg-[#FFF0E4] px-4 py-2 text-xs font-extrabold text-[#D96510]">
              {list.length} {t("hotspotsAreas")}
            </span>
          </div>

          {/* EMPTY STATE */}
          {list.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#EBDCCE] bg-white px-5 py-14 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF0E4] text-4xl">
                🗺️
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#07152D]">
                {t("hotspotsNoBusyAreas")}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858C98]">
                {stale
                  ? t("hotspotsStaleDescription")
                  : t("hotspotsNoHighDemandDescription")}
              </p>
            </div>
          )}

          {/* HOTSPOT CARDS */}
          <div className="grid w-full grid-cols-1 gap-5 xl:grid-cols-2">
            {list.map((c, i) => {
              const demand = getDemand(c.score);

              return (
                <div
                  key={`${c.lat}-${c.lng}`}
                  className="group overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F5CBAA] hover:shadow-xl"
                >
                  <div className="p-5 sm:p-6 lg:p-7">
                    {/* CARD HEADER */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#07152D] text-lg font-black text-white shadow-md shadow-[#07152D]/15">
                          {i + 1}
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F47B20]">
                            {t("hotspotsRecommendedLocation")}
                          </p>

                          <h3 className="mt-1 text-base font-black text-[#07152D]">
                            {t("hotspotsDemandArea")} #{i + 1}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-extrabold ${demand.badge}`}
                      >
                        {demand.icon} {demand.label}
                      </span>
                    </div>

                    {/* DEMAND SCORE PANEL */}
                    <div className="mt-6 rounded-2xl border border-[#F3E7DD] bg-[#FFF9F3] p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#858C98]">
                            {t("hotspotsDemandScore")}
                          </p>

                          <p className="mt-1 text-xs text-[#969EAA]">
                            {demand.description}
                          </p>
                        </div>

                        <p className="text-2xl font-black tracking-tight text-[#07152D]">
                          {Number(c.score).toFixed(2)}
                        </p>
                      </div>

                      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#E8EAF0]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${demand.bar}`}
                          style={{ width: demand.width }}
                        />
                      </div>
                    </div>

                    {/* LOCATION STATISTICS */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4">
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4] text-sm">
                            📦
                          </span>

                          <p className="text-[10px] font-bold text-[#858C98]">
                            {t("hotspotsRecentOrders")}
                          </p>
                        </div>

                        <p className="mt-3 text-2xl font-black text-[#07152D]">
                          {c.orders}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4">
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm">
                            🛵
                          </span>

                          <p className="text-[10px] font-bold text-[#858C98]">
                            {t("hotspotsCaptainsNearby")}
                          </p>
                        </div>

                        <p className="mt-3 text-2xl font-black text-[#07152D]">
                          {c.captains}
                        </p>
                      </div>
                    </div>

                    {/* COORDINATES AND NAVIGATION */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0E5DC] pt-5">
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#969EAA]">
                          {t("hotspotsLocationCoordinates")}
                        </p>

                        <p className="mt-2 break-all text-xs font-bold text-[#697386]">
                          {c.lat.toFixed(5)}, {c.lng.toFixed(5)}
                        </p>
                      </div>

                      <ExternalNavButton
                        lat={c.lat}
                        lng={c.lng}
                        label={t("hotspotsGo")}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* LAST UPDATED */}
        {updatedAtMs > 0 && (
          <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#F0E5DC] bg-white px-4 py-5 text-center shadow-sm sm:flex-row sm:gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
              🕒
            </span>

            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#F47B20]">
                {t("hotspotsLastUpdated")}
              </p>

              <p className="mt-1 text-xs font-bold text-[#697386]">
                {new Date(updatedAtMs).toLocaleString("en-IN")}
              </p>
            </div>

            {stale && (
              <p className="mt-1 text-[10px] font-bold text-amber-600 sm:ml-2">
                {t("hotspotsInformationOutdated")}
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
