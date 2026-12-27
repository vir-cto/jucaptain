
// // // "use client";

// // // import type { ReactNode } from "react";
// // // import { useEffect, useState } from "react";
// // // import Link from "next/link";

// // // import {
// // //   BottomNav,
// // //   type BottomNavActive,
// // //   type CaptainService,
// // // } from "@/components/common/BottomNav";

// // // import { subscribeCaptainId } from "@/lib/resolveCaptainId";

// // // import {
// // //   goOnline,
// // //   goOffline,
// // //   isCaptainOnline,
// // //   subscribeToDutyStore,
// // // } from "@/store/dutyStore";

// // // import { useLanguage } from "@/i18n/LanguageContext";

// // // const THEME: Record<
// // //   CaptainService,
// // //   { label: string; title: string }
// // // > = {
// // //   ride: {
// // //     label: "JuRide",
// // //     title: "Ride Dashboard",
// // //   },
// // //   packers: {
// // //     label: "Packers & Movers",
// // //     title: "Team Dashboard",
// // //   },
// // //   logistics: {
// // //     label: "Logistics / Parcel",
// // //     title: "Parcel Dashboard",
// // //   },
// // //   rentals: {
// // //     label: "Rentals",
// // //     title: "Rental Dashboard",
// // //   },
// // // };

// // // interface Props {
// // //   service?: CaptainService;
// // //   activeNav?: BottomNavActive;
// // //   title?: string;
// // //   subtitle?: string;
// // //   showDutyToggle?: boolean;
// // //   onBack?: () => void;
// // //   headerExtra?: ReactNode;
// // //   children: ReactNode;
// // // }

// // // export function CaptainShell({
// // //   service = "ride",
// // //   activeNav = "home",
// // //   title,
// // //   subtitle,
// // //   showDutyToggle = true,
// // //   onBack,
// // //   headerExtra,
// // //   children,
// // // }: Props) {
// // //   const theme = THEME[service];
// // //   const { t } = useLanguage();

// // //   const [captainId, setCaptainId] = useState<string | null>(null);
// // //   const [isOnline, setIsOnline] = useState(false);
// // //   const [dutyLoading, setDutyLoading] = useState(false);

// // //   // Subscribe to Captain ID
// // //   useEffect(() => {
// // //     return subscribeCaptainId(setCaptainId);
// // //   }, []);

// // //   // Subscribe to duty status
// // //   useEffect(() => {
// // //     const unsub = subscribeToDutyStore(() => {
// // //       setIsOnline(isCaptainOnline());
// // //     });

// // //     setIsOnline(isCaptainOnline());

// // //     return unsub;
// // //   }, []);

// // //   // Online / Offline toggle
// // //   async function toggleDuty() {
// // //     if (!captainId || dutyLoading) return;

// // //     setDutyLoading(true);

// // //     try {
// // //       if (isOnline) {
// // //         await goOffline(captainId);
// // //       } else {
// // //         await goOnline(captainId);
// // //       }
// // //     } catch (err) {
// // //       console.error(err);

// // //       alert(
// // //         err instanceof Error
// // //           ? err.message
// // //           : "Failed to update duty status"
// // //       );
// // //     } finally {
// // //       setDutyLoading(false);
// // //     }
// // //   }

// // //   return (
// // //     <div className="relative flex min-h-screen w-full min-w-0 max-w-none flex-col overflow-x-clip bg-[#FFFAF5] pb-28 text-[#292524]">

// // //       {/* JUONE CAPTAIN HEADER */}
// // //       <header className="sticky top-0 z-30 w-full min-w-0 border-b border-[#EEE7E0] bg-white/95 shadow-[0_2px_12px_rgba(41,37,36,0.05)] backdrop-blur-md">

// // //         <div className="box-border w-full min-w-0 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">

// // //           {/* BACK BUTTON */}
// // //           {onBack && (
// // //             <button
// // //               type="button"
// // //               onClick={onBack}
// // //               aria-label="Go back"
// // //               className="mb-4 inline-flex items-center gap-2 rounded-xl border border-[#EEE7E0] bg-[#FFF1E6] px-4 py-2 text-sm font-bold text-[#EA580C] transition hover:bg-[#FFE8D5] active:scale-95"
// // //             >
// // //               <span aria-hidden="true">←</span>
// // //               {t("back")}
// // //             </button>
// // //           )}

