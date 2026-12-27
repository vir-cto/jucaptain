
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { signOut } from "firebase/auth";

import { auth, db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";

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
  serviceType?: string;
};

const LINKS = [
  {
    title: "Personal Information",
    href: "/captain/logistics/profile/personal",
    icon: "👤",
    desc: "Partner details, phone, operating hub",
  },
  {
    title: "Documents Submitted",
    href: "/captain/logistics/profile/documents",
    icon: "📄",
    desc: "Aadhaar, DL, Commercial Goods Permit, RC",
  },
  {
    title: "Vehicle Details",
    href: "/captain/logistics/profile/vehicle",
    icon: "🚚",
    desc: "Delivery vehicle, payload capacity, cargo box",
  },
  {
    title: "Selected Services",
    href: "/captain/logistics/profile/services",
    icon: "⚡",
    desc: "Authorized services (Logistics, Parcel)",
  },
  {
    title: "Bank Details",
    href: "/captain/logistics/profile/bank",
    icon: "🏦",
    desc: "Account details for weekly earnings & payout",
  },
  {
    title: "Referral Program",
    href: "/captain/logistics/profile/referral",
    icon: "🎁",
    desc: "Refer other captains & earn up to ₹4,000",
  },
  {
    title: "Subscription Plans",
    href: "/captain/logistics/profile/subscription",
    icon: "👑",
    desc: "Daily, weekly & monthly commission waivers",
  },
  {
    title: "Earnings & Settlements",
    href: "/captain/logistics/earnings",
    icon: "💰",
    desc: "Trip payouts, COD settlements & dues",
  },
  {
    title: "Work Zone",
    href: "/captain/logistics/work-zone",
    icon: "🗺️",
    desc: "Set operating cargo hub & delivery radius",
  },
  {
    title: "Language / భాష / भाषा",
    href: "/language?returnTo=/captain/logistics/profile",
    icon: "🌐",
    desc: "Change application language",
  },
  {
    title: "Support",
    href: "/support?returnTo=/captain/logistics/profile",
    icon: "💬",
    desc: "Parcel delivery help & merchant issues",
  },
];

