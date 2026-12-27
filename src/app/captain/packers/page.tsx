
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, doc, limit, onSnapshot, query, where } from "firebase/firestore";

import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { formatPaise } from "@/utils/currency";
import { CaptainShell } from "@/components/captain/CaptainShell";
import useDutyStatus from "@/hooks/useDutyStatus";
import { useLanguage } from "@/i18n/LanguageContext";

interface PackersStats {
  completedJobs: number;
  rating: number;
  earningsPaise: number;
  currentOrderId?: string;
}

const cardClass =
  "rounded-[22px] border border-[#EEE5DD] bg-white shadow-sm";

function Icon({
  type,
  size = 24,
}: {
  type: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "box":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9" />
        </svg>
      );

    case "star":
      return (
        <svg {...common}>
          <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
        </svg>
      );

    case "wallet":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="15" rx="2.5" />
          <path d="M3 9h18M16 14h2" />
        </svg>
      );

    case "pin":
      return (
        <svg {...common}>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    case "bolt":
      return (
        <svg {...common}>
          <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
        </svg>
      );

    case "clipboard":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="18" rx="2" />
          <path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4" />
        </svg>
      );

    case "truck":
      return (
        <svg {...common}>
          <path d="M3 6h11v12H3zM14 10h4l3 4v4h-7z" />
          <circle cx="7.5" cy="19" r="1.8" />
          <circle cx="17.5" cy="19" r="1.8" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    default:
      return null;
  }
}

function StatCard({
  title,
  value,
  caption,
  icon,
  tone,
}: {
  title: string;
  value: string;
  caption: string;
  icon: string;
  tone: string;
}) {
  return (
    <div className={`${cardClass} p-5 transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6`}>
      <div className="flex items-center justify-between gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}>
          <Icon type={icon} size={23} />
        </div>
        <span className="text-xs font-semibold text-[#968B82]">
          {title}
        </span>
      </div>

      <p className="mt-5 text-3xl font-extrabold tracking-tight text-[#142B49]">
        {value}
      </p>

      <p className="mt-1 text-sm font-medium text-[#92877F]">
        {caption}
      </p>
    </div>
  );
}

