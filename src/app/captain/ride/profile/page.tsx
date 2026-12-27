
// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";
// // import { doc, onSnapshot } from "firebase/firestore";
// // import { signOut } from "firebase/auth";

// // import { auth, db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import { useLanguage } from "@/i18n/LanguageContext";

// // type CaptainDoc = {
// //   fullName?: string;
// //   name?: string;
// //   email?: string;
// //   phone?: string;
// //   phoneNumber?: string;
// //   captainId?: string;
// //   verificationStatus?: string;
// //   onlineStatus?: string;
// //   availabilityStatus?: string;
// // };

// // export default function RideProfilePage() {
// //   const router = useRouter();
// //   const { t } = useLanguage();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [ready, setReady] = useState(false);
// //   const [captain, setCaptain] = useState<CaptainDoc | null>(null);
// //   const [error, setError] = useState("");
// //   const [loggingOut, setLoggingOut] = useState(false);

// //   const LINKS = [
// //     {
// //       title: t("personalInfo"),
// //       href: "/captain/ride/profile/personal",
// //       icon: "👤",
// //       desc: t("personalInfoDesc"),
// //       category: "PROFILE",
// //     },
// //     {
// //       title: t("documentsSubmitted"),
// //       href: "/captain/ride/profile/documents",
// //       icon: "📄",
// //       desc: t("documentsDesc"),
// //       category: "PROFILE",
// //     },
// //     {
// //       title: t("vehicleDetails"),
// //       href: "/captain/ride/profile/vehicle",
// //       icon: "🚗",
// //       desc: t("vehicleDetailsDesc"),
// //       category: "PROFILE",
// //     },
// //     {
// //       title: "Switch Working Service",
// //       href: "/select-service",
// //       icon: "⇄",
// //       desc: "Change active service (Ride, Cart, Rentals, Packers)",
// //       category: "SERVICES",
// //     },
// //     {
// //       title: "Selected Services",
// //       href: "/captain/ride/profile/services",
// //       icon: "⚡",
// //       desc: "Authorized services (Ride, Cart, Parcel)",
// //       category: "SERVICES",
// //     },
// //     {
// //       title: "Bank Details",
// //       href: "/captain/ride/profile/bank",
// //       icon: "🏦",
// //       desc: "Account details for weekly earnings and payout",
// //       category: "SERVICES",
// //     },
// //     {
// //       title: "Referral Program",
// //       href: "/captain/ride/profile/referral",
// //       icon: "🎁",
// //       desc: "Refer other captains and earn up to ₹4,000",
// //       category: "MORE",
// //     },
// //     {
// //       title: "Subscription Plans",
// //       href: "/captain/ride/profile/subscription",
// //       icon: "👑",
// //       desc: "Daily, weekly and monthly commission waivers",
// //       category: "MORE",
// //     },
// //     {
// //       title: "Earnings & Settlements",
// //       href: "/captain/ride/earnings",
// //       icon: "💰",
// //       desc: "Weekly statement, commission breakdown and dues",
// //       category: "MORE",
// //     },
// //     {
// //       title: "Work Zone",
// //       href: "/captain/ride/work-zone",
// //       icon: "🗺️",
// //       desc: "Set operating city zone and dispatch radius",
// //       category: "MORE",
// //     },
// //     {
// //       title: "Language / భాష / भाषा",
// //       href: "/language?returnTo=/captain/ride/profile",
// //       icon: "🌐",
// //       desc: "Change application language",
// //       category: "MORE",
// //     },
// //     {
// //       title: t("support"),
// //       href: "/support?returnTo=/captain/ride/profile",
// //       icon: "💬",
// //       desc: "Help and issues",
// //       category: "MORE",
// //     },
// //   ];

// //   useEffect(() => {
// //     return subscribeCaptainId((id) => {
// //       setCaptainId(id);
// //       setReady(true);
// //     });
// //   }, []);

// //   useEffect(() => {
// //     if (!captainId) return;

// //     return onSnapshot(
// //       doc(db, "captains", captainId),
// //       (snap) => {
// //         if (!snap.exists()) {
// //           setCaptain(null);
// //           setError("Captain profile not found.");
// //           return;
// //         }

// //         setCaptain(snap.data() as CaptainDoc);
// //         setError("");
// //       },
// //       (e) => setError(e.message)
// //     );
// //   }, [captainId]);

// //   if (!ready) {
// //     return (
// //       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 text-gray-500">
// //         <div className="flex flex-col items-center gap-3">
// //           <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F0E5DC] border-t-[#F47B20]" />
// //           <p className="text-sm font-semibold">{t("loading")}</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (!captainId) {
// //     return (
// //       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 text-gray-500">
// //         Please log in
// //       </div>
// //     );
// //   }

// //   const name = captain?.fullName || captain?.name || "Captain";
// //   const initials = name.charAt(0).toUpperCase();

