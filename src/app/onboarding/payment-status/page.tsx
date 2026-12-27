"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

export default function PaymentStatusPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [fee, setFee] = useState("");
  const [status, setStatus] = useState("");

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        if (!user) {
          router.replace("/login");
          return;
        }

        return onSnapshot(doc(db, "captains", user.uid), (snap) => {
          if (!snap.exists()) {
            router.replace("/onboarding/module");
            return;
          }

          const data = snap.data();

          setFee(String(data.joiningFeeStatus ?? "PENDING"));
          setStatus(String(data.verificationStatus ?? "SUBMITTED"));

          if (data.verificationStatus === "ACTIVE") {
            if (data.onboardingMode === "RENTALS") {
              router.replace("/captain/rentals");
            } else if (data.onboardingMode === "LOGISTICS") {
              router.replace("/captain/logistics");
            } else if (data.onboardingMode === "PACKERS_MOVERS") {
              router.replace("/captain/packers");
            } else {
              router.replace("/select-service");
            }
          }
        });
      }),
    [router]
  );

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-4 py-8">
      <div className="mx-auto max-w-md space-y-5">
        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-6 text-white shadow-lg shadow-orange-200/50">
          <p className="text-sm font-medium text-orange-100">
            {t("paymentStatusBrand")}
          </p>

          <h1 className="mt-2 text-2xl font-bold">
            {t("paymentStatusTitle")}
          </h1>

          <p className="mt-2 text-sm leading-6 text-orange-50">
            {t("paymentStatusDescription")}
          </p>
        </div>

        {/* Payment status */}
        <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-[#888078]">
                {t("paymentStatusJoiningFee")}
              </p>

              <p className="mt-1 text-lg font-semibold text-[#242424]">
                {fee || t("paymentStatusChecking")}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl text-[#F47B20]">
              ₹
            </div>
          </div>
        </div>

        {/* Application status */}
        <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-[#888078]">
                {t("paymentStatusApplication")}
              </p>

              <p className="mt-1 text-lg font-semibold text-[#242424]">
                {status || t("paymentStatusChecking")}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl text-[#F47B20]">
              <span>✓</span>
            </div>
          </div>
        </div>

        {/* Important information */}
        <div className="rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
          <p className="text-sm font-semibold text-[#D96510]">
            {t("paymentStatusImportant")}
          </p>

          <p className="mt-2 text-sm leading-6 text-[#77716B]">
            {t("paymentStatusImportantDescription")}
          </p>
        </div>

        {/* Review status button */}
        <button
          className="w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
          onClick={() => router.push("/waiting-approval")}
        >
          {t("paymentStatusViewReview")} →
        </button>
      </div>
    </main>
  );
}
