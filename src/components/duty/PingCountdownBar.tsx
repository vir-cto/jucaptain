// "use client";

// import React, { useEffect, useState } from "react";

// export interface PingCountdownBarProps {
//   expiresAt?: number | Date | null;
//   durationSeconds?: number;
//   isActive?: boolean;
//   onExpire?: () => void;
//   label?: string;
//   className?: string;
// }

// const PingCountdownBar: React.FC<PingCountdownBarProps> = ({
//   expiresAt,
//   durationSeconds = 10,
//   isActive = true,
//   onExpire,
//   label = "Ping expires in",
//   className = "",
// }) => {
//   const getEndTime = () => {
//     if (expiresAt instanceof Date) {
//       return expiresAt.getTime();
//     }

//     if (typeof expiresAt === "number") {
//       return expiresAt;
//     }

//     return Date.now() + durationSeconds * 1000;
//   };

//   const [endTime, setEndTime] = useState<number>(getEndTime);
//   const [remainingSeconds, setRemainingSeconds] = useState<number>(
//     Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
//   );

//   useEffect(() => {
//     setEndTime(getEndTime());
//   }, [expiresAt, durationSeconds]);

//   useEffect(() => {
//     if (!isActive) return;

//     const updateCountdown = () => {
//       const remaining = Math.max(
//         0,
//         Math.ceil((endTime - Date.now()) / 1000)
//       );

//       setRemainingSeconds(remaining);

//       if (remaining <= 0) {
//         onExpire?.();
//       }
//     };

//     updateCountdown();

//     const interval = window.setInterval(updateCountdown, 1000);

//     return () => {
//       window.clearInterval(interval);
//     };
//   }, [endTime, isActive, onExpire]);

//   const totalSeconds = Math.max(1, durationSeconds);

//   const progress = Math.min(
//     100,
//     Math.max(0, (remainingSeconds / totalSeconds) * 100)
//   );

//   const isExpired = remainingSeconds <= 0;
//   const isUrgent = remainingSeconds <= 3;
//   const isWarning = remainingSeconds > 3 && remainingSeconds <= 5;

//   const progressColor = isUrgent
//     ? "bg-red-500"
//     : isWarning
//       ? "bg-amber-500"
//       : "bg-[#F47B20]";

//   const statusColor = isExpired
//     ? "text-red-700"
//     : isUrgent
//       ? "text-red-600"
//       : isWarning
//         ? "text-amber-600"
//         : "text-[#142B49]";

//   const iconColor = isUrgent || isExpired
//     ? "bg-red-50 text-red-600"
//     : isWarning
//       ? "bg-amber-50 text-amber-600"
//       : "bg-orange-50 text-[#D96510]";

//   if (!isActive) return null;

//   return (
//     <div
//       className={`
//         relative w-full overflow-hidden
//         rounded-2xl border border-[#F0E5DC]
//         bg-white
//         p-4 sm:p-5
//         shadow-[0_4px_20px_rgba(20,43,73,0.05)]
//         transition-all duration-200
//         ${className}
//       `}
//     >
//       {/* Top Accent */}
//       <div
//         className={`
//           absolute inset-x-0 top-0 h-1
//           ${progressColor}
//           transition-colors duration-300
//         `}
//       />

//       {/* Countdown Information */}
//       <div className="mb-4 flex items-center justify-between gap-3 pt-1">
//         <div className="flex min-w-0 items-center gap-3">
//           {/* Timer Icon */}
//           <div
//             className={`
//               flex h-12 w-12 shrink-0
//               items-center justify-center
//               rounded-2xl border border-transparent
//               ${iconColor}
//             `}
//           >
//             <svg
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               aria-hidden="true"
//             >
//               <circle cx="12" cy="13" r="8" />
//               <path d="M12 9v4l2.5 1.5" />
//               <path d="M9 2h6" />
//               <path d="M12 2v3" />
//             </svg>
//           </div>

//           {/* Label */}
//           <div className="min-w-0">
//             <p className="truncate text-sm font-extrabold text-[#142B49] sm:text-base">
//               {label}
//             </p>