// //   const profileLinks = LINKS.filter(
// //     (item) => item.category === "PROFILE"
// //   );

// //   const serviceLinks = LINKS.filter(
// //     (item) => item.category === "SERVICES"
// //   );

// //   const moreLinks = LINKS.filter(
// //     (item) => item.category === "MORE"
// //   );

// //   const statusBadge = (
// //     label: string,
// //     value: string,
// //     color: string
// //   ) => (
// //     <div className={`rounded-xl border p-4 ${color}`}>
// //       <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-70">
// //         {label}
// //       </p>
// //       <p className="mt-2 break-words text-sm font-extrabold">
// //         {value}
// //       </p>
// //     </div>
// //   );

// //   const renderLinks = (items: typeof LINKS) => (
// //     <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
// //       {items.map((item) => (
// //         <Link
// //           key={item.href}
// //           href={item.href}
// //           className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-[0_3px_12px_rgba(60,35,15,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-[0_8px_22px_rgba(244,123,32,0.10)] sm:p-5"
// //         >
// //           <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-2xl transition group-hover:bg-[#FFE5D0] sm:h-14 sm:w-14">
// //             {item.icon}
// //           </span>

// //           <span className="min-w-0 flex-1">
// //             <span className="block break-words text-sm font-extrabold text-[#142B49] sm:text-base">
// //               {item.title}
// //             </span>
// //             <span className="mt-1 block text-xs leading-5 text-[#888078] sm:text-sm">
// //               {item.desc}
// //             </span>
// //           </span>

// //           <span className="shrink-0 text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
// //             →
// //           </span>
// //         </Link>
// //       ))}
// //     </div>
// //   );

// //   return (
// //     <CaptainShell
// //       service="ride"
// //       activeNav="profile"
// //       title={t("profileTitle")}
// //       subtitle={captainId}
// //       showDutyToggle={false}
// //       onBack={() => router.push("/captain/ride")}
// //     >
// //       <main className="mx-auto w-full min-w-0 max-w-[1580px] space-y-6 overflow-x-clip px-3 pb-32 pt-4 sm:space-y-8 sm:px-5 sm:pt-5 lg:px-7">

// //         {/* PROFILE HERO */}
// //         <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 shadow-[0_10px_30px_rgba(20,43,73,0.15)] sm:rounded-[26px] sm:p-7 lg:p-9">
// //           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

// //           <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
// //             <div className="min-w-0">
// //               <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
// //                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //                 <span className="text-[10px] font-black tracking-[0.18em] text-orange-100">
// //                   JUONE CAPTAIN ACCOUNT
// //                 </span>
// //               </div>

// //               <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
// //                 My Profile
// //               </h1>

// //               <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100/80 sm:text-base">
// //                 Manage your personal information, working services and account settings.
// //               </p>

// //               <div className="mt-5 flex flex-wrap items-center gap-3">
// //                 <span className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white">
// //                   Captain ID: {captainId}
// //                 </span>
// //                 <span className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-100">
// //                   ● Captain Account
// //                 </span>
// //               </div>
// //             </div>

// //             <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-white/20 bg-white/10 text-4xl font-black text-white shadow-lg sm:h-24 sm:w-24 sm:self-center">
// //               {initials}
// //             </div>
// //           </div>
// //         </section>

// //         {/* CAPTAIN INFORMATION */}
// //         <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_5px_25px_rgba(60,35,15,0.045)] sm:rounded-[26px]">
// //           <div className="flex flex-col gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
// //             <div>
// //               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
// //                 ACCOUNT INFORMATION
// //               </p>
// //               <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
// //                 Captain Details
// //               </h2>
// //             </div>

// //             <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700">
// //               ● Captain Account
// //             </span>
// //           </div>

// //           <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
// //             <div className="flex min-w-0 items-center gap-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
// //               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
// //                 ✉️
// //               </div>
// //               <div className="min-w-0">
// //                 <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999087]">
// //                   Email Address
// //                 </p>
// //                 <p className="mt-1 break-all text-sm font-bold text-[#142B49]">
// //                   {captain?.email || "—"}
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="flex min-w-0 items-center gap-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
// //               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
// //                 📱
// //               </div>
// //               <div className="min-w-0">
// //                 <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999087]">
// //                   Phone Number
// //                 </p>
// //                 <p className="mt-1 break-words text-sm font-bold text-[#142B49]">
// //                   {captain?.phoneNumber || captain?.phone || "—"}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* ACCOUNT STATUS */}
// //           <div className="border-t border-[#F0E5DC] px-4 py-5 sm:px-6 sm:py-6">
// //             <div className="mb-4">
// //               <h3 className="font-extrabold text-[#142B49]">
// //                 Account Status
// //               </h3>
// //               <p className="mt-1 text-xs text-[#888078]">
// //                 Your current verification and availability information.
// //               </p>
// //             </div>

