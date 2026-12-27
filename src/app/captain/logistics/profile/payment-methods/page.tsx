
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { useRouter } from "next/navigation";
import { auth, db, functions } from "@/lib/firebase";
import ProfileSubpage from "@/components/profile/ProfileSubpage";

type WalletData = {
  duePaise?: number;
  balancePaise?: number;
  lastSettledAt?: any;
};

const ERP_UPI_ID = "juone.logistics@upi";
const ERP_QR_IMAGE = "/images/erp-qr.png";

function formatRupees(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(paise / 100);
}

export default function LogisticsPaymentMethodsPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [captainId, setCaptainId] = useState("");
  const [amountRupees, setAmountRupees] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubWallet: (() => void) | undefined;
    let active = true;

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      unsubWallet?.();

      if (!active) return;

      if (!user) {
        setLoading(false);
        router.replace("/");
        return;
      }

      const cid = user.uid;
      setCaptainId(cid);
      setLoading(true);

      const walletRef = doc(db, "wallets", cid);

      unsubWallet = onSnapshot(
        walletRef,
        (snap) => {
          if (!active) return;

          setWallet(
            snap.exists()
              ? (snap.data() as WalletData)
              : { duePaise: 0, balancePaise: 0 }
          );

          setLoading(false);
        },
        () => {
          if (!active) return;

          setWallet({ duePaise: 0, balancePaise: 0 });
          setLoading(false);
        }
      );
    });

    return () => {
      active = false;
      unsubAuth();
      unsubWallet?.();
    };
  }, [router]);

  const duePaise = wallet?.duePaise ?? 0;
  const balancePaise = wallet?.balancePaise ?? 0;

  async function handleMarkPaid() {
    const rupees = Number(amountRupees);

    if (!rupees || rupees <= 0) {
      setError("Enter a valid amount in rupees");
      return;
    }

    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const settleDue = httpsCallable(functions, "settleCaptainDue");

      const result = await settleDue({
        amountPaise: Math.round(rupees * 100),
        method: "UPI_QR",
        note: "Logistics parcel COD settlement",
      });

      const data = result.data as {
        success: boolean;
        message?: string;
      };

      if (data.success) {
        setMessage(
          data.message || "Logistics payment recorded. Wallet updated."
        );
        setAmountRupees("");
      } else {
        setError("Could not record payment. Try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to record payment");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#F0E5DC] bg-white px-5 py-5 text-base text-[#292524] outline-none transition placeholder:text-[#A8A29E] focus:border-[#F47B20] focus:ring-4 focus:ring-orange-100/70";

  if (loading) {
    return (
      <ProfileSubpage
        title="Payment & COD Dues"
        description="Settle cash on delivery and platform dues for Logistics"
        backHref="/captain/logistics/profile"
      >
        <div className="flex min-h-64 w-full flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white">
          <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
          <p className="mt-4 text-sm font-semibold text-[#777777]">
            Loading wallet...
          </p>
        </div>
      </ProfileSubpage>
    );
  }

  return (
    <ProfileSubpage
      title="Payment & COD Dues"
      description="Pay outstanding parcel COD cash collections to the company ERP."
      backHref="/captain/logistics/profile"
    >
      <div className="w-full min-w-0 max-w-full space-y-7 overflow-x-hidden">

        {/* PAGE HEADER */}
        <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute bottom-[-90px] right-40 h-44 w-44 rounded-full bg-[#F47B20]/15" />

          <div className="relative flex items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4A261] sm:text-sm">
                JU Logistics
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                Payment & COD Dues
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Manage your wallet balance and settle outstanding cash
                on delivery collections.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
              💳
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
        </section>

        {/* WALLET SUMMARY */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* OUTSTANDING DUES */}
          <div className="relative overflow-hidden rounded-3xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-red-800">
                  Outstanding COD / Commission Due
                </p>

                <p className="mt-4 text-3xl font-black tracking-tight text-red-900 sm:text-4xl">
                  {formatRupees(duePaise)}
                </p>

                <p className="mt-2 text-xs font-medium text-red-600">
                  Amount pending for settlement
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-2xl">
                📋
              </div>
            </div>
          </div>

          {/* WALLET BALANCE */}
          <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-emerald-800">
                  Wallet Balance
                </p>

                <p className="mt-4 text-3xl font-black tracking-tight text-emerald-900 sm:text-4xl">
                  {formatRupees(balancePaise)}
                </p>

                <p className="mt-2 text-xs font-medium text-emerald-600">
                  Available wallet balance
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                💰
              </div>
            </div>
          </div>
        </section>

        {/* PAYMENT CARDS */}
        <div className="grid w-full min-w-0 max-w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">

          {/* UPI QR PAYMENT */}
          <section className="flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition hover:shadow-md">
            <div className="border-b border-[#F0E5DC] bg-[#FFFCF9] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-2xl">
                  📱
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#142B49]">
                    Pay via UPI QR
                  </h3>
                  <p className="mt-1 text-xs text-[#888888]">
                    Logistics ERP payment
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <p className="text-sm leading-6 text-[#777777]">
                Scan the QR code with any UPI app to settle collected COD
                amount. Enter the amount and confirm below.
              </p>

              <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#F0E5DC] bg-[#FFFAF6] p-5 sm:p-7">
                <div className="relative flex h-56 w-56 max-w-full items-center justify-center rounded-2xl border border-[#F0E5DC] bg-white p-3 shadow-sm">
                  <img
                    src={ERP_QR_IMAGE}
                    alt="Logistics UPI QR"
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#999999]">
                  UPI ID
                </p>

                <p className="mt-2 break-all rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-center text-sm font-bold text-[#D96510]">
                  {ERP_UPI_ID}
                </p>
              </div>
            </div>
          </section>

          {/* CONFIRM PAYMENT - LARGER CARD */}
          <section className="flex min-h-[580px] w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-md transition hover:shadow-lg">

            {/* CARD HEADER */}
            <div className="border-b border-[#F0E5DC] bg-[#FFFCF9] px-6 py-6 sm:px-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-2xl">
                  🧾
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-[#142B49] sm:text-2xl">
                    Confirm Payment
                  </h3>

                  <p className="mt-1 text-sm text-[#888888]">
                    Record your COD settlement
                  </p>
                </div>
              </div>
            </div>

            {/* CARD CONTENT */}
            <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-9">

              {/* OUTSTANDING AMOUNT */}
              <div className="rounded-2xl border border-[#F8EDE3] bg-[#FFFAF6] p-6 sm:p-7">
                <p className="text-sm font-bold uppercase tracking-wider text-[#999999]">
                  Outstanding Amount
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-[#D96510] sm:text-4xl">
                  {formatRupees(duePaise)}
                </p>
              </div>

              {/* AMOUNT INPUT */}
              <div className="mt-8">
                <label className="mb-3 block text-base font-bold text-[#292524]">
                  Amount Paid (₹)
                </label>

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={amountRupees}
                  onChange={(e) => setAmountRupees(e.target.value)}
                  placeholder="e.g. 500"
                  className={inputClass}
                />

                <p className="mt-3 text-sm leading-6 text-[#999999]">
                  Enter the amount you have paid using the UPI QR.
                </p>
              </div>

              {/* PAYMENT BUTTON */}
              <button
                onClick={handleMarkPaid}
                disabled={submitting || !amountRupees}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-5 text-base font-extrabold text-white shadow-lg shadow-orange-200/50 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? "Recording..."
                  : "I have paid – Update wallet"}
              </button>

              {/* SUCCESS MESSAGE */}
              {message && (
                <p className="mt-5 rounded-xl border border-green-100 bg-green-50 p-4 text-sm font-medium leading-6 text-green-800">
                  ✓ {message}
                </p>
              )}

              {/* ERROR MESSAGE */}
              {error && (
                <p className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium leading-6 text-red-700">
                  {error}
                </p>
              )}

              <div className="mt-auto pt-7">
                <div className="border-t border-[#F0E5DC] pt-5">
                  <p className="text-center text-xs leading-5 text-[#999999]">
                    Make sure the payment is completed before updating
                    your wallet.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* FOOTER */}
        <p className="pb-3 text-center text-xs font-medium text-[#AAAAAA]">
          JU Captain · Logistics Payments
        </p>
      </div>
    </ProfileSubpage>
  );
}
