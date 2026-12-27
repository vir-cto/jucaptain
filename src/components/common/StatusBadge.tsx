// import React from "react";

// export interface StatusBadgeProps {
//   status: string;
//   label?: string;
//   size?: "small" | "medium" | "large";
//   className?: string;
// }

// const StatusBadge: React.FC<StatusBadgeProps> = ({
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
//     ACTIVE: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     ONLINE: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     AVAILABLE: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     BUSY: {
//       container: "border-amber-200 bg-amber-50 text-amber-800",
//       dot: "bg-amber-500",
//     },
//     PENDING: {
//       container: "border-amber-200 bg-amber-50 text-amber-800",
//       dot: "bg-amber-500",
//     },
//     IN_PROGRESS: {
//       container: "border-blue-200 bg-blue-50 text-blue-800",
//       dot: "bg-blue-500",
//     },
//     ASSIGNED: {
//       container: "border-blue-200 bg-blue-50 text-blue-800",
//       dot: "bg-blue-500",
//     },
//     PICKED_UP: {
//       container: "border-blue-200 bg-blue-50 text-blue-800",
//       dot: "bg-blue-500",
//     },
//     OUT_FOR_DELIVERY: {
//       container: "border-blue-200 bg-blue-50 text-blue-800",
//       dot: "bg-blue-500",
//     },
//     COMPLETED: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     DELIVERED: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     PAID: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     SETTLED: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     REJECTED: {
//       container: "border-red-200 bg-red-50 text-red-800",
//       dot: "bg-red-500",
//     },
//     BLOCKED: {
//       container: "border-red-200 bg-red-50 text-red-800",
//       dot: "bg-red-500",
//     },
//     CANCELLED: {
//       container: "border-red-200 bg-red-50 text-red-800",
//       dot: "bg-red-500",
//     },
//     FAILED: {
//       container: "border-red-200 bg-red-50 text-red-800",
//       dot: "bg-red-500",
//     },
//     OFFLINE: {
//       container: "border-gray-200 bg-gray-50 text-gray-700",
//       dot: "bg-gray-400",
//     },
//     CREATED: {
//       container: "border-gray-200 bg-gray-50 text-gray-700",
//       dot: "bg-gray-500",
//     },
//     PAYMENT_PENDING: {
//       container: "border-amber-200 bg-amber-50 text-amber-800",
//       dot: "bg-amber-500",
//     },
//     ACCEPTED: {
//       container: "border-blue-200 bg-blue-50 text-blue-800",
//       dot: "bg-blue-500",
//     },
//     PREPARING: {
//       container: "border-orange-200 bg-orange-50 text-orange-800",
//       dot: "bg-orange-500",
//     },
//     READY: {
//       container: "border-green-200 bg-green-50 text-green-800",
//       dot: "bg-green-500",
//     },
//     NONE: {
//       container: "border-gray-200 bg-gray-50 text-gray-600",
//       dot: "bg-gray-400",
//     },
//   };

//   const sizeStyles = {
//     small: "px-2.5 py-1 text-[11px] gap-1.5",
//     medium: "px-3 py-1.5 text-xs sm:text-sm gap-2",
//     large: "px-3.5 py-2 text-sm sm:text-base gap-2",
//   };

//   const currentStyle = statusStyles[normalizedStatus] || {
//     container: "border-gray-200 bg-gray-50 text-gray-700",
//     dot: "bg-gray-500",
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
//       className={`
//         inline-flex w-fit max-w-full
//         items-center justify-center
//         rounded-full border
//         font-bold tracking-wide
//         shadow-sm shadow-black/[0.02]
//         transition-colors duration-200
//         ${currentStyle.container}
//         ${sizeStyles[size]}
//         ${className}
//       `}
//     >
//       <span
//         className={`
//           h-2 w-2 shrink-0 rounded-full
//           ring-2 ring-white
//           ${currentStyle.dot}
//         `}
//         aria-hidden="true"
//       />

//       <span className="truncate">
//         {label || formatStatus(status)}
//       </span>
//     </span>
//   );
// };

// export default StatusBadge;







"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";

export interface StatusBadgeProps {
  status: string;
  label?: string;
  size?: "small" | "medium" | "large";
  className?: string;
}