// //             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// //               {statusBadge(
// //                 "Verification",
// //                 captain?.verificationStatus || "—",
// //                 "border-blue-100 bg-blue-50 text-blue-800"
// //               )}

// //               {statusBadge(
// //                 "Online Status",
// //                 captain?.onlineStatus || "OFFLINE",
// //                 "border-orange-100 bg-orange-50 text-[#C66A1C]"
// //               )}

// //               {statusBadge(
// //                 "Availability",
// //                 captain?.availabilityStatus || "—",
// //                 "border-slate-200 bg-slate-50 text-slate-700"
// //               )}
// //             </div>
// //           </div>
// //         </section>

// //         {/* ERROR MESSAGE */}
// //         {error && (
// //           <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
// //             <span>⚠️</span>
// //             <p className="min-w-0 break-words">{error}</p>
// //           </div>
// //         )}

// //         {/* PROFILE DETAILS */}
// //         <section className="w-full space-y-4">
// //           <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
// //             <div>
// //               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
// //                 PERSONAL ACCOUNT
// //               </p>
// //               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
// //                 Profile Details
// //               </h2>
// //               <p className="mt-1 text-sm text-[#888078]">
// //                 View and manage your personal and vehicle information.
// //               </p>
// //             </div>
// //             <span className="text-xs font-semibold text-[#A49A91]">
// //               {profileLinks.length} options
// //             </span>
// //           </div>

// //           {renderLinks(profileLinks)}
// //         </section>

// //         {/* SERVICES AND PAYMENTS */}
// //         <section className="w-full space-y-4">
// //           <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
// //             <div>
// //               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
// //                 SERVICE MANAGEMENT
// //               </p>
// //               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
// //                 Services & Payments
// //               </h2>
// //               <p className="mt-1 text-sm text-[#888078]">
// //                 Manage working services, authorized services and bank information.
// //               </p>
// //             </div>
// //             <span className="text-xs font-semibold text-[#A49A91]">
// //               {serviceLinks.length} options
// //             </span>
// //           </div>

// //           {renderLinks(serviceLinks)}
// //         </section>

// //         {/* ADDITIONAL SETTINGS */}
// //         <section className="w-full space-y-4">
// //           <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
// //             <div>
// //               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
// //                 MORE OPTIONS
// //               </p>
// //               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
// //                 Additional Settings
// //               </h2>
// //               <p className="mt-1 text-sm text-[#888078]">
// //                 Access referrals, subscriptions, earnings and support.
// //               </p>
// //             </div>
// //             <span className="text-xs font-semibold text-[#A49A91]">
// //               {moreLinks.length} options
// //             </span>
// //           </div>

// //           {renderLinks(moreLinks)}
// //         </section>

// //         {/* LOGOUT */}
// //         <section className="w-full overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm sm:rounded-3xl">
// //           <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
// //             <div className="flex min-w-0 items-center gap-4">
// //               <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl">
// //                 🚪
// //               </span>

// //               <div className="min-w-0">
// //                 <h3 className="font-extrabold text-[#142B49]">
// //                   Sign out of your account
// //                 </h3>
// //                 <p className="mt-1 text-xs leading-5 text-[#888078] sm:text-sm">
// //                   You will need to log in again to access your captain dashboard.
// //                 </p>
// //               </div>
// //             </div>

// //             <button
// //               type="button"
// //               disabled={loggingOut}
// //               onClick={async () => {
// //                 setLoggingOut(true);

// //                 try {
// //                   await signOut(auth);
// //                   router.replace("/login");
// //                 } catch (e) {
// //                   setError(
// //                     e instanceof Error
// //                       ? e.message
// //                       : "Unable to sign out."
// //                   );
// //                   setLoggingOut(false);
// //                 }
// //               }}
// //               className="w-full shrink-0 rounded-xl border border-red-200 bg-red-50 px-7 py-3.5 text-sm font-extrabold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
// //             >
// //               {loggingOut ? "Signing out..." : t("logout")}
// //             </button>
// //           </div>
// //         </section>

// //       </main>
// //     </CaptainShell>
// //   );
// // }










// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { doc, onSnapshot } from "firebase/firestore";
// import { signOut } from "firebase/auth";

// import { auth, db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import { useLanguage } from "@/i18n/LanguageContext";

// type CaptainDoc = {
//   fullName?: string;
//   name?: string;
//   email?: string;
//   phone?: string;
//   phoneNumber?: string;
//   captainId?: string;
//   verificationStatus?: string;
//   onlineStatus?: string;
//   availabilityStatus?: string;
// };

// export default function RideProfilePage() {
//   const router = useRouter();
//   const { t } = useLanguage();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [ready, setReady] = useState(false);
//   const [captain, setCaptain] = useState<CaptainDoc | null>(null);
//   const [error, setError] = useState("");
//   const [loggingOut, setLoggingOut] = useState(false);

