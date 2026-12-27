// // "use client";

// // import React, { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import type { CaptainService } from "@/components/common/BottomNav";

// // interface Props {
// //   service: CaptainService;
// // }

// // export function SuperAreasView({ service }: Props) {
// //   const router = useRouter();
// //   const { t } = useLanguage();
// //   const [notified, setNotified] = useState(false);

// //   const incentives = [
// //     {
// //       icon: "💰",
// //       title: "Higher Order Bonuses",
// //       description: "Earn up to +₹25 to +₹50 bonus per completed order.",
// //       tag: "EXTRA EARNINGS",
// //     },
// //     {
// //       icon: "📍",
// //       title: "High-Demand Zones",
// //       description: "Access high-density customer dispatch zones.",
// //       tag: "MORE ORDERS",
// //     },
// //     {
// //       icon: "⏱️",
// //       title: "Reduced Waiting Time",
// //       description: "Reduce waiting time between trips.",
// //       tag: "BETTER UTILIZATION",
// //     },
// //   ];

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="home"
// //       title={t("superAreasTitle")}
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}`)}
// //     >
// //       <main className="mx-auto min-h-[75vh] w-full py-5 sm:py-7 lg:py-9">
// //         <div className="mx-auto w-full max-w-[1500px] space-y-6">

// //           {/* Hero section */}
// //           <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#172B49] via-[#193653] to-[#10243D] px-5 py-8 text-white shadow-lg sm:px-8 sm:py-11 lg:px-12 lg:py-14">

// //             {/* Decorative background */}
// //             <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //             <div className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

// //             <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">

// //               <div>
// //                 <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-orange-400/10 px-4 py-2 text-[10px] font-black tracking-[0.18em] text-[#FFB477]">
// //                   <span className="h-2 w-2 animate-pulse rounded-full bg-[#F47B20]" />
// //                   COMING SOON
// //                 </span>

// //                 <h2 className="mt-5 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
// //                   {t("superAreaUnavailableTitle")}
// //                 </h2>

// //                 <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
// //                   {t("superAreaUnavailableDesc")}
// //                 </p>

// //                 <div className="mt-7 flex flex-wrap items-center gap-3">
// //                   <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
// //                     <span className="text-lg">⚡</span>
// //                     <span className="text-xs font-bold text-white">
// //                       Extra earning opportunities
// //                     </span>
// //                   </div>

// //                   <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
// //                     <span className="text-lg">📍</span>
// //                     <span className="text-xs font-bold text-white">
// //                       Priority service zones
// //                     </span>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Hero illustration */}
// //               <div className="relative mx-auto flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60 lg:h-64 lg:w-64">
// //                 <div className="absolute inset-0 rounded-full border border-white/10" />
// //                 <div className="absolute inset-5 rounded-full border border-dashed border-white/20" />
// //                 <div className="absolute inset-10 rounded-full bg-[#F47B20]/10 blur-xl" />

// //                 <div className="relative flex h-32 w-32 items-center justify-center rounded-[34px] border border-white/15 bg-white/10 text-6xl shadow-2xl backdrop-blur-md sm:h-36 sm:w-36">
// //                   📍
// //                   <span className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-2xl border-4 border-[#193653] bg-[#F47B20] text-lg text-white">
// //                     ✦
// //                   </span>
// //                 </div>

// //                 <div className="absolute right-0 top-7 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold backdrop-blur-md">
// //                   🎯 Smart Zones
// //                 </div>

// //                 <div className="absolute bottom-5 left-0 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold backdrop-blur-md">
// //                   🚀 Coming Soon
// //                 </div>
// //               </div>
// //             </div>

// //             <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFB477] to-transparent" />
// //           </section>

// //           {/* Incentives heading */}
// //           <section>
// //             <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
// //               <div>
// //                 <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F47B20]">
// //                   MORE WAYS TO EARN
// //                 </span>
// //                 <h3 className="mt-2 text-xl font-black text-[#172B49] sm:text-2xl">
// //                   Super Area Incentives
// //                 </h3>
// //                 <p className="mt-1 text-sm text-[#888]">
// //                   Discover the benefits planned for Super Area access.
// //                 </p>
// //               </div>

// //               <span className="w-fit rounded-full border border-[#F0DFD1] bg-white px-3 py-2 text-[10px] font-extrabold text-[#B96A2B]">
// //                 3 UPCOMING BENEFITS
// //               </span>
// //             </div>

// //             {/* Incentive cards */}
// //             <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
// //               {incentives.map((item, index) => (
// //                 <article
// //                   key={item.title}
// //                   className="group relative overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F4C49F] hover:shadow-lg sm:p-6"
// //                 >
// //                   <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF5ED] transition-all duration-300 group-hover:h-32 group-hover:w-32" />

// //                   <div className="relative flex items-start justify-between gap-3">
// //                     <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F5E2D1] bg-[#FFF5ED] text-2xl transition-transform duration-300 group-hover:scale-105">
// //                       {item.icon}
// //                     </div>

// //                     <span className="rounded-full border border-[#F2E6DC] bg-[#FFFAF6] px-2.5 py-1.5 text-[9px] font-black tracking-wide text-[#B96A2B]">
// //                       {item.tag}
// //                     </span>
// //                   </div>

// //                   <div className="relative mt-6">
// //                     <span className="text-[10px] font-black tracking-widest text-[#D6A77E]">
// //                       BENEFIT 0{index + 1}
// //                     </span>

// //                     <h4 className="mt-2 text-base font-extrabold text-[#242424]">
// //                       {item.title}
// //                     </h4>

// //                     <p className="mt-2 text-sm leading-6 text-[#888078]">
// //                       {item.description}
// //                     </p>
// //                   </div>

// //                   <div className="relative mt-5 border-t border-[#F3EDE7] pt-4">
// //                     <span className="inline-flex items-center gap-2 text-xs font-bold text-[#D96510]">
// //                       <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //                       Planned feature
// //                     </span>
// //                   </div>
// //                 </article>
// //               ))}
// //             </div>
// //           </section>

// //           {/* Notification section */}
// //           <section className="relative overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
// //             <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#F47B20]/10 blur-3xl" />

// //             <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
// //               <div className="flex items-start gap-4">
// //                 <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-2xl">
// //                   🔔
// //                 </div>

// //                 <div>
// //                   <h3 className="text-base font-black text-[#172B49] sm:text-lg">
// //                     Be the first to know
// //                   </h3>
// //                   <p className="mt-1 max-w-xl text-xs leading-6 text-[#888] sm:text-sm">
// //                     Request a notification when Super Area access becomes available.
// //                   </p>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={() => setNotified(true)}
// //                 disabled={notified}
// //                 className={`flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold transition-all duration-200 sm:w-auto ${
// //                   notified
// //                     ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
// //                     : "bg-[#F47B20] text-white shadow-md shadow-orange-200 hover:bg-[#D96510] active:scale-[0.98]"
// //                 }`}
// //               >
// //                 {notified ? (
// //                   <>
// //                     <span className="text-lg">✓</span>
// //                     Notification request noted
// //                   </>
// //                 ) : (
// //                   <>
// //                     <span className="text-lg">🔔</span>
// //                     Notify Me When Available
// //                   </>
// //                 )}
// //               </button>
// //             </div>

// //             <div className="relative mt-6 border-t border-[#F0E5DC] pt-4">
// //               <p className="flex items-center gap-2 text-xs text-[#999087]">
// //                 <span>ℹ️</span>
// //                 Super Area access is not available yet.
// //               </p>
// //             </div>
// //           </section>

// //         </div>
// //       </main>
// //     </CaptainShell>
// //   );
// // }







// "use client";

// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import { useLanguage } from "@/i18n/LanguageContext";
// import type { CaptainService } from "@/components/common/BottomNav";

// interface Props {
//   service: CaptainService;
// }

// export function SuperAreasView({ service }: Props) {
//   const router = useRouter();
//   const { t } = useLanguage();
//   const [notified, setNotified] = useState(false);

//   const incentives = [
//     {
//       icon: "💰",
//       title: "Higher Order Bonuses",
//       description: "Earn up to +₹25 to +₹50 bonus per completed order.",
//       tag: "EXTRA EARNINGS",
//     },
//     {
//       icon: "📍",
//       title: "High-Demand Zones",
//       description: "Access high-density customer dispatch zones.",
//       tag: "MORE ORDERS",
//     },
//     {
//       icon: "⏱️",
//       title: "Reduced Waiting Time",
//       description: "Reduce waiting time between trips.",
//       tag: "BETTER UTILIZATION",
//     },
//   ];

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="home"
//       title={t("superAreasTitle")}
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}`)}
//     >
//       <main className="mx-auto min-h-[75vh] w-full px-3 py-3 pb-24 sm:px-5 sm:py-4">
//         <div className="mx-auto w-full max-w-6xl space-y-4">

//           {/* HERO SECTION */}
//           <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#172B49] via-[#193653] to-[#10243D] px-3 py-3 text-white shadow-sm sm:rounded-2xl sm:px-5 sm:py-5">
//             <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-28 w-28 rounded-full bg-[#F47B20]/15 blur-2xl" />

//             <div className="relative grid grid-cols-[1fr_90px] items-center gap-2 sm:grid-cols-[1fr_150px]">
//               <div className="min-w-0">
//                 <span className="inline-flex items-center gap-1 rounded-full border border-orange-300/30 bg-orange-400/10 px-2 py-1 text-[8px] font-black tracking-wider text-[#FFB477]">
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                   COMING SOON
//                 </span>

//                 <h2 className="mt-2 text-base font-black leading-tight tracking-tight sm:text-2xl">
//                   {t("superAreaUnavailableTitle")}
//                 </h2>

//                 <p className="mt-1.5 text-[10px] leading-4 text-slate-300 sm:text-sm sm:leading-5">
//                   {t("superAreaUnavailableDesc")}
//                 </p>

//                 <div className="mt-2.5 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:gap-2">
//                   <div className="flex items-center gap-1 rounded-md border border-white/10 bg-white/10 px-2 py-1.5">
//                     <span className="text-xs">⚡</span>
//                     <span className="text-[8px] font-bold text-white sm:text-[10px]">
//                       Extra earning opportunities
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-1 rounded-md border border-white/10 bg-white/10 px-2 py-1.5">
//                     <span className="text-xs">📍</span>
//                     <span className="text-[8px] font-bold text-white sm:text-[10px]">
//                       Priority service zones
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* SMALL ILLUSTRATION */}
//               <div className="relative mx-auto flex h-24 w-[90px] items-center justify-center sm:h-36 sm:w-36">
//                 <div className="absolute inset-1 rounded-full border border-white/10" />
//                 <div className="absolute inset-3 rounded-full border border-dashed border-white/20" />

//                 <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl sm:h-20 sm:w-20 sm:text-4xl">
//                   📍
//                   <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-md border-2 border-[#193653] bg-[#F47B20] text-[10px] text-white sm:h-7 sm:w-7">
//                     ✦
//                   </span>
//                 </div>

//                 <div className="absolute right-0 top-1 rounded-md border border-white/10 bg-white/10 px-1.5 py-1 text-[7px] font-bold sm:text-[9px]">
//                   🎯 Smart Zones
//                 </div>

//                 <div className="absolute bottom-1 left-0 rounded-md border border-white/10 bg-white/10 px-1.5 py-1 text-[7px] font-bold sm:text-[9px]">
//                   🚀 Coming Soon
//                 </div>
//               </div>
//             </div>

//             <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFB477] to-transparent" />
//           </section>

//           {/* INCENTIVES */}
//           <section>
//             <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
//               <div>
//                 <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F47B20]">
//                   MORE WAYS TO EARN
//                 </span>

//                 <h3 className="mt-1 text-lg font-black text-[#172B49] sm:text-xl">
//                   Super Area Incentives
//                 </h3>

//                 <p className="mt-1 text-xs text-[#888]">
//                   Discover the benefits planned for Super Area access.
//                 </p>
//               </div>

//               <span className="w-fit rounded-full border border-[#F0DFD1] bg-white px-2.5 py-1.5 text-[9px] font-extrabold text-[#B96A2B]">
//                 3 UPCOMING BENEFITS
//               </span>
//             </div>

//             <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
//               {incentives.map((item, index) => (
//                 <article
//                   key={item.title}
//                   className="relative overflow-hidden rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F4C49F] sm:p-4"
//                 >
//                   <div className="relative flex items-center justify-between gap-2">
//                     <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5E2D1] bg-[#FFF5ED] text-lg">
//                       {item.icon}
//                     </div>

//                     <span className="rounded-full border border-[#F2E6DC] bg-[#FFFAF6] px-2 py-1 text-[8px] font-black tracking-wide text-[#B96A2B]">
//                       {item.tag}
//                     </span>
//                   </div>

//                   <div className="mt-3">
//                     <span className="text-[9px] font-black tracking-widest text-[#D6A77E]">
//                       BENEFIT 0{index + 1}
//                     </span>

//                     <h4 className="mt-1 text-sm font-extrabold text-[#242424]">
//                       {item.title}
//                     </h4>

//                     <p className="mt-1 text-xs leading-5 text-[#888078]">
//                       {item.description}
//                     </p>
//                   </div>

//                   <div className="mt-3 border-t border-[#F3EDE7] pt-2.5">
//                     <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#D96510]">
//                       <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                       Planned feature
//                     </span>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </section>

//           {/* NOTIFICATION SECTION */}
//           <section className="relative overflow-hidden rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm sm:p-4">
//             <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//               <div className="flex items-center gap-2.5">
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E6] text-lg">
//                   🔔
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-black text-[#172B49]">
//                     Be the first to know
//                   </h3>
//                   <p className="mt-0.5 text-[10px] leading-4 text-[#888] sm:text-xs">
//                     Request a notification when Super Area access becomes available.
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setNotified(true)}
//                 disabled={notified}
//                 className={`flex w-full shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-extrabold transition sm:w-auto ${
//                   notified
//                     ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
//                     : "bg-[#F47B20] text-white shadow-sm hover:bg-[#D96510] active:scale-[0.98]"
//                 }`}
//               >
//                 {notified ? (
//                   <>
//                     <span>✓</span>
//                     Notification request noted
//                   </>
//                 ) : (
//                   <>
//                     <span>🔔</span>
//                     Notify Me When Available
//                   </>
//                 )}
//               </button>
//             </div>

//             <div className="relative mt-3 border-t border-[#F0E5DC] pt-2.5">
//               <p className="flex items-center gap-1.5 text-[10px] text-[#999087]">
//                 <span>ℹ️</span>
//                 Super Area access is not available yet.
//               </p>
//             </div>
//           </section>

//         </div>
//       </main>
//     </CaptainShell>
//   );
// }






"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CaptainShell } from "@/components/captain/CaptainShell";
import { useLanguage } from "@/i18n/LanguageContext";
import type { CaptainService } from "@/components/common/BottomNav";

interface Props {
  service: CaptainService;
}

export function SuperAreasView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();
  const [notified, setNotified] = useState(false);

  const incentives = [
    {
      icon: "💰",
      title: t("higherOrderBonuses"),
      description: t("higherOrderBonusesDesc"),
      tag: t("extraEarnings"),
    },
    {
      icon: "📍",
      title: t("highDemandZones"),
      description: t("highDemandZonesDesc"),
      tag: t("moreOrders"),
    },
    {
      icon: "⏱️",
      title: t("reducedWaitingTime"),
      description: t("reducedWaitingTimeDesc"),
      tag: t("betterUtilization"),
    },
  ];

  return (
    <CaptainShell
      service={service}
      activeNav="home"
      title={t("superAreasTitle")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}`)}
    >
      <main className="mx-auto min-h-[75vh] w-full px-3 py-3 pb-24 sm:px-5 sm:py-4">
        <div className="mx-auto w-full max-w-6xl space-y-4">

          {/* HERO SECTION */}
          <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#172B49] via-[#193653] to-[#10243D] px-3 py-3 text-white shadow-sm sm:rounded-2xl sm:px-5 sm:py-5">
            <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-28 w-28 rounded-full bg-[#F47B20]/15 blur-2xl" />

            <div className="relative grid grid-cols-[1fr_90px] items-center gap-2 sm:grid-cols-[1fr_150px]">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full border border-orange-300/30 bg-orange-400/10 px-2 py-1 text-[8px] font-black tracking-wider text-[#FFB477]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                  {t("comingSoon")}
                </span>

                <h2 className="mt-2 text-base font-black leading-tight tracking-tight sm:text-2xl">
                  {t("superAreaUnavailableTitle")}
                </h2>

                <p className="mt-1.5 text-[10px] leading-4 text-slate-300 sm:text-sm sm:leading-5">
                  {t("superAreaUnavailableDesc")}
                </p>

                <div className="mt-2.5 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:gap-2">
                  <div className="flex items-center gap-1 rounded-md border border-white/10 bg-white/10 px-2 py-1.5">
                    <span className="text-xs">⚡</span>
                    <span className="text-[8px] font-bold text-white sm:text-[10px]">
                      {t("extraEarningOpportunities")}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 rounded-md border border-white/10 bg-white/10 px-2 py-1.5">
                    <span className="text-xs">📍</span>
                    <span className="text-[8px] font-bold text-white sm:text-[10px]">
                      {t("priorityServiceZones")}
                    </span>
                  </div>
                </div>
              </div>

              {/* SMALL ILLUSTRATION */}
              <div className="relative mx-auto flex h-24 w-[90px] items-center justify-center sm:h-36 sm:w-36">
                <div className="absolute inset-1 rounded-full border border-white/10" />
                <div className="absolute inset-3 rounded-full border border-dashed border-white/20" />

                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl sm:h-20 sm:w-20 sm:text-4xl">
                  📍
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-md border-2 border-[#193653] bg-[#F47B20] text-[10px] text-white sm:h-7 sm:w-7">
                    ✦
                  </span>
                </div>

                <div className="absolute right-0 top-1 rounded-md border border-white/10 bg-white/10 px-1.5 py-1 text-[7px] font-bold sm:text-[9px]">
                  🎯 {t("smartZones")}
                </div>

                <div className="absolute bottom-1 left-0 rounded-md border border-white/10 bg-white/10 px-1.5 py-1 text-[7px] font-bold sm:text-[9px]">
                  🚀 {t("comingSoon")}
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFB477] to-transparent" />
          </section>

          {/* INCENTIVES */}
          <section>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#F47B20]">
                  {t("moreWaysToEarn")}
                </span>

                <h3 className="mt-1 text-lg font-black text-[#172B49] sm:text-xl">
                  {t("superAreaIncentives")}
                </h3>

                <p className="mt-1 text-xs text-[#888]">
                  {t("superAreaIncentivesDesc")}
                </p>
              </div>

              <span className="w-fit rounded-full border border-[#F0DFD1] bg-white px-2.5 py-1.5 text-[9px] font-extrabold text-[#B96A2B]">
                {t("upcomingBenefits")}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {incentives.map((item, index) => (
                <article
                  key={item.title}
                  className="relative overflow-hidden rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F4C49F] sm:p-4"
                >
                  <div className="relative flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5E2D1] bg-[#FFF5ED] text-lg">
                      {item.icon}
                    </div>

                    <span className="rounded-full border border-[#F2E6DC] bg-[#FFFAF6] px-2 py-1 text-[8px] font-black tracking-wide text-[#B96A2B]">
                      {item.tag}
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="text-[9px] font-black tracking-widest text-[#D6A77E]">
                      {t("benefit")} 0{index + 1}
                    </span>

                    <h4 className="mt-1 text-sm font-extrabold text-[#242424]">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-[#888078]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 border-t border-[#F3EDE7] pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#D96510]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                      {t("plannedFeature")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* NOTIFICATION SECTION */}
          <section className="relative overflow-hidden rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm sm:p-4">
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E6] text-lg">
                  🔔
                </div>

                <div>
                  <h3 className="text-sm font-black text-[#172B49]">
                    {t("beFirstToKnow")}
                  </h3>

                  <p className="mt-0.5 text-[10px] leading-4 text-[#888] sm:text-xs">
                    {t("superAreaNotificationDescription")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setNotified(true)}
                disabled={notified}
                className={`flex w-full shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-extrabold transition sm:w-auto ${
                  notified
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "bg-[#F47B20] text-white shadow-sm hover:bg-[#D96510] active:scale-[0.98]"
                }`}
              >
                {notified ? (
                  <>
                    <span>✓</span>
                    {t("notificationRequestNoted")}
                  </>
                ) : (
                  <>
                    <span>🔔</span>
                    {t("notifyMeWhenAvailable")}
                  </>
                )}
              </button>
            </div>

            <div className="relative mt-3 border-t border-[#F0E5DC] pt-2.5">
              <p className="flex items-center gap-1.5 text-[10px] text-[#999087]">
                <span>ℹ️</span>
                {t("superAreaNotAvailableYet")}
              </p>
            </div>
          </section>

        </div>
      </main>
    </CaptainShell>
  );
}

export default SuperAreasView;