const statusTranslationKeys: Record<string, TranslationKey> = {
  ACTIVE: "statusActive",
  ONLINE: "statusOnline",
  AVAILABLE: "statusAvailable",
  BUSY: "statusBusy",
  PENDING: "statusPending",
  IN_PROGRESS: "statusInProgress",
  ASSIGNED: "statusAssigned",
  PICKED_UP: "statusPickedUp",
  OUT_FOR_DELIVERY: "statusOutForDelivery",
  COMPLETED: "statusCompleted",
  DELIVERED: "statusDelivered",
  PAID: "statusPaid",
  SETTLED: "statusSettled",
  REJECTED: "statusRejected",
  BLOCKED: "statusBlocked",
  CANCELLED: "statusCancelled",
  FAILED: "statusFailed",
  OFFLINE: "statusOffline",
  CREATED: "statusCreated",
  PAYMENT_PENDING: "statusPaymentPending",
  ACCEPTED: "statusAccepted",
  PREPARING: "statusPreparing",
  READY: "statusReady",
  NONE: "statusNone",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({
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
    ACTIVE: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    ONLINE: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    AVAILABLE: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    BUSY: {
      container: "border-amber-200 bg-amber-50 text-amber-800",
      dot: "bg-amber-500",
    },
    PENDING: {
      container: "border-amber-200 bg-amber-50 text-amber-800",
      dot: "bg-amber-500",
    },
    IN_PROGRESS: {
      container: "border-blue-200 bg-blue-50 text-blue-800",
      dot: "bg-blue-500",
    },
    ASSIGNED: {
      container: "border-blue-200 bg-blue-50 text-blue-800",
      dot: "bg-blue-500",
    },
    PICKED_UP: {
      container: "border-blue-200 bg-blue-50 text-blue-800",
      dot: "bg-blue-500",
    },
    OUT_FOR_DELIVERY: {
      container: "border-blue-200 bg-blue-50 text-blue-800",
      dot: "bg-blue-500",
    },
    COMPLETED: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    DELIVERED: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    PAID: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    SETTLED: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    REJECTED: {
      container: "border-red-200 bg-red-50 text-red-800",
      dot: "bg-red-500",
    },
    BLOCKED: {
      container: "border-red-200 bg-red-50 text-red-800",
      dot: "bg-red-500",
    },
    CANCELLED: {
      container: "border-red-200 bg-red-50 text-red-800",
      dot: "bg-red-500",
    },
    FAILED: {
      container: "border-red-200 bg-red-50 text-red-800",
      dot: "bg-red-500",
    },
    OFFLINE: {
      container: "border-gray-200 bg-gray-50 text-gray-700",
      dot: "bg-gray-400",
    },
    CREATED: {
      container: "border-gray-200 bg-gray-50 text-gray-700",
      dot: "bg-gray-500",
    },
    PAYMENT_PENDING: {
      container: "border-amber-200 bg-amber-50 text-amber-800",
      dot: "bg-amber-500",
    },
    ACCEPTED: {
      container: "border-blue-200 bg-blue-50 text-blue-800",
      dot: "bg-blue-500",
    },
    PREPARING: {
      container: "border-orange-200 bg-orange-50 text-orange-800",
      dot: "bg-orange-500",
    },
    READY: {
      container: "border-green-200 bg-green-50 text-green-800",
      dot: "bg-green-500",
    },
    NONE: {
      container: "border-gray-200 bg-gray-50 text-gray-600",
      dot: "bg-gray-400",
    },
  };

  const sizeStyles = {
    small: "px-2.5 py-1 text-[11px] gap-1.5",
    medium: "px-3 py-1.5 text-xs sm:text-sm gap-2",
    large: "px-3.5 py-2 text-sm sm:text-base gap-2",
  };

  const currentStyle = statusStyles[normalizedStatus] || {
    container: "border-gray-200 bg-gray-50 text-gray-700",
    dot: "bg-gray-500",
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

  const translationKey = statusTranslationKeys[normalizedStatus];

  const displayLabel =
    label ||
    (translationKey
      ? t(translationKey)
      : formatStatus(status));

  return (
    <span
      className={`
        inline-flex w-fit max-w-full
        items-center justify-center
        rounded-full border
        font-bold tracking-wide
        shadow-sm shadow-black/[0.02]
        transition-colors duration-200
        ${currentStyle.container}
        ${sizeStyles[size]}
        ${className}
      `}
    >
      <span
        className={`
          h-2 w-2 shrink-0 rounded-full
          ring-2 ring-white
          ${currentStyle.dot}
        `}
        aria-hidden="true"
      />

      <span className="truncate">
        {displayLabel}
      </span>
    </span>
  );
};

export default StatusBadge;