//   const LINKS = [
//     {
//       title: t("personalInfo"),
//       href: "/captain/ride/profile/personal",
//       icon: "👤",
//       desc: t("personalInfoDesc"),
//       category: "PROFILE",
//     },
//     {
//       title: t("documentsSubmitted"),
//       href: "/captain/ride/profile/documents",
//       icon: "📄",
//       desc: t("documentsDesc"),
//       category: "PROFILE",
//     },
//     {
//       title: t("vehicleDetails"),
//       href: "/captain/ride/profile/vehicle",
//       icon: "🚗",
//       desc: t("vehicleDetailsDesc"),
//       category: "PROFILE",
//     },
//     {
//       title: "Switch Working Service",
//       href: "/select-service",
//       icon: "⇄",
//       desc: "Change active service (Ride, Cart, Rentals, Packers)",
//       category: "SERVICES",
//     },
//     {
//       title: "Selected Services",
//       href: "/captain/ride/profile/services",
//       icon: "⚡",
//       desc: "Authorized services (Ride, Cart, Parcel)",
//       category: "SERVICES",
//     },
//     {
//       title: "Bank Details",
//       href: "/captain/ride/profile/bank",
//       icon: "🏦",
//       desc: "Account details for weekly earnings and payout",
//       category: "SERVICES",
//     },
//     {
//       title: "Referral Program",
//       href: "/captain/ride/profile/referral",
//       icon: "🎁",
//       desc: "Refer other captains and earn up to ₹4,000",
//       category: "MORE",
//     },
//     {
//       title: "Subscription Plans",
//       href: "/captain/ride/profile/subscription",
//       icon: "👑",
//       desc: "Daily, weekly and monthly commission waivers",
//       category: "MORE",
//     },
//     {
//       title: "Earnings & Settlements",
//       href: "/captain/ride/earnings",
//       icon: "💰",
//       desc: "Weekly statement, commission breakdown and dues",
//       category: "MORE",
//     },
//     {
//       title: "Work Zone",
//       href: "/captain/ride/work-zone",
//       icon: "🗺️",
//       desc: "Set operating city zone and dispatch radius",
//       category: "MORE",
//     },
//     {
//       title: "Language / భాష / भाषा",
//       href: "/language?returnTo=/captain/ride/profile",
//       icon: "🌐",
//       desc: "Change application language",
//       category: "MORE",
//     },
//     {
//       title: t("support"),
//       href: "/support?returnTo=/captain/ride/profile",
//       icon: "💬",
//       desc: "Help and issues",
//       category: "MORE",
//     },
//   ];

//   useEffect(() => {
//     return subscribeCaptainId((id) => {
//       setCaptainId(id);
//       setReady(true);
//     });
//   }, []);

//   useEffect(() => {
//     if (!captainId) return;

//     return onSnapshot(
//       doc(db, "captains", captainId),
//       (snap) => {
//         if (!snap.exists()) {
//           setCaptain(null);
//           setError("Captain profile not found.");
//           return;
//         }

//         setCaptain(snap.data() as CaptainDoc);
//         setError("");
//       },
//       (e) => setError(e.message)
//     );
//   }, [captainId]);

//   if (!ready) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 text-gray-500">
//         <div className="flex flex-col items-center gap-3">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F0E5DC] border-t-[#F47B20]" />
//           <p className="text-sm font-semibold">{t("loading")}</p>
//         </div>
//       </div>
//     );
//   }

//   if (!captainId) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 text-gray-500">
//         Please log in
//       </div>
//     );
//   }

//   const name = captain?.fullName || captain?.name || "Captain";
//   const initials = name.charAt(0).toUpperCase();

//   const profileLinks = LINKS.filter(
//     (item) => item.category === "PROFILE"
//   );

//   const serviceLinks = LINKS.filter(
//     (item) => item.category === "SERVICES"
//   );

//   const moreLinks = LINKS.filter(
//     (item) => item.category === "MORE"
//   );

//   const statusBadge = (
//     label: string,
//     value: string,
//     color: string
//   ) => (
//     <div className={`rounded-xl border p-4 ${color}`}>
//       <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-70">
//         {label}
//       </p>

//       <p className="mt-2 break-words text-sm font-extrabold">
//         {value}
//       </p>
//     </div>
//   );

//   const renderLinks = (items: typeof LINKS) => (
//     <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
//       {items.map((item) => (
//         <Link
//           key={item.href}
//           href={item.href}
//           className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-[0_3px_12px_rgba(60,35,15,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-[0_8px_22px_rgba(244,123,32,0.10)] sm:p-5"
//         >
//           <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-2xl transition group-hover:bg-[#FFE5D0] sm:h-14 sm:w-14">
//             {item.icon}
//           </span>

//           <span className="min-w-0 flex-1">
//             <span className="block break-words text-sm font-extrabold text-[#142B49] sm:text-base">
//               {item.title}
//             </span>

