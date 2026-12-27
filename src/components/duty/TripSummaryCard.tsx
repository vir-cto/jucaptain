// import React from "react";

// export interface TripSummaryCardProps {
//   tripId?: string;
//   pickupAddress?: string;
//   dropAddress?: string;
//   distanceKm?: number;
//   estimatedDurationMinutes?: number;
//   earningPaise?: number;
//   status?: string;
//   className?: string;
// }

// const TripSummaryCard: React.FC<TripSummaryCardProps> = ({
//   tripId,
//   pickupAddress,
//   dropAddress,
//   distanceKm,
//   estimatedDurationMinutes,
//   earningPaise,
//   status,
//   className = "",
// }) => {
//   const formatDuration = (minutes?: number) => {
//     if (minutes === undefined || minutes === null) return "--";

//     if (minutes < 60) return `${minutes} min`;

//     const hours = Math.floor(minutes / 60);
//     const remainingMinutes = minutes % 60;

//     if (remainingMinutes === 0) return `${hours} hr`;

//     return `${hours} hr ${remainingMinutes} min`;
//   };

//   const formatEarning = (paise?: number) => {
//     if (paise === undefined || paise === null) return "--";

//     return `₹${(paise / 100).toFixed(2)}`;
//   };

//   const formatStatus = (value?: string) => {
//     if (!value) return null;

//     return value
//       .toLowerCase()
//       .split("_")
//       .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//       .join(" ");
//   };

//   return (
//     <div
//       className={`
//         w-full overflow-hidden
//         rounded-2xl border border-[#F0E5DC]
//         bg-white
//         shadow-[0_5px_24px_rgba(20,43,73,0.06)]
//         transition-shadow duration-200
//         hover:shadow-[0_8px_28px_rgba(20,43,73,0.09)]
//         ${className}
//       `}
//     >
//       {/* Header */}
//       <div className="
//         relative overflow-hidden
//         border-b border-[#E9EDF2]
//         bg-[#142B49]
//         px-4 py-5 sm:px-6
//       ">
//         <div className="
//           absolute -right-10 -top-14
//           h-36 w-36 rounded-full bg-white/5
//         " />

//         <div className="
//           absolute -bottom-16 right-28
//           h-32 w-32 rounded-full bg-[#F47B20]/10
//         " />

//         <div className="relative flex flex-wrap items-center justify-between gap-3">
//           <div className="flex min-w-0 items-center gap-3">
//             <div className="
//               flex h-12 w-12 shrink-0
//               items-center justify-center
//               rounded-2xl bg-[#F47B20]
//               text-white shadow-lg shadow-black/10
//             ">
//               <svg
//                 width="25"
//                 height="25"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <circle cx="6" cy="17" r="3" />
//                 <circle cx="18" cy="17" r="3" />
//                 <path d="M9 17h6l-3-8h-4l-3 5" />
//                 <path d="M12 9h4l3 5" />
//                 <path d="M8 14h11" />
//               </svg>
//             </div>

//             <div className="min-w-0">
//               <p className="
//                 text-[11px] font-extrabold
//                 uppercase tracking-[0.18em]
//                 text-[#F7A15F]
//               ">
//                 Trip Summary
//               </p>

//               {tripId && (
//                 <p className="
//                   mt-1 break-all
//                   text-sm font-bold text-white
//                 ">
//                   Trip ID: {tripId}
//                 </p>
//               )}

//               {!tripId && (
//                 <p className="mt-1 text-sm font-semibold text-white">
//                   Your Trip Details
//                 </p>
//               )}
//             </div>
//           </div>

//           {status && (
//             <span className="
//               inline-flex shrink-0 items-center gap-2
//               rounded-full border border-white/15
//               bg-white/10 px-3.5 py-2
//               text-xs font-extrabold text-white
//               backdrop-blur-sm
//             ">
//               <span className="h-2 w-2 rounded-full bg-[#F7A15F]" />
//               {formatStatus(status)}
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Card Content */}
//       <div className="p-4 sm:p-6">
//         {/* Route Section */}
//         <div className="
//           rounded-2xl border border-[#EAEFF4]
//           bg-[#FBFCFE] p-4 sm:p-5
//         ">
//           {/* Pickup */}
//           <div className="flex items-start gap-3">
//             <div className="
//               mt-0.5 flex h-9 w-9 shrink-0
//               items-center justify-center
//               rounded-xl border border-green-100
//               bg-green-50 text-green-600
//             ">
//               <svg
//                 width="19"
//                 height="19"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <circle cx="12" cy="12" r="8" />
//                 <circle cx="12" cy="12" r="3" />
//               </svg>
//             </div>

