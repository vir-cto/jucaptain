
// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import Link from "next/link";
// // // import {
// // //   collection,
// // //   doc,
// // //   limit,
// // //   onSnapshot,
// // //   query,
// // //   where,
// // // } from "firebase/firestore";

// // // import { db } from "@/lib/firebase";
// // // import {
// // //   getCaptainAuthStoreState,
// // //   subscribeToCaptainAuthStore,
// // // } from "@/store/captainAuthStore";
// // // import { formatPaise } from "@/utils/currency";
// // // import { CaptainShell } from "@/components/captain/CaptainShell";
// // // import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// // // import useDutyStatus from "@/hooks/useDutyStatus";
// // // import { useLanguage } from "@/i18n/LanguageContext";
// // // import { GuidedTour } from "@/components/dashboard/GuidedTour";
// // // import {
// // //   FloatingIncomingOrderCard,
// // //   type IncomingOffer,
// // //   type OrderCategoryFilter,
// // //   getOfferCategoryKey,
// // // } from "@/components/captain/FloatingIncomingOrderCard";

// // // interface CaptainStats {
// // //   completedTrips: number;
// // //   rating: number;
// // //   earningsPaise: number;
// // //   currentOrderId?: string;
// // //   vehicleType?: string;
// // //   workZoneName?: string;
// // // }

// // // const CATEGORY_TABS: {
// // //   key: OrderCategoryFilter;
// // //   label: string;
// // //   icon: string;
// // // }[] = [
// // //   { key: "ALL", label: "All", icon: "⚡" },
// // //   { key: "RIDES", label: "Rides", icon: "🚗" },
// // //   { key: "FOOD", label: "Food", icon: "🍔" },
// // //   { key: "GROCERY", label: "Grocery", icon: "🛒" },
// // //   { key: "PHARMACY", label: "Pharmacy", icon: "💊" },
// // //   { key: "PARCEL", label: "Parcel", icon: "📦" },
// // // ];

// // // const cardClass =
// // //   "rounded-3xl border border-[#F0E5DC] bg-white shadow-[0_5px_24px_rgba(80,45,15,0.045)]";

// // // const quickLinkClass =
// // //   "group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-[0_8px_24px_rgba(244,123,32,0.10)] sm:p-5";

// // // function SectionHeading({
// // //   title,
// // //   subtitle,
// // // }: {
// // //   title: string;
// // //   subtitle: string;
// // // }) {
// // //   return (
// // //     <div>
// // //       <h2 className="text-lg font-extrabold tracking-tight text-[#242424] sm:text-xl">
// // //         {title}
// // //       </h2>
// // //       <p className="mt-1 text-sm leading-5 text-[#888078]">{subtitle}</p>
// // //     </div>
// // //   );
// // // }

// // // function QuickLinkIcon({ children }: { children: React.ReactNode }) {
// // //   return (
// // //     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-xl transition-colors group-hover:bg-[#FFE7D2]">
// // //       {children}
// // //     </div>
// // //   );
// // // }

// // // export default function RideDashboardPage() {
// // //   const { t } = useLanguage();

// // //   const [captainId, setCaptainId] = useState<string | null>(null);

// // //   const [stats, setStats] = useState<CaptainStats>({
// // //     completedTrips: 0,
// // //     rating: 0,
// // //     earningsPaise: 0,
// // //     workZoneName: "Your live area",
// // //   });

// // //   const [activePreferences, setActivePreferences] = useState<
// // //     Record<string, boolean>
// // //   >({
// // //     JURIDE: true,
// // //     JUCART: true,
// // //     JUPARCEL: false,
// // //   });

// // //   const [incomingOffers, setIncomingOffers] = useState<IncomingOffer[]>([]);
// // //   const [selectedCategory, setSelectedCategory] =
// // //     useState<OrderCategoryFilter>("ALL");

// // //   const { dutyStatus } = useDutyStatus();

// // //   // Captain authentication store
// // //   useEffect(() => {
// // //     const unsub = subscribeToCaptainAuthStore((s) => {
// // //       setCaptainId(s.user?.captainId ?? null);
// // //     });

// // //     setCaptainId(getCaptainAuthStoreState().user?.captainId ?? null);

// // //     return unsub;
// // //   }, []);

// // //   // Captain statistics and incoming offers
// // //   useEffect(() => {
// // //     if (!captainId) return;

// // //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// // //       const d = snap.data() || {};

// // //       setStats({
// // //         completedTrips: Number(
// // //           d.completedTrips ?? d.totalTrips ?? d.tripCount ?? 0
// // //         ),
// // //         rating: Number(d.rating ?? d.averageRating ?? 0),
// // //         earningsPaise: Number(
// // //           d.totalEarningsPaise ??
// // //             d.captainWalletBalancePaise ??
// // //             d.earningsPaise ??
// // //             0
// // //         ),
// // //         currentOrderId: d.currentOrderId || undefined,
// // //         vehicleType:
// // //           d.vehicleDetails?.vehicleType ||
// // //           d.allowedVehicles?.[0] ||
// // //           "BIKE",
// // //         workZoneName: d.workZoneName || d.workZone || "Your live area",
// // //       });

// // //       if (d.activeServicePreferences) {
// // //         setActivePreferences(d.activeServicePreferences);
// // //       }
// // //     });

// // //     const offersQ = query(
// // //       collection(db, "offers"),
// // //       where("captainId", "==", captainId),
// // //       where("status", "==", "OFFERED"),
// // //       limit(10)
// // //     );

// // //     const unsubOffers = onSnapshot(offersQ, (snap) => {
// // //       const list = snap.docs.map(
// // //         (d) => ({ offerId: d.id, ...d.data() }) as IncomingOffer
// // //       );

// // //       setIncomingOffers(list);
// // //     });

// // //     return () => {
// // //       unsubCap();
// // //       unsubOffers();
// // //     };
// // //   }, [captainId]);

// // //   // Filter incoming offers by active service preferences
// // //   const filteredOffers = incomingOffers.filter((offer) => {
// // //     const type = (offer.serviceType || "JURIDE").toUpperCase();

// // //     if (
// // //       type.includes("FOOD") ||
// // //       type.includes("GROCERY") ||
// // //       type.includes("PHARMACY") ||
// // //       type === "JUCART"
// // //     ) {
// // //       return activePreferences["JUCART"] !== false;
// // //     }

// // //     if (type === "JUPARCEL" || type.includes("PARCEL")) {
// // //       return activePreferences["JUPARCEL"] !== false;
// // //     }

// // //     if (type === "JULOGISTICS" || type.includes("LOGISTICS")) {
// // //       return activePreferences["JULOGISTICS"] !== false;
// // //     }

// // //     if (type === "JUPACKERS" || type.includes("PACKER")) {
// // //       return activePreferences["JUPACKERS"] !== false;
// // //     }

// // //     if (type === "JURENTALS" || type.includes("RENTAL")) {
// // //       return activePreferences["JURENTALS"] !== false;
// // //     }

// // //     return activePreferences["JURIDE"] !== false;
// // //   });

// // //   // Filter offers by category
// // //   const categoryFilteredOffers = filteredOffers.filter((offer) => {
// // //     if (selectedCategory === "ALL") return true;

// // //     const cat = getOfferCategoryKey(offer.serviceType, offer.notes);
// // //     return cat === selectedCategory;
// // //   });

// // //   const categoryCounts: Record<OrderCategoryFilter, number> = {
// // //     ALL: filteredOffers.length,
// // //     RIDES: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "RIDES"
// // //     ).length,
// // //     FOOD: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "FOOD"
// // //     ).length,
// // //     GROCERY: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "GROCERY"
// // //     ).length,
// // //     PHARMACY: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "PHARMACY"
// // //     ).length,
// // //     PARCEL: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "PARCEL"
// // //     ).length,
// // //   };

// // //   const ratingLabel = stats.rating > 0 ? stats.rating.toFixed(1) : "—";
// // //   const pendingCount = categoryFilteredOffers.length;
// // //   const isOnline = dutyStatus === "ONLINE";

// // //   return (
// // //     <CaptainShell
// // //       service="ride"
// // //       activeNav="home"
// // //       title="Ride Dashboard"
// // //       subtitle={isOnline ? t("dutyOnlineDesc") : t("dutyOfflineDesc")}
// // //     >
// // //       <GuidedTour />

// // //       <main className="mx-auto w-full max-w-[1440px] space-y-6 pb-8 sm:space-y-8">
// // //         {/* Welcome Banner */}
// // //         <section className="relative isolate overflow-hidden rounded-[28px] border border-[#F5DFCC] bg-gradient-to-br from-[#FFF0E3] via-[#FFFAF6] to-white p-5 shadow-sm sm:p-7 lg:p-8">
// // //           <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full bg-[#F47B20]/10 blur-2xl" />
// // //           <div className="pointer-events-none absolute -bottom-24 right-1/3 -z-10 h-48 w-48 rounded-full bg-[#FFC28D]/20 blur-3xl" />

// // //           <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
// // //             <div className="max-w-2xl">
// // //               <div className="inline-flex items-center gap-2 rounded-full border border-[#F4D5BC] bg-white/80 px-3 py-1.5 text-[11px] font-black tracking-[0.18em] text-[#C66A19]">
// // //                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// // //                 JUONE CAPTAIN
// // //               </div>

// // //               <h2 className="mt-4 text-2xl font-black tracking-tight text-[#242424] sm:text-3xl lg:text-4xl">
// // //                 Welcome back, Captain!
// // //               </h2>

// // //               <p className="mt-2 max-w-lg text-sm leading-6 text-[#77716B] sm:text-base">
// // //                 Your day, your rides, your earnings. Everything you need to
// // //                 manage your work is right here.
// // //               </p>
// // //             </div>

// // //             <div
// // //               className={`flex w-fit shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm ${
// // //                 isOnline
// // //                   ? "border-emerald-200 bg-white text-emerald-700"
// // //                   : "border-[#EDE5DE] bg-white text-[#77716B]"
// // //               }`}
// // //             >
// // //               <span className="relative flex h-3 w-3">
// // //                 {isOnline && (
// // //                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
// // //                 )}
// // //                 <span
// // //                   className={`relative inline-flex h-3 w-3 rounded-full ${
// // //                     isOnline ? "bg-emerald-500" : "bg-gray-400"
// // //                   }`}
// // //                 />
// // //               </span>

// // //               <div>
// // //                 <p className="text-sm font-extrabold">
// // //                   {isOnline ? "You're Online" : "You're Offline"}
// // //                 </p>
// // //                 <p className="mt-0.5 text-[11px] font-medium opacity-75">
// // //                   {isOnline ? "Ready to receive offers" : "Not receiving offers"}
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div className="mt-6 flex flex-wrap gap-2">
// // //             <div className="rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#75675C]">
// // //               🚗 Passenger rides
// // //             </div>
// // //             <div className="rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#75675C]">
// // //               🛍️ Deliveries
// // //             </div>
// // //             <div className="rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#75675C]">
// // //               📦 Parcel services
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* Incoming Offer Popup */}
// // //         {isOnline && (
// // //           <FloatingIncomingOrderCard offers={categoryFilteredOffers} />
// // //         )}

// // //         {/* Live Location Map */}
// // //         <section className={`${cardClass} overflow-hidden`}>
// // //           <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
// // //             <div className="flex min-w-0 items-center gap-3">
// // //               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-xl">
// // //                 📍
// // //               </div>

// // //               <div className="min-w-0">
// // //                 <h2 className="text-lg font-extrabold tracking-tight text-[#242424] sm:text-xl">
// // //                   Your Live Location
// // //                 </h2>
// // //                 <p className="mt-1 truncate text-sm text-[#888078]">
// // //                   {stats.workZoneName || "Your current service area"}
// // //                 </p>
// // //               </div>
// // //             </div>

// // //             <span className="inline-flex items-center gap-2 rounded-full border border-[#F5DDC9] bg-[#FFF5EC] px-3 py-2 text-xs font-bold text-[#C66A19]">
// // //               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// // //               Live Map
// // //             </span>
// // //           </div>

// // //           <div className="relative border-t border-[#F0E5DC]">
// // //             <CaptainLiveMap
// // //               isOnline={isOnline}
// // //               className="h-[300px] w-full sm:h-[360px] lg:h-[420px]"
// // //             />

