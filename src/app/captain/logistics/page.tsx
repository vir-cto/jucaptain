
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   collection,
//   doc,
//   limit,
//   onSnapshot,
//   query,
//   where,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { formatPaise } from "@/utils/currency";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import useDutyStatus from "@/hooks/useDutyStatus";
// import { useLanguage } from "@/i18n/LanguageContext";

// interface LogisticsStats {
//   completedDeliveries: number;
//   rating: number;
//   earningsPaise: number;
//   currentOrderId?: string;
// }

// export default function LogisticsDashboardPage() {
//   const { t } = useLanguage();

//   const [captainId, setCaptainId] = useState<string | null>(null);

//   const [stats, setStats] = useState<LogisticsStats>({
//     completedDeliveries: 0,
//     rating: 0,
//     earningsPaise: 0,
//   });

//   const [pendingOffers, setPendingOffers] = useState(0);

//   const { dutyStatus } = useDutyStatus();

//   const isOnline = dutyStatus === "ONLINE";

//   // Captain authentication
//   useEffect(() => {
//     return subscribeCaptainId(setCaptainId);
//   }, []);

//   // Real-time Firestore dashboard information
//   useEffect(() => {
//     if (!captainId) return;

//     const unsubCap = onSnapshot(
//       doc(db, "captains", captainId),
//       (snap) => {
//         const d = snap.data() || {};

//         setStats({
//           completedDeliveries: Number(
//             d.completedDeliveries ??
//               d.completedTrips ??
//               d.totalTrips ??
//               d.tripCount ??
//               0
//           ),

//           rating: Number(d.rating ?? d.averageRating ?? 0),

//           earningsPaise: Number(
//             d.totalEarningsPaise ??
//               d.captainWalletBalancePaise ??
//               d.earningsPaise ??
//               0
//           ),

//           currentOrderId: d.currentOrderId || undefined,
//         });
//       }
//     );

//     // Real-time pending logistics offers
//     const offersQ = query(
//       collection(db, "offers"),
//       where("captainId", "==", captainId),
//       where("status", "==", "OFFERED"),
//       where("service", "==", "JULOGISTICS"),
//       limit(20)
//     );

//     const unsubOffers = onSnapshot(
//       offersQ,
//       (snap) => {
//         setPendingOffers(snap.size);
//       },
//       (error) => {
//         console.warn("Logistics offers listener:", error);
//         setPendingOffers(0);
//       }
//     );

//     return () => {
//       unsubCap();
//       unsubOffers();
//     };
//   }, [captainId]);

//   const ratingLabel =
//     stats.rating > 0 ? stats.rating.toFixed(1) : "—";

//   return (
//     <CaptainShell
//       service="logistics"
//       activeNav="home"
//       title="Parcel Dashboard"
//       subtitle={
//         isOnline
//           ? t("dutyOnlineDesc")
//           : t("dutyOfflineDesc")
//       }
//       showDutyToggle={true}
//     >
//       {/* DASHBOARD CONTAINER */}
//       <main className="box-border w-full min-w-0 bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-8">
//         <div className="mx-auto w-full max-w-[1500px] space-y-7">

//           {/* DASHBOARD HEADER */}
//           <section className="relative w-full min-w-0 overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-7 lg:p-8">
//             <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-white/5" />
//             <div className="pointer-events-none absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

//             <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//               <div className="min-w-0 max-w-2xl">
//                 <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
//                   JU Logistics Partner
//                 </p>

//                 <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-4xl">
//                   Parcel Dashboard
//                 </h1>

//                 <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
//                   Manage your parcel deliveries, incoming requests and daily performance.
//                 </p>

//                 <div className="mt-5 flex flex-wrap items-center gap-3">
//                   <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold">
//                     <span
//                       className={`h-2.5 w-2.5 rounded-full ${
//                         isOnline
//                           ? "animate-pulse bg-emerald-400"
//                           : "bg-gray-300"
//                       }`}
//                     />

//                     {isOnline ? "You are Online" : "You are Offline"}
//                   </span>

//                   {pendingOffers > 0 && (
//                     <span className="rounded-full border border-[#F47B20]/40 bg-[#F47B20]/15 px-4 py-2 text-xs font-bold text-orange-100">
//                       {pendingOffers} New Parcel Offers
//                     </span>
//                   )}
//                 </div>
//               </div>

//               <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/15 bg-white/10 text-5xl shadow-sm sm:self-center">
//                 🚚
//               </div>
//             </div>