//             <div className="min-w-0 flex-1 py-0.5">
//               <p className="
//                 text-[10px] font-extrabold
//                 uppercase tracking-[0.15em]
//                 text-gray-400
//               ">
//                 Pickup Location
//               </p>

//               <p className="
//                 mt-1.5 break-words
//                 text-sm font-bold leading-6
//                 text-[#142B49]
//               ">
//                 {pickupAddress || "Pickup location not available"}
//               </p>
//             </div>
//           </div>

//           {/* Connecting Route */}
//           <div className="ml-[17px] flex h-10 items-center">
//             <div className="h-full border-l-2 border-dashed border-[#D9B99F]" />
//           </div>

//           {/* Drop */}
//           <div className="flex items-start gap-3">
//             <div className="
//               mt-0.5 flex h-9 w-9 shrink-0
//               items-center justify-center
//               rounded-xl border border-red-100
//               bg-red-50 text-red-600
//             ">
//               <svg
//                 width="19"
//                 height="19"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <path d="M12 3v18M3 12h18" />
//                 <rect x="8" y="8" width="8" height="8" rx="1" />
//               </svg>
//             </div>

//             <div className="min-w-0 flex-1 py-0.5">
//               <p className="
//                 text-[10px] font-extrabold
//                 uppercase tracking-[0.15em]
//                 text-gray-400
//               ">
//                 Drop Location
//               </p>

//               <p className="
//                 mt-1.5 break-words
//                 text-sm font-bold leading-6
//                 text-[#142B49]
//               ">
//                 {dropAddress || "Drop location not available"}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Trip Details Heading */}
//         <div className="mb-3 mt-6 flex items-center justify-between">
//           <h3 className="
//             text-sm font-extrabold
//             tracking-tight text-[#142B49]
//           ">
//             Trip Information
//           </h3>

//           <span className="
//             text-[10px] font-bold
//             uppercase tracking-wider text-gray-400
//           ">
//             Overview
//           </span>
//         </div>

//         {/* Trip Statistics */}
//         <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
//           {/* Distance */}
//           <div className="
//             min-w-0 rounded-xl
//             border border-[#EAEFF4]
//             bg-white p-3 text-center
//             transition-colors hover:bg-[#FBFCFE]
//             sm:p-4
//           ">
//             <div className="
//               mx-auto flex h-10 w-10
//               items-center justify-center
//               rounded-xl bg-[#EEF3F9]
//               text-[#142B49]
//             ">
//               <svg
//                 width="21"
//                 height="21"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <path d="M3 6h18M3 18h18" />
//                 <path d="M6 3v6M18 15v6" />
//                 <path d="m9 9 3 3-3 3" />
//               </svg>
//             </div>

//             <p className="
//               mt-3 text-[9px] font-extrabold
//               uppercase tracking-wider
//               text-gray-400 sm:text-[11px]
//             ">
//               Distance
//             </p>

//             <p className="
//               mt-1.5 break-words
//               text-sm font-black text-[#142B49]
//               sm:text-base
//             ">
//               {distanceKm !== undefined
//                 ? `${distanceKm.toFixed(1)} km`
//                 : "--"}
//             </p>
//           </div>

//           {/* Duration */}
//           <div className="
//             min-w-0 rounded-xl
//             border border-[#EAEFF4]
//             bg-white p-3 text-center
//             transition-colors hover:bg-[#FBFCFE]
//             sm:p-4
//           ">
//             <div className="
//               mx-auto flex h-10 w-10
//               items-center justify-center
//               rounded-xl bg-[#EEF3F9]
//               text-[#142B49]
//             ">
//               <svg
//                 width="21"
//                 height="21"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <circle cx="12" cy="13" r="8" />
//                 <path d="M12 9v4l3 2" />
//                 <path d="M9 2h6" />
//                 <path d="M12 2v3" />
//               </svg>
//             </div>

//             <p className="
//               mt-3 text-[9px] font-extrabold
//               uppercase tracking-wider
//               text-gray-400 sm:text-[11px]
//             ">
//               Duration
//             </p>

//             <p className="
//               mt-1.5 break-words
//               text-sm font-black text-[#142B49]
//               sm:text-base
//             ">
//               {formatDuration(estimatedDurationMinutes)}
//             </p>
//           </div>