// // //             <div className="absolute left-3 top-3 z-10 max-w-[calc(100%-24px)] rounded-xl border border-white/80 bg-white/95 px-3 py-2.5 text-xs font-bold text-[#34302C] shadow-lg backdrop-blur-sm sm:left-4 sm:top-4 sm:text-sm">
// // //               🏍️ Unified Bike: Ride · Food · Grocery · Parcel
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* Performance Statistics */}
// // //         <section>
// // //           <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
// // //             <SectionHeading
// // //               title="Your Performance"
// // //               subtitle="Your activity summary at a glance"
// // //             />
// // //             <span className="hidden text-xs font-semibold text-[#A29A93] sm:block">
// // //               Overall summary
// // //             </span>
// // //           </div>

// // //           <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
// // //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// // //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2E7] text-xl sm:h-12 sm:w-12">
// // //                 🚗
// // //               </div>
// // //               <p className="text-xl font-black tracking-tight text-[#242424] sm:text-2xl lg:text-3xl">
// // //                 {stats.completedTrips}
// // //               </p>
// // //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// // //                 {t("ridesCompleted")}
// // //               </p>
// // //             </div>

// // //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// // //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF8E8] text-xl sm:h-12 sm:w-12">
// // //                 ⭐
// // //               </div>
// // //               <p className="text-xl font-black tracking-tight text-[#242424] sm:text-2xl lg:text-3xl">
// // //                 {ratingLabel}
// // //               </p>
// // //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// // //                 {t("rating")}
// // //               </p>
// // //             </div>

// // //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// // //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF9F1] text-xl sm:h-12 sm:w-12">
// // //                 💰
// // //               </div>
// // //               <p className="break-words text-base font-black tracking-tight text-[#18834B] sm:text-xl lg:text-2xl">
// // //                 {formatPaise(stats.earningsPaise)}
// // //               </p>
// // //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// // //                 {t("todayEarnings")}
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* Order Categories */}
// // //         <section className={`${cardClass} p-4 sm:p-5`}>
// // //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// // //             <SectionHeading
// // //               title="Order Categories"
// // //               subtitle="Choose the type of offers you want to view"
// // //             />

// // //             <span className="rounded-full bg-[#FFF2E7] px-3.5 py-2 text-xs font-extrabold text-[#C66A19]">
// // //               {pendingCount} available
// // //             </span>
// // //           </div>

// // //           <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
// // //             {CATEGORY_TABS.map((tab) => {
// // //               const isActive = selectedCategory === tab.key;
// // //               const count = categoryCounts[tab.key];

// // //               return (
// // //                 <button
// // //                   key={tab.key}
// // //                   type="button"
// // //                   onClick={() => setSelectedCategory(tab.key)}
// // //                   aria-pressed={isActive}
// // //                   className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
// // //                     isActive
// // //                       ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.22)]"
// // //                       : "border-[#F0E5DC] bg-white text-[#716A64] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
// // //                   }`}
// // //                 >
// // //                   <span>{tab.icon}</span>
// // //                   <span>{tab.label}</span>

// // //                   {count > 0 && (
// // //                     <span
// // //                       className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
// // //                         isActive
// // //                           ? "bg-white text-[#C66A19]"
// // //                           : "bg-[#FFF0E4] text-[#C66A19]"
// // //                       }`}
// // //                     >
// // //                       {count}
// // //                     </span>
// // //                   )}
// // //                 </button>
// // //               );
// // //             })}
// // //           </div>
// // //         </section>

// // //         {/* Active Service Channels */}
// // //         <section className={`${cardClass} p-4 sm:p-5`}>
// // //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// // //             <SectionHeading
// // //               title="Active Service Channels"
// // //               subtitle="Your currently enabled services"
// // //             />

// // //             <Link
// // //               href="/captain/ride/profile/services"
// // //               className="rounded-xl px-2 py-2 text-sm font-extrabold text-[#C66A19] transition hover:bg-[#FFF2E7] hover:text-[#D96510]"
// // //             >
// // //               Manage Services →
// // //             </Link>
// // //           </div>

// // //           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// // //             {[
// // //               {
// // //                 key: "JURIDE",
// // //                 label: "JuRide",
// // //                 icon: "🚗",
// // //                 enabled: activePreferences["JURIDE"] !== false,
// // //               },
// // //               {
// // //                 key: "JUCART",
// // //                 label: "JuCart",
// // //                 icon: "🛍️",
// // //                 enabled: activePreferences["JUCART"] !== false,
// // //               },
// // //               {
// // //                 key: "JUPARCEL",
// // //                 label: "JuParcel",
// // //                 icon: "📦",
// // //                 enabled: activePreferences["JUPARCEL"] === true,
// // //               },
// // //             ].map((service) => (
// // //               <div
// // //                 key={service.key}
// // //                 className={`flex items-center justify-between rounded-2xl border p-4 ${
// // //                   service.enabled
// // //                     ? "border-emerald-200 bg-[#F1FAF4]"
// // //                     : "border-[#EEE9E4] bg-[#FAF9F7]"
// // //                 }`}
// // //               >
// // //                 <div className="flex items-center gap-3">
// // //                   <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
// // //                     {service.icon}
// // //                   </span>
// // //                   <span className="text-sm font-extrabold text-[#34302C]">
// // //                     {service.label}
// // //                   </span>
// // //                 </div>

// // //                 <span
// // //                   className={`rounded-full px-3 py-1 text-[11px] font-black ${
// // //                     service.enabled
// // //                       ? "bg-emerald-100 text-emerald-700"
// // //                       : "bg-[#ECE9E5] text-[#77716B]"
// // //                   }`}
// // //                 >
// // //                   {service.enabled ? "ON" : "OFF"}
// // //                 </span>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </section>

// // //         {/* Work Zone and Super Areas */}
// // //         <section>
// // //           <div className="mb-4">
// // //             <SectionHeading
// // //               title="Your Work Preferences"
// // //               subtitle="Manage the locations where you prefer to work"
// // //             />
// // //           </div>

// // //           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// // //             <Link href="/captain/ride/work-zone" className={quickLinkClass}>
// // //               <QuickLinkIcon>📍</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("workZone")}
// // //                 </p>
// // //                 <p className="mt-1 truncate text-sm text-[#888078]">
// // //                   {stats.workZoneName}
// // //                 </p>
// // //               </div>

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>

// // //             <Link href="/captain/ride/super-areas" className={quickLinkClass}>
// // //               <QuickLinkIcon>⚡</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("superAreas")}
// // //                 </p>
// // //                 <p className="mt-1 text-sm font-semibold text-[#C66A19]">
// // //                   +₹25 Bonus
// // //                 </p>
// // //               </div>

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>
// // //           </div>
// // //         </section>

// // //         {/* Quick Actions */}
// // //         <section>
// // //           <div className="mb-4">
// // //             <SectionHeading
// // //               title="Quick Actions"
// // //               subtitle="Quickly access your bookings and active trips"
// // //             />
// // //           </div>

// // //           <div className="space-y-3">
// // //             {stats.currentOrderId && (
// // //               <Link
// // //                 href="/captain/ride/active"
// // //                 className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F3C49F] bg-gradient-to-r from-[#FFF1E5] to-[#FFFAF5] p-4 shadow-sm transition hover:border-[#F47B20] hover:shadow-md sm:p-5"
// // //               >
// // //                 <div className="flex min-w-0 items-center gap-3">
// // //                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-sm">
// // //                     🛵
// // //                   </div>

// // //                   <div className="min-w-0">
// // //                     <span className="inline-flex rounded-full bg-[#F47B20] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
// // //                       Trip In Progress
// // //                     </span>
// // //                     <p className="mt-2 text-sm font-extrabold text-[#242424] sm:text-base">
// // //                       Active booking assigned
// // //                     </p>
// // //                     <p className="mt-1 text-xs text-[#81766D] sm:text-sm">
// // //                       Continue customer navigation
// // //                     </p>
// // //                   </div>
// // //                 </div>

// // //                 <span className="shrink-0 text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                   →
// // //                 </span>
// // //               </Link>
// // //             )}

// // //             <Link href="/captain/ride/incoming" className={quickLinkClass}>
// // //               <QuickLinkIcon>📋</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("newBookings")}
// // //                 </p>
// // //                 <p className="mt-1 text-sm text-[#888078]">
// // //                   {pendingCount > 0
// // //                     ? `${pendingCount} incoming offer${pendingCount > 1 ? "s" : ""} (Active Channels)`
// // //                     : "Incoming customer orders"}
// // //                 </p>
// // //               </div>

// // //               {pendingCount > 0 && (
// // //                 <span className="rounded-full bg-[#F47B20] px-3 py-1.5 text-xs font-black text-white">
// // //                   {pendingCount}
// // //                 </span>
// // //               )}

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>

// // //             <Link href="/captain/ride/active" className={quickLinkClass}>
// // //               <QuickLinkIcon>🛵</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("activeJob")}
// // //                 </p>
// // //                 <p className="mt-1 text-sm text-[#888078]">
// // //                   View live trip route and drop navigation
// // //                 </p>
// // //               </div>

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>
// // //           </div>
// // //         </section>
// // //       </main>
// // //     </CaptainShell>
// // //   );
// // // }




























// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import Link from "next/link";
// // // import {
// // //   collection,
// // //   doc,
// // //   limit,
// // //   onSnapshot,
// // //   query,
// // //   where,
// // // } from "firebase/firestore";

// // // import { db } from "@/lib/firebase";
// // // import {
// // //   getCaptainAuthStoreState,
// // //   subscribeToCaptainAuthStore,
// // // } from "@/store/captainAuthStore";
// // // import { formatPaise } from "@/utils/currency";
// // // import { CaptainShell } from "@/components/captain/CaptainShell";
// // // import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// // // import useDutyStatus from "@/hooks/useDutyStatus";
// // // import { useLanguage } from "@/i18n/LanguageContext";
// // // import { GuidedTour } from "@/components/dashboard/GuidedTour";
// // // import {
// // //   FloatingIncomingOrderCard,
// // //   type IncomingOffer,
// // //   type OrderCategoryFilter,
// // //   getOfferCategoryKey,
// // // } from "@/components/captain/FloatingIncomingOrderCard";
// // // import {
// // //   servicesForVehicle,
// // //   type VehicleClass,
// // // } from "@/lib/service-vehicle-map";

// // // interface CaptainStats {
// // //   completedTrips: number;
// // //   rating: number;
// // //   earningsPaise: number;
// // //   currentOrderId?: string;
// // //   vehicleType?: string;
// // //   workZoneName?: string;
// // // }

// // // const CATEGORY_TABS: {
// // //   key: OrderCategoryFilter;
// // //   label: string;
// // //   icon: string;
// // // }[] = [
// // //   { key: "ALL", label: "All", icon: "⚡" },
// // //   { key: "RIDES", label: "Rides", icon: "🚗" },
// // //   { key: "FOOD", label: "Food", icon: "🍔" },
// // //   { key: "GROCERY", label: "Grocery", icon: "🛒" },
// // //   { key: "PHARMACY", label: "Pharmacy", icon: "💊" },
// // //   { key: "PARCEL", label: "Parcel", icon: "📦" },
// // // ];

// // // const cardClass =
// // //   "rounded-3xl border border-[#F0E5DC] bg-white shadow-[0_5px_24px_rgba(80,45,15,0.045)]";

// // // const quickLinkClass =
// // //   "group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-[0_8px_24px_rgba(244,123,32,0.10)] sm:p-5";

// // // function SectionHeading({
// // //   title,
// // //   subtitle,
// // // }: {
// // //   title: string;
// // //   subtitle: string;
// // // }) {
// // //   return (
// // //     <div>
// // //       <h2 className="text-lg font-extrabold tracking-tight text-[#242424] sm:text-xl">
// // //         {title}
// // //       </h2>
// // //       <p className="mt-1 text-sm leading-5 text-[#888078]">{subtitle}</p>
// // //     </div>
// // //   );
// // // }

// // // function QuickLinkIcon({ children }: { children: React.ReactNode }) {
// // //   return (
// // //     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-xl transition-colors group-hover:bg-[#FFE7D2]">
// // //       {children}
// // //     </div>
// // //   );
// // // }

