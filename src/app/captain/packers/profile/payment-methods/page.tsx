
// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, onSnapshot } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";
// import { useRouter } from "next/navigation";
// import { auth, db, functions } from "@/lib/firebase";
// import ProfileSubpage from "@/components/profile/ProfileSubpage";

// type WalletData = {
//   duePaise?: number;
//   balancePaise?: number;
//   lastSettledAt?: any;
// };

// const ERP_UPI_ID = "juone.packers@upi";
// const ERP_QR_IMAGE = "/images/erp-qr.png";

// function formatRupees(paise: number) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     minimumFractionDigits: 0,
//   }).format(paise / 100);
// }

// export default function PackersPaymentMethodsPage() {
//   const router = useRouter();

//   const [loading, setLoading] = useState(true);
//   const [wallet, setWallet] = useState<WalletData | null>(null);
//   const [captainId, setCaptainId] = useState("");
//   const [amountRupees, setAmountRupees] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let unsubWallet: (() => void) | undefined;
//     let active = true;

//     const unsubAuth = onAuthStateChanged(auth, (user) => {
//       unsubWallet?.();

//       if (!active) return;

//       if (!user) {
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       const cid = user.uid;
//       setCaptainId(cid);
//       setLoading(true);

//       const walletRef = doc(db, "wallets", cid);

//       unsubWallet = onSnapshot(
//         walletRef,
//         (snap) => {
//           if (!active) return;

//           setWallet(
//             snap.exists()
//               ? (snap.data() as WalletData)
//               : { duePaise: 0, balancePaise: 0 }
//           );

//           setLoading(false);
//         },
//         () => {
//           if (!active) return;

//           setWallet({ duePaise: 0, balancePaise: 0 });
//           setLoading(false);
//         }
//       );
//     });

//     return () => {
//       active = false;
//       unsubAuth();
//       unsubWallet?.();
//     };
//   }, [router]);

//   const duePaise = wallet?.duePaise ?? 0;
//   const balancePaise = wallet?.balancePaise ?? 0;

//   async function handleMarkPaid() {
//     const rupees = Number(amountRupees);

//     if (!rupees || rupees <= 0) {
//       setError("Enter a valid amount in rupees");
//       return;
//     }

//     setSubmitting(true);
//     setError("");
//     setMessage("");

//     try {
//       const settleDue = httpsCallable(functions, "settleCaptainDue");

//       const result = await settleDue({
//         amountPaise: Math.round(rupees * 100),
//         method: "UPI_QR",
//         note: "Packers job commission settlement",
//       });

//       const data = result.data as {
//         success: boolean;
//         message?: string;
//       };

//       if (data.success) {
//         setMessage(
//           data.message || "Packers payment recorded. Wallet updated."
//         );
//         setAmountRupees("");
//       } else {
//         setError("Could not record payment. Try again.");
//       }
//     } catch (err: any) {
//       console.error(err);
//       setError(err?.message || "Failed to record payment");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   if (loading) {
//     return (
//       <ProfileSubpage
//         title="Payment & Dues"
//         description="Settle job dues and commissions for Packers & Movers"
//         backHref="/captain/packers/profile"
//       >
//         <div className="mx-auto w-full max-w-[1580px] px-3 sm:px-4">
//           <div className="rounded-[22px] border border-[#EEE5DD] bg-white py-14 text-center shadow-sm">
//             <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8D8] border-t-[#F47B20]" />
//             <p className="mt-4 text-sm font-medium text-[#777777]">
//               Loading wallet...
//             </p>
//           </div>
//         </div>
//       </ProfileSubpage>
//     );
//   }

//   return (
//     <ProfileSubpage
//       title="Payment & Dues"
//       description="Pay outstanding job commission dues to the company ERP."
//       backHref="/captain/packers/profile"
//     >
//       <main className="w-full min-w-0 bg-[#FFFAF6] pb-8">
//         <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 sm:px-4">

//           {/* Hero Banner */}
//           <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-8">
//             <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.04]" />
//             <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

