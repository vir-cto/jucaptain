// import React from "react";

// export interface LedgerRowProps {
//   date?: string;
//   description: string;
//   type?: string;
//   amountPaise: number;
//   balancePaise?: number;
//   status?: string;
//   referenceId?: string;
//   className?: string;
// }

// const LedgerRow: React.FC<LedgerRowProps> = ({
//   date,
//   description,
//   type,
//   amountPaise,
//   balancePaise,
//   status,
//   referenceId,
//   className = "",
// }) => {
//   const formatAmount = (paise: number) => {
//     const amount = Math.abs(paise) / 100;
//     return `₹${amount.toFixed(2)}`;
//   };

//   const isCredit = amountPaise >= 0;

//   const formatDate = (value?: string) => {
//     if (!value) {
//       return "--";
//     }

//     const dateValue = new Date(value);

//     if (Number.isNaN(dateValue.getTime())) {
//       return value;
//     }

//     return dateValue.toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const formatStatus = (value?: string) => {
//     if (!value) {
//       return null;
//     }

//     return value
//       .toLowerCase()
//       .split("_")
//       .map(
//         (word) => word.charAt(0).toUpperCase() + word.slice(1)
//       )
//       .join(" ");
//   };

//   const getStatusStyles = (value?: string) => {
//     const normalizedStatus = value?.toUpperCase();

//     if (
//       normalizedStatus === "PAID" ||
//       normalizedStatus === "COMPLETED" ||
//       normalizedStatus === "SETTLED"
//     ) {
//       return "border-green-200 bg-green-50 text-green-700";
//     }

//     if (normalizedStatus === "PENDING") {
//       return "border-amber-200 bg-amber-50 text-amber-700";
//     }

//     if (
//       normalizedStatus === "FAILED" ||
//       normalizedStatus === "REJECTED"
//     ) {
//       return "border-red-200 bg-red-50 text-red-700";
//     }

//     return "border-[#E9E2DC] bg-[#FFFAF6] text-[#77716B]";
//   };

//   return (
//     <div
//       className={`group w-full border-b border-[#EEE7E1] bg-white px-4 py-4 transition-all duration-200 last:border-b-0 hover:bg-[#FFFAF6] sm:px-5 sm:py-5 ${className}`}
//     >
//       <div className="flex items-center justify-between gap-3 sm:gap-5">
//         {/* Left Section */}
//         <div className="flex min-w-0 flex-1 items-start gap-3">
//           <div
//             className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-lg font-bold transition-transform duration-200 group-hover:scale-105 ${
//               isCredit
//                 ? "border-green-100 bg-green-50 text-green-600"
//                 : "border-red-100 bg-red-50 text-red-600"
//             }`}
//           >
//             {isCredit ? "+" : "−"}
//           </div>

//           <div className="min-w-0 flex-1">
//             <div className="flex flex-wrap items-center gap-2">
//               <h3 className="truncate text-sm font-bold text-[#142B49] sm:text-base">
//                 {description}
//               </h3>

//               {type && (
//                 <span className="shrink-0 rounded-lg border border-[#F0E5DC] bg-[#FFF7F0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#A36A43]">
//                   {formatStatus(type)}
//                 </span>
//               )}
//             </div>

//             <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#888078]">
//               {date && <span>{formatDate(date)}</span>}

//               {referenceId && (
//                 <span className="max-w-full truncate">
//                   Ref: {referenceId}
//                 </span>
//               )}
//             </div>

//             {status && (
//               <div className="mt-2.5">
//                 <span
//                   className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide ${getStatusStyles(status)}`}
//                 >
//                   {formatStatus(status)}
//                 </span>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="shrink-0 text-right">
//           <p
//             className={`text-sm font-extrabold tracking-tight sm:text-base ${
//               isCredit ? "text-green-600" : "text-red-600"
//             }`}
//           >
//             {isCredit ? "+" : "−"}
//             {formatAmount(amountPaise)}
//           </p>

//           {balancePaise !== undefined && (
//             <p className="mt-1.5 text-[10px] font-medium text-[#999999] sm:text-xs">
//               Balance
//               <span className="ml-1 font-bold text-[#142B49]">
//                 {formatAmount(balancePaise)}
//               </span>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LedgerRow;
