// // // export default function RideDashboardPage() {
// // //   const { t } = useLanguage();

// // //   const [captainId, setCaptainId] = useState<string | null>(null);

// // //   const [stats, setStats] = useState<CaptainStats>({
// // //     completedTrips: 0,
// // //     rating: 0,
// // //     earningsPaise: 0,
// // //     workZoneName: "Your live area",
// // //   });

// // //   const [vehicleClass, setVehicleClass] = useState<VehicleClass>("BIKE");
// // //   const [activePreferences, setActivePreferences] = useState<
// // //     Record<string, boolean>
// // //   >({});

// // //   const [incomingOffers, setIncomingOffers] = useState<IncomingOffer[]>([]);
// // //   const [selectedCategory, setSelectedCategory] =
// // //     useState<OrderCategoryFilter>("ALL");

// // //   const { dutyStatus } = useDutyStatus();

// // //   // Captain authentication store
// // //   useEffect(() => {
// // //     const unsub = subscribeToCaptainAuthStore((s) => {
// // //       setCaptainId(s.user?.captainId ?? null);
// // //     });

// // //     setCaptainId(getCaptainAuthStoreState().user?.captainId ?? null);

// // //     return unsub;
// // //   }, []);

// // //   // Captain statistics and incoming offers
// // //   useEffect(() => {
// // //     if (!captainId) return;

// // //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// // //       const d = snap.data() || {};

// // //       setStats({
// // //         completedTrips: Number(
// // //           d.completedTrips ?? d.totalTrips ?? d.tripCount ?? 0
// // //         ),
// // //         rating: Number(d.rating ?? d.averageRating ?? 0),
// // //         earningsPaise: Number(
// // //           d.totalEarningsPaise ??
// // //             d.captainWalletBalancePaise ??
// // //             d.earningsPaise ??
// // //             0
// // //         ),
// // //         currentOrderId: d.currentOrderId || undefined,
// // //         vehicleType:
// // //           d.vehicleDetails?.vehicleType ||
// // //           d.allowedVehicles?.[0] ||
// // //           "BIKE",
// // //         workZoneName: d.workZoneName || d.workZone || "Your live area",
// // //       });

// // //       const vehicle = (d.vehicleClass || "BIKE") as VehicleClass;
// // //       const allowed = servicesForVehicle(vehicle);
// // //       const approved = Array.isArray(d.approvedServices)
// // //         ? d.approvedServices
// // //         : [];
// // //       const enabled = Array.isArray(d.enabledServices) ? d.enabledServices : [];
// // //       const chosen = approved.length ? approved : enabled;
// // //       const saved = (d.activeServicePreferences ?? {}) as Record<
// // //         string,
// // //         boolean
// // //       >;
// // //       const next: Record<string, boolean> = {};
// // //       for (const service of allowed) {
// // //         next[service] =
// // //           chosen.includes(service) && saved[service] !== false;
// // //       }
// // //       setVehicleClass(vehicle);
// // //       setActivePreferences(next);
// // //     });

// // //     const offersQ = query(
// // //       collection(db, "offers"),
// // //       where("captainId", "==", captainId),
// // //       where("status", "==", "OFFERED"),
// // //       limit(10)
// // //     );

// // //     const unsubOffers = onSnapshot(offersQ, (snap) => {
// // //       const list = snap.docs.map(
// // //         (d) => ({ offerId: d.id, ...d.data() }) as IncomingOffer
// // //       );

// // //       setIncomingOffers(list);
// // //     });

// // //     return () => {
// // //       unsubCap();
// // //       unsubOffers();
// // //     };
// // //   }, [captainId]);

// // //   // Filter incoming offers by active service preferences
// // //   const filteredOffers = incomingOffers.filter((offer) => {
// // //     const type = (offer.serviceType || "JURIDE").toUpperCase();

// // //     if (
// // //       type.includes("FOOD") ||
// // //       type.includes("GROCERY") ||
// // //       type.includes("PHARMACY") ||
// // //       type === "JUCART"
// // //     ) {
// // //       return activePreferences["JUCART"] === true;
// // //     }

// // //     if (type === "JUPARCEL" || type.includes("PARCEL")) {
// // //       return activePreferences["JUPARCEL"] === true;
// // //     }

// // //     if (type === "JULOGISTICS" || type.includes("LOGISTICS")) {
// // //       return activePreferences["JULOGISTICS"] === true;
// // //     }

// // //     if (type === "JUPACKERS" || type.includes("PACKER")) {
// // //       return activePreferences["JUPACKERS"] === true;
// // //     }

// // //     if (type === "JURENTALS" || type.includes("RENTAL")) {
// // //       return activePreferences["JURENTALS"] === true;
// // //     }

// // //     return activePreferences["JURIDE"] === true;
// // //   });

// // //   // Filter offers by category
// // //   const categoryFilteredOffers = filteredOffers.filter((offer) => {
// // //     if (selectedCategory === "ALL") return true;

// // //     const cat = getOfferCategoryKey(offer.serviceType, offer.notes);
// // //     return cat === selectedCategory;
// // //   });

// // //   const categoryCounts: Record<OrderCategoryFilter, number> = {
// // //     ALL: filteredOffers.length,
// // //     RIDES: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "RIDES"
// // //     ).length,
// // //     FOOD: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "FOOD"
// // //     ).length,
// // //     GROCERY: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "GROCERY"
// // //     ).length,
// // //     PHARMACY: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "PHARMACY"
// // //     ).length,
// // //     PARCEL: filteredOffers.filter(
// // //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "PARCEL"
// // //     ).length,
// // //   };

// // //   const ratingLabel = stats.rating > 0 ? stats.rating.toFixed(1) : "—";
// // //   const pendingCount = categoryFilteredOffers.length;
// // //   const isOnline = dutyStatus === "ONLINE";

// // //   return (
// // //     <CaptainShell
// // //       service="ride"
// // //       activeNav="home"
// // //       title="Ride Dashboard"
// // //       subtitle={isOnline ? t("dutyOnlineDesc") : t("dutyOfflineDesc")}
// // //     >
// // //       <GuidedTour />

// // //       <main className="mx-auto w-full max-w-[1440px] space-y-6 pb-8 sm:space-y-8">
// // //         {/* Welcome Banner */}
// // //         <section className="relative isolate overflow-hidden rounded-[28px] border border-[#F5DFCC] bg-gradient-to-br from-[#FFF0E3] via-[#FFFAF6] to-white p-5 shadow-sm sm:p-7 lg:p-8">
// // //           <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full bg-[#F47B20]/10 blur-2xl" />
// // //           <div className="pointer-events-none absolute -bottom-24 right-1/3 -z-10 h-48 w-48 rounded-full bg-[#FFC28D]/20 blur-3xl" />

// // //           <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
// // //             <div className="max-w-2xl">
// // //               <div className="inline-flex items-center gap-2 rounded-full border border-[#F4D5BC] bg-white/80 px-3 py-1.5 text-[11px] font-black tracking-[0.18em] text-[#C66A19]">
// // //                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// // //                 JUONE CAPTAIN
// // //               </div>

// // //               <h2 className="mt-4 text-2xl font-black tracking-tight text-[#242424] sm:text-3xl lg:text-4xl">
// // //                 Welcome back, Captain!
// // //               </h2>

// // //               <p className="mt-2 max-w-lg text-sm leading-6 text-[#77716B] sm:text-base">
// // //                 Your day, your rides, your earnings. Everything you need to
// // //                 manage your work is right here.
// // //               </p>
// // //             </div>

// // //             <div
// // //               className={`flex w-fit shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm ${
// // //                 isOnline
// // //                   ? "border-emerald-200 bg-white text-emerald-700"
// // //                   : "border-[#EDE5DE] bg-white text-[#77716B]"
// // //               }`}
// // //             >
// // //               <span className="relative flex h-3 w-3">
// // //                 {isOnline && (
// // //                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
// // //                 )}
// // //                 <span
// // //                   className={`relative inline-flex h-3 w-3 rounded-full ${
// // //                     isOnline ? "bg-emerald-500" : "bg-gray-400"
// // //                   }`}
// // //                 />
// // //               </span>

// // //               <div>
// // //                 <p className="text-sm font-extrabold">
// // //                   {isOnline ? "You're Online" : "You're Offline"}
// // //                 </p>
// // //                 <p className="mt-0.5 text-[11px] font-medium opacity-75">
// // //                   {isOnline ? "Ready to receive offers" : "Not receiving offers"}
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div className="mt-6 flex flex-wrap gap-2">
// // //             <div className="rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#75675C]">
// // //               🚗 Passenger rides
// // //             </div>
// // //             <div className="rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#75675C]">
// // //               🛍️ Deliveries
// // //             </div>
// // //             <div className="rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-xs font-semibold text-[#75675C]">
// // //               📦 Parcel services
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* Incoming Offer Popup */}
// // //         {isOnline && (
// // //           <FloatingIncomingOrderCard offers={categoryFilteredOffers} />
// // //         )}

// // //         {/* Live Location Map */}
// // //         <section className={`${cardClass} overflow-hidden`}>
// // //           <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
// // //             <div className="flex min-w-0 items-center gap-3">
// // //               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-xl">
// // //                 📍
// // //               </div>

// // //               <div className="min-w-0">
// // //                 <h2 className="text-lg font-extrabold tracking-tight text-[#242424] sm:text-xl">
// // //                   Your Live Location
// // //                 </h2>
// // //                 <p className="mt-1 truncate text-sm text-[#888078]">
// // //                   {stats.workZoneName || "Your current service area"}
// // //                 </p>
// // //               </div>
// // //             </div>

// // //             <span className="inline-flex items-center gap-2 rounded-full border border-[#F5DDC9] bg-[#FFF5EC] px-3 py-2 text-xs font-bold text-[#C66A19]">
// // //               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// // //               Live Map
// // //             </span>
// // //           </div>

// // //           <div className="relative border-t border-[#F0E5DC]">
// // //             <CaptainLiveMap
// // //               isOnline={isOnline}
// // //               className="h-[300px] w-full sm:h-[360px] lg:h-[420px]"
// // //             />

// // //             <div className="absolute left-3 top-3 z-10 max-w-[calc(100%-24px)] rounded-xl border border-white/80 bg-white/95 px-3 py-2.5 text-xs font-bold text-[#34302C] shadow-lg backdrop-blur-sm sm:left-4 sm:top-4 sm:text-sm">
// // //               🏍️ Unified Bike: Ride · Food · Grocery · Parcel
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* Performance Statistics */}
// // //         <section>
// // //           <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
// // //             <SectionHeading
// // //               title="Your Performance"
// // //               subtitle="Your activity summary at a glance"
// // //             />
// // //             <span className="hidden text-xs font-semibold text-[#A29A93] sm:block">
// // //               Overall summary
// // //             </span>
// // //           </div>

// // //           <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
// // //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// // //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2E7] text-xl sm:h-12 sm:w-12">
// // //                 🚗
// // //               </div>
// // //               <p className="text-xl font-black tracking-tight text-[#242424] sm:text-2xl lg:text-3xl">
// // //                 {stats.completedTrips}
// // //               </p>
// // //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// // //                 {t("ridesCompleted")}
// // //               </p>
// // //             </div>

// // //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// // //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF8E8] text-xl sm:h-12 sm:w-12">
// // //                 ⭐
// // //               </div>
// // //               <p className="text-xl font-black tracking-tight text-[#242424] sm:text-2xl lg:text-3xl">
// // //                 {ratingLabel}
// // //               </p>
// // //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// // //                 {t("rating")}
// // //               </p>
// // //             </div>

// // //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// // //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF9F1] text-xl sm:h-12 sm:w-12">
// // //                 💰
// // //               </div>
// // //               <p className="break-words text-base font-black tracking-tight text-[#18834B] sm:text-xl lg:text-2xl">
// // //                 {formatPaise(stats.earningsPaise)}
// // //               </p>
// // //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// // //                 {t("todayEarnings")}
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* Order Categories */}
// // //         <section className={`${cardClass} p-4 sm:p-5`}>
// // //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// // //             <SectionHeading
// // //               title="Order Categories"
// // //               subtitle="Choose the type of offers you want to view"
// // //             />

// // //             <span className="rounded-full bg-[#FFF2E7] px-3.5 py-2 text-xs font-extrabold text-[#C66A19]">
// // //               {pendingCount} available
// // //             </span>
// // //           </div>