//             <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
//           </section>

//           {/* PERFORMANCE SUMMARY */}
//           <section className="w-full min-w-0">
//             <div className="mb-4">
//               <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
//                 Performance Overview
//               </p>

//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Your Performance
//               </h2>

//               <p className="mt-1 text-sm text-[#888888]">
//                 Your latest captain account statistics
//               </p>
//             </div>

//             <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-3">

//               {/* DELIVERIES */}
//               <div className="group min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md sm:p-6">
//                 <div className="flex items-center justify-between gap-3">
//                   <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                     📦
//                   </span>

//                   <span className="text-xs font-bold text-[#D96510]">
//                     Deliveries
//                   </span>
//                 </div>

//                 <p className="mt-4 text-3xl font-black text-[#142B49]">
//                   {stats.completedDeliveries}
//                 </p>

//                 <p className="mt-1 text-sm font-semibold text-[#888888]">
//                   Completed Deliveries
//                 </p>

//                 <div className="mt-4 h-1 w-10 rounded-full bg-[#F47B20] transition-all group-hover:w-16" />
//               </div>

//               {/* RATING */}
//               <div className="group min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md sm:p-6">
//                 <div className="flex items-center justify-between gap-3">
//                   <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
//                     ⭐
//                   </span>

//                   <span className="text-xs font-bold text-amber-600">
//                     Customer Rating
//                   </span>
//                 </div>

//                 <p className="mt-4 text-3xl font-black text-amber-500">
//                   {ratingLabel}
//                 </p>

//                 <p className="mt-1 text-sm font-semibold text-[#888888]">
//                   {t("rating")}
//                 </p>

//                 <div className="mt-4 h-1 w-10 rounded-full bg-amber-400 transition-all group-hover:w-16" />
//               </div>

//               {/* EARNINGS */}
//               <div className="group min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md sm:p-6">
//                 <div className="flex items-center justify-between gap-3">
//                   <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
//                     💰
//                   </span>

//                   <span className="text-xs font-bold text-emerald-700">
//                     Earnings
//                   </span>
//                 </div>

//                 <p className="mt-4 break-words text-2xl font-black text-emerald-700 sm:text-3xl">
//                   {formatPaise(stats.earningsPaise)}
//                 </p>

//                 <p className="mt-1 text-sm font-semibold text-[#888888]">
//                   {t("todayEarnings")}
//                 </p>

//                 <div className="mt-4 h-1 w-10 rounded-full bg-emerald-500 transition-all group-hover:w-16" />
//               </div>
//             </div>
//           </section>

//           {/* WORK LOCATIONS */}
//           <section className="w-full min-w-0">
//             <div className="mb-4">
//               <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
//                 Your Locations
//               </p>

//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Your Work Locations
//               </h2>

//               <p className="mt-1 text-sm text-[#888888]">
//                 Manage your working areas and explore special zones.
//               </p>
//             </div>

//             <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">

//               {/* WORK ZONE */}
//               <Link
//                 href="/captain/logistics/work-zone"
//                 className="group relative min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//               >
//                 <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#FFF6EF] transition group-hover:scale-125" />

//                 <div className="relative">
//                   <div className="flex items-center justify-between">
//                     <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                       📍
//                     </span>

//                     <span className="text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                       →
//                     </span>
//                   </div>

//                   <h3 className="mt-4 text-lg font-black text-[#142B49] transition group-hover:text-[#D96510]">
//                     {t("workZone")}
//                   </h3>

//                   <p className="mt-2 text-sm text-[#888888]">
//                     Whole City · 25km
//                   </p>

//                   <div className="mt-4 inline-flex rounded-full bg-[#FFF2E7] px-4 py-2 text-xs font-bold text-[#D96510]">
//                     Manage Zone
//                   </div>
//                 </div>
//               </Link>

//               {/* SUPER AREAS */}
//               <Link
//                 href="/captain/logistics/super-areas"
//                 className="group relative min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//               >
//                 <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-50 transition group-hover:scale-125" />

//                 <div className="relative">
//                   <div className="flex items-center justify-between">
//                     <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
//                       ⚡
//                     </span>

//                     <span className="text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                       →
//                     </span>
//                   </div>

//                   <h3 className="mt-4 text-lg font-black text-[#142B49] transition group-hover:text-[#D96510]">
//                     {t("superAreas")}
//                   </h3>