// // //           {/* HEADER CONTENT */}
// // //           <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:gap-5">

// // //             {/* LOGO AND PAGE DETAILS */}
// // //             <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">

// // //               <img
// // //                 src="/logo.png"
// // //                 alt="JUOne Captain"
// // //                 className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-sm sm:h-16 sm:w-16 lg:h-[68px] lg:w-[68px]"
// // //               />

// // //               <div className="min-w-0 flex-1">

// // //                 <div className="mb-1.5 flex flex-wrap items-center gap-2">

// // //                   <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#EA580C] sm:text-sm">
// // //                     {theme.label}
// // //                   </p>

// // //                   <span className="rounded-full bg-[#FFF1E6] px-3 py-1 text-[10px] font-extrabold tracking-wide text-[#C65C13] sm:text-xs">
// // //                     CAPTAIN
// // //                   </span>

// // //                 </div>

// // //                 <h1 className="text-xl font-black leading-tight tracking-tight text-[#292524] sm:text-2xl lg:text-3xl">
// // //                   {title || theme.title}
// // //                 </h1>

// // //                 {subtitle && (
// // //                   <p className="mt-1 truncate text-xs text-[#888888]">
// // //                     {subtitle}
// // //                   </p>
// // //                 )}

// // //               </div>
// // //             </div>

// // //             {/* HEADER ACTIONS */}
// // //             <div className="flex shrink-0 items-center gap-2 sm:gap-3">

// // //               {/* NOTIFICATIONS */}
// // //               <Link
// // //                 href={`/captain/${service}/notifications`}
// // //                 aria-label="Notifications"
// // //                 title={t("notifications")}
// // //                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EEE7E0] bg-white text-[#292524] transition hover:border-[#F97316] hover:bg-[#FFF1E6] active:scale-95 sm:h-12 sm:w-12"
// // //               >
// // //                 <span className="text-xl sm:text-2xl" aria-hidden="true">
// // //                   🔔
// // //                 </span>
// // //               </Link>

// // //               {/* DUTY TOGGLE */}
// // //               {showDutyToggle && (
// // //                 <button
// // //                   type="button"
// // //                   onClick={toggleDuty}
// // //                   disabled={dutyLoading || !captainId}
// // //                   aria-label={isOnline ? "Go offline" : "Go online"}
// // //                   aria-pressed={isOnline}
// // //                   className={`
// // //                     inline-flex min-w-[88px] items-center justify-center gap-2
// // //                     rounded-xl border px-3 py-2.5
// // //                     text-xs font-extrabold shadow-sm transition
// // //                     active:scale-95 disabled:cursor-not-allowed disabled:opacity-60
// // //                     sm:min-w-[110px] sm:px-5 sm:py-3 sm:text-sm
// // //                     ${
// // //                       isOnline
// // //                         ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
// // //                         : "border-orange-200 bg-orange-50 text-[#D96510] hover:bg-orange-100"
// // //                     }
// // //                   `}
// // //                 >
// // //                   {!dutyLoading && (
// // //                     <span
// // //                       className={`h-2.5 w-2.5 shrink-0 rounded-full ${
// // //                         isOnline ? "bg-emerald-500" : "bg-[#F47B20]"
// // //                       }`}
// // //                     />
// // //                   )}

// // //                   {dutyLoading
// // //                     ? "..."
// // //                     : isOnline
// // //                       ? t("online")
// // //                       : t("offline")}
// // //                 </button>
// // //               )}

// // //             </div>
// // //           </div>

// // //           {/* EXTRA HEADER CONTENT */}
// // //           {headerExtra && (
// // //             <div className="mt-4 w-full min-w-0">
// // //               {headerExtra}
// // //             </div>
// // //           )}

// // //         </div>
// // //       </header>