// // //           <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
// // //             {CATEGORY_TABS.map((tab) => {
// // //               const isActive = selectedCategory === tab.key;
// // //               const count = categoryCounts[tab.key];

// // //               return (
// // //                 <button
// // //                   key={tab.key}
// // //                   type="button"
// // //                   onClick={() => setSelectedCategory(tab.key)}
// // //                   aria-pressed={isActive}
// // //                   className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
// // //                     isActive
// // //                       ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.22)]"
// // //                       : "border-[#F0E5DC] bg-white text-[#716A64] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
// // //                   }`}
// // //                 >
// // //                   <span>{tab.icon}</span>
// // //                   <span>{tab.label}</span>

// // //                   {count > 0 && (
// // //                     <span
// // //                       className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
// // //                         isActive
// // //                           ? "bg-white text-[#C66A19]"
// // //                           : "bg-[#FFF0E4] text-[#C66A19]"
// // //                       }`}
// // //                     >
// // //                       {count}
// // //                     </span>
// // //                   )}
// // //                 </button>
// // //               );
// // //             })}
// // //           </div>
// // //         </section>

// // //         {/* Active Service Channels */}
// // //         <section className={`${cardClass} p-4 sm:p-5`}>
// // //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// // //             <SectionHeading
// // //               title="Active Service Channels"
// // //               subtitle="Your currently enabled services"
// // //             />

// // //             <Link
// // //               href="/captain/ride/profile/services"
// // //               className="rounded-xl px-2 py-2 text-sm font-extrabold text-[#C66A19] transition hover:bg-[#FFF2E7] hover:text-[#D96510]"
// // //             >
// // //               Manage Services →
// // //             </Link>
// // //           </div>

// // //           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// // //             {servicesForVehicle(vehicleClass).map((key) => ({
// // //               key,
// // //               label:
// // //                 key === "JURIDE"
// // //                   ? "JuRide"
// // //                   : key === "JUCART"
// // //                     ? "JuCart"
// // //                     : "JuParcel",
// // //               icon:
// // //                 key === "JURIDE" ? "🚗" : key === "JUCART" ? "🛍️" : "📦",
// // //               enabled: activePreferences[key] === true,
// // //             })).map((service) => (
// // //               <div
// // //                 key={service.key}
// // //                 className={`flex items-center justify-between rounded-2xl border p-4 ${
// // //                   service.enabled
// // //                     ? "border-emerald-200 bg-[#F1FAF4]"
// // //                     : "border-[#EEE9E4] bg-[#FAF9F7]"
// // //                 }`}
// // //               >
// // //                 <div className="flex items-center gap-3">
// // //                   <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
// // //                     {service.icon}
// // //                   </span>
// // //                   <span className="text-sm font-extrabold text-[#34302C]">
// // //                     {service.label}
// // //                   </span>
// // //                 </div>

// // //                 <span
// // //                   className={`rounded-full px-3 py-1 text-[11px] font-black ${
// // //                     service.enabled
// // //                       ? "bg-emerald-100 text-emerald-700"
// // //                       : "bg-[#ECE9E5] text-[#77716B]"
// // //                   }`}
// // //                 >
// // //                   {service.enabled ? "ON" : "OFF"}
// // //                 </span>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </section>

// // //         {/* Work Zone and Super Areas */}
// // //         <section>
// // //           <div className="mb-4">
// // //             <SectionHeading
// // //               title="Your Work Preferences"
// // //               subtitle="Manage the locations where you prefer to work"
// // //             />
// // //           </div>

// // //           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// // //             <Link href="/captain/ride/work-zone" className={quickLinkClass}>
// // //               <QuickLinkIcon>📍</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("workZone")}
// // //                 </p>
// // //                 <p className="mt-1 truncate text-sm text-[#888078]">
// // //                   {stats.workZoneName}
// // //                 </p>
// // //               </div>

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>

// // //             <Link href="/captain/ride/super-areas" className={quickLinkClass}>
// // //               <QuickLinkIcon>⚡</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("superAreas")}
// // //                 </p>
// // //                 <p className="mt-1 text-sm font-semibold text-[#C66A19]">
// // //                   +₹25 Bonus
// // //                 </p>
// // //               </div>

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>
// // //           </div>
// // //         </section>

// // //         {/* Quick Actions */}
// // //         <section>
// // //           <div className="mb-4">
// // //             <SectionHeading
// // //               title="Quick Actions"
// // //               subtitle="Quickly access your bookings and active trips"
// // //             />
// // //           </div>

// // //           <div className="space-y-3">
// // //             {stats.currentOrderId && (
// // //               <Link
// // //                 href="/captain/ride/active"
// // //                 className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F3C49F] bg-gradient-to-r from-[#FFF1E5] to-[#FFFAF5] p-4 shadow-sm transition hover:border-[#F47B20] hover:shadow-md sm:p-5"
// // //               >
// // //                 <div className="flex min-w-0 items-center gap-3">
// // //                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-sm">
// // //                     🛵
// // //                   </div>

// // //                   <div className="min-w-0">
// // //                     <span className="inline-flex rounded-full bg-[#F47B20] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
// // //                       Trip In Progress
// // //                     </span>
// // //                     <p className="mt-2 text-sm font-extrabold text-[#242424] sm:text-base">
// // //                       Active booking assigned
// // //                     </p>
// // //                     <p className="mt-1 text-xs text-[#81766D] sm:text-sm">
// // //                       Continue customer navigation
// // //                     </p>
// // //                   </div>
// // //                 </div>

// // //                 <span className="shrink-0 text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                   →
// // //                 </span>
// // //               </Link>
// // //             )}

// // //             <Link href="/captain/ride/incoming" className={quickLinkClass}>
// // //               <QuickLinkIcon>📋</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("newBookings")}
// // //                 </p>
// // //                 <p className="mt-1 text-sm text-[#888078]">
// // //                   {pendingCount > 0
// // //                     ? `${pendingCount} incoming offer${pendingCount > 1 ? "s" : ""} (Active Channels)`
// // //                     : "Incoming customer orders"}
// // //                 </p>
// // //               </div>

// // //               {pendingCount > 0 && (
// // //                 <span className="rounded-full bg-[#F47B20] px-3 py-1.5 text-xs font-black text-white">
// // //                   {pendingCount}
// // //                 </span>
// // //               )}

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>

// // //             <Link href="/captain/ride/active" className={quickLinkClass}>
// // //               <QuickLinkIcon>🛵</QuickLinkIcon>

// // //               <div className="min-w-0 flex-1">
// // //                 <p className="text-base font-extrabold text-[#242424]">
// // //                   {t("activeJob")}
// // //                 </p>
// // //                 <p className="mt-1 text-sm text-[#888078]">
// // //                   View live trip route and drop navigation
// // //                 </p>
// // //               </div>

// // //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// // //                 →
// // //               </span>
// // //             </Link>
// // //           </div>
// // //         </section>
// // //       </main>
// // //     </CaptainShell>
// // //   );
// // // }






















// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import {
// //   collection,
// //   doc,
// //   limit,
// //   onSnapshot,
// //   query,
// //   where,
// // } from "firebase/firestore";

// // import { db } from "@/lib/firebase";
// // import {
// //   getCaptainAuthStoreState,
// //   subscribeToCaptainAuthStore,
// // } from "@/store/captainAuthStore";
// // import { formatPaise } from "@/utils/currency";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// // import useDutyStatus from "@/hooks/useDutyStatus";
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import { GuidedTour } from "@/components/dashboard/GuidedTour";
// // import {
// //   FloatingIncomingOrderCard,
// //   type IncomingOffer,
// //   type OrderCategoryFilter,
// //   getOfferCategoryKey,
// // } from "@/components/captain/FloatingIncomingOrderCard";
// // import {
// //   servicesForVehicle,
// //   type VehicleClass,
// // } from "@/lib/service-vehicle-map";

// // interface CaptainStats {
// //   completedTrips: number;
// //   rating: number;
// //   earningsPaise: number;
// //   currentOrderId?: string;
// //   vehicleType?: string;
// //   workZoneName?: string;
// // }

// // const CATEGORY_TABS: {
// //   key: OrderCategoryFilter;
// //   label: string;
// //   icon: string;
// // }[] = [
// //   { key: "ALL", label: "All", icon: "⚡" },
// //   { key: "RIDES", label: "Rides", icon: "🚗" },
// //   { key: "FOOD", label: "Food", icon: "🍔" },
// //   { key: "GROCERY", label: "Grocery", icon: "🛒" },
// //   { key: "PHARMACY", label: "Pharmacy", icon: "💊" },
// //   { key: "PARCEL", label: "Parcel", icon: "📦" },
// // ];

// // const cardClass =
// //   "rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_4px_20px_rgba(35,35,35,0.035)] sm:rounded-3xl";

// // const quickLinkClass =
// //   "group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-[0_8px_24px_rgba(244,123,32,0.10)] sm:p-5";

// // function SectionHeading({
// //   title,
// //   subtitle,
// // }: {
// //   title: string;
// //   subtitle: string;
// // }) {
// //   return (
// //     <div>
// //       <h2 className="text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl">
// //         {title}
// //       </h2>
// //       <p className="mt-1 text-sm leading-5 text-[#888078]">
// //         {subtitle}
// //       </p>
// //     </div>
// //   );
// // }

// // function QuickLinkIcon({ children }: { children: React.ReactNode }) {
// //   return (
// //     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-xl transition-colors group-hover:bg-[#FFE5D0]">
// //       {children}
// //     </div>
// //   );
// // }

// // export default function RideDashboardPage() {
// //   const { t } = useLanguage();

// //   const [captainId, setCaptainId] = useState<string | null>(null);

// //   const [stats, setStats] = useState<CaptainStats>({
// //     completedTrips: 0,
// //     rating: 0,
// //     earningsPaise: 0,
// //     workZoneName: "Your live area",
// //   });

// //   const [vehicleClass, setVehicleClass] =
// //     useState<VehicleClass>("BIKE");

// //   const [activePreferences, setActivePreferences] = useState<
// //     Record<string, boolean>
// //   >({});

// //   const [incomingOffers, setIncomingOffers] = useState<IncomingOffer[]>([]);

// //   const [selectedCategory, setSelectedCategory] =
// //     useState<OrderCategoryFilter>("ALL");

// //   const { dutyStatus } = useDutyStatus();

// //   // Captain authentication store
// //   useEffect(() => {
// //     const unsub = subscribeToCaptainAuthStore((s) => {
// //       setCaptainId(s.user?.captainId ?? null);
// //     });

// //     setCaptainId(getCaptainAuthStoreState().user?.captainId ?? null);

// //     return unsub;
// //   }, []);

// //   // Captain statistics and incoming offers
// //   useEffect(() => {
// //     if (!captainId) return;

// //     const unsubCap = onSnapshot(doc(db, "captains", captainId), (snap) => {
// //       const d = snap.data() || {};

// //       setStats({
// //         completedTrips: Number(
// //           d.completedTrips ?? d.totalTrips ?? d.tripCount ?? 0
// //         ),
// //         rating: Number(d.rating ?? d.averageRating ?? 0),
// //         earningsPaise: Number(
// //           d.totalEarningsPaise ??
// //             d.captainWalletBalancePaise ??
// //             d.earningsPaise ??
// //             0
// //         ),
// //         currentOrderId: d.currentOrderId || undefined,
// //         vehicleType:
// //           d.vehicleDetails?.vehicleType ||
// //           d.allowedVehicles?.[0] ||
// //           "BIKE",
// //         workZoneName: d.workZoneName || d.workZone || "Your live area",
// //       });

// //       const vehicle = (d.vehicleClass || "BIKE") as VehicleClass;
// //       const allowed = servicesForVehicle(vehicle);

// //       const approved = Array.isArray(d.approvedServices)
// //         ? d.approvedServices
// //         : [];

// //       const enabled = Array.isArray(d.enabledServices)
// //         ? d.enabledServices
// //         : [];

// //       const chosen = approved.length ? approved : enabled;

// //       const saved = (d.activeServicePreferences ?? {}) as Record<
// //         string,
// //         boolean
// //       >;

// //       const next: Record<string, boolean> = {};

