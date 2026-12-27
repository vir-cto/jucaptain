import React from "react";

export type CustomMapMarkerType =
  | "captain"
  | "pickup"
  | "drop"
  | "other";

export interface CustomMapMarkerProps {
  type?: CustomMapMarkerType;
  label?: string;
  selected?: boolean;
  size?: "small" | "medium" | "large";
  className?: string;
}

const CustomMapMarker: React.FC<CustomMapMarkerProps> = ({
  type = "other",
  label,
  selected = false,
  size = "medium",
  className = "",
}) => {
  const sizeStyles = {
    small: {
      container: "h-8 w-8",
      icon: "text-sm",
      label: "text-[10px]",
    },
    medium: {
      container: "h-10 w-10",
      icon: "text-base",
      label: "text-xs",
    },
    large: {
      container: "h-12 w-12",
      icon: "text-lg",
      label: "text-xs",
    },
  };

  const markerStyles = {
    captain: {
      background: "bg-gradient-to-br from-[#F47B20] to-[#D96510]",
      text: "text-white",
      icon: "C",
      shadow: "shadow-[0_4px_12px_rgba(217,101,16,0.28)]",
    },

    pickup: {
      background: "bg-gradient-to-br from-green-500 to-green-700",
      text: "text-white",
      icon: "P",
      shadow: "shadow-[0_4px_12px_rgba(22,163,74,0.25)]",
    },

    drop: {
      background: "bg-gradient-to-br from-red-500 to-red-700",
      text: "text-white",
      icon: "D",
      shadow: "shadow-[0_4px_12px_rgba(220,38,38,0.25)]",
    },

    other: {
      background: "bg-gradient-to-br from-[#F47B20] to-[#D96510]",
      text: "text-white",
      icon: "•",
      shadow: "shadow-[0_4px_12px_rgba(217,101,16,0.28)]",
    },
  };

  const currentSize = sizeStyles[size];
  const currentMarker = markerStyles[type];

  return (
    <div
      className={`flex flex-col items-center ${className}`}
      aria-label={label}
    >
      {/* Marker */}
      <div
        className={`
          relative flex items-center justify-center
          rounded-full border-[3px] border-white
          transition-all duration-200 ease-out
          ${currentSize.container}
          ${currentMarker.background}
          ${currentMarker.text}
          ${currentSize.icon}
          ${currentMarker.shadow}
          ${
            selected
              ? "scale-125 ring-[5px] ring-[#F47B20]/20 shadow-[0_6px_18px_rgba(244,123,32,0.35)]"
              : "hover:scale-110"
          }
        `}
      >
        <span className="font-extrabold">
          {currentMarker.icon}
        </span>
      </div>

      {/* Label */}
      {label && (
        <div
          className={`
            mt-2 max-w-32 truncate
            rounded-lg border border-[#E9E2DC]
            bg-white px-3 py-1.5
            text-center font-bold text-[#142B49]
            shadow-[0_3px_10px_rgba(20,43,73,0.10)]
            ${currentSize.label}
            ${selected ? "border-[#F5C49F] bg-[#FFF7F0]" : ""}
          `}
        >
          {label}
        </div>
      )}
    </div>
  );
};

export default CustomMapMarker;