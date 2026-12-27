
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

// interface RentalStats {
//   completedRentals: number;
//   rating: number;
//   earningsPaise: number;
//   currentOrderId?: string;
// }

// export default function RentalsDashboardPage() {
//   const { t } = useLanguage();

//   const [captainId, setCaptainId] = useState<string | null>(null);

//   const [stats, setStats] = useState<RentalStats>({
//     completedRentals: 0,
//     rating: 0,
//     earningsPaise: 0,
//   });

//   const [pendingOffers, setPendingOffers] = useState(0);

//   const { dutyStatus } = useDutyStatus();

//   useEffect(() => {
//     return subscribeCaptainId(setCaptainId);
//   }, []);

//   useEffect(() => {
//     if (!captainId) return;

//     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
//       const d = snap.data() || {};

//       setStats({
//         completedRentals: Number(
//           d.completedRentals ??
//             d.completedBookings ??
//             d.completedTrips ??
//             d.totalTrips ??
//             d.tripCount ??
//             0
//         ),
//         rating: Number(d.rating ?? d.averageRating ?? 0),
//         earningsPaise: Number(
//           d.totalEarningsPaise ??
//             d.captainWalletBalancePaise ??
//             d.earningsPaise ??
//             0
//         ),
//         currentOrderId: d.currentOrderId || undefined,
//       });
//     });

//     const offersQ = query(
//       collection(db, "offers"),
//       where("captainId", "==", captainId),
//       where("status", "==", "OFFERED"),
//       where("service", "==", "JURENTALS"),
//       limit(20)
//     );

//     const unsubOffers = onSnapshot(
//       offersQ,
//       (snap) => {
//         setPendingOffers(snap.size);
//       },
//       () => {
//         setPendingOffers(0);
//       }
//     );

//     return () => {
//       unsubCap();
//       unsubOffers();
//     };
//   }, [captainId]);

//   const ratingLabel = stats.rating > 0 ? stats.rating.toFixed(1) : "—";

//   return (
//     <CaptainShell
//       service="rentals"
//       activeNav="home"
//       title="Rental Dashboard"
//       subtitle={
//         dutyStatus === "ONLINE"
//           ? t("dutyOnlineDesc")
//           : t("dutyOfflineDesc")
//       }
//       showDutyToggle={true}
//     >
//       <main className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 pt-5 sm:px-4 lg:px-5">

//         {/* Welcome banner */}
//         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7 lg:p-8">
//           <div className="absolute bottom-0 left-0 h-1.5 w-40 rounded-r-full bg-[#F47B20]" />

//           <div className="relative flex items-center justify-between gap-4">
//             <div className="min-w-0">
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                 <span className="text-[10px] font-bold uppercase tracking-wider text-orange-100">
//                   JU RENTALS
//                 </span>
//               </div>

//               <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
//                 Rental Dashboard
//               </h1>

//               <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
//                 Manage your rental bookings, vehicles, earnings and daily operations.
//               </p>
//             </div>

//             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
//               🚘
//             </div>
//           </div>

         
//         </section>

//         {/* Performance heading */}
//         <section>
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//             <div>
//               <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
//                 Your Performance
//               </h2>
//               <p className="mt-1 text-sm text-gray-500">
//                 Overview of your rental activity.
//               </p>
//             </div>

//             <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#D96510]">
//               Live Statistics
//             </span>
//           </div>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
//             {/* Rentals */}
//             <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:shadow-md">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-xs font-semibold text-gray-500">
//                     Completed Rentals
//                   </p>

//                   <p className="mt-2 text-3xl font-black text-[#142B49]">
//                     {stats.completedRentals}
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
//                   🚘
//                 </div>
//               </div>

//               <p className="mt-3 text-xs font-medium text-gray-400">
//                 Total completed bookings
//               </p>
//             </div>

//             {/* Rating */}
//             <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:shadow-md">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-xs font-semibold text-gray-500">
//                     {t("rating")}
//                   </p>

//                   <p className="mt-2 text-3xl font-black text-[#D96510]">
//                     ★ {ratingLabel}
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
//                   ⭐
//                 </div>
//               </div>

//               <p className="mt-3 text-xs font-medium text-gray-400">
//                 Your customer rating
//               </p>
//             </div>

//             {/* Earnings */}
//             <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:shadow-md">
//               <div className="flex items-center justify-between gap-2">
//                 <div className="min-w-0">
//                   <p className="text-xs font-semibold text-gray-500">
//                     {t("todayEarnings")}
//                   </p>

//                   <p className="mt-2 break-words text-2xl font-black text-[#D96510] sm:text-3xl">
//                     {formatPaise(stats.earningsPaise)}
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
//                   💰
//                 </div>
//               </div>

//               <p className="mt-3 text-xs font-medium text-gray-400">
//                 Earnings information
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Work area */}
//         <section>
//           <div className="mb-4">
//             <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
//               Your Work Area
//             </h2>