// //       for (const service of allowed) {
// //         next[service] =
// //           chosen.includes(service) && saved[service] !== false;
// //       }

// //       setVehicleClass(vehicle);
// //       setActivePreferences(next);
// //     });

// //     const offersQ = query(
// //       collection(db, "offers"),
// //       where("captainId", "==", captainId),
// //       where("status", "==", "OFFERED"),
// //       limit(10)
// //     );

// //     const unsubOffers = onSnapshot(offersQ, (snap) => {
// //       const list = snap.docs.map(
// //         (d) => ({ offerId: d.id, ...d.data() }) as IncomingOffer
// //       );

// //       setIncomingOffers(list);
// //     });

// //     return () => {
// //       unsubCap();
// //       unsubOffers();
// //     };
// //   }, [captainId]);

// //   // Filter incoming offers by active service preferences
// //   const filteredOffers = incomingOffers.filter((offer) => {
// //     const type = (offer.serviceType || "JURIDE").toUpperCase();

// //     if (
// //       type.includes("FOOD") ||
// //       type.includes("GROCERY") ||
// //       type.includes("PHARMACY") ||
// //       type === "JUCART"
// //     ) {
// //       return activePreferences["JUCART"] === true;
// //     }

// //     if (type === "JUPARCEL" || type.includes("PARCEL")) {
// //       return activePreferences["JUPARCEL"] === true;
// //     }

// //     if (type === "JULOGISTICS" || type.includes("LOGISTICS")) {
// //       return activePreferences["JULOGISTICS"] === true;
// //     }

// //     if (type === "JUPACKERS" || type.includes("PACKER")) {
// //       return activePreferences["JUPACKERS"] === true;
// //     }

// //     if (type === "JURENTALS" || type.includes("RENTAL")) {
// //       return activePreferences["JURENTALS"] === true;
// //     }

// //     return activePreferences["JURIDE"] === true;
// //   });

// //   // Filter offers by category
// //   const categoryFilteredOffers = filteredOffers.filter((offer) => {
// //     if (selectedCategory === "ALL") return true;

// //     const cat = getOfferCategoryKey(offer.serviceType, offer.notes);
// //     return cat === selectedCategory;
// //   });

// //   const categoryCounts: Record<OrderCategoryFilter, number> = {
// //     ALL: filteredOffers.length,
// //     RIDES: filteredOffers.filter(
// //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "RIDES"
// //     ).length,
// //     FOOD: filteredOffers.filter(
// //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "FOOD"
// //     ).length,
// //     GROCERY: filteredOffers.filter(
// //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "GROCERY"
// //     ).length,
// //     PHARMACY: filteredOffers.filter(
// //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "PHARMACY"
// //     ).length,
// //     PARCEL: filteredOffers.filter(
// //       (o) => getOfferCategoryKey(o.serviceType, o.notes) === "PARCEL"
// //     ).length,
// //   };

// //   const ratingLabel = stats.rating > 0 ? stats.rating.toFixed(1) : "—";
// //   const pendingCount = categoryFilteredOffers.length;
// //   const isOnline = dutyStatus === "ONLINE";

// //   return (
// //     <CaptainShell
// //       service="ride"
// //       activeNav="home"
// //       title="Ride Dashboard"
// //       subtitle={isOnline ? t("dutyOnlineDesc") : t("dutyOfflineDesc")}
// //     >
// //       <GuidedTour />

// //       <main className="mx-auto w-full min-w-0 max-w-[1580px] space-y-6 overflow-x-clip px-3 pb-8 sm:space-y-8 sm:px-5 lg:px-7">

// //         {/* WELCOME HERO */}
// //         <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 shadow-[0_10px_30px_rgba(20,43,73,0.13)] sm:rounded-[26px] sm:p-7 lg:p-9">
// //           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

// //           <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
// //             <div className="max-w-2xl">
// //               <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
// //                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //                 <span className="text-[10px] font-black tracking-[0.18em] text-orange-100">
// //                   JUONE CAPTAIN
// //                 </span>
// //               </div>

// //               <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
// //                 Welcome back, Captain!
// //               </h2>

// //               <p className="mt-2 max-w-lg text-sm leading-6 text-blue-100/80 sm:text-base">
// //                 Your day, your rides, your earnings. Everything you need to
// //                 manage your work is right here.
// //               </p>

// //               <div className="mt-5 flex flex-wrap gap-2">
// //                 <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
// //                   🚗 Passenger rides
// //                 </span>
// //                 <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
// //                   🛍️ Deliveries
// //                 </span>
// //                 <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
// //                   📦 Parcel services
// //                 </span>
// //               </div>
// //             </div>

// //             <div
// //               className={`flex w-fit shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm ${
// //                 isOnline
// //                   ? "border-emerald-200 bg-white text-emerald-700"
// //                   : "border-white/15 bg-white/10 text-white"
// //               }`}
// //             >
// //               <span className="relative flex h-3 w-3">
// //                 {isOnline && (
// //                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
// //                 )}
// //                 <span
// //                   className={`relative inline-flex h-3 w-3 rounded-full ${
// //                     isOnline ? "bg-emerald-500" : "bg-gray-400"
// //                   }`}
// //                 />
// //               </span>

// //               <div>
// //                 <p className="text-sm font-extrabold">
// //                   {isOnline ? "You're Online" : "You're Offline"}
// //                 </p>
// //                 <p className="mt-0.5 text-[11px] font-medium opacity-75">
// //                   {isOnline
// //                     ? "Ready to receive offers"
// //                     : "Not receiving offers"}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         {/* INCOMING OFFER POPUP */}
// //         {isOnline && (
// //           <FloatingIncomingOrderCard offers={categoryFilteredOffers} />
// //         )}

// //         {/* LIVE LOCATION MAP */}
// //         <section className={`${cardClass} overflow-hidden`}>
// //           <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
// //             <div className="flex min-w-0 items-center gap-3">
// //               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-xl">
// //                 📍
// //               </div>

// //               <div className="min-w-0">
// //                 <h2 className="text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl">
// //                   Your Live Location
// //                 </h2>
// //                 <p className="mt-1 truncate text-sm text-[#888078]">
// //                   {stats.workZoneName || "Your current service area"}
// //                 </p>
// //               </div>
// //             </div>

// //             <span className="inline-flex items-center gap-2 rounded-full border border-[#F5DDC9] bg-[#FFF5EC] px-3 py-2 text-xs font-bold text-[#C66A19]">
// //               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //               Live Map
// //             </span>
// //           </div>

// //           <div className="relative border-t border-[#F0E5DC]">
// //             <CaptainLiveMap
// //               isOnline={isOnline}
// //               className="h-[300px] w-full sm:h-[360px] lg:h-[420px]"
// //             />

// //             <div className="absolute left-3 top-3 z-10 max-w-[calc(100%-24px)] rounded-xl border border-white/80 bg-white/95 px-3 py-2.5 text-xs font-bold text-[#34302C] shadow-lg backdrop-blur-sm sm:left-4 sm:top-4 sm:text-sm">
// //               🏍️ Unified Bike: Ride · Food · Grocery · Parcel
// //             </div>
// //           </div>
// //         </section>

// //         {/* PERFORMANCE STATISTICS */}
// //         <section>
// //           <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
// //             <SectionHeading
// //               title="Your Performance"
// //               subtitle="Your activity summary at a glance"
// //             />
// //             <span className="hidden text-xs font-semibold text-[#A29A93] sm:block">
// //               Overall summary
// //             </span>
// //           </div>

// //           <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
// //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2E7] text-xl sm:h-12 sm:w-12">
// //                 🚗
// //               </div>
// //               <p className="text-xl font-black tracking-tight text-[#142B49] sm:text-2xl lg:text-3xl">
// //                 {stats.completedTrips}
// //               </p>
// //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// //                 {t("ridesCompleted")}
// //               </p>
// //             </div>

// //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF8E8] text-xl sm:h-12 sm:w-12">
// //                 ⭐
// //               </div>
// //               <p className="text-xl font-black tracking-tight text-[#142B49] sm:text-2xl lg:text-3xl">
// //                 {ratingLabel}
// //               </p>
// //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// //                 {t("rating")}
// //               </p>
// //             </div>

// //             <div className={`${cardClass} p-3.5 sm:p-5`}>
// //               <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF9F1] text-xl sm:h-12 sm:w-12">
// //                 💰
// //               </div>
// //               <p className="break-words text-base font-black tracking-tight text-[#18834B] sm:text-xl lg:text-2xl">
// //                 {formatPaise(stats.earningsPaise)}
// //               </p>
// //               <p className="mt-1.5 text-[11px] font-semibold leading-4 text-[#888078] sm:text-sm">
// //                 {t("todayEarnings")}
// //               </p>
// //             </div>
// //           </div>
// //         </section>

// //         {/* ORDER CATEGORIES */}
// //         <section className={`${cardClass} p-4 sm:p-5`}>
// //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// //             <SectionHeading
// //               title="Order Categories"
// //               subtitle="Choose the type of offers you want to view"
// //             />

// //             <span className="rounded-full bg-[#FFF2E7] px-3.5 py-2 text-xs font-extrabold text-[#C66A19]">
// //               {pendingCount} available
// //             </span>
// //           </div>

// //           <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
// //             {CATEGORY_TABS.map((tab) => {
// //               const isActive = selectedCategory === tab.key;
// //               const count = categoryCounts[tab.key];

// //               return (
// //                 <button
// //                   key={tab.key}
// //                   type="button"
// //                   onClick={() => setSelectedCategory(tab.key)}
// //                   aria-pressed={isActive}
// //                   className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
// //                     isActive
// //                       ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.22)]"
// //                       : "border-[#F0E5DC] bg-white text-[#716A64] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
// //                   }`}
// //                 >
// //                   <span>{tab.icon}</span>
// //                   <span>{tab.label}</span>

// //                   {count > 0 && (
// //                     <span
// //                       className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
// //                         isActive
// //                           ? "bg-white text-[#C66A19]"
// //                           : "bg-[#FFF0E4] text-[#C66A19]"
// //                       }`}
// //                     >
// //                       {count}
// //                     </span>
// //                   )}
// //                 </button>
// //               );
// //             })}
// //           </div>
// //         </section>

// //         {/* ACTIVE SERVICE CHANNELS */}
// //         <section className={`${cardClass} p-4 sm:p-5`}>
// //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// //             <SectionHeading
// //               title="Active Service Channels"
// //               subtitle="Your currently enabled services"
// //             />

// //             <Link
// //               href="/captain/ride/profile/services"
// //               className="rounded-xl px-2 py-2 text-sm font-extrabold text-[#C66A19] transition hover:bg-[#FFF2E7] hover:text-[#D96510]"
// //             >
// //               Manage Services →
// //             </Link>
// //           </div>

// //           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// //             {servicesForVehicle(vehicleClass)
// //               .map((key) => ({
// //                 key,
// //                 label:
// //                   key === "JURIDE"
// //                     ? "JuRide"
// //                     : key === "JUCART"
// //                       ? "JuCart"
// //                       : "JuParcel",
// //                 icon:
// //                   key === "JURIDE"
// //                     ? "🚗"
// //                     : key === "JUCART"
// //                       ? "🛍️"
// //                       : "📦",
// //                 enabled: activePreferences[key] === true,
// //               }))
// //               .map((service) => (
// //                 <div
// //                   key={service.key}
// //                   className={`flex items-center justify-between rounded-2xl border p-4 ${
// //                     service.enabled
// //                       ? "border-emerald-200 bg-[#F1FAF4]"
// //                       : "border-[#EEE9E4] bg-[#FAF9F7]"
// //                   }`}
// //                 >
// //                   <div className="flex items-center gap-3">
// //                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
// //                       {service.icon}
// //                     </span>
// //                     <span className="text-sm font-extrabold text-[#34302C]">
// //                       {service.label}
// //                     </span>
// //                   </div>

// //                   <span
// //                     className={`rounded-full px-3 py-1 text-[11px] font-black ${
// //                       service.enabled
// //                         ? "bg-emerald-100 text-emerald-700"
// //                         : "bg-[#ECE9E5] text-[#77716B]"
// //                     }`}
// //                   >
// //                     {service.enabled ? "ON" : "OFF"}
// //                   </span>
// //                 </div>
// //               ))}
// //           </div>
// //         </section>