// // //       {/* MAIN PAGE CONTENT - FULL DESKTOP WIDTH */}
// // //       <main className="box-border min-h-screen w-full min-w-0 max-w-none flex-1 bg-[#FFFAF6]">
// // //         <div className="mx-0 w-full min-w-0 max-w-none space-y-7">
// // //           {children}
// // //         </div>
// // //       </main>

// // //       {/* BOTTOM NAVIGATION */}
// // //       <BottomNav
// // //         active={activeNav}
// // //         service={service}
// // //       />

// // //     </div>
// // //   );
// // // }

// // // export default CaptainShell;












// // "use client";

// // import type { ReactNode } from "react";
// // import { useEffect, useState } from "react";
// // import Link from "next/link";

// // import {
// //   BottomNav,
// //   type BottomNavActive,
// //   type CaptainService,
// // } from "@/components/common/BottomNav";

// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";

// // import {
// //   goOnline,
// //   goOffline,
// //   isCaptainOnline,
// //   subscribeToDutyStore,
// // } from "@/store/dutyStore";

// // import { useLanguage } from "@/i18n/LanguageContext";

// // const THEME: Record<CaptainService, { label: string; title: string }> = {
// //   ride: { label: "JuRide", title: "Ride Dashboard" },
// //   packers: { label: "Packers & Movers", title: "Team Dashboard" },
// //   logistics: { label: "Logistics / Parcel", title: "Parcel Dashboard" },
// //   rentals: { label: "Rentals", title: "Rental Dashboard" },
// // };

// // interface Props {
// //   service?: CaptainService;
// //   activeNav?: BottomNavActive;
// //   title?: string;
// //   subtitle?: string;
// //   showDutyToggle?: boolean;
// //   onBack?: () => void;
// //   headerExtra?: ReactNode;
// //   children: ReactNode;
// // }

// // export function CaptainShell({
// //   service = "ride",
// //   activeNav = "home",
// //   title,
// //   subtitle,
// //   showDutyToggle = true,
// //   onBack,
// //   headerExtra,
// //   children,
// // }: Props) {
// //   const theme = THEME[service];
// //   const { t } = useLanguage();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [isOnline, setIsOnline] = useState(false);
// //   const [dutyLoading, setDutyLoading] = useState(false);

// //   useEffect(() => {
// //     return subscribeCaptainId(setCaptainId);
// //   }, []);

// //   useEffect(() => {
// //     const unsubscribe = subscribeToDutyStore(() => {
// //       setIsOnline(isCaptainOnline());
// //     });

// //     setIsOnline(isCaptainOnline());

// //     return unsubscribe;
// //   }, []);

// //   async function toggleDuty() {
// //     if (!captainId || dutyLoading) return;

// //     setDutyLoading(true);

// //     try {
// //       if (isOnline) {
// //         await goOffline(captainId);
// //       } else {
// //         await goOnline(captainId);
// //       }
// //     } catch (error) {
// //       console.error(error);

// //       alert(
// //         error instanceof Error
// //           ? error.message
// //           : "Failed to update duty status"
// //       );
// //     } finally {
// //       setDutyLoading(false);
// //     }
// //   }

// //   return (
// //     <div className="relative flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[#FFFAF6] pb-24 text-[#242424]">
// //       <header className="sticky top-0 z-30 w-full border-b-2 border-[#F47B20] bg-[#142B49] shadow-md">
// //         <div className="flex w-full min-w-0 items-center gap-1.5 px-2 py-2 sm:gap-3 sm:px-5 sm:py-3 lg:px-8">
// //           {onBack && (
// //             <button
// //               type="button"
// //               onClick={onBack}
// //               aria-label="Go back"
// //               className="flex h-8 shrink-0 items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2 text-xs font-semibold text-white hover:bg-white/20 sm:h-9 sm:gap-1.5 sm:px-3 sm:text-sm"
// //             >
// //               <span aria-hidden="true">←</span>
// //               {t("back")}
// //             </button>
// //           )}

// //           <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-3">
// //             <img
// //               src="/logo.png"
// //               alt="JUOne Captain"
// //               className="h-9 w-9 shrink-0 rounded-lg object-cover sm:h-11 sm:w-11"
// //             />

