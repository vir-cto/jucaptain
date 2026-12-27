"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { db, functions } from "@/lib/firebase";
import { httpsCallable } from "firebase/functions";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import type { CaptainService } from "@/components/common/BottomNav";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";
import { openRazorpay } from "@/lib/razorpay-checkout";

interface Props {
  service: CaptainService;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  pricePaise: number;
  durationDays: number;
  badge?: string;
  benefits: string[];
  commissionRule: string;
  dailyThresholdPaise?: number;
  thresholdNote?: string;
  enabled?: boolean;
}

export const DEFAULT_ERP_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [];

export function SubscriptionPlansView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>(
    DEFAULT_ERP_SUBSCRIPTION_PLANS
  );
  const [activePlan, setActivePlan] = useState<any>(null);
  const [walletBalancePaise, setWalletBalancePaise] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [purchasingPlanId, setPurchasingPlanId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    return subscribeCaptainId((id) => setCaptainId(id));
  }, []);

  // ERP subscription pricing listener
  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, "erp_config", "captain"),
      (snap) => {
        const raw = snap.data()?.subscriptionPaise;
        const pricePaise = Number(raw);

        if (
          snap.exists() &&
          Number.isFinite(pricePaise) &&
          pricePaise > 0
        ) {
          setPlans([
            {
              id: "CAPTAIN_SUBSCRIPTION",
              name: "Captain Subscription Plan",
              pricePaise,
              durationDays: 30,
              benefits: [
                "Zero commission on eligible orders while active",
                "Configured directly via ERP captain settings",
              ],
              commissionRule: "ERP Configured",
              enabled: true,
            },
          ]);
        } else {
          setPlans([]);
        }
      },
      (err) => {
        console.warn("ERP captain subscription listener error:", err);
        setPlans([]);
      }
    );

    return () => unsub();
  }, []);

  // Captain and wallet listeners
  useEffect(() => {
    if (!captainId) return;

    const unsubCaptain = onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          setActivePlan(d.activeSubscription || null);
        }
        setLoading(false);
      }
    );

    const unsubWallet = onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        if (snap.exists()) {
          const wd = snap.data();
          setWalletBalancePaise(Number(wd.walletBalancePaise || 0));
        }
      }
    );

    return () => {
      unsubCaptain();
      unsubWallet();
    };
  }, [captainId]);

  // Purchase subscription through Razorpay
  const handlePurchase = async (plan: SubscriptionPlan) => {
    if (!captainId) return;

    setPurchasingPlanId(plan.id);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const r = await httpsCallable<
        { planId: string },
        { keyId: string; razorpayOrderId: string; amountPaise: number }
      >(
        functions,
        "createSubscriptionOrder",
      )({ planId: plan.id });

      setSuccessMessage(t("subscriptionOpeningPayment"));

      await openRazorpay({ ...r.data, description: "Captain subscription" });
    } catch (e: any) {
      console.error("Subscription purchase error:", e);

      setErrorMessage(
        e.message || t("subscriptionPurchaseFailed")
      );
    } finally {
      setPurchasingPlanId(null);
    }
  };

  // Check active subscription
  const isPlanActive = (planId: string) => {
    if (!activePlan || activePlan.status !== "ACTIVE") return false;
    if (activePlan.planId !== planId) return false;
    if (!activePlan.expiresAt) return true;

    return new Date(activePlan.expiresAt).getTime() > Date.now();
  };

  const activePlanIsValid = activePlan
    ? isPlanActive(activePlan.planId)
    : false;

  return (
    <CaptainShell
      service={service}
      activeNav="profile"
      title={t("subscriptionPlansTitle")}
      subtitle={t("subscriptionCommissionWaiverSubtitle")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}/profile`)}
    >
      <main className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip px-2 pb-32 pt-2.5 sm:space-y-5 sm:px-4 sm:pt-4 lg:px-6">
        {/* HERO BANNER */}
        <section className="relative isolate overflow-hidden rounded-lg bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-2 text-white shadow-sm sm:rounded-xl sm:p-2.5 lg:p-3">
          <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#F47B20]/10 blur-2xl" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2 py-1 text-[7px] font-extrabold uppercase tracking-wider text-[#FFB477] sm:text-[8px]">
                ⚡ {t("subscriptionZeroCommissionPlans")}
              </span>

              <span className="rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[7px] font-bold text-[#D6DFEA] sm:text-[8px]">
                ● {t("subscriptionLiveERPRates")}
              </span>
            </div>

            <h2 className="mt-2 text-base font-black leading-tight tracking-tight sm:text-lg lg:text-xl">
              {t("subscriptionKeepAllEarnings")}
            </h2>

            <p className="mt-1 max-w-lg text-[9px] leading-[14px] text-[#D6DFEA] sm:text-[10px] sm:leading-4">
              {t("subscriptionHeroDescription")}
            </p>

            {/* COMMISSION CARDS */}
            <div className="mt-2 grid max-w-[250px] grid-cols-2 gap-1.5 sm:mt-2.5 sm:max-w-[280px]">
              <div className="rounded-md border border-white/10 bg-white/[0.08] p-1.5 sm:p-2">
                <p className="text-[7px] font-bold tracking-wider text-[#B9C6D6] sm:text-[8px]">
                  {t("subscriptionCommission")}
                </p>
                <p className="mt-0.5 text-xl font-black text-[#FFB477] sm:text-2xl">
                  0%
                </p>
              </div>

              <div className="rounded-md border border-white/10 bg-white/[0.08] p-1.5 sm:p-2">
                <p className="text-[7px] font-bold tracking-wider text-[#B9C6D6] sm:text-[8px]">
                  {t("subscriptionStandardCommission")}
                </p>
                <p className="mt-0.5 text-xl font-black text-white sm:text-2xl">
                  10%
                </p>
              </div>
            </div>

            {/* ACTIVE SUBSCRIPTION */}
            {activePlan && activePlanIsValid && (
              <div className="mt-2 rounded-lg border border-emerald-300/20 bg-emerald-400/10 p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-100">
                    ● {t("subscriptionCurrentlyActivePass")}
                  </span>

                  <span className="rounded-full border border-emerald-300/20 bg-emerald-400/15 px-2 py-1 text-[8px] font-black text-emerald-100">
                    {t("subscriptionActive")}
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-extrabold text-white">
                  {activePlan.planName}
                </p>

                {activePlan.expiresAt && (
                  <p className="mt-1 text-[9px] text-[#D6DFEA]">
                    {t("subscriptionValidUntil")}:{" "}
                    {new Date(activePlan.expiresAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* PAYMENT SUCCESS */}
        {successMessage && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 shadow-sm sm:p-4 sm:text-sm">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-base">
              ✓
            </span>
            <span className="pt-1 leading-relaxed">{successMessage}</span>
          </div>
        )}

        {/* PAYMENT ERROR */}
        {errorMessage && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-800 shadow-sm sm:p-4 sm:text-sm">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100">
              ⚠️
            </span>
            <span className="pt-1 leading-relaxed">{errorMessage}</span>
          </div>
        )}

        {/* PLANS HEADING */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
              {t("subscriptionMembership")}
            </p>

            <h3 className="mt-1 text-base font-black tracking-tight text-[#142B49] sm:text-lg">
              {t("subscriptionAvailablePlans")}
            </h3>

            <p className="mt-1 text-[10px] leading-relaxed text-[#77716B] sm:text-xs">
              {t("subscriptionChooseAdminPlan")}
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-[#F6D8C1] bg-[#FFF3E8] px-2.5 py-1 text-[9px] font-extrabold text-[#C9560A] sm:text-xs">
            {plans.length} {t("subscriptionPlansCount")}
          </span>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="rounded-xl border border-[#E9E2DC] bg-white py-8 text-center shadow-sm sm:rounded-2xl sm:py-10">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#FCE0CC] border-t-[#F47B20]" />
            <p className="text-xs font-semibold text-[#77716B] sm:text-sm">
              {t("subscriptionLoading")}
            </p>
          </div>
        )}

        {/* AVAILABLE PLANS */}
        {!loading && (
          <div className="space-y-3">
            {plans.length === 0 ? (
              <div className="rounded-xl border border-[#E9E2DC] bg-white px-4 py-8 text-center shadow-sm sm:rounded-2xl sm:px-5 sm:py-10">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F6D8C1] bg-[#FFF3E8] text-2xl sm:h-14 sm:w-14">
                  📋
                </div>

                <h3 className="text-sm font-extrabold text-[#142B49]">
                  {t("subscriptionNoPlans")}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-[10px] leading-relaxed text-[#77716B] sm:text-xs">
                  {t("subscriptionNoPlansDescription")}
                </p>
              </div>
            ) : (
              plans.map((plan) => {
                const active = isPlanActive(plan.id);
                const isProcessing = purchasingPlanId === plan.id;

                return (
                  <section
                    key={plan.id}
                    className={`w-full overflow-hidden rounded-xl border bg-white shadow-[0_4px_16px_rgba(20,43,73,0.05)] transition-all duration-200 sm:rounded-2xl ${
                      active
                        ? "border-emerald-300 ring-2 ring-emerald-100"
                        : "border-[#E9E2DC] hover:border-[#F2BD98] hover:shadow-[0_8px_24px_rgba(20,43,73,0.08)]"
                    }`}
                  >
                    {/* PLAN HEADER */}
                    <div className="relative overflow-hidden border-b border-[#E9E2DC] bg-gradient-to-r from-[#FFFAF6] to-white p-3 sm:p-4">
                      <div className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-[#F47B20]/[0.07] blur-2xl" />

                      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-extrabold text-[#142B49] sm:text-base">
                              {plan.name}
                            </h4>

                            {plan.badge && (
                              <span className="rounded-full border border-[#F6D8C1] bg-[#FFF3E8] px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#C9560A]">
                                {plan.badge}
                              </span>
                            )}

                            {active && (
                              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold text-emerald-700">
                                ✓ {t("subscriptionActive")}
                              </span>
                            )}
                          </div>

                          <p className="mt-1.5 text-[10px] font-semibold text-[#77716B] sm:text-xs">
                            {plan.durationDays} {t("subscriptionDayDuration")} ·{" "}
                            {plan.commissionRule}
                          </p>
                        </div>

                        <div className="rounded-lg border border-[#F6D8C1] bg-[#FFF8F2] px-3 py-2 sm:min-w-[125px] sm:text-right">
                          <p className="text-2xl font-black tracking-tight text-[#D96510] sm:text-3xl">
                            {formatPaise(plan.pricePaise)}
                          </p>

                          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-[#8993A1]">
                            /{plan.durationDays === 1
                              ? t("subscriptionDay")
                              : `${plan.durationDays} ${t("subscriptionDays")}`}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* BENEFITS */}
                    <div className="p-3 sm:p-4">
                      <h5 className="mb-3 text-[9px] font-extrabold uppercase tracking-wider text-[#77716B] sm:text-[10px]">
                        {t("subscriptionPlanBenefits")}
                      </h5>

                      <div className="space-y-2.5">
                        {plan.benefits.map((benefit, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-[10px] font-extrabold text-emerald-600">
                              ✓
                            </span>

                            <p className="text-xs leading-relaxed text-[#475569]">
                              {benefit}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* ERP THRESHOLD CONDITION */}
                      {plan.thresholdNote && (
                        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white text-sm">
                              💡
                            </span>

                            <p className="text-[10px] font-extrabold text-amber-900">
                              {t("subscriptionERPEarningCondition")}
                            </p>
                          </div>

                          <p className="mt-2 text-[10px] leading-relaxed text-amber-800 sm:text-xs">
                            {plan.thresholdNote}
                          </p>
                        </div>
                      )}

                      {/* ACTIVATION BUTTON */}
                      <button
                        type="button"
                        onClick={() => handlePurchase(plan)}
                        disabled={active || isProcessing}
                        className={`mt-4 min-h-10 w-full rounded-lg py-2.5 text-xs font-extrabold shadow-sm transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/15 sm:rounded-xl sm:text-sm ${
                          active
                            ? "cursor-default bg-emerald-600 text-white"
                            : "bg-[#F47B20] text-white hover:bg-[#D96510]"
                        } disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        {active
                          ? `✓ ${t("subscriptionCurrentlyActive")}`
                          : isProcessing
                            ? t("subscriptionOpeningPaymentButton")
                            : `${t("subscriptionActivateFor")} ${formatPaise(plan.pricePaise)}`}
                      </button>
                    </div>
                  </section>
                );
              })
            )}
          </div>
        )}

        {/* INFORMATIONAL FOOTER */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFF3E8] text-base sm:h-9 sm:w-9">
            🛡️
          </span>

          <div>
            <h4 className="text-[10px] font-extrabold text-[#142B49] sm:text-xs">
              {t("subscriptionSecurePayments")}
            </h4>

            <p className="mt-1 text-[10px] leading-relaxed text-[#77716B] sm:text-xs">
              {t("subscriptionPaymentDescription")}
            </p>
          </div>
        </div>
      </main>
    </CaptainShell>
  );
}

export default SubscriptionPlansView;
