
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { doc, onSnapshot } from "firebase/firestore";
// import { signOut } from "firebase/auth";
// import { auth, db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";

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

// const LINKS = [
//   {
//     title: "Personal Information",
//     href: "/captain/rentals/profile/personal",
//     icon: "👤",
//     desc: "Host name, contact, garage / pickup location",
//   },
//   {
//     title: "Documents Submitted",
//     href: "/captain/rentals/profile/documents",
//     icon: "📄",
//     desc: "Aadhaar, Commercial Permit, Insurance, Fitness & PUC",
//   },
//   {
//     title: "Vehicle Details & Pricing",
//     href: "/captain/rentals/profile/vehicle",
//     icon: "🚘",
//     desc: "Registered rental cars/bikes, transmission, rates",
//   },
//   {
//     title: "Selected Services",
//     href: "/captain/rentals/profile/services",
//     icon: "⚡",
//     desc: "Authorized services (Rentals With Driver & Self-Drive)",
//   },
//   {
//     title: "Bank Details",
//     href: "/captain/rentals/profile/bank",
//     icon: "🏦",
//     desc: "Account details for weekly earnings & payout",
//   },
//   {
//     title: "Referral Program",
//     href: "/captain/rentals/profile/referral",
//     icon: "🎁",
//     desc: "Refer other captains & earn up to ₹4,000",
//   },
//   {
//     title: "Subscription Plans",
//     href: "/captain/rentals/profile/subscription",
//     icon: "👑",
//     desc: "Daily, weekly & monthly commission waivers",
//   },
//   {
//     title: "Earnings & Settlements",
//     href: "/captain/rentals/earnings",
//     icon: "💰",
//     desc: "Security deposits, platform commissions & wallet",
//   },
//   {
//     title: "Work Zone",
//     href: "/captain/rentals/work-zone",
//     icon: "🗺️",
//     desc: "Operating rental pickup hubs & garage zones",
//   },
//   {
//     title: "Language / భాష / भाषा",
//     href: "/language?returnTo=/captain/rentals/profile",
//     icon: "🌐",
//     desc: "Change application language",
//   },
//   {
//     title: "Support",
//     href: "/support?returnTo=/captain/rentals/profile",
//     icon: "💬",
//     desc: "Host assistance & customer return disputes",
//   },
// ];

// export default function RentalsProfilePage() {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [ready, setReady] = useState(false);
//   const [captain, setCaptain] = useState<CaptainDoc | null>(null);
//   const [error, setError] = useState("");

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
//           setError("Rental host profile not found.");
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
//       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-gray-500">
//         Loading…
//       </div>
//     );
//   }

//   if (!captainId) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-gray-500">
//         Please log in
//       </div>
//     );
//   }

//   const name = captain?.fullName || captain?.name || "Rental Host";

//   return (
//     <CaptainShell
//       service="rentals"
//       activeNav="profile"
//       title="Profile"
//       subtitle={captainId}
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/rentals")}
//     >
//       <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 pt-5 sm:px-4 lg:px-5">

//         {/* Error message */}
//         {error && (
//           <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
//             {error}
//           </div>
//         )}

//         {/* Profile hero */}
//         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7 lg:p-8">
//           <div className="absolute bottom-0 left-0 h-1.5 w-40 rounded-r-full bg-[#F47B20]" />

//           <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
//             <div className="flex min-w-0 items-center gap-4">
//               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
//                 👤
//               </div>

//               <div className="min-w-0">
//                 <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1">
//                   <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                   <span className="text-[10px] font-bold uppercase tracking-wider text-orange-100">
//                     JU Rentals Host
//                   </span>
//                 </div>

//                 <h2 className="break-words text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
//                   {name}
//                 </h2>

//                 <p className="mt-1 text-xs text-blue-100 sm:text-sm">
//                   Host ID: {captainId}
//                 </p>
//               </div>
//             </div>

//             <div className="flex h-14 w-14 shrink-0 items-center justify-center self-end rounded-2xl border border-white/15 bg-white/10 text-2xl sm:h-16 sm:w-16 sm:self-auto">
//               🚘
//             </div>
//           </div>

//           {/* Contact information */}
//           <div className="relative mt-6 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
//             <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
//               <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
//                 ✉️
//               </span>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-200">
//                   Email Address
//                 </p>
//                 <p className="mt-1 break-all text-sm font-medium text-white">
//                   {captain?.email || "—"}
//                 </p>
//               </div>
//             </div>