export default function LogisticsProfilePage() {
  const router = useRouter();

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
          setError("Logistics partner profile not found.");
          return;
        }

        setCaptain(snap.data() as CaptainDoc);
        setError("");
      },
      (e) => setError(e.message)
    );
  }, [captainId]);

  if (!ready) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-[#FFFAF6]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#F0E5DC] border-t-[#F47B20]" />
          <p className="mt-4 text-sm font-semibold text-[#777777]">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (!captainId) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-[#FFFAF6] px-4">
        <div className="rounded-3xl border border-[#F0E5DC] bg-white p-8 text-center shadow-sm">
          <span className="text-4xl">👤</span>
          <p className="mt-4 text-lg font-extrabold text-[#242424]">
            Please log in
          </p>
        </div>
      </div>
    );
  }

  const name = captain?.fullName || captain?.name || "Logistics Partner";

  return (
    <CaptainShell
      service="logistics"
      activeNav="profile"
      title="Profile"
      subtitle={captainId}
      showDutyToggle={false}
      onBack={() => router.push("/captain/logistics")}
    >
      {/* FULL WIDTH PAGE CONTAINER */}
      <main className="box-border min-h-screen w-full min-w-0 max-w-full flex-1 overflow-x-hidden bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-0 w-full min-w-0 max-w-full space-y-7">

          {/* PAGE HEADER */}
          <section className="relative w-full min-w-0 overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-[#F47B20]/15" />

            <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4A261]">
                  JU Logistics
                </p>

                <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl">
                  My Profile
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                  View your partner information and manage your account settings.
                </p>
              </div>

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 text-5xl shadow-sm">
                🚚
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
          </section>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="flex w-full min-w-0 items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
              <span className="text-lg">⚠️</span>
              <p className="break-words text-sm font-medium leading-5 text-red-700">
                {error}
              </p>
            </div>
          )}

          {/* PROFILE OVERVIEW */}
          <section className="grid w-full min-w-0 max-w-full grid-cols-1 items-stretch gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">

            {/* PROFILE CARD */}
            <div className="w-full min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition hover:shadow-md">
              <div className="relative overflow-hidden bg-gradient-to-br from-[#FFF0E3] to-[#FFF9F4] p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full bg-[#F47B20]/5" />

                <div className="relative flex flex-wrap items-center gap-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-[#F8D8BF] bg-white text-4xl shadow-sm">
                    🚚
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                      Logistics Partner
                    </p>

                    <h2 className="mt-2 break-words text-2xl font-black text-[#142B49]">
                      {name}
                    </h2>

                    <p className="mt-2 break-all text-xs font-medium text-[#888888]">
                      Partner ID: {captainId}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">

                {/* EMAIL */}
                <div className="min-w-0 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 transition hover:border-[#F4C9A9]">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-lg">
                      ✉️
                    </span>

                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999999]">
                        Email Address
                      </p>

                      <p className="mt-2 break-all text-sm font-bold text-[#333333]">
                        {captain?.email || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* PHONE */}
                <div className="min-w-0 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 transition hover:border-[#F4C9A9]">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-lg">
                      📱
                    </span>

                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999999]">
                        Phone Number
                      </p>

                      <p className="mt-2 break-all text-sm font-bold text-[#333333]">
                        {captain?.phoneNumber || captain?.phone || "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ACCOUNT STATUS */}
            <div className="w-full min-w-0 rounded-3xl border border-[#F0E5DC] bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                    Account Overview
                  </p>

                  <h2 className="mt-2 text-xl font-black text-[#142B49]">
                    Account Status
                  </h2>
                </div>

                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
                  🛡️
                </span>
              </div>

              <div className="mt-7 space-y-4">

                {/* VERIFICATION */}
                <div className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-blue-700">
                      Verification
                    </p>
                    <p className="mt-1 text-[10px] text-blue-600">
                      Partner verification status
                    </p>
                  </div>

                  <span className="max-w-[48%] shrink-0 break-words rounded-full bg-white px-3 py-2 text-center text-xs font-extrabold text-blue-700">
                    {captain?.verificationStatus || "PENDING"}
                  </span>
                </div>

                {/* ONLINE STATUS */}
                <div className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#555555]">
                      Online Status
                    </p>
                    <p className="mt-1 text-[10px] text-[#999999]">
                      Current online availability
                    </p>
                  </div>

                  <span className="max-w-[48%] shrink-0 break-words rounded-full bg-white px-3 py-2 text-center text-xs font-extrabold text-[#666666]">
                    {captain?.onlineStatus || "OFFLINE"}
                  </span>
                </div>

                {/* AVAILABILITY */}
                <div className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-emerald-700">
                      Availability
                    </p>
                    <p className="mt-1 text-[10px] text-emerald-600">
                      Partner availability status
                    </p>
                  </div>

                  <span className="max-w-[48%] shrink-0 break-words rounded-full bg-white px-3 py-2 text-center text-xs font-extrabold text-emerald-700">
                    {captain?.availabilityStatus || "AVAILABLE"}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ACCOUNT SETTINGS */}
          <section className="w-full min-w-0">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#D96510]">
                  Manage Account
                </p>

                <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                  Account Settings
                </h2>

                <p className="mt-2 text-sm text-[#888888]">
                  Manage your partner profile and preferences.
                </p>
              </div>

              <span className="rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
                {LINKS.length} Settings
              </span>
            </div>

            <nav className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-2xl transition group-hover:bg-[#FFE8D5]">
                    {item.icon}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-extrabold text-[#142B49] transition group-hover:text-[#D96510]">
                      {item.title}
                    </span>

                    <span className="mt-2 block text-xs leading-5 text-[#888888]">
                      {item.desc}
                    </span>
                  </span>

                  <span className="shrink-0 text-2xl font-semibold text-[#D8B69D] transition group-hover:translate-x-1 group-hover:text-[#F47B20]">
                    ›
                  </span>
                </Link>
              ))}
            </nav>
          </section>

          {/* LOG OUT */}
          <section className="flex w-full min-w-0 flex-col items-center justify-between gap-4 rounded-3xl border border-red-100 bg-white p-5 shadow-sm sm:flex-row sm:p-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-xl">
                ↪
              </span>

              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-[#142B49]">
                  Log out of your account
                </h3>

                <p className="mt-1 text-xs text-[#999999]">
                  Sign out from your JU Captain account.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                await signOut(auth);
                router.replace("/login");
              }}
              className="w-full rounded-xl bg-red-50 px-8 py-3.5 text-sm font-extrabold text-red-600 transition hover:bg-red-100 active:scale-[0.99] sm:w-auto"
            >
              Log Out
            </button>
          </section>

          <p className="pb-3 text-center text-[10px] font-medium text-[#AAAAAA]">
            JU Captain · Logistics Profile
          </p>
        </div>
      </main>
    </CaptainShell>
  );
}