//             <p className="mt-1 text-xs font-medium text-gray-500">
//               {isExpired
//                 ? "The request time has ended"
//                 : isUrgent
//                   ? "Respond immediately"
//                   : isWarning
//                     ? "Time is running short"
//                     : "Respond before the timer ends"}
//             </p>
//           </div>
//         </div>

//         {/* Countdown Number */}
//         <div className="shrink-0 text-right">
//           <div
//             className={`
//               text-2xl font-black
//               tabular-nums tracking-tight
//               sm:text-3xl
//               ${statusColor}
//             `}
//             aria-live="polite"
//           >
//             {remainingSeconds}
//             <span className="ml-0.5 text-sm font-bold sm:text-base">
//               s
//             </span>
//           </div>

//           <p className="mt-0.5 text-[9px] font-extrabold uppercase tracking-widest text-gray-400">
//             {isExpired ? "Expired" : "Remaining"}
//           </p>
//         </div>
//       </div>

//       {/* Progress Bar */}
//       <div
//         className="
//           h-2.5 w-full overflow-hidden
//           rounded-full bg-[#F1ECE7]
//         "
//         role="progressbar"
//         aria-label={label}
//         aria-valuemin={0}
//         aria-valuemax={totalSeconds}
//         aria-valuenow={Math.min(remainingSeconds, totalSeconds)}
//       >
//         <div
//           className={`
//             h-full rounded-full
//             transition-all duration-1000 ease-linear
//             ${progressColor}
//           `}
//           style={{ width: `${progress}%` }}
//         />
//       </div>

//       {/* Timer Footer */}
//       <div className="mt-3 flex items-center justify-between">
//         <span className="text-[10px] font-semibold text-gray-400">
//           Request countdown
//         </span>

//         <span
//           className={`
//             text-[10px] font-extrabold uppercase tracking-wider
//             ${
//               isExpired
//                 ? "text-red-600"
//                 : isUrgent
//                   ? "text-red-600"
//                   : isWarning
//                     ? "text-amber-600"
//                     : "text-[#D96510]"
//             }
//           `}
//         >
//           {isExpired
//             ? "Time ended"
//             : isUrgent
//               ? "Urgent"
//               : isWarning
//                 ? "Hurry up"
//                 : "Active"}
//         </span>
//       </div>

//       {/* Expired Message */}
//       {isExpired && (
//         <div
//           role="alert"
//           className="
//             mt-4 flex items-center gap-3
//             rounded-xl border border-red-200
//             bg-red-50 px-3.5 py-3
//             text-sm font-bold text-red-700
//           "
//         >
//           <span className="
//             flex h-8 w-8 shrink-0
//             items-center justify-center
//             rounded-lg bg-red-100
//           ">
//             <svg
//               width="17"
//               height="17"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               aria-hidden="true"
//             >
//               <path d="M12 9v4" />
//               <path d="M12 17h.01" />
//               <circle cx="12" cy="12" r="10" />
//             </svg>
//           </span>

//           <span>Ping expired</span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PingCountdownBar;















"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface PingCountdownBarProps {
  expiresAt?: number | Date | null;
  durationSeconds?: number;
  isActive?: boolean;
  onExpire?: () => void;
  label?: string;
  className?: string;
}