//                   <p className="mt-2 text-sm font-semibold text-amber-600">
//                     +₹30 Bonus
//                   </p>

//                   <div className="mt-4 inline-flex rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
//                     Explore Areas
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           </section>

//           {/* ACTIVE DELIVERY */}
//           {stats.currentOrderId && (
//             <section className="w-full min-w-0">
//               <div className="mb-4">
//                 <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
//                   Delivery In Progress
//                 </p>

//                 <h2 className="mt-1 text-xl font-black text-[#142B49]">
//                   Current Delivery
//                 </h2>
//               </div>

//               <Link
//                 href="/captain/logistics/active"
//                 className="group flex w-full min-w-0 items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-gradient-to-r from-[#FFF0E4] via-white to-white p-5 shadow-sm transition hover:border-[#F47B20] hover:shadow-md sm:p-6"
//               >
//                 <div className="flex min-w-0 items-center gap-4">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                     🚚
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#D96510]">
//                       Active Job
//                     </p>

//                     <p className="mt-1 text-base font-black text-[#142B49]">
//                       Parcel in Delivery
//                     </p>

//                     <p className="mt-1 text-xs text-[#888888]">
//                       Continue your current delivery
//                     </p>
//                   </div>
//                 </div>

//                 <span className="shrink-0 text-2xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
//                   →
//                 </span>
//               </Link>
//             </section>
//           )}

//           {/* DELIVERY MANAGEMENT */}
//           <section className="w-full min-w-0 pb-8">
//             <div className="mb-4">
//               <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
//                 Manage Deliveries
//               </p>

//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Delivery Management
//               </h2>

//               <p className="mt-1 text-sm text-[#888888]">
//                 Access your parcel requests and ongoing deliveries.
//               </p>
//             </div>

//             <div className="grid w-full min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">