//             <div className="relative flex items-center justify-between gap-5">
//               <div className="min-w-0">
//                 <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
//                   JU CAPTAIN · PACKERS & MOVERS
//                 </p>

//                 <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
//                   Payment & Dues
//                 </h2>

//                 <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
//                   Manage your wallet balance and settle outstanding job
//                   commission payments.
//                 </p>
//               </div>

//               <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-4xl sm:flex">
//                 💳
//               </div>
//             </div>
//           </section>

//           {/* Wallet Summary */}
//           <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

//             {/* Outstanding Due */}
//             <div className="flex min-h-[150px] items-center justify-between gap-4 rounded-[22px] border border-[#F4D7C3] bg-white p-5 shadow-sm sm:p-6">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#A36A43]">
//                   Outstanding Job Due
//                 </p>

//                 <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
//                   {formatRupees(duePaise)}
//                 </p>

//                 <p className="mt-2 text-sm text-[#888888]">
//                   Pending commission payment
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-3xl">
//                 📤
//               </div>
//             </div>

//             {/* Wallet Balance */}
//             <div className="flex min-h-[150px] items-center justify-between gap-4 rounded-[22px] border border-green-100 bg-white p-5 shadow-sm sm:p-6">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#438467]">
//                   Wallet Balance
//                 </p>

//                 <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
//                   {formatRupees(balancePaise)}
//                 </p>

//                 <p className="mt-2 text-sm text-[#888888]">
//                   Current available balance
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAFBF3] text-3xl">
//                 💰
//               </div>
//             </div>
//           </section>

//           {/* UPI Payment Section */}
//           <section className="overflow-hidden rounded-[24px] border border-[#EEE5DD] bg-white shadow-sm">
//             <div className="border-b border-[#F0EAE5] px-5 py-5 sm:px-7">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
//                   📱
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-extrabold text-[#142B49]">
//                     Pay via UPI QR
//                   </h3>

//                   <p className="mt-1 text-xs text-[#888888]">
//                     Packers ERP payment
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_1fr] md:items-center">

//               {/* Payment Instructions */}
//               <div>
//                 <p className="text-sm leading-6 text-[#777777]">
//                   Scan the QR code with any UPI app to settle job commissions.
//                   Enter the amount paid below and confirm your payment.
//                 </p>

//                 <div className="mt-5 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                   <p className="text-xs font-bold uppercase tracking-wider text-[#999999]">
//                     Company UPI ID
//                   </p>

//                   <p className="mt-2 break-all font-mono text-base font-bold text-[#142B49]">
//                     {ERP_UPI_ID}
//                   </p>
//                 </div>

//                 <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#FFF4E9] p-4">
//                   <span className="text-xl">ℹ️</span>
//                   <p className="text-xs leading-5 text-[#88552E]">
//                     Complete the payment using your UPI app, then enter the
//                     amount paid in the confirmation section.
//                   </p>
//                 </div>
//               </div>

//               {/* QR Code */}
//               <div className="flex flex-col items-center justify-center">
//                 <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#888888]">
//                   Scan to Pay
//                 </p>

//                 <div className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-[#EEE5DD] bg-[#FFFAF6] p-3">
//                   <span className="absolute text-sm font-medium text-[#999999]">
//                     QR Image
//                   </span>

//                   <img
//                     src={ERP_QR_IMAGE}
//                     alt="Packers UPI QR"
//                     className="relative z-10 h-full w-full object-contain"
//                     onError={(e) => {
//                       (e.target as HTMLImageElement).style.display = "none";
//                     }}
//                   />
//                 </div>

