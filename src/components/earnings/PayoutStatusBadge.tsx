// import React from "react";

// export interface PayoutStatusBadgeProps {
//   status: string;
//   label?: string;
//   size?: "small" | "medium" | "large";
//   className?: string;
// }

// const PayoutStatusBadge: React.FC<PayoutStatusBadgeProps> = ({
//   status,
//   label,
//   size = "medium",
//   className = "",
// }) => {
//   const normalizedStatus = status.toUpperCase();

//   const statusStyles: Record<
//     string,
//     {
//       container: string;
//       dot: string;
//     }
//   > = {
//     PENDING: {
//       container: "border border-amber-200 bg-amber-50 text-amber-700",
//       dot: "bg-amber-500",
//     },

//     PROCESSING: {
//       container: "border border-blue-200 bg-blue-50 text-blue-700",
//       dot: "bg-blue-500",
//     },

//     PAID: {
//       container: "border border-green-200 bg-green-50 text-green-700",
//       dot: "bg-green-500",
//     },

//     COMPLETED: {
//       container: "border border-green-200 bg-green-50 text-green-700",
//       dot: "bg-green-500",
//     },

//     SETTLED: {
//       container: "border border-green-200 bg-green-50 text-green-700",
//       dot: "bg-green-500",
//     },

//     FAILED: {
//       container: "border border-red-200 bg-red-50 text-red-700",
//       dot: "bg-red-500",
//     },

//     REJECTED: {
//       container: "border border-red-200 bg-red-50 text-red-700",
//       dot: "bg-red-500",
//     },

//     CANCELLED: {
//       container: "border border-red-200 bg-red-50 text-red-700",
//       dot: "bg-red-500",
//     },

//     ON_HOLD: {
//       container: "border border-[#F5C49F] bg-[#FFF3E8] text-[#C45B16]",
//       dot: "bg-[#F47B20]",
//     },

//     HOLD: {
//       container: "border border-[#F5C49F] bg-[#FFF3E8] text-[#C45B16]",
//       dot: "bg-[#F47B20]",
//     },

//     INITIATED: {
//       container: "border border-[#E9E2DC] bg-[#FFFAF6] text-[#77716B]",
//       dot: "bg-[#99918A]",
//     },
//   };

//   const sizeStyles = {
//     small: "px-2.5 py-1 text-[11px]",
//     medium: "px-3 py-1.5 text-xs sm:text-sm",
//     large: "px-3.5 py-2 text-sm sm:text-base",
//   };

//   const currentStyle = statusStyles[normalizedStatus] || {
//     container: "border border-[#E9E2DC] bg-[#FFFAF6] text-[#77716B]",
//     dot: "bg-[#99918A]",
//   };

//   const formatStatus = (value: string) => {
//     return value
//       .toLowerCase()
//       .split("_")
//       .map(
//         (word) => word.charAt(0).toUpperCase() + word.slice(1)
//       )
//       .join(" ");
//   };

//   return (
//     <span
//       className={`inline-flex items-center gap-2 rounded-full font-bold tracking-tight shadow-[0_1px_2px_rgba(20,43,73,0.04)] transition-all duration-200 ${currentStyle.container} ${sizeStyles[size]} ${className}`}
//     >
//       <span
//         className={`h-2 w-2 shrink-0 rounded-full ring-2 ring-white ${currentStyle.dot}`}
//         aria-hidden="true"
//       />

//       <span>{label || formatStatus(status)}</span>
//     </span>
//   );
// };

// export default PayoutStatusBadge;










"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface PayoutStatusBadgeProps {
  status: string;
  label?: string;
  size?: "small" | "medium" | "large";
  className?: string;
}

const PayoutStatusBadge: React.FC<PayoutStatusBadgeProps> = ({
  status,
  label,
  size = "medium",
  className = "",
}) => {
  const { t } = useLanguage();

  const normalizedStatus = status.toUpperCase();

  const statusStyles: Record<
    string,
    {
      container: string;
      dot: string;
    }
  > = {
    PENDING: {
      container: "border border-amber-200 bg-amber-50 text-amber-700",
      dot: "bg-amber-500",
    },

    PROCESSING: {
      container: "border border-blue-200 bg-blue-50 text-blue-700",
      dot: "bg-blue-500",
    },

    PAID: {
      container: "border border-green-200 bg-green-50 text-green-700",
      dot: "bg-green-500",
    },

    COMPLETED: {
      container: "border border-green-200 bg-green-50 text-green-700",
      dot: "bg-green-500",
    },

    SETTLED: {
      container: "border border-green-200 bg-green-50 text-green-700",
      dot: "bg-green-500",
    },

    FAILED: {
      container: "border border-red-200 bg-red-50 text-red-700",
      dot: "bg-red-500",
    },

    REJECTED: {
      container: "border border-red-200 bg-red-50 text-red-700",
      dot: "bg-red-500",
    },

    CANCELLED: {
      container: "border border-red-200 bg-red-50 text-red-700",
      dot: "bg-red-500",
    },

    ON_HOLD: {
      container: "border border-[#F5C49F] bg-[#FFF3E8] text-[#C45B16]",
      dot: "bg-[#F47B20]",
    },

    HOLD: {
      container: "border border-[#F5C49F] bg-[#FFF3E8] text-[#C45B16]",
      dot: "bg-[#F47B20]",
    },

    INITIATED: {
      container: "border border-[#E9E2DC] bg-[#FFFAF6] text-[#77716B]",
      dot: "bg-[#99918A]",
    },
  };

  const statusTranslationKeys: Record<string, string> = {
    PENDING: "payoutPending",
    PROCESSING: "payoutProcessing",
    PAID: "payoutPaid",
    COMPLETED: "payoutCompleted",
    SETTLED: "payoutSettled",
    FAILED: "payoutFailed",
    REJECTED: "payoutRejected",
    CANCELLED: "payoutCancelled",
    ON_HOLD: "payoutOnHold",
    HOLD: "payoutHold",
    INITIATED: "payoutInitiated",
  };

  const sizeStyles = {
    small: "px-2.5 py-1 text-[11px]",
    medium: "px-3 py-1.5 text-xs sm:text-sm",
    large: "px-3.5 py-2 text-sm sm:text-base",
  };

  const currentStyle = statusStyles[normalizedStatus] || {
    container: "border border-[#E9E2DC] bg-[#FFFAF6] text-[#77716B]",
    dot: "bg-[#99918A]",
  };

  const formatStatus = (value: string) => {
    return value
      .toLowerCase()
      .split("_")
      .map(
        (word) => word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");
  };

  const getStatusLabel = () => {
    if (label) {
      return label;
    }

    const translationKey = statusTranslationKeys[normalizedStatus];

    if (translationKey) {
      return t(translationKey as Parameters<typeof t>[0]);
    }

    return formatStatus(status);
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-bold tracking-tight shadow-[0_1px_2px_rgba(20,43,73,0.04)] transition-all duration-200 ${currentStyle.container} ${sizeStyles[size]} ${className}`}
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full ring-2 ring-white ${currentStyle.dot}`}
        aria-hidden="true"
      />

      <span>{getStatusLabel()}</span>
    </span>
  );
};

export default PayoutStatusBadge;