// //             <div className="min-w-0 flex-1">
// //               <div className="flex min-w-0 flex-wrap items-center gap-1">
// //                 <span className="text-[8px] font-extrabold uppercase tracking-[0.1em] text-[#F47B20] sm:text-xs sm:tracking-[0.12em]">
// //                   {theme.label}
// //                 </span>

// //                 <span className="rounded-full bg-[#FFF1E6] px-1.5 py-0.5 text-[8px] font-bold text-[#C66A19] sm:px-2 sm:text-[9px]">
// //                   CAPTAIN
// //                 </span>
// //               </div>

// //               <h1 className="mt-0.5 break-words text-sm font-extrabold leading-tight text-white sm:truncate sm:text-xl">
// //                 {title || theme.title}
// //               </h1>

// //               {subtitle && (
// //                 <p className="mt-0.5 hidden max-w-[420px] truncate text-xs text-white/75 sm:block">
// //                   {subtitle}
// //                 </p>
// //               )}
// //             </div>
// //           </div>

// //           <div className="flex shrink-0 items-center gap-1 sm:gap-2">
// //             <Link
// //               href={`/captain/${service}/notifications`}
// //               aria-label="Notifications"
// //               title={t("notifications")}
// //               className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white text-base transition hover:bg-[#FFF1E6] sm:h-10 sm:w-10 sm:text-lg"
// //             >
// //               <span aria-hidden="true">🔔</span>
// //             </Link>

// //             {showDutyToggle && (
// //               <button
// //                 type="button"
// //                 onClick={toggleDuty}
// //                 disabled={dutyLoading || !captainId}
// //                 aria-label={isOnline ? "Go offline" : "Go online"}
// //                 aria-pressed={isOnline}
// //                 className={`flex min-w-[62px] shrink-0 items-center justify-center gap-1 rounded-lg border px-1.5 py-2 text-[9px] font-extrabold transition disabled:cursor-not-allowed disabled:opacity-60 sm:min-w-[100px] sm:gap-1.5 sm:px-3 sm:text-xs ${
// //                   isOnline
// //                     ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
// //                     : "border-orange-200 bg-orange-50 text-[#D96510] hover:bg-orange-100"
// //                 }`}
// //               >
// //                 <span
// //                   className={`h-1.5 w-1.5 shrink-0 rounded-full sm:h-2 sm:w-2 ${
// //                     isOnline ? "bg-emerald-500" : "bg-[#F47B20]"
// //                   }`}
// //                 />

// //                 {dutyLoading
// //                   ? "..."
// //                   : isOnline
// //                     ? t("online")
// //                     : t("offline")}
// //               </button>
// //             )}
// //           </div>
// //         </div>

// //         {headerExtra && (
// //           <div className="w-full px-2 pb-2 sm:px-5 sm:pb-3 lg:px-8">
// //             {headerExtra}
// //           </div>
// //         )}
// //       </header>

// //       <main className="w-full min-w-0 flex-1 bg-[#FFFAF6]">
// //         <div className="w-full min-w-0">{children}</div>
// //       </main>

// //       <BottomNav active={activeNav} service={service} />
// //     </div>
// //   );
// // }

// // export default CaptainShell;









// "use client";

// import type { ReactNode } from "react";
// import { useEffect, useState } from "react";
// import Link from "next/link";

// import {
//   BottomNav,
//   type BottomNavActive,
//   type CaptainService,
// } from "@/components/common/BottomNav";

// import { subscribeCaptainId } from "@/lib/resolveCaptainId";

// import {
//   goOnline,
//   goOffline,
//   isCaptainOnline,
//   subscribeToDutyStore,
// } from "@/store/dutyStore";

// import { useLanguage } from "@/i18n/LanguageContext";

// interface ServiceTheme {
//   label: string;
//   title: string;
// }

// interface Props {
//   service?: CaptainService;
//   activeNav?: BottomNavActive;
//   title?: string;
//   subtitle?: string;
//   showDutyToggle?: boolean;
//   onBack?: () => void;
//   headerExtra?: ReactNode;
//   children: ReactNode;
// }

