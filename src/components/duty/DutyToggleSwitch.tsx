// "use client";

// import React from "react";

// export interface DutyToggleSwitchProps {
//   isOnDuty: boolean;
//   onToggle: (isOnDuty: boolean) => void;
//   disabled?: boolean;
//   loading?: boolean;
//   label?: string;
//   className?: string;
// }

// const DutyToggleSwitch: React.FC<DutyToggleSwitchProps> = ({
//   isOnDuty,
//   onToggle,
//   disabled = false,
//   loading = false,
//   label = "Duty Status",
//   className = "",
// }) => {
//   const handleToggle = () => {
//     if (disabled || loading) return;
//     onToggle(!isOnDuty);
//   };

//   return (
//     <div
//       className={`
//         flex w-full items-center justify-between gap-3
//         rounded-2xl border border-[#F0E5DC]
//         bg-white p-4 sm:p-5
//         shadow-[0_4px_20px_rgba(20,43,73,0.05)]
//         transition-all duration-200
//         hover:shadow-[0_6px_24px_rgba(20,43,73,0.08)]
//         ${className}
//       `}
//     >
//       {/* Status Information */}
//       <div className="flex min-w-0 items-center gap-3">
//         <div
//           className={`
//             flex h-12 w-12 shrink-0 items-center justify-center
//             rounded-2xl border
//             transition-colors duration-200
//             ${
//               isOnDuty
//                 ? "border-green-100 bg-green-50 text-green-600"
//                 : "border-orange-100 bg-[#FFFAF6] text-[#D96510]"
//             }
//           `}
//         >
//           {isOnDuty ? (
//             <svg
//               width="23"
//               height="23"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               aria-hidden="true"
//             >
//               <circle cx="12" cy="12" r="9" />
//               <path d="m8 12 2.5 2.5L16 9" />
//             </svg>
//           ) : (
//             <svg
//               width="23"
//               height="23"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               aria-hidden="true"
//             >
//               <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
//             </svg>
//           )}
//         </div>

//         <div className="min-w-0">
//           <p className="truncate text-sm font-extrabold text-[#142B49] sm:text-base">
//             {label}
//           </p>

//           <p
//             className={`
//               mt-1 text-xs font-medium sm:text-sm
//               ${
//                 loading
//                   ? "text-gray-500"
//                   : isOnDuty
//                     ? "text-green-600"
//                     : "text-gray-500"
//               }
//             `}
//           >
//             {loading
//               ? "Updating duty status..."
//               : isOnDuty
//                 ? "You are on duty"
//                 : "You are off duty"}
//           </p>
//         </div>
//       </div>

//       {/* Status and Toggle */}
//       <div className="flex shrink-0 items-center gap-2 sm:gap-3">
//         <span
//           className={`
//             hidden rounded-full border
//             px-3 py-1.5 text-[10px]
//             font-extrabold tracking-wider
//             sm:inline-flex
//             ${
//               isOnDuty
//                 ? "border-green-200 bg-green-50 text-green-700"
//                 : "border-gray-200 bg-gray-50 text-gray-600"
//             }
//           `}
//         >
//           {isOnDuty ? "ON DUTY" : "OFF DUTY"}
//         </span>

//         <button
//           type="button"
//           role="switch"
//           aria-checked={isOnDuty}
//           aria-label={isOnDuty ? "Turn off duty" : "Turn on duty"}
//           disabled={disabled || loading}
//           onClick={handleToggle}
//           className={`
//             relative h-7 w-12 shrink-0
//             rounded-full p-1
//             transition-colors duration-300
//             focus:outline-none
//             focus-visible:ring-2
//             focus-visible:ring-[#F47B20]
//             focus-visible:ring-offset-2
//             sm:h-8 sm:w-14
//             ${
//               isOnDuty
//                 ? "bg-[#F47B20]"
//                 : "bg-[#D8DDE4]"
//             }
//             ${
//               disabled || loading
//                 ? "cursor-not-allowed opacity-50"
//                 : "cursor-pointer"
//             }
//           `}
//         >
//           <span
//             className={`
//               absolute left-1 top-1
//               h-5 w-5 rounded-full
//               bg-white shadow-md
//               transition-transform duration-300
//               sm:h-6 sm:w-6
//               ${
//                 isOnDuty
//                   ? "translate-x-5 sm:translate-x-6"
//                   : "translate-x-0"
//               }
//             `}
//           />