//             <p className="mt-1 text-sm text-gray-500">
//               Manage your rental operating locations.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <Link
//               href="/captain/rentals/work-zone"
//               className="group flex items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//             >
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
//                 📍
//               </div>

//               <div className="min-w-0 flex-1">
//                 <h3 className="font-bold text-[#142B49] transition group-hover:text-[#D96510]">
//                   {t("workZone")}
//                 </h3>

//                 <p className="mt-1 text-xs text-gray-500">
//                   Whole City · 25km
//                 </p>
//               </div>

//               <span className="text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                 →
//               </span>
//             </Link>

//             <Link
//               href="/captain/rentals/super-areas"
//               className="group flex items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//             >
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
//                 ⚡
//               </div>

//               <div className="min-w-0 flex-1">
//                 <h3 className="font-bold text-[#142B49] transition group-hover:text-[#D96510]">
//                   {t("superAreas")}
//                 </h3>

//                 <p className="mt-1 text-xs font-semibold text-[#D96510]">
//                   +₹50 Bonus
//                 </p>
//               </div>

//               <span className="text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                 →
//               </span>
//             </Link>
//           </div>
//         </section>

//         {/* Rental activity */}
//         <section>
//           <div className="mb-4">
//             <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
//               Rental Management
//             </h2>

//             <p className="mt-1 text-sm text-gray-500">
//               Manage new bookings and ongoing rentals.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//             {/* New bookings */}
//             <Link
//               href="/captain/rentals/incoming"
//               className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//             >
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
//                 📥
//               </div>

//               <div className="min-w-0 flex-1">
//                 <div className="flex flex-wrap items-center gap-2">
//                   <h3 className="font-bold text-[#142B49] group-hover:text-[#D96510]">
//                     {t("newBookings")}
//                   </h3>

//                   {pendingOffers > 0 && (
//                     <span className="animate-pulse rounded-full bg-[#F47B20] px-2.5 py-1 text-xs font-bold text-white">
//                       {pendingOffers}
//                     </span>
//                   )}
//                 </div>

//                 <p className="mt-1 text-xs leading-5 text-gray-500">
//                   {pendingOffers > 0
//                     ? `${pendingOffers} incoming rental offer${pendingOffers > 1 ? "s" : ""}`
//                     : "Incoming rental requests"}
//                 </p>
//               </div>

//               <span className="shrink-0 text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                 →
//               </span>
//             </Link>

//             {/* Active rentals */}
//             <Link
//               href="/captain/rentals/active"
//               className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//             >
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
//                 🚗
//               </div>

//               <div className="min-w-0 flex-1">
//                 <div className="flex flex-wrap items-center gap-2">
//                   <h3 className="font-bold text-[#142B49] group-hover:text-[#D96510]">
//                     {t("activeJob")}
//                   </h3>

//                   {stats.currentOrderId && (
//                     <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
//                       IN PROGRESS
//                     </span>
//                   )}
//                 </div>

//                 <p className="mt-1 text-xs leading-5 text-gray-500">
//                   Handover / Return in progress
//                 </p>
//               </div>

//               <span className="shrink-0 text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                 →
//               </span>
//             </Link>
//           </div>
//         </section>

//         {/* Current rental */}
//         {stats.currentOrderId && (
//           <Link
//             href="/captain/rentals/active"
//             className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-white p-5 shadow-sm transition hover:shadow-md"
//           >
//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl">
//                 🚘
//               </div>

//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wide text-[#D96510]">
//                   {t("activeJob")}
//                 </p>

//                 <p className="mt-1 font-bold text-[#142B49]">
//                   Rental in progress — Handover / Return
//                 </p>
//               </div>
//             </div>

//             <span className="font-bold text-[#D96510]">
//               View Rental →
//             </span>
//           </Link>
//         )}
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

interface RentalStats {
  completedRentals: number;
  rating: number;
  earningsPaise: number;
  currentOrderId?: string;
}