//             <span className="mt-1 block text-xs leading-5 text-[#888078] sm:text-sm">
//               {item.desc}
//             </span>
//           </span>

//           <span className="shrink-0 text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
//             →
//           </span>
//         </Link>
//       ))}
//     </div>
//   );

//   return (
//     <CaptainShell
//       service="ride"
//       activeNav="profile"
//       title={t("profileTitle")}
//       subtitle={captainId}
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/ride")}
//     >
//       <main className="mx-auto w-full min-w-0 max-w-[1580px] space-y-6 overflow-x-clip px-3 pb-32 pt-4 sm:space-y-8 sm:px-5 sm:pt-5 lg:px-7">

//         {/* PROFILE HERO */}
//         <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-2.5 shadow-[0_8px_22px_rgba(20,43,73,0.12)] sm:rounded-[26px] sm:p-6 lg:p-5">
//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

//           <div className="flex items-start justify-between gap-3 sm:items-center sm:gap-6">
//             <div className="min-w-0 flex-1">
//               <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 sm:gap-2 sm:px-3 sm:py-1.5">
//                 <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20] sm:h-2 sm:w-2" />

//                 <span className="text-[8px] font-black tracking-[0.14em] text-orange-100 sm:text-[10px] sm:tracking-[0.18em]">
//                   JUONE CAPTAIN ACCOUNT
//                 </span>
//               </div>

//               <h1 className="mt-2 text-base font-black tracking-tight text-white sm:mt-4 sm:text-2xl lg:text-2xl">
//                 My Profile
//               </h1>

//               <p className="mt-1 max-w-2xl text-[10px] leading-[15px] text-blue-100/80 sm:mt-2 sm:text-base sm:leading-6">
//                 Manage your personal information, working services and account settings.
//               </p>

//               <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-3">
//                 <span className="max-w-full break-all rounded-lg bg-white/10 px-2.5 py-1.5 text-[9px] font-semibold leading-4 text-white sm:px-3 sm:py-2 sm:text-xs">
//                   Captain ID: {captainId}
//                 </span>

//                 <span className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 px-2.5 py-1.5 text-[9px] font-bold text-emerald-100 sm:px-3 sm:py-2 sm:text-xs">
//                   ● Captain Account
//                 </span>
//               </div>
//             </div>

//             <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-lg font-black text-white shadow-lg sm:h-20 sm:w-20 sm:rounded-2xl sm:text-3xl">
//               {initials}
//             </div>
//           </div>
//         </section>

//         {/* CAPTAIN INFORMATION */}
//         <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_5px_25px_rgba(60,35,15,0.045)] sm:rounded-[26px]">
//           <div className="flex flex-col gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
//             <div>
//               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
//                 ACCOUNT INFORMATION
//               </p>

//               <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
//                 Captain Details
//               </h2>
//             </div>

//             <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700">
//               ● Captain Account
//             </span>
//           </div>

//           <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
//             <div className="flex min-w-0 items-center gap-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                 ✉️
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999087]">
//                   Email Address
//                 </p>

//                 <p className="mt-1 break-all text-sm font-bold text-[#142B49]">
//                   {captain?.email || "—"}
//                 </p>
//               </div>
//             </div>

//             <div className="flex min-w-0 items-center gap-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                 📱
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999087]">
//                   Phone Number
//                 </p>

//                 <p className="mt-1 break-words text-sm font-bold text-[#142B49]">
//                   {captain?.phoneNumber || captain?.phone || "—"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* ACCOUNT STATUS */}
//           <div className="border-t border-[#F0E5DC] px-4 py-5 sm:px-6 sm:py-6">
//             <div className="mb-4">
//               <h3 className="font-extrabold text-[#142B49]">
//                 Account Status
//               </h3>

//               <p className="mt-1 text-xs text-[#888078]">
//                 Your current verification and availability information.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//               {statusBadge(
//                 "Verification",
//                 captain?.verificationStatus || "—",
//                 "border-blue-100 bg-blue-50 text-blue-800"
//               )}

//               {statusBadge(
//                 "Online Status",
//                 captain?.onlineStatus || "OFFLINE",
//                 "border-orange-100 bg-orange-50 text-[#C66A1C]"
//               )}

//               {statusBadge(
//                 "Availability",
//                 captain?.availabilityStatus || "—",
//                 "border-slate-200 bg-slate-50 text-slate-700"
//               )}
//             </div>
//           </div>
//         </section>

//         {/* ERROR MESSAGE */}
//         {error && (
//           <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//             <span>⚠️</span>
//             <p className="min-w-0 break-words">{error}</p>
//           </div>
//         )}

//         {/* PROFILE DETAILS */}
//         <section className="w-full space-y-4">
//           <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
//                 PERSONAL ACCOUNT
//               </p>

//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Profile Details
//               </h2>