const PingCountdownBar: React.FC<PingCountdownBarProps> = ({
  expiresAt,
  durationSeconds = 10,
  isActive = true,
  onExpire,
  label,
  className = "",
}) => {
  const { t } = useLanguage();

  const getEndTime = () => {
    if (expiresAt instanceof Date) {
      return expiresAt.getTime();
    }

    if (typeof expiresAt === "number") {
      return expiresAt;
    }

    return Date.now() + durationSeconds * 1000;
  };

  const [endTime, setEndTime] = useState<number>(getEndTime);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
  );

  useEffect(() => {
    setEndTime(getEndTime());
  }, [expiresAt, durationSeconds]);

  useEffect(() => {
    if (!isActive) return;

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
      );

      setRemainingSeconds(remaining);

      if (remaining <= 0) {
        onExpire?.();
      }
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [endTime, isActive, onExpire]);

  const totalSeconds = Math.max(1, durationSeconds);

  const progress = Math.min(
    100,
    Math.max(0, (remainingSeconds / totalSeconds) * 100)
  );

  const isExpired = remainingSeconds <= 0;
  const isUrgent = remainingSeconds <= 3;
  const isWarning = remainingSeconds > 3 && remainingSeconds <= 5;

  const displayLabel = label || t("pingExpiresIn");

  const progressColor = isUrgent
    ? "bg-red-500"
    : isWarning
      ? "bg-amber-500"
      : "bg-[#F47B20]";

  const statusColor = isExpired
    ? "text-red-700"
    : isUrgent
      ? "text-red-600"
      : isWarning
        ? "text-amber-600"
        : "text-[#142B49]";

  const iconColor =
    isUrgent || isExpired
      ? "bg-red-50 text-red-600"
      : isWarning
        ? "bg-amber-50 text-amber-600"
        : "bg-orange-50 text-[#D96510]";

  if (!isActive) return null;

  return (
    <div
      className={`
        relative w-full overflow-hidden
        rounded-2xl border border-[#F0E5DC]
        bg-white
        p-4 sm:p-5
        shadow-[0_4px_20px_rgba(20,43,73,0.05)]
        transition-all duration-200
        ${className}
      `}
    >
      {/* Top Accent */}
      <div
        className={`
          absolute inset-x-0 top-0 h-1
          ${progressColor}
          transition-colors duration-300
        `}
      />

      {/* Countdown Information */}
      <div className="mb-4 flex items-center justify-between gap-3 pt-1">
        <div className="flex min-w-0 items-center gap-3">
          {/* Timer Icon */}
          <div
            className={`
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-2xl border border-transparent
              ${iconColor}
            `}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="13" r="8" />
              <path d="M12 9v4l2.5 1.5" />
              <path d="M9 2h6" />
              <path d="M12 2v3" />
            </svg>
          </div>

          {/* Label */}
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold text-[#142B49] sm:text-base">
              {displayLabel}
            </p>

            <p className="mt-1 text-xs font-medium text-gray-500">
              {isExpired
                ? t("requestTimeEnded")
                : isUrgent
                  ? t("respondImmediately")
                  : isWarning
                    ? t("timeRunningShort")
                    : t("respondBeforeTimerEnds")}
            </p>
          </div>
        </div>

        {/* Countdown Number */}
        <div className="shrink-0 text-right">
          <div
            className={`
              text-2xl font-black
              tabular-nums tracking-tight
              sm:text-3xl
              ${statusColor}
            `}
            aria-live="polite"
          >
            {remainingSeconds}
            <span className="ml-0.5 text-sm font-bold sm:text-base">
              s
            </span>
          </div>

          <p className="mt-0.5 text-[9px] font-extrabold uppercase tracking-widest text-gray-400">
            {isExpired ? t("expired") : t("remaining")}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="
          h-2.5 w-full overflow-hidden
          rounded-full bg-[#F1ECE7]
        "
        role="progressbar"
        aria-label={displayLabel}
        aria-valuemin={0}
        aria-valuemax={totalSeconds}
        aria-valuenow={Math.min(remainingSeconds, totalSeconds)}
      >
        <div
          className={`
            h-full rounded-full
            transition-all duration-1000 ease-linear
            ${progressColor}
          `}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Timer Footer */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-gray-400">
          {t("requestCountdown")}
        </span>

        <span
          className={`
            text-[10px] font-extrabold uppercase tracking-wider
            ${
              isExpired
                ? "text-red-600"
                : isUrgent
                  ? "text-red-600"
                  : isWarning
                    ? "text-amber-600"
                    : "text-[#D96510]"
            }
          `}
        >
          {isExpired
            ? t("timeEnded")
            : isUrgent
              ? t("urgent")
              : isWarning
                ? t("hurryUp")
                : t("statusActive")}
        </span>
      </div>

      {/* Expired Message */}
      {isExpired && (
        <div
          role="alert"
          className="
            mt-4 flex items-center gap-3
            rounded-xl border border-red-200
            bg-red-50 px-3.5 py-3
            text-sm font-bold text-red-700
          "
        >
          <span
            className="
              flex h-8 w-8 shrink-0
              items-center justify-center
              rounded-lg bg-red-100
            "
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          </span>

          <span>{t("pingExpired")}</span>
        </div>
      )}
    </div>
  );
};

export default PingCountdownBar;