//           {/* Earnings */}
//           <div className="
//             min-w-0 rounded-xl
//             border border-orange-100
//             bg-[#FFFAF6] p-3 text-center
//             transition-colors hover:bg-orange-50
//             sm:p-4
//           ">
//             <div className="
//               mx-auto flex h-10 w-10
//               items-center justify-center
//               rounded-xl bg-[#F47B20]
//               text-white shadow-sm shadow-orange-200
//             ">
//               <svg
//                 width="21"
//                 height="21"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <path d="M12 2v20" />
//                 <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" />
//               </svg>
//             </div>

//             <p className="
//               mt-3 text-[9px] font-extrabold
//               uppercase tracking-wider
//               text-[#C66A19] sm:text-[11px]
//             ">
//               Earning
//             </p>

//             <p className="
//               mt-1.5 break-words
//               text-sm font-black text-[#D96510]
//               sm:text-base
//             ">
//               {formatEarning(earningPaise)}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TripSummaryCard;












"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";

export interface TripSummaryCardProps {
  tripId?: string;
  pickupAddress?: string;
  dropAddress?: string;
  distanceKm?: number;
  estimatedDurationMinutes?: number;
  earningPaise?: number;
  status?: string;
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

const TripSummaryCard: React.FC<TripSummaryCardProps> = ({
  tripId,
  pickupAddress,
  dropAddress,
  distanceKm,
  estimatedDurationMinutes,
  earningPaise,
  status,
  className = "",
}) => {
  const { t } = useLanguage();

  const formatDuration = (minutes?: number) => {
    if (minutes === undefined || minutes === null) return "--";

    if (minutes < 60) {
      return `${minutes} ${t("tripMinutes")}`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} ${t("tripHours")}`;
    }

    return `${hours} ${t("tripHours")} ${remainingMinutes} ${t("tripMinutes")}`;
  };

  const formatEarning = (paise?: number) => {
    if (paise === undefined || paise === null) return "--";

    return `₹${(paise / 100).toFixed(2)}`;
  };

  const formatStatus = (value?: string) => {
    if (!value) return null;

    const normalizedStatus = value.toUpperCase();
    const translationKey = statusTranslationKeys[normalizedStatus];

    if (translationKey) {
      return t(translationKey);
    }

    return value
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div
      className={`
        w-full overflow-hidden
        rounded-2xl border border-[#F0E5DC]
        bg-white
        shadow-[0_5px_24px_rgba(20,43,73,0.06)]
        transition-shadow duration-200
        hover:shadow-[0_8px_28px_rgba(20,43,73,0.09)]
        ${className}
      `}
    >
      {/* Header */}
      <div
        className="
          relative overflow-hidden
          border-b border-[#E9EDF2]
          bg-[#142B49]
          px-4 py-5 sm:px-6
        "
      >
        <div className="
          absolute -right-10 -top-14
          h-36 w-36 rounded-full bg-white/5
        " />

        <div className="
          absolute -bottom-16 right-28
          h-32 w-32 rounded-full bg-[#F47B20]/10
        " />

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-2xl bg-[#F47B20]
              text-white shadow-lg shadow-black/10
            ">
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="6" cy="17" r="3" />
                <circle cx="18" cy="17" r="3" />
                <path d="M9 17h6l-3-8h-4l-3 5" />
                <path d="M12 9h4l3 5" />
                <path d="M8 14h11" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="
                text-[11px] font-extrabold
                uppercase tracking-[0.18em]
                text-[#F7A15F]
              ">
                {t("tripSummary")}
              </p>

              {tripId && (
                <p className="
                  mt-1 break-all
                  text-sm font-bold text-white
                ">
                  {t("tripIdLabel")}: {tripId}
                </p>
              )}

              {!tripId && (
                <p className="mt-1 text-sm font-semibold text-white">
                  {t("yourTripDetails")}
                </p>
              )}
            </div>
          </div>

          {status && (
            <span className="
              inline-flex shrink-0 items-center gap-2
              rounded-full border border-white/15
              bg-white/10 px-3.5 py-2
              text-xs font-extrabold text-white
              backdrop-blur-sm
            ">
              <span className="h-2 w-2 rounded-full bg-[#F7A15F]" />
              {formatStatus(status)}
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-6">
        {/* Route Section */}
        <div className="
          rounded-2xl border border-[#EAEFF4]
          bg-[#FBFCFE] p-4 sm:p-5
        ">
          {/* Pickup */}
          <div className="flex items-start gap-3">
            <div className="
              mt-0.5 flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-xl border border-green-100
              bg-green-50 text-green-600
            ">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>

            <div className="min-w-0 flex-1 py-0.5">
              <p className="
                text-[10px] font-extrabold
                uppercase tracking-[0.15em]
                text-gray-400
              ">
                {t("pickupLocationLabel")}
              </p>

              <p className="
                mt-1.5 break-words
                text-sm font-bold leading-6
                text-[#142B49]
              ">
                {pickupAddress || t("pickupLocationUnavailable")}
              </p>
            </div>
          </div>

          {/* Connecting Route */}
          <div className="ml-[17px] flex h-10 items-center">
            <div className="h-full border-l-2 border-dashed border-[#D9B99F]" />
          </div>

          {/* Drop */}
          <div className="flex items-start gap-3">
            <div className="
              mt-0.5 flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-xl border border-red-100
              bg-red-50 text-red-600
            ">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v18M3 12h18" />
                <rect x="8" y="8" width="8" height="8" rx="1" />
              </svg>
            </div>

            <div className="min-w-0 flex-1 py-0.5">
              <p className="
                text-[10px] font-extrabold
                uppercase tracking-[0.15em]
                text-gray-400
              ">
                {t("dropLocationLabel")}
              </p>

              <p className="
                mt-1.5 break-words
                text-sm font-bold leading-6
                text-[#142B49]
              ">
                {dropAddress || t("dropLocationUnavailable")}
              </p>
            </div>
          </div>
        </div>

        {/* Trip Details Heading */}
        <div className="mb-3 mt-6 flex items-center justify-between">
          <h3 className="
            text-sm font-extrabold
            tracking-tight text-[#142B49]
          ">
            {t("tripInformation")}
          </h3>

          <span className="
            text-[10px] font-bold
            uppercase tracking-wider text-gray-400
          ">
            {t("overview")}
          </span>
        </div>

        {/* Trip Statistics */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {/* Distance */}
          <div className="
            min-w-0 rounded-xl
            border border-[#EAEFF4]
            bg-white p-3 text-center
            transition-colors hover:bg-[#FBFCFE]
            sm:p-4
          ">
            <div className="
              mx-auto flex h-10 w-10
              items-center justify-center
              rounded-xl bg-[#EEF3F9]
              text-[#142B49]
            ">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 18h18" />
                <path d="M6 3v6M18 15v6" />
                <path d="m9 9 3 3-3 3" />
              </svg>
            </div>

            <p className="
              mt-3 text-[9px] font-extrabold
              uppercase tracking-wider
              text-gray-400 sm:text-[11px]
            ">
              {t("distanceLabel")}
            </p>

            <p className="
              mt-1.5 break-words
              text-sm font-black text-[#142B49]
              sm:text-base
            ">
              {distanceKm !== undefined
                ? `${distanceKm.toFixed(1)} km`
                : "--"}
            </p>
          </div>

          {/* Duration */}
          <div className="
            min-w-0 rounded-xl
            border border-[#EAEFF4]
            bg-white p-3 text-center
            transition-colors hover:bg-[#FBFCFE]
            sm:p-4
          ">
            <div className="
              mx-auto flex h-10 w-10
              items-center justify-center
              rounded-xl bg-[#EEF3F9]
              text-[#142B49]
            ">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="13" r="8" />
                <path d="M12 9v4l3 2" />
                <path d="M9 2h6" />
                <path d="M12 2v3" />
              </svg>
            </div>

            <p className="
              mt-3 text-[9px] font-extrabold
              uppercase tracking-wider
              text-gray-400 sm:text-[11px]
            ">
              {t("durationLabel")}
            </p>

            <p className="
              mt-1.5 break-words
              text-sm font-black text-[#142B49]
              sm:text-base
            ">
              {formatDuration(estimatedDurationMinutes)}
            </p>
          </div>

          {/* Earnings */}
          <div className="
            min-w-0 rounded-xl
            border border-orange-100
            bg-[#FFFAF6] p-3 text-center
            transition-colors hover:bg-orange-50
            sm:p-4
          ">
            <div className="
              mx-auto flex h-10 w-10
              items-center justify-center
              rounded-xl bg-[#F47B20]
              text-white shadow-sm shadow-orange-200
            ">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2v20" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>

            <p className="
              mt-3 text-[9px] font-extrabold
              uppercase tracking-wider
              text-[#C66A19] sm:text-[11px]
            ">
              {t("earningLabel")}
            </p>

            <p className="
              mt-1.5 break-words
              text-sm font-black text-[#D96510]
              sm:text-base
            ">
              {formatEarning(earningPaise)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripSummaryCard;