// export function CaptainShell({
//   service = "ride",
//   activeNav = "home",
//   title,
//   subtitle,
//   showDutyToggle = true,
//   onBack,
//   headerExtra,
//   children,
// }: Props) {
//   const { t } = useLanguage();

//   const THEME: Record<CaptainService, ServiceTheme> = {
//     ride: {
//       label: t("rideService"),
//       title: t("rideDashboard"),
//     },
//     packers: {
//       label: t("packersService"),
//       title: t("teamDashboard"),
//     },
//     logistics: {
//       label: t("logisticsService"),
//       title: t("parcelDashboard"),
//     },
//     rentals: {
//       label: t("rentalsService"),
//       title: t("rentalDashboard"),
//     },
//   };

//   const theme = THEME[service];

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [isOnline, setIsOnline] = useState(false);
//   const [dutyLoading, setDutyLoading] = useState(false);

//   // Subscribe to captain ID
//   useEffect(() => {
//     return subscribeCaptainId(setCaptainId);
//   }, []);

//   // Subscribe to duty status
//   useEffect(() => {
//     const unsub = subscribeToDutyStore(() => {
//       setIsOnline(isCaptainOnline());
//     });

//     setIsOnline(isCaptainOnline());

//     return unsub;
//   }, []);

//   // Toggle online / offline status
//   async function toggleDuty() {
//     if (!captainId || dutyLoading) return;

//     setDutyLoading(true);

//     try {
//       if (isOnline) {
//         await goOffline(captainId);
//       } else {
//         await goOnline(captainId);
//       }
//     } catch (err) {
//       console.error(err);

//       alert(
//         err instanceof Error
//           ? err.message
//           : t("failedDutyUpdate")
//       );
//     } finally {
//       setDutyLoading(false);
//     }
//   }

//   return (
//     <div className="relative flex min-h-screen w-full min-w-0 max-w-none flex-col overflow-x-clip bg-[#FFFAF5] pb-28 text-[#292524]">

//       {/* Header */}
//       <header className="sticky top-0 z-30 w-full min-w-0 border-b border-[#EEE7E0] bg-white/95 shadow-[0_2px_12px_rgba(41,37,36,0.05)] backdrop-blur-md">

//         <div className="box-border w-full min-w-0 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">

//           {/* Back button */}
//           {onBack && (
//             <button
//               type="button"
//               onClick={onBack}
//               aria-label={t("goBack")}
//               className="mb-4 inline-flex items-center gap-2 rounded-xl border border-[#EEE7E0] bg-[#FFF1E6] px-4 py-2 text-sm font-bold text-[#EA580C] transition hover:bg-[#FFE8D5] active:scale-95"
//             >
//               <span aria-hidden="true">←</span>
//               {t("back")}
//             </button>
//           )}

//           {/* Main header content */}
//           <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:gap-5">

//             {/* Logo and title */}
//             <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">

//               <img
//                 src="/logo.png"
//                 alt="JUOne Captain"
//                 className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-sm sm:h-16 sm:w-16 lg:h-[68px] lg:w-[68px]"
//               />

//               <div className="min-w-0 flex-1">

//                 <div className="mb-1.5 flex flex-wrap items-center gap-2">

//                   <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#EA580C] sm:text-sm">
//                     {theme.label}
//                   </p>

//                   <span className="rounded-full bg-[#FFF1E6] px-3 py-1 text-[10px] font-extrabold tracking-wide text-[#C65C13] sm:text-xs">
//                     {t("captainLabel")}
//                   </span>

//                 </div>

//                 <h1 className="text-xl font-black leading-tight tracking-tight text-[#292524] sm:text-2xl lg:text-3xl">
//                   {title || theme.title}
//                 </h1>

//                 {subtitle && (
//                   <p className="mt-1 truncate text-xs text-[#888888]">
//                     {subtitle}
//                   </p>
//                 )}

//               </div>
//             </div>

//             {/* Header actions */}
//             <div className="flex shrink-0 items-center gap-2 sm:gap-3">