// //         {/* WORK PREFERENCES */}
// //         <section>
// //           <div className="mb-4">
// //             <SectionHeading
// //               title="Your Work Preferences"
// //               subtitle="Manage the locations where you prefer to work"
// //             />
// //           </div>

// //           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //             <Link href="/captain/ride/work-zone" className={quickLinkClass}>
// //               <QuickLinkIcon>📍</QuickLinkIcon>

// //               <div className="min-w-0 flex-1">
// //                 <p className="text-base font-extrabold text-[#142B49]">
// //                   {t("workZone")}
// //                 </p>
// //                 <p className="mt-1 truncate text-sm text-[#888078]">
// //                   {stats.workZoneName}
// //                 </p>
// //               </div>

// //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// //                 →
// //               </span>
// //             </Link>

// //             <Link href="/captain/ride/super-areas" className={quickLinkClass}>
// //               <QuickLinkIcon>⚡</QuickLinkIcon>

// //               <div className="min-w-0 flex-1">
// //                 <p className="text-base font-extrabold text-[#142B49]">
// //                   {t("superAreas")}
// //                 </p>
// //                 <p className="mt-1 text-sm font-semibold text-[#C66A19]">
// //                   +₹25 Bonus
// //                 </p>
// //               </div>

// //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// //                 →
// //               </span>
// //             </Link>
// //           </div>
// //         </section>

// //         {/* QUICK ACTIONS */}
// //         <section>
// //           <div className="mb-4">
// //             <SectionHeading
// //               title="Quick Actions"
// //               subtitle="Quickly access your bookings and active trips"
// //             />
// //           </div>

// //           <div className="space-y-3">
// //             {stats.currentOrderId && (
// //               <Link
// //                 href="/captain/ride/active"
// //                 className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F3C49F] bg-gradient-to-r from-[#FFF1E5] to-[#FFFAF5] p-4 shadow-sm transition hover:border-[#F47B20] hover:shadow-md sm:p-5"
// //               >
// //                 <div className="flex min-w-0 items-center gap-3">
// //                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-sm">
// //                     🛵
// //                   </div>

// //                   <div className="min-w-0">
// //                     <span className="inline-flex rounded-full bg-[#F47B20] px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
// //                       Trip In Progress
// //                     </span>
// //                     <p className="mt-2 text-sm font-extrabold text-[#142B49] sm:text-base">
// //                       Active booking assigned
// //                     </p>
// //                     <p className="mt-1 text-xs text-[#81766D] sm:text-sm">
// //                       Continue customer navigation
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <span className="shrink-0 text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// //                   →
// //                 </span>
// //               </Link>
// //             )}

// //             <Link href="/captain/ride/incoming" className={quickLinkClass}>
// //               <QuickLinkIcon>📋</QuickLinkIcon>

// //               <div className="min-w-0 flex-1">
// //                 <p className="text-base font-extrabold text-[#142B49]">
// //                   {t("newBookings")}
// //                 </p>
// //                 <p className="mt-1 text-sm text-[#888078]">
// //                   {pendingCount > 0
// //                     ? `${pendingCount} incoming offer${pendingCount > 1 ? "s" : ""} (Active Channels)`
// //                     : "Incoming customer orders"}
// //                 </p>
// //               </div>

// //               {pendingCount > 0 && (
// //                 <span className="rounded-full bg-[#F47B20] px-3 py-1.5 text-xs font-black text-white">
// //                   {pendingCount}
// //                 </span>
// //               )}

// //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// //                 →
// //               </span>
// //             </Link>

// //             <Link href="/captain/ride/active" className={quickLinkClass}>
// //               <QuickLinkIcon>🛵</QuickLinkIcon>

// //               <div className="min-w-0 flex-1">
// //                 <p className="text-base font-extrabold text-[#142B49]">
// //                   {t("activeJob")}
// //                 </p>
// //                 <p className="mt-1 text-sm text-[#888078]">
// //                   View live trip route and drop navigation
// //                 </p>
// //               </div>

// //               <span className="text-xl font-bold text-[#C66A19] transition-transform group-hover:translate-x-1">
// //                 →
// //               </span>
// //             </Link>
// //           </div>
// //         </section>
// //       </main>
// //     </CaptainShell>
// //   );
// // }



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
// import {
//   getCaptainAuthStoreState,
//   subscribeToCaptainAuthStore,
// } from "@/store/captainAuthStore";
// import { formatPaise } from "@/utils/currency";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import CaptainLiveMap from "@/components/map/CaptainLiveMap";
// import useDutyStatus from "@/hooks/useDutyStatus";
// import { useLanguage } from "@/i18n/LanguageContext";
// import { GuidedTour } from "@/components/dashboard/GuidedTour";

// import {
//   FloatingIncomingOrderCard,
//   type IncomingOffer,
//   type OrderCategoryFilter,
//   getOfferCategoryKey,
// } from "@/components/captain/FloatingIncomingOrderCard";

// import {
//   servicesForVehicle,
//   type VehicleClass,
// } from "@/lib/service-vehicle-map";

// interface CaptainStats {
//   completedTrips: number;
//   rating: number;
//   earningsPaise: number;
//   currentOrderId?: string;
//   vehicleType?: string;
//   workZoneName?: string;
// }

// const CATEGORY_TABS: {
//   key: OrderCategoryFilter;
//   label: string;
//   icon: string;
// }[] = [
//   { key: "ALL", label: "All", icon: "⚡" },
//   { key: "RIDES", label: "Rides", icon: "🚗" },
//   { key: "FOOD", label: "Food", icon: "🍔" },
//   { key: "GROCERY", label: "Grocery", icon: "🛒" },
//   { key: "PHARMACY", label: "Pharmacy", icon: "💊" },
//   { key: "PARCEL", label: "Parcel", icon: "📦" },
// ];

// const cardClass =
//   "rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_3px_14px_rgba(35,35,35,0.045)]";

// export default function RideDashboardPage() {
//   const { t } = useLanguage();

//   const [captainId, setCaptainId] = useState<string | null>(null);

//   const [stats, setStats] = useState<CaptainStats>({
//     completedTrips: 0,
//     rating: 0,
//     earningsPaise: 0,
//     workZoneName: "Your live area",
//   });

//   const [vehicleClass, setVehicleClass] =
//     useState<VehicleClass>("BIKE");

//   const [activePreferences, setActivePreferences] = useState<
//     Record<string, boolean>
//   >({});

//   const [incomingOffers, setIncomingOffers] = useState<IncomingOffer[]>([]);

//   const [selectedCategory, setSelectedCategory] =
//     useState<OrderCategoryFilter>("ALL");

//   const { dutyStatus } = useDutyStatus();

//   // Get the signed-in captain
//   useEffect(() => {
//     const unsub = subscribeToCaptainAuthStore((s) => {
//       setCaptainId(s.user?.captainId ?? null);
//     });

//     setCaptainId(
//       getCaptainAuthStoreState().user?.captainId ?? null
//     );

//     return unsub;
//   }, []);

//   // Listen to captain details and incoming offers
//   useEffect(() => {
//     if (!captainId) return;

//     const unsubCap = onSnapshot(
//       doc(db, "captains", captainId),
//       (snap) => {
//         const d = snap.data() || {};

//         setStats({
//           completedTrips: Number(
//             d.completedTrips ??
//               d.totalTrips ??
//               d.tripCount ??
//               0
//           ),

//           rating: Number(
//             d.rating ?? d.averageRating ?? 0
//           ),

//           earningsPaise: Number(
//             d.totalEarningsPaise ??
//               d.captainWalletBalancePaise ??
//               d.earningsPaise ??
//               0
//           ),

//           currentOrderId: d.currentOrderId || undefined,

//           vehicleType:
//             d.vehicleDetails?.vehicleType ||
//             d.allowedVehicles?.[0] ||
//             "BIKE",

//           workZoneName:
//             d.workZoneName ||
//             d.workZone ||
//             "Your live area",
//         });

//         const vehicle = (
//           d.vehicleClass || "BIKE"
//         ) as VehicleClass;

//         const allowed = servicesForVehicle(vehicle);

//         const approved = Array.isArray(d.approvedServices)
//           ? d.approvedServices
//           : [];

//         const enabled = Array.isArray(d.enabledServices)
//           ? d.enabledServices
//           : [];

//         const chosen = approved.length ? approved : enabled;

//         const saved = (
//           d.activeServicePreferences ?? {}
//         ) as Record<string, boolean>;

//         const next: Record<string, boolean> = {};

//         for (const service of allowed) {
//           next[service] =
//             chosen.includes(service) &&
//             saved[service] !== false;
//         }

//         setVehicleClass(vehicle);
//         setActivePreferences(next);
//       }
//     );

//     const offersQ = query(
//       collection(db, "offers"),
//       where("captainId", "==", captainId),
//       where("status", "==", "OFFERED"),
//       limit(10)
//     );

//     const unsubOffers = onSnapshot(offersQ, (snap) => {
//       const list = snap.docs.map(
//         (d) =>
//           ({
//             offerId: d.id,
//             ...d.data(),
//           }) as IncomingOffer
//       );

//       setIncomingOffers(list);
//     });

//     return () => {
//       unsubCap();
//       unsubOffers();
//     };
//   }, [captainId]);

//   // Filter offers according to enabled services
//   const filteredOffers = incomingOffers.filter((offer) => {
//     const type = (
//       offer.serviceType || "JURIDE"
//     ).toUpperCase();

//     if (
//       type.includes("FOOD") ||
//       type.includes("GROCERY") ||
//       type.includes("PHARMACY") ||
//       type === "JUCART"
//     ) {
//       return activePreferences["JUCART"] === true;
//     }

//     if (
//       type === "JUPARCEL" ||
//       type.includes("PARCEL")
//     ) {
//       return activePreferences["JUPARCEL"] === true;
//     }

//     if (
//       type === "JULOGISTICS" ||
//       type.includes("LOGISTICS")
//     ) {
//       return activePreferences["JULOGISTICS"] === true;
//     }

//     if (
//       type === "JUPACKERS" ||
//       type.includes("PACKER")
//     ) {
//       return activePreferences["JUPACKERS"] === true;
//     }

//     if (
//       type === "JURENTALS" ||
//       type.includes("RENTAL")
//     ) {
//       return activePreferences["JURENTALS"] === true;
//     }

//     return activePreferences["JURIDE"] === true;
//   });

//   // Filter by selected order category
//   const categoryFilteredOffers = filteredOffers.filter(
//     (offer) => {
//       if (selectedCategory === "ALL") return true;

//       const category = getOfferCategoryKey(
//         offer.serviceType,
//         offer.notes
//       );

//       return category === selectedCategory;
//     }
//   );

//   // Category counts
//   const categoryCounts: Record<OrderCategoryFilter, number> = {
//     ALL: filteredOffers.length,

//     RIDES: filteredOffers.filter(
//       (offer) =>
//         getOfferCategoryKey(
//           offer.serviceType,
//           offer.notes
//         ) === "RIDES"
//     ).length,

//     FOOD: filteredOffers.filter(
//       (offer) =>
//         getOfferCategoryKey(
//           offer.serviceType,
//           offer.notes
//         ) === "FOOD"
//     ).length,

//     GROCERY: filteredOffers.filter(
//       (offer) =>
//         getOfferCategoryKey(
//           offer.serviceType,
//           offer.notes
//         ) === "GROCERY"
//     ).length,

//     PHARMACY: filteredOffers.filter(
//       (offer) =>
//         getOfferCategoryKey(
//           offer.serviceType,
//           offer.notes
//         ) === "PHARMACY"
//     ).length,

//     PARCEL: filteredOffers.filter(
//       (offer) =>
//         getOfferCategoryKey(
//           offer.serviceType,
//           offer.notes
//         ) === "PARCEL"
//     ).length,
//   };

//   const ratingLabel =
//     stats.rating > 0
//       ? stats.rating.toFixed(1)
//       : "—";

//   const pendingCount = categoryFilteredOffers.length;

//   const isOnline = dutyStatus === "ONLINE";

//   return (
//     <CaptainShell
//       service="ride"
//       activeNav="home"
//       title="Home"
//     >
//       <GuidedTour />