export default function RentalsDashboardPage() {
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);

  const [stats, setStats] = useState<RentalStats>({
    completedRentals: 0,
    rating: 0,
    earningsPaise: 0,
  });

  const [pendingOffers, setPendingOffers] = useState(0);

  const { dutyStatus } = useDutyStatus();

  useEffect(() => {
    return subscribeCaptainId(setCaptainId);
  }, []);

  useEffect(() => {
    if (!captainId) return;

    const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
      const d = snap.data() || {};

      setStats({
        completedRentals: Number(
          d.completedRentals ??
            d.completedBookings ??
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
    });

    const offersQ = query(
      collection(db, "offers"),
      where("captainId", "==", captainId),
      where("status", "==", "OFFERED"),
      where("service", "==", "JURENTALS"),
      limit(20)
    );

    const unsubOffers = onSnapshot(
      offersQ,
      (snap) => {
        setPendingOffers(snap.size);
      },
      () => {
        setPendingOffers(0);
      }
    );

    return () => {
      unsubCap();
      unsubOffers();
    };
  }, [captainId]);

  const ratingLabel = stats.rating > 0 ? stats.rating.toFixed(1) : "—";

  return (
    <CaptainShell
      service="rentals"
      activeNav="home"
      title={t("rentalsDashboardTitle" as any)}
      subtitle={
        dutyStatus === "ONLINE"
          ? t("dutyOnlineDesc")
          : t("dutyOfflineDesc")
      }
      showDutyToggle={true}
    >
      <main className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 pt-5 sm:px-4 lg:px-5">
        {/* Welcome banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7 lg:p-8">
          <div className="absolute bottom-0 left-0 h-1.5 w-40 rounded-r-full bg-[#F47B20]" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-100">
                  {t("rentalsDashboardBrand" as any)}
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                {t("rentalsDashboardTitle" as any)}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                {t("rentalsDashboardDescription" as any)}
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
              🚘
            </div>
          </div>
        </section>

        {/* Performance heading */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
                {t("rentalsDashboardPerformance" as any)}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {t("rentalsDashboardPerformanceDescription" as any)}
              </p>
            </div>

            <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#D96510]">
              {t("rentalsDashboardLiveStatistics" as any)}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {/* Rentals */}
            <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    {t("rentalsDashboardCompletedRentals" as any)}
                  </p>

                  <p className="mt-2 text-3xl font-black text-[#142B49]">
                    {stats.completedRentals}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                  🚘
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-gray-400">
                {t("rentalsDashboardTotalCompletedBookings" as any)}
              </p>
            </div>

            {/* Rating */}
            <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    {t("rating")}
                  </p>

                  <p className="mt-2 text-3xl font-black text-[#D96510]">
                    ★ {ratingLabel}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                  ⭐
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-gray-400">
                {t("rentalsDashboardCustomerRating" as any)}
              </p>
            </div>

            {/* Earnings */}
            <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-500">
                    {t("todayEarnings")}
                  </p>

                  <p className="mt-2 break-words text-2xl font-black text-[#D96510] sm:text-3xl">
                    {formatPaise(stats.earningsPaise)}
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                  💰
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-gray-400">
                {t("rentalsDashboardEarningsInformation" as any)}
              </p>
            </div>
          </div>
        </section>

        {/* Work area */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
              {t("rentalsDashboardWorkArea" as any)}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {t("rentalsDashboardWorkAreaDescription" as any)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href="/captain/rentals/work-zone"
              className="group flex items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
                📍
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#142B49] transition group-hover:text-[#D96510]">
                  {t("workZone")}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {t("rentalsDashboardCityCoverage" as any)}
                </p>
              </div>

              <span className="text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                →
              </span>
            </Link>

            <Link
              href="/captain/rentals/super-areas"
              className="group flex items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
                ⚡
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#142B49] transition group-hover:text-[#D96510]">
                  {t("superAreas")}
                </h3>

                <p className="mt-1 text-xs font-semibold text-[#D96510]">
                  {t("rentalsDashboardBonus" as any)}
                </p>
              </div>

              <span className="text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                →
              </span>
            </Link>
          </div>
        </section>

        {/* Rental activity */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
              {t("rentalsDashboardManagement" as any)}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {t("rentalsDashboardManagementDescription" as any)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* New bookings */}
            <Link
              href="/captain/rentals/incoming"
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
                📥
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-[#142B49] group-hover:text-[#D96510]">
                    {t("newBookings")}
                  </h3>

                  {pendingOffers > 0 && (
                    <span className="animate-pulse rounded-full bg-[#F47B20] px-2.5 py-1 text-xs font-bold text-white">
                      {pendingOffers}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {pendingOffers > 0
                    ? `${pendingOffers} ${t(
                        pendingOffers > 1
                          ? "rentalsDashboardIncomingOffers"
                          : "rentalsDashboardIncomingOffer" as any
                      )}`
                    : t("rentalsDashboardIncomingRequests" as any)}
                </p>
              </div>

              <span className="shrink-0 text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                →
              </span>
            </Link>

            {/* Active rentals */}
            <Link
              href="/captain/rentals/active"
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
                🚗
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-[#142B49] group-hover:text-[#D96510]">
                    {t("activeJob")}
                  </h3>

                  {stats.currentOrderId && (
                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                      {t("rentalsDashboardInProgress" as any)}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {t("rentalsDashboardHandoverReturn" as any)}
                </p>
              </div>

              <span className="shrink-0 text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                →
              </span>
            </Link>
          </div>
        </section>

        {/* Current rental */}
        {stats.currentOrderId && (
          <Link
            href="/captain/rentals/active"
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                🚘
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#D96510]">
                  {t("activeJob")}
                </p>

                <p className="mt-1 font-bold text-[#142B49]">
                  {t("rentalsDashboardRentalInProgress" as any)}
                </p>
              </div>
            </div>

            <span className="font-bold text-[#D96510]">
              {t("rentalsDashboardViewRental" as any)} →
            </span>
          </Link>
        )}
      </main>
    </CaptainShell>
  );
}
