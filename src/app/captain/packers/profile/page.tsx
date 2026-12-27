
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
//     href: "/captain/packers/profile/personal",
//     icon: "👤",
//     desc: "Team lead, contact details, crew and operating zone",
//   },
//   {
//     title: "Documents Submitted",
//     href: "/captain/packers/profile/documents",
//     icon: "📄",
//     desc: "Aadhaar, commercial permit, vehicle RC and GST",
//   },
//   {
//     title: "Vehicle & Crew Details",
//     href: "/captain/packers/profile/vehicle",
//     icon: "🚛",
//     desc: "Truck size, container length, helpers and packing gear",
//   },
//   {
//     title: "Selected Services",
//     href: "/captain/packers/profile/services",
//     icon: "⚡",
//     desc: "Your authorized Packers & Movers services",
//   },
//   {
//     title: "Bank Details",
//     href: "/captain/packers/profile/bank",
//     icon: "🏦",
//     desc: "Account details for weekly earnings and payouts",
//   },
//   {
//     title: "Referral Program",
//     href: "/captain/packers/profile/referral",
//     icon: "🎁",
//     desc: "Refer other captains and earn rewards",
//   },
//   {
//     title: "Subscription Plans",
//     href: "/captain/packers/profile/subscription",
//     icon: "👑",
//     desc: "Daily, weekly and monthly commission waivers",
//   },
//   {
//     title: "Earnings & Settlements",
//     href: "/captain/packers/earnings",
//     icon: "💰",
//     desc: "Job dues, commission settlements and wallet",
//   },
//   {
//     title: "Work Zone",
//     href: "/captain/packers/work-zone",
//     icon: "🗺️",
//     desc: "Operating relocation zone and intercity routes",
//   },
//   {
//     title: "Language / భాష / भाषा",
//     href: "/language?returnTo=/captain/packers/profile",
//     icon: "🌐",
//     desc: "Change your application language",
//   },
//   {
//     title: "Support",
//     href: "/support?returnTo=/captain/packers/profile",
//     icon: "💬",
//     desc: "Packers & Movers job support and claims",
//   },
// ];

// function StatusBadge({
//   label,
//   value,
//   type = "default",
// }: {
//   label: string;
//   value: string;
//   type?: "success" | "warning" | "default";
// }) {
//   const styles = {
//     success: "bg-green-50 text-green-700 ring-green-200",
//     warning: "bg-orange-50 text-orange-700 ring-orange-200",
//     default: "bg-gray-100 text-gray-700 ring-gray-200",
//   };

//   return (
//     <div
//       className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold ring-1 ${styles[type]}`}
//     >
//       <span className="h-1.5 w-1.5 rounded-full bg-current" />
//       <span className="text-current/70">{label}:</span>
//       {value}
//     </div>
//   );
// }

// export default function PackersProfilePage() {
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
//           setError("Packers partner profile not found.");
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
//       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6]">
//         <div className="text-center">
//           <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8D8] border-t-[#F47B20]" />
//           <p className="mt-3 text-sm font-medium text-[#777777]">
//             Loading your profile...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!captainId) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-[#777777]">
//         Please log in
//       </div>
//     );
//   }

//   const name = captain?.fullName || captain?.name || "Packers Partner";
//   const verification = captain?.verificationStatus || "PENDING";
//   const online = captain?.onlineStatus || "OFFLINE";
//   const availability = captain?.availabilityStatus || "AVAILABLE";

//   const verificationType =
//     verification.toUpperCase() === "VERIFIED" ||
//     verification.toUpperCase() === "APPROVED"
//       ? "success"
//       : "warning";

//   const onlineType =
//     online.toUpperCase() === "ONLINE" ? "success" : "default";

//   return (
//     <CaptainShell
//       service="packers"
//       activeNav="profile"
//       title="Profile"
//       subtitle={captainId}
//       showDutyToggle={false}
//       onBack={() => router.push("/captain/packers")}
//     >
//       <main className="w-full min-w-0 bg-[#FFFAF6] pb-28 pt-5">
//         <div className="mx-auto w-full max-w-[1500px] space-y-6 px-3 sm:px-4">