//               <p className="mt-1 text-sm text-[#888078]">
//                 View and manage your personal and vehicle information.
//               </p>
//             </div>

//             <span className="text-xs font-semibold text-[#A49A91]">
//               {profileLinks.length} options
//             </span>
//           </div>

//           {renderLinks(profileLinks)}
//         </section>

//         {/* SERVICES AND PAYMENTS */}
//         <section className="w-full space-y-4">
//           <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
//                 SERVICE MANAGEMENT
//               </p>

//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Services & Payments
//               </h2>

//               <p className="mt-1 text-sm text-[#888078]">
//                 Manage working services, authorized services and bank information.
//               </p>
//             </div>

//             <span className="text-xs font-semibold text-[#A49A91]">
//               {serviceLinks.length} options
//             </span>
//           </div>

//           {renderLinks(serviceLinks)}
//         </section>

//         {/* ADDITIONAL SETTINGS */}
//         <section className="w-full space-y-4">
//           <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
//                 MORE OPTIONS
//               </p>

//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Additional Settings
//               </h2>

//               <p className="mt-1 text-sm text-[#888078]">
//                 Access referrals, subscriptions, earnings and support.
//               </p>
//             </div>

//             <span className="text-xs font-semibold text-[#A49A91]">
//               {moreLinks.length} options
//             </span>
//           </div>

//           {renderLinks(moreLinks)}
//         </section>

//         {/* LOGOUT */}
//         <section className="w-full overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm sm:rounded-3xl">
//           <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
//             <div className="flex min-w-0 items-center gap-4">
//               <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl">
//                 🚪
//               </span>

//               <div className="min-w-0">
//                 <h3 className="font-extrabold text-[#142B49]">
//                   Sign out of your account
//                 </h3>

//                 <p className="mt-1 text-xs leading-5 text-[#888078] sm:text-sm">
//                   You will need to log in again to access your captain dashboard.
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               disabled={loggingOut}
//               onClick={async () => {
//                 setLoggingOut(true);

//                 try {
//                   await signOut(auth);
//                   router.replace("/login");
//                 } catch (e) {
//                   setError(
//                     e instanceof Error
//                       ? e.message
//                       : "Unable to sign out."
//                   );
//                   setLoggingOut(false);
//                 }
//               }}
//               className="w-full shrink-0 rounded-xl border border-red-200 bg-red-50 px-7 py-3.5 text-sm font-extrabold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//             >
//               {loggingOut ? "Signing out..." : t("logout")}
//             </button>
//           </div>
//         </section>

//       </main>
//     </CaptainShell>
//   );
// }






























"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { signOut } from "firebase/auth";

