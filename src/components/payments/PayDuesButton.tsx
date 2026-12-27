"use client";

import { useState } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "@/lib/firebase";
import { errMsg } from "@/hooks/useActiveTrip";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";
import { openRazorpay } from "@/lib/razorpay-checkout";

export default function PayDuesButton({
  duePaise,
}: {
  duePaise: number;
}) {
  const { t } = useLanguage();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (duePaise <= 0) return null;

  const pay = async () => {
    setBusy(true);
    setError(null);

    try {
      const r = await httpsCallable<
        unknown,
        { keyId: string; razorpayOrderId: string; amountPaise: number }
      >(
        functions,
        "createDuePaymentOrder",
      )({});
      await openRazorpay({ ...r.data, description: "Captain dues" });
    } catch (e) {
      setError(errMsg(e));
      setBusy(false);
    }
  };

  return (
    <div className="w-full space-y-3">
      {/* Payment Summary */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-[#D96510]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="M3 10h18M7 15h3" strokeLinecap="round" />
            </svg>
          </span>

          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#77716B]">
              {t("paymentOutstandingDues")}
            </p>
            <p className="text-lg font-extrabold tracking-tight text-[#142B49]">
              {formatPaise(duePaise)}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-[#F5D2B8] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#D96510]">
          {t("paymentPending")}
        </span>
      </div>

      {/* Payment Button */}
      <button
        type="button"
        disabled={busy}
        onClick={pay}
        className="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#F47B20] px-5 py-3 text-sm font-bold text-white shadow-[0_4px_12px_rgba(244,123,32,0.20)] transition-all duration-200 hover:bg-[#D96510] hover:shadow-[0_6px_16px_rgba(244,123,32,0.25)] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/40 focus:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
      >
        {busy ? (
          <>
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden="true"
            />
            {t("paymentOpening")}
          </>
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 10h18" strokeLinecap="round" />
            </svg>
            {t("paymentPayDues")} {formatPaise(duePaise)}
          </>
        )}
      </button>

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium leading-relaxed text-red-600"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