"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface LedgerRowProps {
  date?: string;
  description: string;
  type?: string;
  amountPaise: number;
  balancePaise?: number;
  status?: string;
  referenceId?: string;
  className?: string;
}

const LedgerRow: React.FC<LedgerRowProps> = ({
  date,
  description,
  type,
  amountPaise,
  balancePaise,
  status,
  referenceId,
  className = "",
}) => {
  const { t } = useLanguage();

  const formatAmount = (paise: number) => {
    const amount = Math.abs(paise) / 100;
    return `₹${amount.toFixed(2)}`;
  };

  const isCredit = amountPaise >= 0;

  const formatDate = (value?: string) => {
    if (!value) {
      return "--";
    }

    const dateValue = new Date(value);

    if (Number.isNaN(dateValue.getTime())) {
      return value;
    }

    return dateValue.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatStatus = (value?: string) => {
    if (!value) {
      return null;
    }

    const normalized = value.toUpperCase().replace(/[\s-]+/g, "_");

    const translations: Record<string, string> = {
      CREDIT: t("ledgerCredit"),
      DEBIT: t("ledgerDebit"),
      PAID: t("ledgerPaid"),
      COMPLETED: t("ledgerCompleted"),
      SETTLED: t("ledgerSettled"),
      PENDING: t("ledgerPending"),
      FAILED: t("ledgerFailed"),
      REJECTED: t("ledgerRejected"),
    };

    if (translations[normalized]) {
      return translations[normalized];
    }

    return value
      .toLowerCase()
      .split(/[_\s-]+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getStatusStyles = (value?: string) => {
    const normalizedStatus = value?.toUpperCase();

    if (
      normalizedStatus === "PAID" ||
      normalizedStatus === "COMPLETED" ||
      normalizedStatus === "SETTLED"
    ) {
      return "border-green-200 bg-green-50 text-green-700";
    }

    if (normalizedStatus === "PENDING") {
      return "border-amber-200 bg-amber-50 text-amber-700";
    }

    if (
      normalizedStatus === "FAILED" ||
      normalizedStatus === "REJECTED"
    ) {
      return "border-red-200 bg-red-50 text-red-700";
    }

    return "border-[#E9E2DC] bg-[#FFFAF6] text-[#77716B]";
  };

  return (
    <div
      className={`group w-full border-b border-[#EEE7E1] bg-white px-4 py-4 transition-all duration-200 last:border-b-0 hover:bg-[#FFFAF6] sm:px-5 sm:py-5 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 sm:gap-5">
        {/* Left Section */}
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-lg font-bold transition-transform duration-200 group-hover:scale-105 ${
              isCredit
                ? "border-green-100 bg-green-50 text-green-600"
                : "border-red-100 bg-red-50 text-red-600"
            }`}
          >
            {isCredit ? "+" : "−"}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-bold text-[#142B49] sm:text-base">
                {description}
              </h3>

              {type && (
                <span className="shrink-0 rounded-lg border border-[#F0E5DC] bg-[#FFF7F0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#A36A43]">
                  {formatStatus(type)}
                </span>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#888078]">
              {date && <span>{formatDate(date)}</span>}

              {referenceId && (
                <span className="max-w-full truncate">
                  {t("ledgerReference")} {referenceId}
                </span>
              )}
            </div>

            {status && (
              <div className="mt-2.5">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide ${getStatusStyles(status)}`}
                >
                  {formatStatus(status)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Section */}
        <div className="shrink-0 text-right">
          <p
            className={`text-sm font-extrabold tracking-tight sm:text-base ${
              isCredit ? "text-green-600" : "text-red-600"
            }`}
          >
            {isCredit ? "+" : "−"}
            {formatAmount(amountPaise)}
          </p>

          {balancePaise !== undefined && (
            <p className="mt-1.5 text-[10px] font-medium text-[#999999] sm:text-xs">
              {t("ledgerBalance")}
              <span className="ml-1 font-bold text-[#142B49]">
                {formatAmount(balancePaise)}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LedgerRow;