//               {/* Notifications */}
//               <Link
//                 href={`/captain/${service}/notifications`}
//                 aria-label={t("notifications")}
//                 title={t("notifications")}
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EEE7E0] bg-white text-[#292524] transition hover:border-[#F97316] hover:bg-[#FFF1E6] active:scale-95 sm:h-12 sm:w-12"
//               >
//                 <span
//                   className="text-xl sm:text-2xl"
//                   aria-hidden="true"
//                 >
//                   🔔
//                 </span>
//               </Link>

//               {/* Duty toggle */}
//               {showDutyToggle && (
//                 <button
//                   type="button"
//                   onClick={toggleDuty}
//                   disabled={dutyLoading || !captainId}
//                   aria-label={
//                     isOnline
//                       ? t("goOffline")
//                       : t("goOnline")
//                   }
//                   aria-pressed={isOnline}
//                   className={`
//                     inline-flex min-w-[88px] items-center justify-center gap-2
//                     rounded-xl border px-3 py-2.5
//                     text-xs font-extrabold shadow-sm transition
//                     active:scale-95 disabled:cursor-not-allowed disabled:opacity-60
//                     sm:min-w-[110px] sm:px-5 sm:py-3 sm:text-sm
//                     ${
//                       isOnline
//                         ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
//                         : "border-orange-200 bg-orange-50 text-[#D96510] hover:bg-orange-100"
//                     }
//                   `}
//                 >
//                   {!dutyLoading && (
//                     <span
//                       className={`h-2.5 w-2.5 shrink-0 rounded-full ${
//                         isOnline
//                           ? "bg-emerald-500"
//                           : "bg-[#F47B20]"
//                       }`}
//                     />
//                   )}

//                   {dutyLoading
//                     ? "..."
//                     : isOnline
//                       ? t("online")
//                       : t("offline")}
//                 </button>
//               )}

//             </div>
//           </div>

//           {/* Additional header content */}
//           {headerExtra && (
//             <div className="mt-4 w-full min-w-0">
//               {headerExtra}
//             </div>
//           )}

//         </div>
//       </header>

//       {/* Page content */}
//       <main className="box-border min-h-screen w-full min-w-0 max-w-none flex-1 bg-[#FFFAF6]">

//         <div className="mx-0 w-full min-w-0 max-w-none space-y-7">
//           {children}
//         </div>

//       </main>

//       {/* Bottom navigation */}
//       <BottomNav
//         active={activeNav}
//         service={service}
//       />

//     </div>
//   );
// }

// export default CaptainShell;




"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";

import {
  BottomNav,
  type BottomNavActive,
  type CaptainService,
} from "@/components/common/BottomNav";

import { subscribeCaptainId } from "@/lib/resolveCaptainId";

import {
  goOnline,
  goOffline,
  isCaptainOnline,
  subscribeToDutyStore,
} from "@/store/dutyStore";

import { useLanguage } from "@/i18n/LanguageContext";

interface ServiceTheme {
  label: string;
  title: string;
}

interface Props {
  service?: CaptainService;
  activeNav?: BottomNavActive;
  title?: string;
  subtitle?: string;
  showDutyToggle?: boolean;
  onBack?: () => void;
  headerExtra?: ReactNode;
  children: ReactNode;
}

export function CaptainShell({
  service = "ride",
  activeNav = "home",
  title,
  subtitle,
  showDutyToggle = true,
  onBack,
  headerExtra,
  children,
}: Props) {
  const { t } = useLanguage();

  const THEME: Record<CaptainService, ServiceTheme> = {
    ride: {
      label: t("rideService"),
      title: t("rideDashboard"),
    },
    packers: {
      label: t("packersService"),
      title: t("teamDashboard"),
    },
    logistics: {
      label: t("logisticsService"),
      title: t("parcelDashboard"),
    },
    rentals: {
      label: t("rentalsService"),
      title: t("rentalDashboard"),
    },
  };

  const theme = THEME[service];

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [dutyLoading, setDutyLoading] = useState(false);

  useEffect(() => {
    return subscribeCaptainId(setCaptainId);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToDutyStore(() => {
      setIsOnline(isCaptainOnline());
    });

    setIsOnline(isCaptainOnline());

    return unsubscribe;
  }, []);

  async function toggleDuty() {
    if (!captainId || dutyLoading) return;

    setDutyLoading(true);

    try {
      if (isOnline) {
        await goOffline(captainId);
      } else {
        await goOnline(captainId);
      }
    } catch (err) {
      console.error(err);

      alert(
        err instanceof Error
          ? err.message
          : t("failedDutyUpdate")
      );
    } finally {
      setDutyLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen w-full min-w-0 max-w-none flex-col overflow-x-clip bg-[#FFFAF5] pb-28 text-[#292524]">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full min-w-0 border-b border-[#EEE7E0] bg-white/95 shadow-[0_2px_12px_rgba(41,37,36,0.05)] backdrop-blur-md">
        <div className="box-border w-full min-w-0 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">

          {/* Back Button */}
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label={t("goBack")}
              className="mb-4 inline-flex items-center gap-2 rounded-xl border border-[#EEE7E0] bg-[#FFF1E6] px-4 py-2 text-sm font-bold text-[#EA580C] transition hover:bg-[#FFE8D5] active:scale-95"
            >
              <span aria-hidden="true">←</span>
              {t("back")}
            </button>
          )}

          <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:gap-5">

            {/* Logo and Service Details */}
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">
              <img
                src="/logo.png"
                alt="JUOne Captain"
                className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-sm sm:h-16 sm:w-16 lg:h-[68px] lg:w-[68px]"
              />

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#EA580C] sm:text-sm">
                    {theme.label}
                  </p>

                  <span className="rounded-full bg-[#FFF1E6] px-3 py-1 text-[10px] font-extrabold tracking-wide text-[#C65C13] sm:text-xs">
                    {t("captainLabel")}
                  </span>
                </div>

                <h1 className="text-xl font-black leading-tight tracking-tight text-[#292524] sm:text-2xl lg:text-3xl">
                  {title || theme.title}
                </h1>

                {subtitle && (
                  <p className="mt-1 truncate text-xs text-[#888888]">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">

              {/* Notifications */}
              <Link
                href={`/captain/${service}/notifications`}
                aria-label={t("notifications")}
                title={t("notifications")}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EEE7E0] bg-white text-[#292524] transition hover:border-[#F97316] hover:bg-[#FFF1E6] active:scale-95 sm:h-12 sm:w-12"
              >
                <span
                  className="text-xl sm:text-2xl"
                  aria-hidden="true"
                >
                  🔔
                </span>
              </Link>

              {/* Duty Toggle */}
              {showDutyToggle && (
                <button
                  type="button"
                  onClick={toggleDuty}
                  disabled={dutyLoading || !captainId}
                  aria-label={
                    isOnline
                      ? t("goOffline")
                      : t("goOnline")
                  }
                  aria-pressed={isOnline}
                  className={`
                    inline-flex min-w-[88px] items-center justify-center gap-2
                    rounded-xl border px-3 py-2.5
                    text-xs font-extrabold shadow-sm transition
                    active:scale-95 disabled:cursor-not-allowed disabled:opacity-60
                    sm:min-w-[110px] sm:px-5 sm:py-3 sm:text-sm
                    ${
                      isOnline
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                        : "border-orange-200 bg-orange-50 text-[#D96510] hover:bg-orange-100"
                    }
                  `}
                >
                  {!dutyLoading && (
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        isOnline
                          ? "bg-emerald-500"
                          : "bg-[#F47B20]"
                      }`}
                    />
                  )}

                  {dutyLoading
                    ? "..."
                    : isOnline
                      ? t("online")
                      : t("offline")}
                </button>
              )}
            </div>
          </div>

          {/* Optional Header Content */}
          {headerExtra && (
            <div className="mt-4 w-full min-w-0">
              {headerExtra}
            </div>
          )}
        </div>
      </header>

      {/* Page Content */}
      <main className="box-border min-h-screen w-full min-w-0 max-w-none flex-1 bg-[#FFFAF6]">
        <div className="mx-0 w-full min-w-0 max-w-none space-y-7">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav
        active={activeNav}
        service={service}
      />
    </div>
  );
}

export default CaptainShell;