//             <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
//               <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
//                 📱
//               </span>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-200">
//                   Phone Number
//                 </p>
//                 <p className="mt-1 text-sm font-medium text-white">
//                   {captain?.phoneNumber || captain?.phone || "—"}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Account status */}
//         <section className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] px-5 py-4 sm:px-6">
//             <div className="flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-xl">
//                 🛡️
//               </div>

//               <div>
//                 <h3 className="text-sm font-bold text-[#142B49]">
//                   Account Status
//                 </h3>
//                 <p className="mt-1 text-xs text-gray-500">
//                   Your current host account information
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
//             <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
//               <p className="text-[11px] font-bold uppercase tracking-wide text-blue-700">
//                 Verification
//               </p>

//               <p className="mt-2 text-sm font-bold text-blue-900">
//                 {captain?.verificationStatus || "PENDING"}
//               </p>
//             </div>

//             <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
//               <p className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
//                 Online Status
//               </p>

//               <p className="mt-2 text-sm font-bold text-gray-800">
//                 {captain?.onlineStatus || "OFFLINE"}
//               </p>
//             </div>

//             <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
//               <p className="text-[11px] font-bold uppercase tracking-wide text-[#D96510]">
//                 Availability
//               </p>

//               <p className="mt-2 text-sm font-bold text-[#9A4B13]">
//                 {captain?.availabilityStatus || "AVAILABLE"}
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Account settings */}
//         <section>
//           <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
//                 Account Settings
//               </h2>

//               <p className="mt-1 text-sm text-gray-500">
//                 Manage your rental host profile and preferences.
//               </p>
//             </div>

//             <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#D96510]">
//               {LINKS.length} options
//             </span>
//           </div>