import { auth, db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import { useLanguage } from "@/i18n/LanguageContext";

type CaptainDoc = {
  fullName?: string;
  name?: string;
  email?: string;
  phone?: string;
  phoneNumber?: string;
  captainId?: string;
  verificationStatus?: string;
  onlineStatus?: string;
  availabilityStatus?: string;
};

export default function RideProfilePage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [captain, setCaptain] = useState<CaptainDoc | null>(null);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const LINKS = [
    {
      title: t("personalInfo"),
      href: "/captain/ride/profile/personal",
      icon: "👤",
      desc: t("personalInfoDesc"),
      category: "PROFILE",
    },
    {
      title: t("documentsSubmitted"),
      href: "/captain/ride/profile/documents",
      icon: "📄",
      desc: t("documentsDesc"),
      category: "PROFILE",
    },
    {
      title: t("vehicleDetails"),
      href: "/captain/ride/profile/vehicle",
      icon: "🚗",
      desc: t("vehicleDetailsDesc"),
      category: "PROFILE",
    },
    {
      title: t("rideProfileSwitchService" as any),
      href: "/select-service",
      icon: "⇄",
      desc: t("rideProfileSwitchServiceDesc" as any),
      category: "SERVICES",
    },
    {
      title: t("rideProfileSelectedServices" as any),
      href: "/captain/ride/profile/services",
      icon: "⚡",
      desc: t("rideProfileSelectedServicesDesc" as any),
      category: "SERVICES",
    },
    {
      title: t("rideProfileBankDetails" as any),
      href: "/captain/ride/profile/bank",
      icon: "🏦",
      desc: t("rideProfileBankDetailsDesc" as any),
      category: "SERVICES",
    },
    {
      title: t("rideProfileReferralProgram" as any),
      href: "/captain/ride/profile/referral",
      icon: "🎁",
      desc: t("rideProfileReferralDesc" as any),
      category: "MORE",
    },
    {
      title: t("rideProfileSubscriptionPlans" as any),
      href: "/captain/ride/profile/subscription",
      icon: "👑",
      desc: t("rideProfileSubscriptionDesc" as any),
      category: "MORE",
    },
    {
      title: t("rideProfileEarningsSettlements" as any),
      href: "/captain/ride/earnings",
      icon: "💰",
      desc: t("rideProfileEarningsDesc" as any),
      category: "MORE",
    },
    {
      title: t("rideProfileWorkZone" as any),
      href: "/captain/ride/work-zone",
      icon: "🗺️",
      desc: t("rideProfileWorkZoneDesc" as any),
      category: "MORE",
    },
    {
      title: t("rideProfileLanguage" as any),
      href: "/language?returnTo=/captain/ride/profile",
      icon: "🌐",
      desc: t("rideProfileLanguageDesc" as any),
      category: "MORE",
    },
    {
      title: t("support"),
      href: "/support?returnTo=/captain/ride/profile",
      icon: "💬",
      desc: t("rideProfileSupportDesc" as any),
      category: "MORE",
    },
  ];

  useEffect(() => {
    return subscribeCaptainId((id) => {
      setCaptainId(id);
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!captainId) return;

    return onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        if (!snap.exists()) {
          setCaptain(null);
          setError(t("rideProfileNotFound" as any));
          return;
        }

        setCaptain(snap.data() as CaptainDoc);
        setError("");
      },
      (e) => setError(e.message)
    );
  }, [captainId, t]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 text-gray-500">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F0E5DC] border-t-[#F47B20]" />
          <p className="text-sm font-semibold">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (!captainId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 text-gray-500">
        {t("rideProfilePleaseLogin" as any)}
      </div>
    );
  }

  const name = captain?.fullName || captain?.name || t("rideProfileCaptain" as any);
  const initials = name.charAt(0).toUpperCase();

  const profileLinks = LINKS.filter(
    (item) => item.category === "PROFILE"
  );

  const serviceLinks = LINKS.filter(
    (item) => item.category === "SERVICES"
  );

  const moreLinks = LINKS.filter(
    (item) => item.category === "MORE"
  );

  const statusBadge = (
    label: string,
    value: string,
    color: string
  ) => (
    <div className={`rounded-xl border p-4 ${color}`}>
      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-70">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-extrabold">
        {value}
      </p>
    </div>
  );

  const renderLinks = (items: typeof LINKS) => (
    <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-[0_3px_12px_rgba(60,35,15,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-[0_8px_22px_rgba(244,123,32,0.10)] sm:p-5"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-2xl transition group-hover:bg-[#FFE5D0] sm:h-14 sm:w-14">
            {item.icon}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block break-words text-sm font-extrabold text-[#142B49] sm:text-base">
              {item.title}
            </span>

            <span className="mt-1 block text-xs leading-5 text-[#888078] sm:text-sm">
              {item.desc}
            </span>
          </span>

          <span className="shrink-0 text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
            →
          </span>
        </Link>
      ))}
    </div>
  );

  return (
    <CaptainShell
      service="ride"
      activeNav="profile"
      title={t("profileTitle")}
      subtitle={captainId}
      showDutyToggle={false}
      onBack={() => router.push("/captain/ride")}
    >
      <main className="mx-auto w-full min-w-0 max-w-[1580px] space-y-6 overflow-x-clip px-3 pb-32 pt-4 sm:space-y-8 sm:px-5 sm:pt-5 lg:px-7">
        {/* PROFILE HERO */}
        <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-2.5 shadow-[0_8px_22px_rgba(20,43,73,0.12)] sm:rounded-[26px] sm:p-6 lg:p-5">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

          <div className="flex items-start justify-between gap-3 sm:items-center sm:gap-6">
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 sm:gap-2 sm:px-3 sm:py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20] sm:h-2 sm:w-2" />

                <span className="text-[8px] font-black tracking-[0.14em] text-orange-100 sm:text-[10px] sm:tracking-[0.18em]">
                  {t("rideProfileAccountBrand" as any)}
                </span>
              </div>

              <h1 className="mt-2 text-base font-black tracking-tight text-white sm:mt-4 sm:text-2xl lg:text-2xl">
                {t("rideProfileMyProfile" as any)}
              </h1>

              <p className="mt-1 max-w-2xl text-[10px] leading-[15px] text-blue-100/80 sm:mt-2 sm:text-base sm:leading-6">
                {t("rideProfileHeroDescription" as any)}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:mt-5 sm:gap-3">
                <span className="max-w-full break-all rounded-lg bg-white/10 px-2.5 py-1.5 text-[9px] font-semibold leading-4 text-white sm:px-3 sm:py-2 sm:text-xs">
                  {t("rideProfileCaptainId" as any)}: {captainId}
                </span>

                <span className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 px-2.5 py-1.5 text-[9px] font-bold text-emerald-100 sm:px-3 sm:py-2 sm:text-xs">
                  ● {t("rideProfileCaptainAccount" as any)}
                </span>
              </div>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-lg font-black text-white shadow-lg sm:h-20 sm:w-20 sm:rounded-2xl sm:text-3xl">
              {initials}
            </div>
          </div>
        </section>

        {/* CAPTAIN INFORMATION */}
        <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-[0_5px_25px_rgba(60,35,15,0.045)] sm:rounded-[26px]">
          <div className="flex flex-col gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
                {t("rideProfileAccountInformation" as any)}
              </p>

              <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
                {t("rideProfileCaptainDetails" as any)}
              </h2>
            </div>

            <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700">
              ● {t("rideProfileCaptainAccount" as any)}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
            <div className="flex min-w-0 items-center gap-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                ✉️
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999087]">
                  {t("rideProfileEmailAddress" as any)}
                </p>

                <p className="mt-1 break-all text-sm font-bold text-[#142B49]">
                  {captain?.email || "—"}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                📱
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999087]">
                  {t("rideProfilePhoneNumber" as any)}
                </p>

                <p className="mt-1 break-words text-sm font-bold text-[#142B49]">
                  {captain?.phoneNumber || captain?.phone || "—"}
                </p>
              </div>
            </div>
          </div>

          {/* ACCOUNT STATUS */}
          <div className="border-t border-[#F0E5DC] px-4 py-5 sm:px-6 sm:py-6">
            <div className="mb-4">
              <h3 className="font-extrabold text-[#142B49]">
                {t("rideProfileAccountStatus" as any)}
              </h3>

              <p className="mt-1 text-xs text-[#888078]">
                {t("rideProfileAccountStatusDescription" as any)}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {statusBadge(
                t("rideProfileVerification" as any),
                captain?.verificationStatus || "—",
                "border-blue-100 bg-blue-50 text-blue-800"
              )}

              {statusBadge(
                t("rideProfileOnlineStatus" as any),
                captain?.onlineStatus || "OFFLINE",
                "border-orange-100 bg-orange-50 text-[#C66A1C]"
              )}

              {statusBadge(
                t("rideProfileAvailability" as any),
                captain?.availabilityStatus || "—",
                "border-slate-200 bg-slate-50 text-slate-700"
              )}
            </div>
          </div>
        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>⚠️</span>
            <p className="min-w-0 break-words">{error}</p>
          </div>
        )}

        {/* PROFILE DETAILS */}
        <section className="w-full space-y-4">
          <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
                {t("rideProfilePersonalAccount" as any)}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("rideProfileProfileDetails" as any)}
              </h2>

              <p className="mt-1 text-sm text-[#888078]">
                {t("rideProfileDetailsDescription" as any)}
              </p>
            </div>

            <span className="text-xs font-semibold text-[#A49A91]">
              {profileLinks.length} {t("rideProfileOptions" as any)}
            </span>
          </div>

          {renderLinks(profileLinks)}
        </section>

        {/* SERVICES AND PAYMENTS */}
        <section className="w-full space-y-4">
          <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
                {t("rideProfileServiceManagement" as any)}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("rideProfileServicesPayments" as any)}
              </h2>

              <p className="mt-1 text-sm text-[#888078]">
                {t("rideProfileServicesDescription" as any)}
              </p>
            </div>

            <span className="text-xs font-semibold text-[#A49A91]">
              {serviceLinks.length} {t("rideProfileOptions" as any)}
            </span>
          </div>

          {renderLinks(serviceLinks)}
        </section>

        {/* ADDITIONAL SETTINGS */}
        <section className="w-full space-y-4">
          <div className="flex flex-col gap-1 border-b border-[#F0E5DC] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
                {t("rideProfileMoreOptions" as any)}
              </p>

              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("rideProfileAdditionalSettings" as any)}
              </h2>

              <p className="mt-1 text-sm text-[#888078]">
                {t("rideProfileAdditionalDescription" as any)}
              </p>
            </div>

            <span className="text-xs font-semibold text-[#A49A91]">
              {moreLinks.length} {t("rideProfileOptions" as any)}
            </span>
          </div>

          {renderLinks(moreLinks)}
        </section>

        {/* LOGOUT */}
        <section className="w-full overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm sm:rounded-3xl">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl">
                🚪
              </span>

              <div className="min-w-0">
                <h3 className="font-extrabold text-[#142B49]">
                  {t("rideProfileSignOut" as any)}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#888078] sm:text-sm">
                  {t("rideProfileSignOutDescription" as any)}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={loggingOut}
              onClick={async () => {
                setLoggingOut(true);

                try {
                  await signOut(auth);
                  router.replace("/login");
                } catch (e) {
                  setError(
                    e instanceof Error
                      ? e.message
                      : t("rideProfileSignOutFailed" as any)
                  );
                  setLoggingOut(false);
                }
              }}
              className="w-full shrink-0 rounded-xl border border-red-200 bg-red-50 px-7 py-3.5 text-sm font-extrabold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loggingOut
                ? t("rideProfileSigningOut" as any)
                : t("logout")}
            </button>
          </div>
        </section>
      </main>
    </CaptainShell>
  );
}
