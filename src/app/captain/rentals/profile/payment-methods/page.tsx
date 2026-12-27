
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

// const ERP_UPI_ID = "juone.rentals@upi";
// const ERP_QR_IMAGE = "/images/erp-qr.png";

// function formatRupees(paise: number) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     minimumFractionDigits: 0,
//   }).format(paise / 100);
// }

// export default function RentalsPaymentMethodsPage() {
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
//         note: "Rentals platform dues settlement",
//       });

//       const data = result.data as {
//         success: boolean;
//         message?: string;
//       };

//       if (data.success) {
//         setMessage(
//           data.message || "Rentals payment recorded. Wallet updated."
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
//         description="Settle platform commission and deposits for Vehicle Rentals"
//         backHref="/captain/rentals/profile"
//       >
//         <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-10 text-center">
//           <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
//             💳
//           </div>

//           <p className="text-sm font-semibold text-[#142B49]">
//             Loading wallet...
//           </p>

//           <p className="mt-1 text-xs text-gray-500">
//             Please wait while your wallet details are retrieved.
//           </p>
//         </div>
//       </ProfileSubpage>
//     );
//   }

//   return (
//     <ProfileSubpage
//       title="Payment & Dues"
//       description="Pay outstanding rental platform fees or deposit balances to the company ERP."
//       backHref="/captain/rentals/profile"
//     >
//       <div className="w-full space-y-6">

//         {/* Page banner */}
//         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
//           <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />

//           <div className="relative flex flex-wrap items-center justify-between gap-4">
//             <div>
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />

//                 <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
//                   JU Rentals
//                 </span>
//               </div>

//               <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
//                 Payments & Wallet
//               </h2>

//               <p className="mt-2 text-sm text-blue-100">
//                 Manage your rental platform dues and wallet balance.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
//               💳
//             </div>
//           </div>
//         </section>

//         {/* Wallet summary */}
//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//           {/* Outstanding due */}
//           <div className="relative overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-br from-[#FFF3E8] to-white p-5 shadow-sm">
//             <div className="flex items-center justify-between gap-3">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wide text-[#9A5A2A]">
//                   Outstanding Platform Due
//                 </p>

//                 <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#D96510] sm:text-3xl">
//                   {formatRupees(duePaise)}
//                 </p>

//                 <p className="mt-1 text-xs text-gray-500">
//                   Amount payable to the company
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
//                 ₹
//               </div>
//             </div>
//           </div>

//           {/* Wallet balance */}
//           <div className="relative overflow-hidden rounded-2xl border border-[#D8E7F2] bg-gradient-to-br from-[#EDF6FC] to-white p-5 shadow-sm">
//             <div className="flex items-center justify-between gap-3">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wide text-[#45677F]">
//                   Wallet Balance
//                 </p>

//                 <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#193653] sm:text-3xl">
//                   {formatRupees(balancePaise)}
//                 </p>

//                 <p className="mt-1 text-xs text-gray-500">
//                   Current wallet balance
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
//                 👛
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Payment section */}
//         <div className="flex w-full flex-col gap-6">

//           {/* UPI QR card */}
//           <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
//                 📱
//               </div>

//               <div>
//                 <h3 className="text-sm font-bold text-[#142B49]">
//                   Pay via UPI QR
//                 </h3>

//                 <p className="mt-1 text-xs text-gray-500">
//                   Rentals ERP payment
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-col items-center gap-5 p-5 text-center sm:p-7">
//               <p className="max-w-md text-sm leading-6 text-gray-500">
//                 Scan the QR code using any UPI app to settle your rental
//                 platform dues.
//               </p>

//               <div className="flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-orange-100 bg-[#FFFAF6] p-3 shadow-sm">
//                 <img
//                   src={ERP_QR_IMAGE}
//                   alt="Rentals UPI QR"
//                   className="h-full w-full object-contain"
//                   onError={(e) => {
//                     (e.target as HTMLImageElement).style.display = "none";
//                   }}
//                 />
//               </div>

//               <div className="w-full rounded-xl border border-orange-100 bg-[#FFFAF6] p-4">
//                 <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
//                   Company UPI ID
//                 </p>

//                 <p className="mt-2 break-all font-mono text-sm font-bold text-[#142B49]">
//                   {ERP_UPI_ID}
//                 </p>
//               </div>