//           <nav className="grid grid-cols-1 gap-3 md:grid-cols-2">
//             {LINKS.map((item) => (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md active:scale-[0.99] sm:p-5"
//               >
//                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
//                   {item.icon}
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block text-sm font-bold text-[#142B49] transition group-hover:text-[#D96510]">
//                     {item.title}
//                   </span>

//                   <span className="mt-1 block text-xs leading-5 text-gray-500">
//                     {item.desc}
//                   </span>
//                 </span>

//                 <span className="shrink-0 text-2xl font-medium text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                   ›
//                 </span>
//               </Link>
//             ))}
//           </nav>
//         </section>

//         {/* Logout */}
//         <section className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm sm:p-5">
//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//             <div>
//               <h3 className="text-sm font-bold text-gray-900">
//                 Sign out of your account
//               </h3>
//               <p className="mt-1 text-xs text-gray-500">
//                 You will need to log in again to access your host account.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={async () => {
//                 await signOut(auth);
//                 router.replace("/login");
//               }}
//               className="shrink-0 rounded-xl border border-red-200 bg-red-50 px-6 py-3 text-sm font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.99]"
//             >
//               <span className="mr-2">↪</span>
//               Log Out
//             </button>
//           </div>
//         </section>
//       </div>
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

const LINKS = [
  {
    title: "rentalsProfilePersonalInformation",
    href: "/captain/rentals/profile/personal",
    icon: "👤",
    desc: "rentalsProfilePersonalInformationDesc",
  },
  {
    title: "rentalsProfileDocumentsSubmitted",
    href: "/captain/rentals/profile/documents",
    icon: "📄",
    desc: "rentalsProfileDocumentsDesc",
  },
  {
    title: "rentalsProfileVehicleDetails",
    href: "/captain/rentals/profile/vehicle",
    icon: "🚘",
    desc: "rentalsProfileVehicleDetailsDesc",
  },
  {
    title: "rentalsProfileSelectedServices",
    href: "/captain/rentals/profile/services",
    icon: "⚡",
    desc: "rentalsProfileSelectedServicesDesc",
  },
  {
    title: "rentalsProfileBankDetails",
    href: "/captain/rentals/profile/bank",
    icon: "🏦",
    desc: "rentalsProfileBankDetailsDesc",
  },
  {
    title: "rentalsProfileReferralProgram",
    href: "/captain/rentals/profile/referral",
    icon: "🎁",
    desc: "rentalsProfileReferralDesc",
  },
  {
    title: "rentalsProfileSubscriptionPlans",
    href: "/captain/rentals/profile/subscription",
    icon: "👑",
    desc: "rentalsProfileSubscriptionDesc",
  },
  {
    title: "rentalsProfileEarningsSettlements",
    href: "/captain/rentals/earnings",
    icon: "💰",
    desc: "rentalsProfileEarningsDesc",
  },
  {
    title: "rentalsProfileWorkZone",
    href: "/captain/rentals/work-zone",
    icon: "🗺️",
    desc: "rentalsProfileWorkZoneDesc",
  },
  {
    title: "rentalsProfileLanguage",
    href: "/language?returnTo=/captain/rentals/profile",
    icon: "🌐",
    desc: "rentalsProfileLanguageDesc",
  },
  {
    title: "rentalsProfileSupport",
    href: "/support?returnTo=/captain/rentals/profile",
    icon: "💬",
    desc: "rentalsProfileSupportDesc",
  },
];

export default function RentalsProfilePage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [captain, setCaptain] = useState<CaptainDoc | null>(null);
  const [error, setError] = useState("");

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
          setError(t("rentalsProfileNotFound" as any));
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
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-gray-500">
        {t("rentalsProfileLoading" as any)}
      </div>
    );
  }

  if (!captainId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-gray-500">
        {t("rentalsProfilePleaseLogin" as any)}
      </div>
    );
  }

  const name = captain?.fullName || captain?.name || t("rentalsProfileHost" as any);

  return (
    <CaptainShell
      service="rentals"
      activeNav="profile"
      title={t("rentalsProfileTitle" as any)}
      subtitle={captainId}
      showDutyToggle={false}
      onBack={() => router.push("/captain/rentals")}
    >
      <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 pt-5 sm:px-4 lg:px-5">
        {/* Error message */}
        {error && (
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Profile hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7 lg:p-8">
          <div className="absolute bottom-0 left-0 h-1.5 w-40 rounded-r-full bg-[#F47B20]" />

          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
                👤
              </div>

              <div className="min-w-0">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-100">
                    {t("rentalsProfileServiceName" as any)}
                  </span>
                </div>

                <h2 className="break-words text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
                  {name}
                </h2>

                <p className="mt-1 text-xs text-blue-100 sm:text-sm">
                  {t("rentalsProfileHostId" as any)}: {captainId}
                </p>
              </div>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center self-end rounded-2xl border border-white/15 bg-white/10 text-2xl sm:h-16 sm:w-16 sm:self-auto">
              🚘
            </div>
          </div>

          {/* Contact information */}
          <div className="relative mt-6 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
            <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                ✉️
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-200">
                  {t("rentalsProfileEmailAddress" as any)}
                </p>
                <p className="mt-1 break-all text-sm font-medium text-white">
                  {captain?.email || "—"}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                📱
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-200">
                  {t("rentalsProfilePhoneNumber" as any)}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {captain?.phoneNumber || captain?.phone || "—"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Account status */}
        <section className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-xl">
                🛡️
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142B49]">
                  {t("rentalsProfileAccountStatus" as any)}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {t("rentalsProfileCurrentAccountInfo" as any)}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
            <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-blue-700">
                {t("rentalsProfileVerification" as any)}
              </p>

              <p className="mt-2 text-sm font-bold text-blue-900">
                {captain?.verificationStatus || "PENDING"}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
                {t("rentalsProfileOnlineStatus" as any)}
              </p>

              <p className="mt-2 text-sm font-bold text-gray-800">
                {captain?.onlineStatus || "OFFLINE"}
              </p>
            </div>

            <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#D96510]">
                {t("rentalsProfileAvailability" as any)}
              </p>

              <p className="mt-2 text-sm font-bold text-[#9A4B13]">
                {captain?.availabilityStatus || "AVAILABLE"}
              </p>
            </div>
          </div>
        </section>

        {/* Account settings */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#142B49] sm:text-xl">
                {t("rentalsProfileAccountSettings" as any)}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {t("rentalsProfileManageAccount" as any)}
              </p>
            </div>

            <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#D96510]">
              {LINKS.length} {t("rentalsProfileOptions" as any)}
            </span>
          </div>

          <nav className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md active:scale-[0.99] sm:p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl transition group-hover:bg-orange-100">
                  {item.icon}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#142B49] transition group-hover:text-[#D96510]">
                    {t(item.title as any)}
                  </span>

                  <span className="mt-1 block text-xs leading-5 text-gray-500">
                    {t(item.desc as any)}
                  </span>
                </span>

                <span className="shrink-0 text-2xl font-medium text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                  ›
                </span>
              </Link>
            ))}
          </nav>
        </section>

        {/* Logout */}
        <section className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                {t("rentalsProfileSignOut" as any)}
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                {t("rentalsProfileSignOutDescription" as any)}
              </p>
            </div>

            <button
              type="button"
              onClick={async () => {
                await signOut(auth);
                router.replace("/login");
              }}
              className="shrink-0 rounded-xl border border-red-200 bg-red-50 px-6 py-3 text-sm font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.99]"
            >
              <span className="mr-2">↪</span>
              {t("rentalsProfileLogOut" as any)}
            </button>
          </div>
        </section>
      </div>
    </CaptainShell>
  );
}