function NavigationCard({
  href,
  title,
  description,
  icon,
  badge,
}: {
  href: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 items-center justify-between gap-4 rounded-[22px] border border-[#EEE5DD] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4C7A5] hover:shadow-md"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#E96B12]">
          <Icon type={icon} size={23} />
        </div>

        <div className="min-w-0">
          <p className="font-bold text-[#142B49] transition group-hover:text-[#D96510]">
            {title}
          </p>

          <p className="mt-1 text-xs leading-5 text-[#92877F]">
            {description}
          </p>

          {badge && (
            <span className="mt-2 inline-flex rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[11px] font-bold text-[#D96510]">
              {badge}
            </span>
          )}
        </div>
      </div>

      <span className="shrink-0 text-[#E96B12] transition group-hover:translate-x-1">
        <Icon type="arrow" size={21} />
      </span>
    </Link>
  );
}

export default function PackersDashboardPage() {
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);

  const [stats, setStats] = useState<PackersStats>({
    completedJobs: 0,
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
        completedJobs: Number(
          d.completedJobs ??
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
      where("service", "==", "JUPACKERS"),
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
  const isOnline = dutyStatus === "ONLINE";

  return (
    <CaptainShell
      service="packers"
      activeNav="home"
      title="Packers Dashboard"
      subtitle={
        isOnline ? t("dutyOnlineDesc") : t("dutyOfflineDesc")
      }
      showDutyToggle={true}
    >
      <main className="w-full min-w-0 bg-[#FFFAF6] pb-28 pt-5">
        <div className="mx-auto w-full max-w-[1500px] space-y-7 px-3 sm:px-4">

          {/* Welcome Banner */}
          <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-9">
            <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

            <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
                  JUONE CAPTAIN · PACKERS
                </p>

                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Packers & Moving
                </h2>

                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-200 sm:text-base">
                  Manage your shifting jobs and help customers move with ease.
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isOnline ? "bg-green-400" : "bg-slate-400"
                    }`}
                  />

                  <span className="text-sm font-bold text-white">
                    {isOnline ? "You are Online" : "You are Offline"}
                  </span>
                </div>
              </div>

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[25px] border border-white/10 bg-white/10 text-white sm:h-24 sm:w-24">
                <Icon type="box" size={43} />
              </div>
            </div>
          </section>

          {/* Performance Overview */}
          <section className="space-y-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                YOUR ACTIVITY
              </p>

              <h2 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
                Performance Overview
              </h2>

              <p className="mt-1 text-sm text-[#92877F]">
                Your Packers service performance
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <StatCard
                title="Completed"
                value={String(stats.completedJobs)}
                caption="Total completed jobs"
                icon="box"
                tone="bg-[#FFF1E7] text-[#E96B12]"
              />

              <StatCard
                title="Customer Feedback"
                value={ratingLabel}
                caption={t("rating")}
                icon="star"
                tone="bg-[#FFF5DF] text-[#D99A23]"
              />

              <StatCard
                title="Earnings"
                value={formatPaise(stats.earningsPaise)}
                caption={t("todayEarnings")}
                icon="wallet"
                tone="bg-[#EAF7EF] text-[#23945A]"
              />
            </div>
          </section>

          {/* Current Job */}
          {stats.currentOrderId && (
            <section className="space-y-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                  IN PROGRESS
                </p>

                <h2 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
                  Current Job
                </h2>

                <p className="mt-1 text-sm text-[#92877F]">
                  Continue your ongoing shifting job
                </p>
              </div>

              <Link
                href="/captain/packers/active"
                className="group flex items-center justify-between gap-4 rounded-[24px] border border-[#EEE5DD] bg-white p-5 shadow-sm transition hover:border-[#F4C7A5] hover:shadow-md sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#E96B12]">
                    <Icon type="truck" size={27} />
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#D96510]">
                      {t("activeJob")}
                    </span>

                    <p className="mt-1 font-bold text-[#142B49]">
                      Shifting in progress
                    </p>

                    <p className="mt-1 text-xs text-[#92877F]">
                      View checklist and job status
                    </p>
                  </div>
                </div>

                <span className="text-[#E96B12] transition group-hover:translate-x-1">
                  <Icon type="arrow" size={23} />
                </span>
              </Link>
            </section>
          )}

          {/* Working Area */}
          <section className="space-y-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                SERVICE LOCATIONS
              </p>

              <h2 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
                Your Working Area
              </h2>

              <p className="mt-1 text-sm text-[#92877F]">
                Manage your preferred service locations
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <NavigationCard
                href="/captain/packers/work-zone"
                title={t("workZone")}
                description="Manage your preferred working locations"
                icon="pin"
                badge="Whole City · 25km"
              />

              <NavigationCard
                href="/captain/packers/super-areas"
                title={t("superAreas")}
                description="Explore special working areas and bonuses"
                icon="bolt"
                badge="+₹100 Bonus"
              />
            </div>
          </section>

          {/* Manage Jobs */}
          <section className="space-y-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                JOB MANAGEMENT
              </p>

              <h2 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
                Manage Your Jobs
              </h2>

              <p className="mt-1 text-sm text-[#92877F]">
                View incoming and ongoing shifting requests
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <NavigationCard
                href="/captain/packers/incoming"
                title={t("newBookings")}
                description={
                  pendingOffers > 0
                    ? `${pendingOffers} pending relocation job offer${
                        pendingOffers > 1 ? "s" : ""
                      }`
                    : "View incoming shifting requests"
                }
                icon="clipboard"
                badge={
                  pendingOffers > 0
                    ? `${pendingOffers} Pending Offer${
                        pendingOffers > 1 ? "s" : ""
                      }`
                    : undefined
                }
              />

              <NavigationCard
                href="/captain/packers/active"
                title={t("activeJob")}
                description="View your current shifting job and progress"
                icon="truck"
              />
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-[#EEE5DD] pt-5">
            <p className="text-center text-xs font-medium text-[#A69A91]">
              JUOne Captain · Packers Service
            </p>
          </div>
        </div>
      </main>
    </CaptainShell>
  );
}