//       <main className="w-full min-w-0 space-y-5 overflow-x-hidden px-3 pb-24 pt-4 sm:space-y-6 sm:px-5 lg:space-y-7 lg:px-8 xl:px-10">

//         {/* Welcome */}
//         <section className="rounded-2xl border border-[#F0E5DC] bg-white px-4 py-4 sm:px-5 sm:py-5">
//           <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#E87519] sm:text-xs">
//             JU CAPTAIN
//           </p>

//           <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl lg:text-2xl">
//             Welcome back, Captain!
//           </h2>

//           <p className="mt-1.5 text-xs leading-5 text-[#777777] sm:text-sm">
//             Your activity and service area at a glance.
//           </p>
//         </section>

//         {/* Performance summary */}
//         <section className="grid grid-cols-3 gap-2.5 sm:gap-4">
//           <div className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
//             <div className="text-xl sm:text-2xl">
//               🛵
//             </div>

//             <p className="mt-2 text-lg font-extrabold text-[#142B49] sm:text-2xl">
//               {stats.completedTrips}
//             </p>

//             <p className="mt-1 text-[10px] font-semibold text-[#777777] sm:text-sm">
//               Completed
//             </p>
//           </div>

//           <div className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
//             <div className="text-xl sm:text-2xl">
//               ⭐
//             </div>

//             <p className="mt-2 text-lg font-extrabold text-[#142B49] sm:text-2xl">
//               {ratingLabel}
//             </p>

//             <p className="mt-1 text-[10px] font-semibold text-[#777777] sm:text-sm">
//               Rating
//             </p>
//           </div>

//           <div className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
//             <div className="text-xl sm:text-2xl">
//               ₹
//             </div>

//             <p className="mt-2 break-words text-base font-extrabold text-[#18834B] sm:text-xl lg:text-2xl">
//               {formatPaise(stats.earningsPaise)}
//             </p>

//             <p className="mt-1 text-[10px] font-semibold text-[#777777] sm:text-sm">
//               Earnings
//             </p>
//           </div>
//         </section>

//         {/* Large map */}
//         <section className={`${cardClass} overflow-hidden`}>
//           <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
//             <div>
//               <h2 className="text-sm font-bold text-[#142B49] sm:text-base lg:text-lg">
//                 Your Location
//               </h2>

//               <p className="mt-1 text-xs text-[#777777] sm:text-sm">
//                 {stats.workZoneName || "Your service area"}
//               </p>
//             </div>

//             <span
//               className={`rounded-full px-3 py-1.5 text-[10px] font-bold sm:text-xs ${
//                 isOnline
//                   ? "bg-[#E9F8EE] text-[#18834B]"
//                   : "bg-[#FFF1E6] text-[#C66A19]"
//               }`}
//             >
//               {isOnline ? "Live Map" : "Map Preview"}
//             </span>
//           </div>

//           <div className="border-t border-[#F0E5DC]">
//             <CaptainLiveMap
//               isOnline={isOnline}
//               className="h-[390px] w-full sm:h-[470px] lg:h-[540px] xl:h-[580px]"
//             />
//           </div>
//         </section>

//         {/* Quick actions */}
//         <section>
//           <h2 className="mb-3 text-sm font-bold text-[#142B49] sm:text-base lg:text-lg">
//             Quick Actions
//           </h2>

//           <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-5">
//             <Link
//               href="/captain/ride/incoming"
//               className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
//             >
//               <span className="text-2xl">🛵</span>
//               <span className="text-xs font-bold text-[#142B49] sm:text-sm">
//                 Incoming Orders
//               </span>
//             </Link>

//             <Link
//               href="/captain/ride/active"
//               className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
//             >
//               <span className="text-2xl">🧭</span>
//               <span className="text-xs font-bold text-[#142B49] sm:text-sm">
//                 Active Trip
//               </span>
//             </Link>

//             <Link
//               href="/captain/ride/profile/services"
//               className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
//             >
//               <span className="text-2xl">⚙️</span>
//               <span className="text-xs font-bold text-[#142B49] sm:text-sm">
//                 Manage Services
//               </span>
//             </Link>

//             <Link
//               href="/captain/ride/work-zone"
//               className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
//             >
//               <span className="text-2xl">📍</span>
//               <span className="text-xs font-bold text-[#142B49] sm:text-sm">
//                 Work Zone
//               </span>
//             </Link>
//           </div>
//         </section>

//         {/* Incoming orders */}
//         <section className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
//           <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//             <div>
//               <h2 className="text-sm font-bold text-[#142B49] sm:text-base lg:text-lg">
//                 Incoming Orders
//               </h2>

//               <p className="mt-1 text-xs text-[#777777]">
//                 Available offers for your enabled services
//               </p>
//             </div>

//             <Link
//               href="/captain/ride/incoming"
//               className="text-xs font-bold text-[#D96510] sm:text-sm"
//             >
//               View All →
//             </Link>
//           </div>

//           {/* Category filters: two columns on mobile, wrapping row on desktop */}
//           <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
//             {CATEGORY_TABS.map((tab) => {
//               const active =
//                 selectedCategory === tab.key;

//               const count =
//                 categoryCounts[tab.key];

//               return (
//                 <button
//                   key={tab.key}
//                   type="button"
//                   onClick={() =>
//                     setSelectedCategory(tab.key)
//                   }
//                   aria-pressed={active}
//                   className={`flex w-full items-center justify-center gap-1.5 rounded-full border px-2 py-2.5 text-[11px] font-medium leading-tight transition sm:w-auto sm:px-4 sm:py-2 sm:text-xs ${
//   active
//     ? "border-[#F47B20] bg-[#F47B20] text-white"
//     : "border-[#F0E5DC] bg-white text-[#625B55] hover:border-[#F47B20]"
// }`}
//                 >
//                   <span>{tab.icon}</span>
//                   {tab.label}
//                   <span>({count})</span>
//                 </button>
//               );
//             })}
//           </div>

//           {isOnline ? (
//             <div className="mt-2">
//               <FloatingIncomingOrderCard
//                 offers={categoryFilteredOffers}
//               />
//             </div>
//           ) : (
//             <div className="mt-2 rounded-xl bg-[#FFFAF6] px-4 py-5 text-center">
//               <p className="text-sm font-semibold text-[#142B49]">
//                 You are currently offline
//               </p>

//               <p className="mt-1 text-xs text-[#777777]">
//                 Go online when you are ready to receive orders.
//               </p>
//             </div>
//           )}
//         </section>

//         {/* Active services */}
//         <section className={`${cardClass} p-4 sm:p-5`}>
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//             <div>
//               <h2 className="text-sm font-bold text-[#142B49] sm:text-base">
//                 Active Services
//               </h2>

//               <p className="mt-1 text-xs text-[#777777]">
//                 Your enabled service channels
//               </p>
//             </div>

//             <Link
//               href="/captain/ride/profile/services"
//               className="text-xs font-bold text-[#D96510] sm:text-sm"
//             >
//               Manage Services →
//             </Link>
//           </div>

//           <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
//             {servicesForVehicle(vehicleClass).map((key) => {
//               const label =
//                 key === "JURIDE"
//                   ? "JuRide"
//                   : key === "JUCART"
//                     ? "JuCart"
//                     : key === "JUPARCEL"
//                       ? "JuParcel"
//                       : key;

//               const enabled =
//                 activePreferences[key] === true;

//               return (
//                 <div
//                   key={key}
//                   className="flex items-center justify-between rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-3"
//                 >
//                   <span className="text-sm font-semibold text-[#142B49]">
//                     {label}
//                   </span>

//                   <span
//                     className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
//                       enabled
//                         ? "bg-[#E9F8EE] text-[#18834B]"
//                         : "bg-[#F1EFEC] text-[#777777]"
//                     }`}
//                   >
//                     {enabled ? "ON" : "OFF"}
//                   </span>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* Work preferences */}
//         <section>
//           <h2 className="mb-3 text-sm font-bold text-[#142B49] sm:text-base">
//             Work Preferences
//           </h2>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <Link
//               href="/captain/ride/work-zone"
//               className="flex items-center justify-between rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition hover:border-[#F47B20]"
//             >
//               <div>
//                 <p className="text-sm font-bold text-[#142B49]">
//                   📍 {t("workZone")}
//                 </p>

//                 <p className="mt-1 text-xs text-[#777777]">
//                   {stats.workZoneName}
//                 </p>
//               </div>

//               <span className="text-xl text-[#F47B20]">
//                 ›
//               </span>
//             </Link>

//             <Link
//               href="/captain/ride/super-areas"
//               className="flex items-center justify-between rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition hover:border-[#F47B20]"
//             >
//               <div>
//                 <p className="text-sm font-bold text-[#142B49]">
//                   ⚡ {t("superAreas")}
//                 </p>

//                 <p className="mt-1 text-xs text-[#777777]">
//                   Manage preferred areas
//                 </p>
//               </div>

//               <span className="text-xl text-[#F47B20]">
//                 ›
//               </span>
//             </Link>
//           </div>
//         </section>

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
import {
  getCaptainAuthStoreState,
  subscribeToCaptainAuthStore,
} from "@/store/captainAuthStore";
import { formatPaise } from "@/utils/currency";
import { CaptainShell } from "@/components/captain/CaptainShell";
import CaptainLiveMap from "@/components/map/CaptainLiveMap";
import useDutyStatus from "@/hooks/useDutyStatus";
import { useLanguage } from "@/i18n/LanguageContext";
import { GuidedTour } from "@/components/dashboard/GuidedTour";

import {
  FloatingIncomingOrderCard,
  type IncomingOffer,
  type OrderCategoryFilter,
  getOfferCategoryKey,
} from "@/components/captain/FloatingIncomingOrderCard";

import {
  servicesForVehicle,
  type VehicleClass,
} from "@/lib/service-vehicle-map";

interface CaptainStats {
  completedTrips: number;
  rating: number;
  earningsPaise: number;
  currentOrderId?: string;
  vehicleType?: string;
  workZoneName?: string;
}

const CATEGORY_TABS: {
  key: OrderCategoryFilter;
  labelKey:
    | "categoryAll"
    | "categoryRides"
    | "categoryFood"
    | "categoryGrocery"
    | "categoryPharmacy"
    | "categoryParcel";
  icon: string;
}[] = [
  { key: "ALL", labelKey: "categoryAll", icon: "⚡" },
  { key: "RIDES", labelKey: "categoryRides", icon: "🚗" },
  { key: "FOOD", labelKey: "categoryFood", icon: "🍔" },
  { key: "GROCERY", labelKey: "categoryGrocery", icon: "🛒" },
  { key: "PHARMACY", labelKey: "categoryPharmacy", icon: "💊" },
  { key: "PARCEL", labelKey: "categoryParcel", icon: "📦" },
];

const cardClass =
  "rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_3px_14px_rgba(35,35,35,0.045)]";

