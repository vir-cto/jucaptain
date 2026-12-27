// import React from "react";

// export interface RecenterButtonProps {
//   latitude?: number;
//   longitude?: number;
//   zoom?: number;
//   disabled?: boolean;
//   label?: string;
//   className?: string;
//   onRecenter?: () => void;
// }

// const RecenterButton: React.FC<RecenterButtonProps> = ({
//   latitude,
//   longitude,
//   zoom = 16,
//   disabled = false,
//   label = "My Location",
//   className = "",
//   onRecenter,
// }) => {
//   const handleRecenter = () => {
//     if (disabled) {
//       return;
//     }

//     if (
//       latitude !== undefined &&
//       longitude !== undefined &&
//       Number.isFinite(latitude) &&
//       Number.isFinite(longitude)
//     ) {
//       window.dispatchEvent(
//         new CustomEvent("juone:recenter-map", {
//           detail: {
//             latitude,
//             longitude,
//             zoom,
//           },
//         })
//       );
//     }

//     onRecenter?.();
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleRecenter}
//       disabled={disabled}
//       aria-label={label}
//       title={label}
//       className={`
//         group flex h-12 w-12 items-center justify-center
//         rounded-2xl border border-[#F5D2B8]
//         bg-white text-[#D96510]
//         shadow-[0_4px_12px_rgba(20,43,73,0.10)]
//         transition-all duration-200
//         hover:-translate-y-0.5 hover:border-[#F47B20]
//         hover:bg-[#F47B20] hover:text-white hover:shadow-lg
//         focus:outline-none focus:ring-2
//         focus:ring-[#F47B20] focus:ring-offset-2
//         active:scale-95
//         disabled:cursor-not-allowed disabled:opacity-40
//         disabled:shadow-none disabled:hover:translate-y-0
//         disabled:hover:border-[#F5D2B8]
//         disabled:hover:bg-white disabled:hover:text-[#D96510]
//         ${className}
//       `}
//     >
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="2"
//         className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
//         aria-hidden="true"
//       >
//         <circle cx="12" cy="12" r="3" />

//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           d="M12 2v4M12 18v4M2 12h4M18 12h4"
//         />
//       </svg>
//     </button>
//   );
// };

// export default RecenterButton;










"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface RecenterButtonProps {
  latitude?: number;
  longitude?: number;
  zoom?: number;
  disabled?: boolean;
  label?: string;
  className?: string;
  onRecenter?: () => void;
}

const RecenterButton: React.FC<RecenterButtonProps> = ({
  latitude,
  longitude,
  zoom = 16,
  disabled = false,
  label,
  className = "",
  onRecenter,
}) => {
  const { t } = useLanguage();

  const displayLabel = label || t("mapMyLocation");

  const handleRecenter = () => {
    if (disabled) {
      return;
    }

    if (
      latitude !== undefined &&
      longitude !== undefined &&
      Number.isFinite(latitude) &&
      Number.isFinite(longitude)
    ) {
      window.dispatchEvent(
        new CustomEvent("juone:recenter-map", {
          detail: {
            latitude,
            longitude,
            zoom,
          },
        })
      );
    }

    onRecenter?.();
  };

  return (
    <button
      type="button"
      onClick={handleRecenter}
      disabled={disabled}
      aria-label={displayLabel}
      title={displayLabel}
      className={`
        group flex h-12 w-12 items-center justify-center
        rounded-2xl border border-[#F5D2B8]
        bg-white text-[#D96510]
        shadow-[0_4px_12px_rgba(20,43,73,0.10)]
        transition-all duration-200
        hover:-translate-y-0.5 hover:border-[#F47B20]
        hover:bg-[#F47B20] hover:text-white hover:shadow-lg
        focus:outline-none focus:ring-2
        focus:ring-[#F47B20] focus:ring-offset-2
        active:scale-95
        disabled:cursor-not-allowed disabled:opacity-40
        disabled:shadow-none disabled:hover:translate-y-0
        disabled:hover:border-[#F5D2B8]
        disabled:hover:bg-white disabled:hover:text-[#D96510]
        ${className}
      `}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3" />

        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2v4M12 18v4M2 12h4M18 12h4"
        />
      </svg>
    </button>
  );
};

export default RecenterButton;