//               {/* INCOMING REQUESTS */}
//               <Link
//                 href="/captain/logistics/incoming"
//                 className="group flex min-w-0 items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//               >
//                 <div className="flex min-w-0 items-center gap-4">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                     📥
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-base font-black text-[#142B49]">
//                       {t("newBookings")}
//                     </p>

//                     <p className="mt-1 text-sm text-[#888888]">
//                       {pendingOffers > 0
//                         ? `${pendingOffers} new parcel offer${pendingOffers > 1 ? "s" : ""}`
//                         : "Incoming parcel requests"}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex shrink-0 items-center gap-3">
//                   {pendingOffers > 0 && (
//                     <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#F47B20] px-2 text-xs font-black text-white">
//                       {pendingOffers}
//                     </span>
//                   )}

//                   <span className="text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                     →
//                   </span>
//                 </div>
//               </Link>

//               {/* ACTIVE JOB */}
//               <Link
//                 href="/captain/logistics/active"
//                 className="group flex min-w-0 items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//               >
//                 <div className="flex min-w-0 items-center gap-4">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
//                     🛵
//                   </div>

//                   <div className="min-w-0">
//                     <p className="text-base font-black text-[#142B49]">
//                       {t("activeJob")}
//                     </p>

//                     <p className="mt-1 text-sm text-[#888888]">
//                       Current parcel in progress
//                     </p>
//                   </div>
//                 </div>

//                 <span className="shrink-0 text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                   →
//                 </span>
//               </Link>
//             </div>
//           </section>
//         </div>
//       </main>
//     </CaptainShell>
//   );
// }




















"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { formatPaise } from "@/utils/currency";
import { CaptainShell } from "@/components/captain/CaptainShell";
import useDutyStatus from "@/hooks/useDutyStatus";
import { useLanguage } from "@/i18n/LanguageContext";

interface LogisticsStats {
  completedDeliveries: number;
  rating: number;
  earningsPaise: number;
  currentOrderId?: string;
}

export default function LogisticsDashboardPage() {
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);

  const [stats, setStats] = useState<LogisticsStats>({
    completedDeliveries: 0,
    rating: 0,
    earningsPaise: 0,
  });

  const [pendingOffers, setPendingOffers] = useState(0);

  const { dutyStatus } = useDutyStatus();

  const isOnline = dutyStatus === "ONLINE";

  // Captain authentication
  useEffect(() => {
    return subscribeCaptainId(setCaptainId);
  }, []);

  // Real-time Firestore dashboard information
  useEffect(() => {
    if (!captainId) return;

    const unsubCap = onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        const d = snap.data() || {};

        setStats({
          completedDeliveries: Number(
            d.completedDeliveries ??
              d.completedTrips ??
              d.totalTrips ??
              d.tripCount ??
              0
          ),

          rating: Number(d.rating ?? d.averageRating ?? 0),

          earningsPaise: Number(
            d.totalEarningsPaise ??
              d.captainWalletBalancePaise ??
              d.earningsPaise ??
              0
          ),

          currentOrderId: d.currentOrderId || undefined,
        });
      }
    );

    // Real-time pending logistics offers
    const offersQ = query(
      collection(db, "offers"),
      where("captainId", "==", captainId),
      where("status", "==", "OFFERED"),
      where("service", "==", "JULOGISTICS"),
      limit(20)
    );

    const unsubOffers = onSnapshot(
      offersQ,
      (snap) => {
        setPendingOffers(snap.size);
      },
      (error) => {
        console.warn("Logistics offers listener:", error);
        setPendingOffers(0);
      }
    );

    return () => {
      unsubCap();
      unsubOffers();
    };
  }, [captainId]);

  const ratingLabel =
    stats.rating > 0 ? stats.rating.toFixed(1) : "—";

  const pendingOfferText = `${pendingOffers} ${t(
    pendingOffers === 1
      ? "logisticsNewParcelOffer"
      : "logisticsNewParcelOffers"
  )}`;

  return (
    <CaptainShell
      service="logistics"
      activeNav="home"
      title={t("logisticsParcelDashboard")}
      subtitle={
        isOnline
          ? t("dutyOnlineDesc")
          : t("dutyOfflineDesc")
      }
      showDutyToggle={true}
    >
      {/* DASHBOARD CONTAINER */}
      <main className="box-border w-full min-w-0 bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1500px] space-y-7">

          {/* DASHBOARD HEADER */}
          <section className="relative w-full min-w-0 overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

            <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="min-w-0 max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
                  {t("logisticsPartnerLabel")}
                </p>

                <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-4xl">
                  {t("logisticsParcelDashboard")}
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  {t("logisticsDashboardDescription")}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isOnline
                          ? "animate-pulse bg-emerald-400"
                          : "bg-gray-300"
                      }`}
                    />

                    {isOnline
                      ? t("logisticsYouAreOnline")
                      : t("logisticsYouAreOffline")}
                  </span>

                  {pendingOffers > 0 && (
                    <span className="rounded-full border border-[#F47B20]/40 bg-[#F47B20]/15 px-4 py-2 text-xs font-bold text-orange-100">
                      {pendingOfferText}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/15 bg-white/10 text-5xl shadow-sm sm:self-center">
                🚚
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
          </section>

          {/* PERFORMANCE SUMMARY */}
          <section className="w-full min-w-0">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                {t("logisticsPerformanceOverview")}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("logisticsYourPerformance")}
              </h2>

              <p className="mt-1 text-sm text-[#888888]">
                {t("logisticsLatestAccountStats")}
              </p>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-3">

              {/* DELIVERIES */}
              <div className="group min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                    📦
                  </span>

                  <span className="text-xs font-bold text-[#D96510]">
                    {t("logisticsDeliveries")}
                  </span>
                </div>

                <p className="mt-4 text-3xl font-black text-[#142B49]">
                  {stats.completedDeliveries}
                </p>

                <p className="mt-1 text-sm font-semibold text-[#888888]">
                  {t("logisticsCompletedDeliveries")}
                </p>

                <div className="mt-4 h-1 w-10 rounded-full bg-[#F47B20] transition-all group-hover:w-16" />
              </div>

              {/* RATING */}
              <div className="group min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
                    ⭐
                  </span>

                  <span className="text-xs font-bold text-amber-600">
                    {t("logisticsCustomerRating")}
                  </span>
                </div>

                <p className="mt-4 text-3xl font-black text-amber-500">
                  {ratingLabel}
                </p>

                <p className="mt-1 text-sm font-semibold text-[#888888]">
                  {t("rating")}
                </p>

                <div className="mt-4 h-1 w-10 rounded-full bg-amber-400 transition-all group-hover:w-16" />
              </div>

              {/* EARNINGS */}
              <div className="group min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F4C9A9] hover:shadow-md sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                    💰
                  </span>

                  <span className="text-xs font-bold text-emerald-700">
                    {t("logisticsEarnings")}
                  </span>
                </div>

                <p className="mt-4 break-words text-2xl font-black text-emerald-700 sm:text-3xl">
                  {formatPaise(stats.earningsPaise)}
                </p>

                <p className="mt-1 text-sm font-semibold text-[#888888]">
                  {t("todayEarnings")}
                </p>

                <div className="mt-4 h-1 w-10 rounded-full bg-emerald-500 transition-all group-hover:w-16" />
              </div>
            </div>
          </section>

          {/* WORK LOCATIONS */}
          <section className="w-full min-w-0">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                {t("logisticsYourLocations")}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("logisticsYourWorkLocations")}
              </h2>

              <p className="mt-1 text-sm text-[#888888]">
                {t("logisticsWorkLocationsDescription")}
              </p>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">

              {/* WORK ZONE */}
              <Link
                href="/captain/logistics/work-zone"
                className="group relative min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#FFF6EF] transition group-hover:scale-125" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                      📍
                    </span>

                    <span className="text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                      →
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-black text-[#142B49] transition group-hover:text-[#D96510]">
                    {t("workZone")}
                  </h3>

                  <p className="mt-2 text-sm text-[#888888]">
                    {t("logisticsWholeCityRadius")}
                  </p>

                  <div className="mt-4 inline-flex rounded-full bg-[#FFF2E7] px-4 py-2 text-xs font-bold text-[#D96510]">
                    {t("logisticsManageZone")}
                  </div>
                </div>
              </Link>

              {/* SUPER AREAS */}
              <Link
                href="/captain/logistics/super-areas"
                className="group relative min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-50 transition group-hover:scale-125" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
                      ⚡
                    </span>

                    <span className="text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                      →
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-black text-[#142B49] transition group-hover:text-[#D96510]">
                    {t("superAreas")}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-amber-600">
                    +₹30 {t("logisticsBonus")}
                  </p>

                  <div className="mt-4 inline-flex rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
                    {t("logisticsExploreAreas")}
                  </div>
                </div>
              </Link>
            </div>
          </section>

          {/* ACTIVE DELIVERY */}
          {stats.currentOrderId && (
            <section className="w-full min-w-0">
              <div className="mb-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                  {t("logisticsDeliveryInProgress")}
                </p>

                <h2 className="mt-1 text-xl font-black text-[#142B49]">
                  {t("logisticsCurrentDelivery")}
                </h2>
              </div>

              <Link
                href="/captain/logistics/active"
                className="group flex w-full min-w-0 items-center justify-between gap-4 rounded-3xl border border-orange-200 bg-gradient-to-r from-[#FFF0E4] via-white to-white p-5 shadow-sm transition hover:border-[#F47B20] hover:shadow-md sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                    🚚
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#D96510]">
                      {t("logisticsActiveJob")}
                    </p>

                    <p className="mt-1 text-base font-black text-[#142B49]">
                      {t("logisticsParcelInDelivery")}
                    </p>

                    <p className="mt-1 text-xs text-[#888888]">
                      {t("logisticsContinueCurrentDelivery")}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-2xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </section>
          )}

          {/* DELIVERY MANAGEMENT */}
          <section className="w-full min-w-0 pb-8">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                {t("logisticsManageDeliveries")}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("logisticsDeliveryManagement")}
              </h2>

              <p className="mt-1 text-sm text-[#888888]">
                {t("logisticsDeliveryManagementDescription")}
              </p>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">

              {/* INCOMING REQUESTS */}
              <Link
                href="/captain/logistics/incoming"
                className="group flex min-w-0 items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                    📥
                  </div>

                  <div className="min-w-0">
                    <p className="text-base font-black text-[#142B49]">
                      {t("newBookings")}
                    </p>

                    <p className="mt-1 text-sm text-[#888888]">
                      {pendingOffers > 0
                        ? pendingOfferText
                        : t("logisticsIncomingParcelRequests")}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {pendingOffers > 0 && (
                    <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#F47B20] px-2 text-xs font-black text-white">
                      {pendingOffers}
                    </span>
                  )}

                  <span className="text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                    →
                  </span>
                </div>
              </Link>

              {/* ACTIVE JOB */}
              <Link
                href="/captain/logistics/active"
                className="group flex min-w-0 items-center justify-between gap-4 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                    🛵
                  </div>

                  <div className="min-w-0">
                    <p className="text-base font-black text-[#142B49]">
                      {t("activeJob")}
                    </p>

                    <p className="mt-1 text-sm text-[#888888]">
                      {t("logisticsCurrentParcelInProgress")}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-2xl font-bold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                  →
                </span>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </CaptainShell>
  );
}