//               <div className="flex w-full items-start gap-2 text-left text-xs leading-5 text-gray-500">
//                 <span className="text-base">ℹ️</span>

//                 <p>
//                   After completing your UPI payment, enter the amount paid
//                   in the confirmation section.
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* Confirm payment card */}
//           <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
//                 🧾
//               </div>

//               <div>
//                 <h3 className="text-sm font-bold text-[#142B49]">
//                   Confirm Payment
//                 </h3>

//                 <p className="mt-1 text-xs text-gray-500">
//                   Record your completed UPI payment
//                 </p>
//               </div>
//             </div>

//             <div className="space-y-5 p-5 sm:p-6">

//               {/* Outstanding amount */}
//               <div className="rounded-2xl border border-orange-100 bg-[#FFFAF6] p-4">
//                 <p className="text-xs font-semibold text-gray-500">
//                   Current outstanding due
//                 </p>

//                 <p className="mt-1 text-2xl font-extrabold text-[#D96510]">
//                   {formatRupees(duePaise)}
//                 </p>
//               </div>

//               {/* Amount input */}
//               <div>
//                 <label
//                   htmlFor="amountRupees"
//                   className="mb-2 block text-sm font-bold text-[#142B49]"
//                 >
//                   Amount Paid (₹)
//                 </label>

//                 <div className="relative">
//                   <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-gray-500">
//                     ₹
//                   </span>

//                   <input
//                     id="amountRupees"
//                     type="number"
//                     min="1"
//                     step="1"
//                     value={amountRupees}
//                     onChange={(e) => setAmountRupees(e.target.value)}
//                     placeholder="e.g. 1000"
//                     className="w-full rounded-xl border border-[#EADFD5] bg-white py-3 pl-9 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
//                   />
//                 </div>
//               </div>

//               {/* Confirm button */}
//               <button
//                 type="button"
//                 onClick={handleMarkPaid}
//                 disabled={submitting || !amountRupees}
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 <span>✓</span>

//                 {submitting
//                   ? "Recording..."
//                   : "I have paid – Update wallet"}
//               </button>

//               {/* Success message */}
//               {message && (
//                 <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
//                   <span className="text-base">✓</span>
//                   <p>{message}</p>
//                 </div>
//               )}

//               {/* Error message */}
//               {error && (
//                 <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
//                   <span className="text-base">⚠️</span>
//                   <p>{error}</p>
//                 </div>
//               )}

//               {/* Footer note */}
//               <div className="flex items-start gap-2 border-t border-[#F0E5DC] pt-4 text-xs leading-5 text-gray-500">
//                 <span className="text-base">🔒</span>

//                 <p>
//                   Your payment confirmation is submitted to the company
//                   ERP for wallet updating.
//                 </p>
//               </div>
//             </div>
//           </section>
//         </div>
//       </div>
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

const ERP_UPI_ID = "juone.rentals@upi";
const ERP_QR_IMAGE = "/images/erp-qr.png";

function formatRupees(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(paise / 100);
}