//                 <p className="mt-3 text-xs text-[#999999]">
//                   JUOne Packers ERP
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* Confirm Payment */}
//           <section className="overflow-hidden rounded-[24px] border border-[#EEE5DD] bg-white shadow-sm">
//             <div className="border-b border-[#F0EAE5] px-5 py-5 sm:px-7">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
//                   🧾
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-extrabold text-[#142B49]">
//                     Confirm Payment
//                   </h3>

//                   <p className="mt-1 text-xs text-[#888888]">
//                     Record your completed UPI payment
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="p-5 sm:p-7">
//               <label
//                 htmlFor="amountPaid"
//                 className="mb-2 block text-sm font-bold text-[#142B49]"
//               >
//                 Amount Paid (₹)
//               </label>

//               <input
//                 id="amountPaid"
//                 type="number"
//                 min="1"
//                 step="1"
//                 value={amountRupees}
//                 onChange={(e) => setAmountRupees(e.target.value)}
//                 placeholder="e.g. 1500"
//                 className="w-full rounded-xl border border-[#E5DED7] bg-[#FFFAF6] px-4 py-3 text-sm text-[#292929] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/15"
//               />

//               <button
//                 type="button"
//                 onClick={handleMarkPaid}
//                 disabled={submitting || !amountRupees}
//                 className="mt-5 w-full rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {submitting
//                   ? "Recording..."
//                   : "I have paid – Update wallet"}
//               </button>

//               {message && (
//                 <div className="mt-4 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
//                   <span className="font-bold">✓</span>
//                   <p>{message}</p>
//                 </div>
//               )}

//               {error && (
//                 <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//                   <span className="font-bold">!</span>
//                   <p>{error}</p>
//                 </div>
//               )}
//             </div>
//           </section>

//         </div>
//       </main>
//     </ProfileSubpage>
//   );
// }























"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { useRouter } from "next/navigation";

import { auth, db, functions } from "@/lib/firebase";
import ProfileSubpage from "@/components/profile/ProfileSubpage";
import { useLanguage } from "@/i18n/LanguageContext";

type WalletData = {
  duePaise?: number;
  balancePaise?: number;
  lastSettledAt?: any;
};

const ERP_UPI_ID = "juone.packers@upi";
const ERP_QR_IMAGE = "/images/erp-qr.png";

function formatRupees(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(paise / 100);
}

export default function PackersPaymentMethodsPage() {
  const router = useRouter();
  const { t } = useLanguage();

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
      setError(t("packersPaymentInvalidAmount"));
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
        note: "Packers job commission settlement",
      });

      const data = result.data as {
        success: boolean;
        message?: string;
      };

      if (data.success) {
        setMessage(
          data.message || t("packersPaymentRecordedSuccess")
        );
        setAmountRupees("");
      } else {
        setError(t("packersPaymentRecordFailed"));
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t("packersPaymentFailed"));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <ProfileSubpage
        title={t("packersPaymentPageTitle")}
        description={t("packersPaymentPageDescription")}
        backHref="/captain/packers/profile"
      >
        <div className="mx-auto w-full max-w-[1580px] px-3 sm:px-4">
          <div className="rounded-[22px] border border-[#EEE5DD] bg-white py-14 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8D8] border-t-[#F47B20]" />
            <p className="mt-4 text-sm font-medium text-[#777777]">
              {t("packersPaymentLoadingWallet")}
            </p>
          </div>
        </div>
      </ProfileSubpage>
    );
  }

  return (
    <ProfileSubpage
      title={t("packersPaymentPageTitle")}
      description={t("packersPaymentPageDescription")}
      backHref="/captain/packers/profile"
    >
      <main className="w-full min-w-0 bg-[#FFFAF6] pb-8">
        <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 sm:px-4">

          {/* HERO BANNER */}
          <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-8">
            <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

            <div className="relative flex items-center justify-between gap-5">
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
                  JU CAPTAIN · {t("packersCatalogServiceName")}
                </p>

                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {t("packersPaymentPageTitle")}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
                  {t("packersPaymentHeroDescription")}
                </p>
              </div>

              <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-4xl sm:flex">
                💳
              </div>
            </div>
          </section>

          {/* WALLET SUMMARY */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* OUTSTANDING DUE */}
            <div className="flex min-h-[150px] items-center justify-between gap-4 rounded-[22px] border border-[#F4D7C3] bg-white p-5 shadow-sm sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#A36A43]">
                  {t("packersPaymentOutstandingDue")}
                </p>

                <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
                  {formatRupees(duePaise)}
                </p>

                <p className="mt-2 text-sm text-[#888888]">
                  {t("packersPaymentPendingCommission")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-3xl">
                📤
              </div>
            </div>

            {/* WALLET BALANCE */}
            <div className="flex min-h-[150px] items-center justify-between gap-4 rounded-[22px] border border-green-100 bg-white p-5 shadow-sm sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#438467]">
                  {t("packersPaymentWalletBalance")}
                </p>

                <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
                  {formatRupees(balancePaise)}
                </p>

                <p className="mt-2 text-sm text-[#888888]">
                  {t("packersPaymentAvailableBalance")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAFBF3] text-3xl">
                💰
              </div>
            </div>
          </section>

          {/* UPI PAYMENT SECTION */}
          <section className="overflow-hidden rounded-[24px] border border-[#EEE5DD] bg-white shadow-sm">
            <div className="border-b border-[#F0EAE5] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
                  📱
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#142B49]">
                    {t("packersPaymentUPITitle")}
                  </h3>

                  <p className="mt-1 text-xs text-[#888888]">
                    {t("packersPaymentERPLabel")}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_1fr] md:items-center">

              {/* PAYMENT INSTRUCTIONS */}
              <div>
                <p className="text-sm leading-6 text-[#777777]">
                  {t("packersPaymentScanInstructions")}
                </p>

                <div className="mt-5 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#999999]">
                    {t("packersPaymentCompanyUPI")}
                  </p>

                  <p className="mt-2 break-all font-mono text-base font-bold text-[#142B49]">
                    {ERP_UPI_ID}
                  </p>
                </div>

                <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#FFF4E9] p-4">
                  <span className="text-xl">ℹ️</span>
                  <p className="text-xs leading-5 text-[#88552E]">
                    {t("packersPaymentConfirmationInstruction")}
                  </p>
                </div>
              </div>

              {/* QR CODE */}
              <div className="flex flex-col items-center justify-center">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#888888]">
                  {t("packersPaymentScanToPay")}
                </p>

                <div className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-[#EEE5DD] bg-[#FFFAF6] p-3">
                  <span className="absolute text-sm font-medium text-[#999999]">
                    {t("packersPaymentQRImage")}
                  </span>

                  <img
                    src={ERP_QR_IMAGE}
                    alt={t("packersPaymentQRAlt")}
                    className="relative z-10 h-full w-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                <p className="mt-3 text-xs text-[#999999]">
                  JUOne Packers ERP
                </p>
              </div>
            </div>
          </section>

          {/* CONFIRM PAYMENT */}
          <section className="overflow-hidden rounded-[24px] border border-[#EEE5DD] bg-white shadow-sm">
            <div className="border-b border-[#F0EAE5] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
                  🧾
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#142B49]">
                    {t("packersPaymentConfirmTitle")}
                  </h3>

                  <p className="mt-1 text-xs text-[#888888]">
                    {t("packersPaymentConfirmDescription")}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <label
                htmlFor="amountPaid"
                className="mb-2 block text-sm font-bold text-[#142B49]"
              >
                {t("packersPaymentAmountPaid")}
              </label>

              <input
                id="amountPaid"
                type="number"
                min="1"
                step="1"
                value={amountRupees}
                onChange={(e) => setAmountRupees(e.target.value)}
                placeholder={t("packersPaymentAmountPlaceholder")}
                className="w-full rounded-xl border border-[#E5DED7] bg-[#FFFAF6] px-4 py-3 text-sm text-[#292929] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/15"
              />

              <button
                type="button"
                onClick={handleMarkPaid}
                disabled={submitting || !amountRupees}
                className="mt-5 w-full rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? t("packersPaymentRecording")
                  : t("packersPaymentPaidButton")}
              </button>

              {message && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                  <span className="font-bold">✓</span>
                  <p>{message}</p>
                </div>
              )}

              {error && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <span className="font-bold">!</span>
                  <p>{error}</p>
                </div>
              )}
            </div>
          </section>

        </div>
      </main>
    </ProfileSubpage>
  );
}