//           {/* Profile Hero */}
//           <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-8">
//             <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.04]" />
//             <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

//             <div className="relative">
//               <div className="flex flex-wrap items-start justify-between gap-4">
//                 <div>
//                   <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
//                     JU CAPTAIN · PACKERS & MOVERS
//                   </p>

//                   <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
//                     My Profile
//                   </h2>

//                   <p className="mt-2 text-sm text-slate-200">
//                     Manage your Packers & Movers partner account.
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//                   🚛 Packers & Movers
//                 </span>
//               </div>

//               <div className="mt-7 flex items-center gap-4">
//                 <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl">
//                   👤
//                 </div>

//                 <div className="min-w-0">
//                   <h3 className="truncate text-xl font-extrabold text-white sm:text-2xl">
//                     {name}
//                   </h3>

//                   <p className="mt-1 truncate text-sm text-slate-300">
//                     Partner ID: {captainId}
//                   </p>
//                 </div>
//               </div>

//               {/* Contact Details */}
//               <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:grid-cols-2">
//                 <div className="min-w-0">
//                   <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
//                     Email Address
//                   </p>

//                   <p className="mt-2 truncate text-sm font-semibold text-white">
//                     {captain?.email || "Not provided"}
//                   </p>
//                 </div>

//                 <div className="min-w-0">
//                   <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
//                     Phone Number
//                   </p>

//                   <p className="mt-2 text-sm font-semibold text-white">
//                     {captain?.phoneNumber || captain?.phone || "Not provided"}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Account Status */}
//           <section className="rounded-[22px] border border-[#EEE5DD] bg-white p-5 shadow-sm sm:p-6">
//             <div className="mb-5 flex items-center justify-between gap-3">
//               <div>
//                 <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
//                   ACCOUNT OVERVIEW
//                 </p>

//                 <h3 className="mt-2 text-lg font-extrabold text-[#142B49]">
//                   Account Status
//                 </h3>

//                 <p className="mt-1 text-sm text-[#888888]">
//                   Your current account information.
//                 </p>
//               </div>

//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
//                 🛡️
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               <StatusBadge
//                 label="Verification"
//                 value={verification}
//                 type={verificationType}
//               />

//               <StatusBadge
//                 label="Duty"
//                 value={online}
//                 type={onlineType}
//               />

//               <StatusBadge
//                 label="Availability"
//                 value={availability}
//               />
//             </div>
//           </section>

//           {/* Error Message */}
//           {error && (
//             <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//               <span className="text-lg">⚠️</span>
//               <p>{error}</p>
//             </div>
//           )}

//           {/* Account Settings */}
//           <section className="space-y-4">
//             <div className="flex flex-wrap items-end justify-between gap-3">
//               <div>
//                 <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
//                   MANAGE YOUR ACCOUNT
//                 </p>

//                 <h3 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
//                   Account Settings
//                 </h3>

//                 <p className="mt-1 text-sm text-[#888888]">
//                   Manage your details and preferences.
//                 </p>
//               </div>

//               <span className="rounded-full border border-[#EEE5DD] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
//                 {LINKS.length} options
//               </span>
//             </div>

//             <nav className="grid gap-4 sm:grid-cols-2">
//               {LINKS.map((item) => (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   className="group flex min-w-0 items-center gap-4 rounded-[20px] border border-[#EEE5DD] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4C7A5] hover:shadow-md active:scale-[0.99] sm:p-5"
//                 >
//                   <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-2xl transition group-hover:bg-[#FFE7D5]">
//                     {item.icon}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <p className="font-extrabold text-[#142B49] transition group-hover:text-[#D96510]">
//                       {item.title}
//                     </p>

//                     <p className="mt-1 text-xs leading-5 text-[#888888]">
//                       {item.desc}
//                     </p>
//                   </div>

//                   <span className="shrink-0 text-2xl font-medium text-[#D4C9BF] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
//                     ›
//                   </span>
//                 </Link>
//               ))}
//             </nav>
//           </section>