export default function RentalsPaymentMethodsPage() {
  const { t } = useLanguage();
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
      setError(t("rentalsPaymentInvalidAmount"));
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
        note: "Rentals platform dues settlement",
      });

      const data = result.data as {
        success: boolean;
        message?: string;
      };

      if (data.success) {
        setMessage(
          data.message || t("rentalsPaymentRecordedSuccess")
        );
        setAmountRupees("");
      } else {
        setError(t("rentalsPaymentRecordFailed"));
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t("rentalsPaymentRecordError"));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <ProfileSubpage
        title={t("rentalsPaymentPageTitle")}
        description={t("rentalsPaymentPageDescription")}
        backHref="/captain/rentals/profile"
      >
        <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
            💳
          </div>

          <p className="text-sm font-semibold text-[#142B49]">
            {t("rentalsPaymentLoadingWallet")}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            {t("rentalsPaymentWaitForWallet")}
          </p>
        </div>
      </ProfileSubpage>
    );
  }

  return (
    <ProfileSubpage
      title={t("rentalsPaymentPageTitle")}
      description={t("rentalsPaymentPageDescription")}
      backHref="/captain/rentals/profile"
    >
      <div className="w-full space-y-6">
        {/* Page banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
          <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F47B20]" />

                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                  JU Rentals
                </span>
              </div>

              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                {t("rentalsPaymentHeroTitle")}
              </h2>

              <p className="mt-2 text-sm text-blue-100">
                {t("rentalsPaymentHeroDescription")}
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
              💳
            </div>
          </div>
        </section>

        {/* Wallet summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Outstanding due */}
          <div className="relative overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-br from-[#FFF3E8] to-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#9A5A2A]">
                  {t("rentalsPaymentOutstandingDue")}
                </p>

                <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#D96510] sm:text-3xl">
                  {formatRupees(duePaise)}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {t("rentalsPaymentPayableToCompany")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                ₹
              </div>
            </div>
          </div>

          {/* Wallet balance */}
          <div className="relative overflow-hidden rounded-2xl border border-[#D8E7F2] bg-gradient-to-br from-[#EDF6FC] to-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#45677F]">
                  {t("rentalsPaymentWalletBalance")}
                </p>

                <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#193653] sm:text-3xl">
                  {formatRupees(balancePaise)}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {t("rentalsPaymentCurrentBalance")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                👛
              </div>
            </div>
          </div>
        </section>

        {/* Payment section */}
        <div className="flex w-full flex-col gap-6">
          {/* UPI QR card */}
          <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                📱
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142B49]">
                  {t("rentalsPaymentUpiTitle")}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {t("rentalsPaymentErpSubtitle")}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-5 p-5 text-center sm:p-7">
              <p className="max-w-md text-sm leading-6 text-gray-500">
                {t("rentalsPaymentScanInstructions")}
              </p>

              <div className="flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-orange-100 bg-[#FFFAF6] p-3 shadow-sm">
                <img
                  src={ERP_QR_IMAGE}
                  alt={t("rentalsPaymentQrAlt")}
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>

              <div className="w-full rounded-xl border border-orange-100 bg-[#FFFAF6] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
                  {t("rentalsPaymentCompanyUpiId")}
                </p>

                <p className="mt-2 break-all font-mono text-sm font-bold text-[#142B49]">
                  {ERP_UPI_ID}
                </p>
              </div>

              <div className="flex w-full items-start gap-2 text-left text-xs leading-5 text-gray-500">
                <span className="text-base">ℹ️</span>

                <p>{t("rentalsPaymentAfterUpiPayment")}</p>
              </div>
            </div>
          </section>

          {/* Confirm payment card */}
          <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                🧾
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142B49]">
                  {t("rentalsPaymentConfirmTitle")}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {t("rentalsPaymentConfirmSubtitle")}
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* Outstanding amount */}
              <div className="rounded-2xl border border-orange-100 bg-[#FFFAF6] p-4">
                <p className="text-xs font-semibold text-gray-500">
                  {t("rentalsPaymentCurrentDue")}
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#D96510]">
                  {formatRupees(duePaise)}
                </p>
              </div>

              {/* Amount input */}
              <div>
                <label
                  htmlFor="amountRupees"
                  className="mb-2 block text-sm font-bold text-[#142B49]"
                >
                  {t("rentalsPaymentAmountPaid")}
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-gray-500">
                    ₹
                  </span>

                  <input
                    id="amountRupees"
                    type="number"
                    min="1"
                    step="1"
                    value={amountRupees}
                    onChange={(e) => setAmountRupees(e.target.value)}
                    placeholder={t("rentalsPaymentAmountPlaceholder")}
                    className="w-full rounded-xl border border-[#EADFD5] bg-white py-3 pl-9 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              {/* Confirm button */}
              <button
                type="button"
                onClick={handleMarkPaid}
                disabled={submitting || !amountRupees}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>✓</span>

                {submitting
                  ? t("rentalsPaymentRecording")
                  : t("rentalsPaymentMarkPaid")}
              </button>

              {/* Success message */}
              {message && (
                <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                  <span className="text-base">✓</span>
                  <p>{message}</p>
                </div>
              )}

              {/* Error message */}
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <span className="text-base">⚠️</span>
                  <p>{error}</p>
                </div>
              )}

              {/* Footer note */}
              <div className="flex items-start gap-2 border-t border-[#F0E5DC] pt-4 text-xs leading-5 text-gray-500">
                <span className="text-base">🔒</span>

                <p>{t("rentalsPaymentFooterNote")}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </ProfileSubpage>
  );
}