//           {loading && (
//             <span className="
//               absolute inset-0 flex
//               items-center justify-center
//             ">
//               <span className="
//                 h-3.5 w-3.5 animate-spin
//                 rounded-full border-2
//                 border-white border-t-transparent
//               " />
//             </span>
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DutyToggleSwitch;










"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface DutyToggleSwitchProps {
  isOnDuty: boolean;
  onToggle: (isOnDuty: boolean) => void;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
  className?: string;
}

const DutyToggleSwitch: React.FC<DutyToggleSwitchProps> = ({
  isOnDuty,
  onToggle,
  disabled = false,
  loading = false,
  label,
  className = "",
}) => {
  const { t } = useLanguage();

  const handleToggle = () => {
    if (disabled || loading) return;
    onToggle(!isOnDuty);
  };

  return (
    <div
      className={`
        flex w-full items-center justify-between gap-3
        rounded-2xl border border-[#F0E5DC]
        bg-white p-4 sm:p-5
        shadow-[0_4px_20px_rgba(20,43,73,0.05)]
        transition-all duration-200
        hover:shadow-[0_6px_24px_rgba(20,43,73,0.08)]
        ${className}
      `}
    >
      {/* Status Information */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`
            flex h-12 w-12 shrink-0 items-center justify-center
            rounded-2xl border
            transition-colors duration-200
            ${
              isOnDuty
                ? "border-green-100 bg-green-50 text-green-600"
                : "border-orange-100 bg-[#FFFAF6] text-[#D96510]"
            }
          `}
        >
          {isOnDuty ? (
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m8 12 2.5 2.5L16 9" />
            </svg>
          ) : (
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            </svg>
          )}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold text-[#142B49] sm:text-base">
            {label || t("dutyStatus")}
          </p>

          <p
            className={`
              mt-1 text-xs font-medium sm:text-sm
              ${
                loading
                  ? "text-gray-500"
                  : isOnDuty
                    ? "text-green-600"
                    : "text-gray-500"
              }
            `}
          >
            {loading
              ? t("updatingDutyStatus")
              : isOnDuty
                ? t("youAreOnDuty")
                : t("youAreOffDuty")}
          </p>
        </div>
      </div>

      {/* Status and Toggle */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span
          className={`
            hidden rounded-full border
            px-3 py-1.5 text-[10px]
            font-extrabold tracking-wider
            sm:inline-flex
            ${
              isOnDuty
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-gray-200 bg-gray-50 text-gray-600"
            }
          `}
        >
          {isOnDuty ? t("onDuty") : t("offDuty")}
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={isOnDuty}
          aria-label={
            isOnDuty
              ? t("turnOffDuty")
              : t("turnOnDuty")
          }
          disabled={disabled || loading}
          onClick={handleToggle}
          className={`
            relative h-7 w-12 shrink-0
            rounded-full p-1
            transition-colors duration-300
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#F47B20]
            focus-visible:ring-offset-2
            sm:h-8 sm:w-14
            ${
              isOnDuty
                ? "bg-[#F47B20]"
                : "bg-[#D8DDE4]"
            }
            ${
              disabled || loading
                ? "cursor-not-allowed opacity-50"
                : "cursor-pointer"
            }
          `}
        >
          <span
            className={`
              absolute left-1 top-1
              h-5 w-5 rounded-full
              bg-white shadow-md
              transition-transform duration-300
              sm:h-6 sm:w-6
              ${
                isOnDuty
                  ? "translate-x-5 sm:translate-x-6"
                  : "translate-x-0"
              }
            `}
          />

          {loading && (
            <span
              className="
                absolute inset-0 flex
                items-center justify-center
              "
            >
              <span
                className="
                  h-3.5 w-3.5 animate-spin
                  rounded-full border-2
                  border-white border-t-transparent
                "
              />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default DutyToggleSwitch;