//           {/* Logout */}
//           <section className="rounded-[22px] border border-red-100 bg-white p-5 shadow-sm sm:p-6">
//             <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//               <div>
//                 <h3 className="font-extrabold text-[#142B49]">
//                   Sign Out
//                 </h3>

//                 <p className="mt-1 text-sm text-[#888888]">
//                   Sign out of your Packers partner account.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={async () => {
//                   await signOut(auth);
//                   router.replace("/login");
//                 }}
//                 className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 sm:w-auto"
//               >
//                 <span>↪</span>
//                 Log Out
//               </button>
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

type StatusBadgeProps = {
  label: string;
  value: string;
  type?: "success" | "warning" | "default";
};

function StatusBadge({
  label,
  value,
  type = "default",
}: StatusBadgeProps) {
  const styles = {
    success: "bg-green-50 text-green-700 ring-green-200",
    warning: "bg-orange-50 text-orange-700 ring-orange-200",
    default: "bg-gray-100 text-gray-700 ring-gray-200",
  };

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold ring-1 ${styles[type]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      <span className="text-current/70">{label}:</span>
      {value}
    </div>
  );
}

export default function PackersProfilePage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [captain, setCaptain] = useState<CaptainDoc | null>(null);
  const [error, setError] = useState("");

  const links = [
    {
      title: t("packersProfilePersonalInformation"),
      href: "/captain/packers/profile/personal",
      icon: "👤",
      desc: t("packersProfilePersonalInformationDesc"),
    },
    {
      title: t("packersProfileDocumentsSubmitted"),
      href: "/captain/packers/profile/documents",
      icon: "📄",
      desc: t("packersProfileDocumentsDesc"),
    },
    {
      title: t("packersProfileVehicleCrewDetails"),
      href: "/captain/packers/profile/vehicle",
      icon: "🚛",
      desc: t("packersProfileVehicleCrewDesc"),
    },
    {
      title: t("packersProfileSelectedServices"),
      href: "/captain/packers/profile/services",
      icon: "⚡",
      desc: t("packersProfileSelectedServicesDesc"),
    },
    {
      title: t("packersProfileBankDetails"),
      href: "/captain/packers/profile/bank",
      icon: "🏦",
      desc: t("packersProfileBankDetailsDesc"),
    },
    {
      title: t("packersProfileReferralProgram"),
      href: "/captain/packers/profile/referral",
      icon: "🎁",
      desc: t("packersProfileReferralDesc"),
    },
    {
      title: t("packersProfileSubscriptionPlans"),
      href: "/captain/packers/profile/subscription",
      icon: "👑",
      desc: t("packersProfileSubscriptionDesc"),
    },
    {
      title: t("packersProfileEarningsSettlements"),
      href: "/captain/packers/earnings",
      icon: "💰",
      desc: t("packersProfileEarningsDesc"),
    },
    {
      title: t("packersProfileWorkZone"),
      href: "/captain/packers/work-zone",
      icon: "🗺️",
      desc: t("packersProfileWorkZoneDesc"),
    },
    {
      title: t("packersProfileLanguage"),
      href: "/language?returnTo=/captain/packers/profile",
      icon: "🌐",
      desc: t("packersProfileLanguageDesc"),
    },
    {
      title: t("packersProfileSupport"),
      href: "/support?returnTo=/captain/packers/profile",
      icon: "💬",
      desc: t("packersProfileSupportDesc"),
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
          setError(t("packersProfileNotFound"));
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
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8D8] border-t-[#F47B20]" />
          <p className="mt-3 text-sm font-medium text-[#777777]">
            {t("packersProfileLoading")}
          </p>
        </div>
      </div>
    );
  }

  if (!captainId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-[#777777]">
        {t("packersProfilePleaseLogin")}
      </div>
    );
  }

  const name = captain?.fullName || captain?.name || t("packersProfilePartner");
  const verification = captain?.verificationStatus || "PENDING";
  const online = captain?.onlineStatus || "OFFLINE";
  const availability = captain?.availabilityStatus || "AVAILABLE";

  const verificationType =
    verification.toUpperCase() === "VERIFIED" ||
    verification.toUpperCase() === "APPROVED"
      ? "success"
      : "warning";

  const onlineType =
    online.toUpperCase() === "ONLINE" ? "success" : "default";

  return (
    <CaptainShell
      service="packers"
      activeNav="profile"
      title={t("packersProfileTitle")}
      subtitle={captainId}
      showDutyToggle={false}
      onBack={() => router.push("/captain/packers")}
    >
      <main className="w-full min-w-0 bg-[#FFFAF6] pb-28 pt-5">
        <div className="mx-auto w-full max-w-[1500px] space-y-6 px-3 sm:px-4">

          {/* PROFILE HERO */}
          <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-8">
            <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

            <div className="relative">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
                    JU CAPTAIN · PACKERS & MOVERS
                  </p>

                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {t("packersProfileMyProfile")}
                  </h2>

                  <p className="mt-2 text-sm text-slate-200">
                    {t("packersProfileManageAccount")}
                  </p>
                </div>

                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                  🚛 {t("packersProfileServiceName")}
                </span>
              </div>

              <div className="mt-7 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl">
                  👤
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-xl font-extrabold text-white sm:text-2xl">
                    {name}
                  </h3>

                  <p className="mt-1 truncate text-sm text-slate-300">
                    {t("packersProfilePartnerId")}: {captainId}
                  </p>
                </div>
              </div>

              {/* CONTACT DETAILS */}
              <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t("packersProfileEmailAddress")}
                  </p>

                  <p className="mt-2 truncate text-sm font-semibold text-white">
                    {captain?.email || t("packersProfileNotProvided")}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t("packersProfilePhoneNumber")}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-white">
                    {captain?.phoneNumber ||
                      captain?.phone ||
                      t("packersProfileNotProvided")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ACCOUNT STATUS */}
          <section className="rounded-[22px] border border-[#EEE5DD] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                  {t("packersProfileAccountOverview")}
                </p>

                <h3 className="mt-2 text-lg font-extrabold text-[#142B49]">
                  {t("packersProfileAccountStatus")}
                </h3>

                <p className="mt-1 text-sm text-[#888888]">
                  {t("packersProfileCurrentAccountInfo")}
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
                🛡️
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <StatusBadge
                label={t("packersProfileVerification")}
                value={verification}
                type={verificationType}
              />

              <StatusBadge
                label={t("packersProfileDuty")}
                value={online}
                type={onlineType}
              />

              <StatusBadge
                label={t("packersProfileAvailability")}
                value={availability}
              />
            </div>
          </section>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <span className="text-lg">⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {/* ACCOUNT SETTINGS */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                  {t("packersProfileManageAccountLabel")}
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
                  {t("packersProfileAccountSettings")}
                </h3>

                <p className="mt-1 text-sm text-[#888888]">
                  {t("packersProfileManageDetailsPreferences")}
                </p>
              </div>

              <span className="rounded-full border border-[#EEE5DD] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
                {links.length} {t("packersProfileOptions")}
              </span>
            </div>

            <nav className="grid gap-4 sm:grid-cols-2">
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-w-0 items-center gap-4 rounded-[20px] border border-[#EEE5DD] bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4C7A5] hover:shadow-md active:scale-[0.99] sm:p-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-2xl transition group-hover:bg-[#FFE7D5]">
                    {item.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-[#142B49] transition group-hover:text-[#D96510]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#888888]">
                      {item.desc}
                    </p>
                  </div>

                  <span className="shrink-0 text-2xl font-medium text-[#D4C9BF] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                    ›
                  </span>
                </Link>
              ))}
            </nav>
          </section>

          {/* LOGOUT */}
          <section className="rounded-[22px] border border-red-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-extrabold text-[#142B49]">
                  {t("packersProfileSignOut")}
                </h3>

                <p className="mt-1 text-sm text-[#888888]">
                  {t("packersProfileSignOutDescription")}
                </p>
              </div>

              <button
                type="button"
                onClick={async () => {
                  await signOut(auth);
                  router.replace("/login");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 sm:w-auto"
              >
                <span>↪</span>
                {t("packersProfileLogOut")}
              </button>
            </div>
          </section>

        </div>
      </main>
    </CaptainShell>
  );
}
