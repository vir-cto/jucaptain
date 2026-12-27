// // import React from "react";

// // export interface ExternalNavButtonProps {
// //   latitude: number;
// //   longitude: number;
// //   label?: string;
// //   disabled?: boolean;
// //   className?: string;
// // }

// // const ExternalNavButton: React.FC<ExternalNavButtonProps> = ({
// //   latitude,
// //   longitude,
// //   label = "Navigate",
// //   disabled = false,
// //   className = "",
// // }) => {
// //   const handleNavigation = () => {
// //     if (disabled) {
// //       return;
// //     }

// //     if (
// //       !Number.isFinite(latitude) ||
// //       !Number.isFinite(longitude)
// //     ) {
// //       console.error("Invalid navigation coordinates.");
// //       return;
// //     }

// //     const destination = `${latitude},${longitude}`;

// //     const isIOS = /iPad|iPhone|iPod/.test(
// //       navigator.userAgent
// //     );

// //     const isAndroid = /Android/i.test(navigator.userAgent);

// //     let navigationUrl = "";

// //     if (isIOS) {
// //       navigationUrl = `https://maps.apple.com/?daddr=${encodeURIComponent(
// //         destination
// //       )}&dirflg=d`;
// //     } else if (isAndroid) {
// //       navigationUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
// //         destination
// //       )}&travelmode=driving`;
// //     } else {
// //       navigationUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
// //         destination
// //       )}&travelmode=driving`;
// //     }

// //     window.open(
// //       navigationUrl,
// //       "_blank",
// //       "noopener,noreferrer"
// //     );
// //   };

// //   return (
// //     <button
// //       type="button"
// //       onClick={handleNavigation}
// //       disabled={disabled}
// //       aria-label={label}
// //       className={`inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
// //     >
// //       <span aria-hidden="true">↗</span>

// //       <span>{label}</span>
// //     </button>
// //   );
// // };

// // export default ExternalNavButton;















// "use client";

// import type { VehicleClass } from "@/lib/service-vehicle-map";

// export type TravelMode = "driving" | "two-wheeler" | "walking";

// export const modeForVehicle = (v?: VehicleClass): TravelMode =>
//   v === "BIKE" ? "two-wheeler" : "driving";

// interface Props {
//   lat: number;
//   lng: number;
//   label?: string;
//   mode?: TravelMode;
//   className?: string;
// }

// /** Opens the maps app on the current target. Pass the target's coordinates, never a cached address. */
// export default function ExternalNavButton({
//   lat,
//   lng,
//   label = "Navigate",
//   mode = "driving",
//   className = "",
// }: Props) {
//   const ok = Number.isFinite(lat) && Number.isFinite(lng);

//   const base = `
//     inline-flex items-center justify-center gap-2
//     rounded-xl border px-4 py-2.5
//     text-sm font-bold
//     shadow-[0_2px_8px_rgba(20,43,73,0.06)]
//     transition-all duration-200
//     ${
//       ok
//         ? "border-[#F5D2B8] bg-[#FFF1E7] text-[#D96510] hover:border-[#F47B20] hover:bg-[#F47B20] hover:text-white hover:shadow-md active:scale-[0.98]"
//         : "cursor-not-allowed border-[#E9E2DC] bg-[#F5F2EF] text-[#A8A29E] opacity-60 shadow-none"
//     }
//     ${className}
//   `;

//   if (!ok) {
//     return (
//       <span className={base}>
//         <span aria-hidden="true">↗</span>
//         {label}
//       </span>
//     );
//   }

//   return (
//     <a
//       className={base}
//       href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=${mode}`}
//       target="_blank"
//       rel="noopener noreferrer"
//     >
//       <span aria-hidden="true">↗</span>
//       {label}
//     </a>
//   );
// }













"use client";

import type { VehicleClass } from "@/lib/service-vehicle-map";
import { useLanguage } from "@/i18n/LanguageContext";

export type TravelMode = "driving" | "two-wheeler" | "walking";

export const modeForVehicle = (v?: VehicleClass): TravelMode =>
  v === "BIKE" ? "two-wheeler" : "driving";

interface Props {
  lat: number;
  lng: number;
  label?: string;
  mode?: TravelMode;
  className?: string;
}

/** Opens the maps app on the current target. Pass the target's coordinates, never a cached address. */
export default function ExternalNavButton({
  lat,
  lng,
  label,
  mode = "driving",
  className = "",
}: Props) {
  const { t } = useLanguage();

  const displayLabel = label || t("navNavigate");
  const ok = Number.isFinite(lat) && Number.isFinite(lng);

  const base = `
    inline-flex items-center justify-center gap-2
    rounded-xl border px-4 py-2.5
    text-sm font-bold
    shadow-[0_2px_8px_rgba(20,43,73,0.06)]
    transition-all duration-200
    ${
      ok
        ? "border-[#F5D2B8] bg-[#FFF1E7] text-[#D96510] hover:border-[#F47B20] hover:bg-[#F47B20] hover:text-white hover:shadow-md active:scale-[0.98]"
        : "cursor-not-allowed border-[#E9E2DC] bg-[#F5F2EF] text-[#A8A29E] opacity-60 shadow-none"
    }
    ${className}
  `;

  if (!ok) {
    return (
      <span className={base}>
        <span aria-hidden="true">↗</span>
        {displayLabel}
      </span>
    );
  }

  return (
    <a
      className={base}
      href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=${mode}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span aria-hidden="true">↗</span>
      {displayLabel}
    </a>
  );
}
