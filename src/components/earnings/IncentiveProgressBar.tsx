// import React from "react";

// export interface IncentiveProgressBarProps {
//   currentValue: number;
//   targetValue: number;
//   label?: string;
//   currentLabel?: string;
//   targetLabel?: string;
//   unit?: string;
//   showPercentage?: boolean;
//   className?: string;
// }

// const IncentiveProgressBar: React.FC<IncentiveProgressBarProps> = ({
//   currentValue,
//   targetValue,
//   label = "Incentive Progress",
//   currentLabel,
//   targetLabel,
//   unit = "",
//   showPercentage = true,
//   className = "",
// }) => {
//   const safeCurrentValue = Math.max(0, currentValue);
//   const safeTargetValue = Math.max(0, targetValue);

//   const percentage =
//     safeTargetValue > 0
//       ? Math.min(
//           100,
//           Math.max(0, (safeCurrentValue / safeTargetValue) * 100)
//         )
//       : 0;

//   const isCompleted =
//     safeTargetValue > 0 && safeCurrentValue >= safeTargetValue;

//   const formatValue = (value: number) => {
//     return `${value}${unit ? ` ${unit}` : ""}`;
//   };

//   return (
//     <div
//       className={`w-full rounded-2xl border border-[#E9E2DC] bg-white p-5 shadow-[0_3px_14px_rgba(20,43,73,0.04)] transition-all duration-300 hover:border-[#F5C49F] hover:shadow-[0_8px_22px_rgba(20,43,73,0.08)] sm:p-6 ${className}`}
//     >
//       {/* Header */}
//       <div className="mb-5 flex items-start justify-between gap-4">
//         <div className="min-w-0">
//           <div className="flex items-center gap-2">
//             <div className="h-5 w-1 rounded-full bg-[#F47B20]" />
//             <p className="text-sm font-extrabold tracking-tight text-[#142B49] sm:text-base">
//               {label}
//             </p>
//           </div>

//           <p className="mt-2 pl-3 text-xs font-medium text-[#888078]">
//             {currentLabel || formatValue(safeCurrentValue)} of{" "}
//             {targetLabel || formatValue(safeTargetValue)}
//           </p>
//         </div>

//         {showPercentage && (
//           <span
//             className={`shrink-0 rounded-xl px-3 py-2 text-sm font-extrabold ${
//               isCompleted
//                 ? "border border-green-200 bg-green-50 text-green-700"
//                 : "border border-[#F5D2B8] bg-[#FFF1E7] text-[#D96510]"
//             }`}
//           >
//             {Math.round(percentage)}%
//           </span>
//         )}
//       </div>

//       {/* Progress Bar */}
//       <div
//         className="h-3.5 w-full overflow-hidden rounded-full bg-[#F3EAE2]"
//         role="progressbar"
//         aria-valuenow={safeCurrentValue}
//         aria-valuemin={0}
//         aria-valuemax={safeTargetValue}
//         aria-label={label}
//       >
//         <div
//           className={`h-full rounded-full transition-all duration-700 ease-out ${
//             isCompleted
//               ? "bg-green-500"
//               : "bg-gradient-to-r from-[#F47B20] via-[#EF852F] to-[#D96510]"
//           }`}
//           style={{
//             width: `${percentage}%`,
//           }}
//         />
//       </div>

//       {/* Footer */}
//       <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
//         <span className="font-bold text-[#142B49]">
//           {formatValue(safeCurrentValue)}
//         </span>

//         {isCompleted ? (
//           <span className="inline-flex items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-3 py-1.5 font-bold text-green-700">
//             <span>✓</span>
//             Target achieved
//           </span>
//         ) : (
//           <span className="rounded-full bg-[#FFF7F0] px-3 py-1.5 text-center font-semibold text-[#A36A43]">
//             {formatValue(
//               Math.max(0, safeTargetValue - safeCurrentValue)
//             )}{" "}
//             remaining
//           </span>
//         )}

//         <span className="font-bold text-[#142B49]">
//           {formatValue(safeTargetValue)}
//         </span>
//       </div>
//     </div>
//   );
// };

// export default IncentiveProgressBar;











"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface IncentiveProgressBarProps {
  currentValue: number;
  targetValue: number;
  label?: string;
  currentLabel?: string;
  targetLabel?: string;
  unit?: string;
  showPercentage?: boolean;
  className?: string;
}

const IncentiveProgressBar: React.FC<IncentiveProgressBarProps> = ({
  currentValue,
  targetValue,
  label,
  currentLabel,
  targetLabel,
  unit = "",
  showPercentage = true,
  className = "",
}) => {
  const { t } = useLanguage();

  const safeCurrentValue = Math.max(0, currentValue);
  const safeTargetValue = Math.max(0, targetValue);

  const percentage =
    safeTargetValue > 0
      ? Math.min(
          100,
          Math.max(0, (safeCurrentValue / safeTargetValue) * 100)
        )
      : 0;

  const isCompleted =
    safeTargetValue > 0 && safeCurrentValue >= safeTargetValue;

  const formatValue = (value: number) => {
    return `${value}${unit ? ` ${unit}` : ""}`;
  };

  const displayLabel = label || t("incentiveProgress");

  return (
    <div
      className={`w-full rounded-2xl border border-[#E9E2DC] bg-white p-5 shadow-[0_3px_14px_rgba(20,43,73,0.04)] transition-all duration-300 hover:border-[#F5C49F] hover:shadow-[0_8px_22px_rgba(20,43,73,0.08)] sm:p-6 ${className}`}
    >
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className="h-5 w-1 rounded-full bg-[#F47B20]" />
            <p className="text-sm font-extrabold tracking-tight text-[#142B49] sm:text-base">
              {displayLabel}
            </p>
          </div>

          <p className="mt-2 pl-3 text-xs font-medium text-[#888078]">
            {currentLabel || formatValue(safeCurrentValue)}{" "}
            {t("progressOf")}{" "}
            {targetLabel || formatValue(safeTargetValue)}
          </p>
        </div>

        {showPercentage && (
          <span
            className={`shrink-0 rounded-xl px-3 py-2 text-sm font-extrabold ${
              isCompleted
                ? "border border-green-200 bg-green-50 text-green-700"
                : "border border-[#F5D2B8] bg-[#FFF1E7] text-[#D96510]"
            }`}
          >
            {Math.round(percentage)}%
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div
        className="h-3.5 w-full overflow-hidden rounded-full bg-[#F3EAE2]"
        role="progressbar"
        aria-valuenow={safeCurrentValue}
        aria-valuemin={0}
        aria-valuemax={safeTargetValue}
        aria-label={displayLabel}
      >
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isCompleted
              ? "bg-green-500"
              : "bg-gradient-to-r from-[#F47B20] via-[#EF852F] to-[#D96510]"
          }`}
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-bold text-[#142B49]">
          {formatValue(safeCurrentValue)}
        </span>

        {isCompleted ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-3 py-1.5 font-bold text-green-700">
            <span>✓</span>
            {t("targetAchieved")}
          </span>
        ) : (
          <span className="rounded-full bg-[#FFF7F0] px-3 py-1.5 text-center font-semibold text-[#A36A43]">
            {formatValue(
              Math.max(0, safeTargetValue - safeCurrentValue)
            )}{" "}
            {t("remainingLabel")}
          </span>
        )}

        <span className="font-bold text-[#142B49]">
          {formatValue(safeTargetValue)}
        </span>
      </div>
    </div>
  );
};

export default IncentiveProgressBar;