export default function RideDashboardPage() {
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);

  const [stats, setStats] = useState<CaptainStats>({
    completedTrips: 0,
    rating: 0,
    earningsPaise: 0,
    workZoneName: "Your live area",
  });

  const [vehicleClass, setVehicleClass] =
    useState<VehicleClass>("BIKE");

  const [activePreferences, setActivePreferences] = useState<
    Record<string, boolean>
  >({});

  const [incomingOffers, setIncomingOffers] = useState<IncomingOffer[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState<OrderCategoryFilter>("ALL");

  const { dutyStatus } = useDutyStatus();

  // Get the signed-in captain
  useEffect(() => {
    const unsub = subscribeToCaptainAuthStore((s) => {
      setCaptainId(s.user?.captainId ?? null);
    });

    setCaptainId(
      getCaptainAuthStoreState().user?.captainId ?? null
    );

    return unsub;
  }, []);

  // Listen to captain details and incoming offers
  useEffect(() => {
    if (!captainId) return;

    const unsubCap = onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        const d = snap.data() || {};

        setStats({
          completedTrips: Number(
            d.completedTrips ??
              d.totalTrips ??
              d.tripCount ??
              0
          ),

          rating: Number(
            d.rating ?? d.averageRating ?? 0
          ),

          earningsPaise: Number(
            d.totalEarningsPaise ??
              d.captainWalletBalancePaise ??
              d.earningsPaise ??
              0
          ),

          currentOrderId: d.currentOrderId || undefined,

          vehicleType:
            d.vehicleDetails?.vehicleType ||
            d.allowedVehicles?.[0] ||
            "BIKE",

          workZoneName:
            d.workZoneName ||
            d.workZone ||
            "Your live area",
        });

        const vehicle = (
          d.vehicleClass || "BIKE"
        ) as VehicleClass;

        const allowed = servicesForVehicle(vehicle);

        const approved = Array.isArray(d.approvedServices)
          ? d.approvedServices
          : [];

        const enabled = Array.isArray(d.enabledServices)
          ? d.enabledServices
          : [];

        const chosen = approved.length ? approved : enabled;

        const saved = (
          d.activeServicePreferences ?? {}
        ) as Record<string, boolean>;

        const next: Record<string, boolean> = {};

        for (const service of allowed) {
          next[service] =
            chosen.includes(service) &&
            saved[service] !== false;
        }

        setVehicleClass(vehicle);
        setActivePreferences(next);
      }
    );

    const offersQ = query(
      collection(db, "offers"),
      where("captainId", "==", captainId),
      where("status", "==", "OFFERED"),
      limit(10)
    );

    const unsubOffers = onSnapshot(offersQ, (snap) => {
      const list = snap.docs.map(
        (d) =>
          ({
            offerId: d.id,
            ...d.data(),
          }) as IncomingOffer
      );

      setIncomingOffers(list);
    });

    return () => {
      unsubCap();
      unsubOffers();
    };
  }, [captainId]);

  // Filter offers according to enabled services
  const filteredOffers = incomingOffers.filter((offer) => {
    const type = (
      offer.serviceType || "JURIDE"
    ).toUpperCase();

    if (
      type.includes("FOOD") ||
      type.includes("GROCERY") ||
      type.includes("PHARMACY") ||
      type === "JUCART"
    ) {
      return activePreferences["JUCART"] === true;
    }

    if (
      type === "JUPARCEL" ||
      type.includes("PARCEL")
    ) {
      return activePreferences["JUPARCEL"] === true;
    }

    if (
      type === "JULOGISTICS" ||
      type.includes("LOGISTICS")
    ) {
      return activePreferences["JULOGISTICS"] === true;
    }

    if (
      type === "JUPACKERS" ||
      type.includes("PACKER")
    ) {
      return activePreferences["JUPACKERS"] === true;
    }

    if (
      type === "JURENTALS" ||
      type.includes("RENTAL")
    ) {
      return activePreferences["JURENTALS"] === true;
    }

    return activePreferences["JURIDE"] === true;
  });

  // Filter by selected order category
  const categoryFilteredOffers = filteredOffers.filter(
    (offer) => {
      if (selectedCategory === "ALL") return true;

      const category = getOfferCategoryKey(
        offer.serviceType,
        offer.notes
      );

      return category === selectedCategory;
    }
  );

  // Category counts
  const categoryCounts: Record<OrderCategoryFilter, number> = {
    ALL: filteredOffers.length,

    RIDES: filteredOffers.filter(
      (offer) =>
        getOfferCategoryKey(
          offer.serviceType,
          offer.notes
        ) === "RIDES"
    ).length,

    FOOD: filteredOffers.filter(
      (offer) =>
        getOfferCategoryKey(
          offer.serviceType,
          offer.notes
        ) === "FOOD"
    ).length,

    GROCERY: filteredOffers.filter(
      (offer) =>
        getOfferCategoryKey(
          offer.serviceType,
          offer.notes
        ) === "GROCERY"
    ).length,

    PHARMACY: filteredOffers.filter(
      (offer) =>
        getOfferCategoryKey(
          offer.serviceType,
          offer.notes
        ) === "PHARMACY"
    ).length,

    PARCEL: filteredOffers.filter(
      (offer) =>
        getOfferCategoryKey(
          offer.serviceType,
          offer.notes
        ) === "PARCEL"
    ).length,
  };

  const ratingLabel =
    stats.rating > 0
      ? stats.rating.toFixed(1)
      : "—";

  const pendingCount = categoryFilteredOffers.length;

  const isOnline = dutyStatus === "ONLINE";

  return (
    <CaptainShell
      service="ride"
      activeNav="home"
      title={t("navHome")}
    >
      <GuidedTour />

      <main className="w-full min-w-0 space-y-5 overflow-x-hidden px-3 pb-24 pt-4 sm:space-y-6 sm:px-5 lg:space-y-7 lg:px-8 xl:px-10">

        {/* Welcome */}
        <section className="rounded-2xl border border-[#F0E5DC] bg-white px-4 py-4 sm:px-5 sm:py-5">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#E87519] sm:text-xs">
            JU CAPTAIN
          </p>

          <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl lg:text-2xl">
            {t("welcomeBackCaptain")}
          </h2>

          <p className="mt-1.5 text-xs leading-5 text-[#777777] sm:text-sm">
            {t("activityServiceAreaDesc")}
          </p>
        </section>

        {/* Performance summary */}
        <section className="grid grid-cols-3 gap-2.5 sm:gap-4">
          <div className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
            <div className="text-xl sm:text-2xl">
              🛵
            </div>

            <p className="mt-2 text-lg font-extrabold text-[#142B49] sm:text-2xl">
              {stats.completedTrips}
            </p>

            <p className="mt-1 text-[10px] font-semibold text-[#777777] sm:text-sm">
              {t("completed")}
            </p>
          </div>

          <div className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
            <div className="text-xl sm:text-2xl">
              ⭐
            </div>

            <p className="mt-2 text-lg font-extrabold text-[#142B49] sm:text-2xl">
              {ratingLabel}
            </p>

            <p className="mt-1 text-[10px] font-semibold text-[#777777] sm:text-sm">
              {t("rating")}
            </p>
          </div>

          <div className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
            <div className="text-xl sm:text-2xl">
              ₹
            </div>

            <p className="mt-2 break-words text-base font-extrabold text-[#18834B] sm:text-xl lg:text-2xl">
              {formatPaise(stats.earningsPaise)}
            </p>

            <p className="mt-1 text-[10px] font-semibold text-[#777777] sm:text-sm">
              {t("earnings")}
            </p>
          </div>
        </section>

        {/* Large map */}
        <section className={`${cardClass} overflow-hidden`}>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
            <div>
              <h2 className="text-sm font-bold text-[#142B49] sm:text-base lg:text-lg">
                {t("yourLocation")}
              </h2>

              <p className="mt-1 text-xs text-[#777777] sm:text-sm">
                {stats.workZoneName || "Your service area"}
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1.5 text-[10px] font-bold sm:text-xs ${
                isOnline
                  ? "bg-[#E9F8EE] text-[#18834B]"
                  : "bg-[#FFF1E6] text-[#C66A19]"
              }`}
            >
              {isOnline ? t("liveMap") : t("mapPreview")}
            </span>
          </div>

          <div className="border-t border-[#F0E5DC]">
            <CaptainLiveMap
              isOnline={isOnline}
              className="h-[390px] w-full sm:h-[470px] lg:h-[540px] xl:h-[580px]"
            />
          </div>
        </section>

        {/* Quick actions */}
        <section>
          <h2 className="mb-3 text-sm font-bold text-[#142B49] sm:text-base lg:text-lg">
            {t("quickActions")}
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-5">
            <Link
              href="/captain/ride/incoming"
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
            >
              <span className="text-2xl">🛵</span>
              <span className="text-xs font-bold text-[#142B49] sm:text-sm">
                {t("incomingOrders")}
              </span>
            </Link>

            <Link
              href="/captain/ride/active"
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
            >
              <span className="text-2xl">🧭</span>
              <span className="text-xs font-bold text-[#142B49] sm:text-sm">
                {t("activeTrip")}
              </span>
            </Link>

            <Link
              href="/captain/ride/profile/services"
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
            >
              <span className="text-2xl">⚙️</span>
              <span className="text-xs font-bold text-[#142B49] sm:text-sm">
                {t("manageServices")}
              </span>
            </Link>

            <Link
              href="/captain/ride/work-zone"
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm transition hover:border-[#F47B20] sm:flex-col sm:justify-center sm:py-5"
            >
              <span className="text-2xl">📍</span>
              <span className="text-xs font-bold text-[#142B49] sm:text-sm">
                {t("workZone")}
              </span>
            </Link>
          </div>
        </section>

        {/* Incoming orders */}
        <section className={`${cardClass} p-3 sm:p-4 lg:p-5`}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#142B49] sm:text-base lg:text-lg">
                {t("incomingOrders")}
              </h2>

              <p className="mt-1 text-xs text-[#777777]">
                {t("availableOffersEnabledServices")}
              </p>
            </div>

            <Link
              href="/captain/ride/incoming"
              className="text-xs font-bold text-[#D96510] sm:text-sm"
            >
              {t("viewAll")} →
            </Link>
          </div>

          {/* Category filters */}
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            {CATEGORY_TABS.map((tab) => {
              const active =
                selectedCategory === tab.key;

              const count =
                categoryCounts[tab.key];

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(tab.key)
                  }
                  aria-pressed={active}
                  className={`flex w-full items-center justify-center gap-1.5 rounded-full border px-2 py-2.5 text-[11px] font-medium leading-tight transition sm:w-auto sm:px-4 sm:py-2 sm:text-xs ${
                    active
                      ? "border-[#F47B20] bg-[#F47B20] text-white"
                      : "border-[#F0E5DC] bg-white text-[#625B55] hover:border-[#F47B20]"
                  }`}
                >
                  <span>{tab.icon}</span>
                  {t(tab.labelKey)}
                  <span>({count})</span>
                </button>
              );
            })}
          </div>

          {isOnline ? (
            <div className="mt-2">
              <FloatingIncomingOrderCard
                offers={categoryFilteredOffers}
              />
            </div>
          ) : (
            <div className="mt-2 rounded-xl bg-[#FFFAF6] px-4 py-5 text-center">
              <p className="text-sm font-semibold text-[#142B49]">
                {t("youAreCurrentlyOffline")}
              </p>

              <p className="mt-1 text-xs text-[#777777]">
                {t("goOnlineWhenReady")}
              </p>
            </div>
          )}
        </section>

        {/* Active services */}
        <section className={`${cardClass} p-4 sm:p-5`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#142B49] sm:text-base">
                {t("activeServices")}
              </h2>

              <p className="mt-1 text-xs text-[#777777]">
                {t("enabledServiceChannels")}
              </p>
            </div>

            <Link
              href="/captain/ride/profile/services"
              className="text-xs font-bold text-[#D96510] sm:text-sm"
            >
              {t("manageServices")} →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            {servicesForVehicle(vehicleClass).map((key) => {
              const label =
                key === "JURIDE"
                  ? "JuRide"
                  : key === "JUCART"
                    ? "JuCart"
                    : key === "JUPARCEL"
                      ? "JuParcel"
                      : key;

              const enabled =
                activePreferences[key] === true;

              return (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-3"
                >
                  <span className="text-sm font-semibold text-[#142B49]">
                    {label}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      enabled
                        ? "bg-[#E9F8EE] text-[#18834B]"
                        : "bg-[#F1EFEC] text-[#777777]"
                    }`}
                  >
                    {enabled ? t("serviceOn") : t("serviceOff")}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Work preferences */}
        <section>
          <h2 className="mb-3 text-sm font-bold text-[#142B49] sm:text-base">
            {t("workPreferences")}
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/captain/ride/work-zone"
              className="flex items-center justify-between rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition hover:border-[#F47B20]"
            >
              <div>
                <p className="text-sm font-bold text-[#142B49]">
                  📍 {t("workZone")}
                </p>

                <p className="mt-1 text-xs text-[#777777]">
                  {stats.workZoneName}
                </p>
              </div>

              <span className="text-xl text-[#F47B20]">
                ›
              </span>
            </Link>

            <Link
              href="/captain/ride/super-areas"
              className="flex items-center justify-between rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition hover:border-[#F47B20]"
            >
              <div>
                <p className="text-sm font-bold text-[#142B49]">
                  ⚡ {t("superAreas")}
                </p>

                <p className="mt-1 text-xs text-[#777777]">
                  {t("managePreferredAreas")}
                </p>
              </div>

              <span className="text-xl text-[#F47B20]">
                ›
              </span>
            </Link>
          </div>
        </section>

      </main>
    </CaptainShell>
  );
}
