import React from "react";

export interface EarningsStatCardProps {
  title: string;
  amountPaise?: number;
  value?: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
  trend?: {
    value: string;
    positive?: boolean;
  };
}

const EarningsStatCard: React.FC<EarningsStatCardProps> = ({
  title,
  amountPaise,
  value,
  subtitle,
  icon,
  className = "",
  trend,
}) => {
  const formatAmount = (paise?: number) => {
    if (paise === undefined || paise === null) {
      return "₹0.00";
    }

    return `₹${(paise / 100).toFixed(2)}`;
  };

  const displayValue =
    amountPaise !== undefined
      ? formatAmount(amountPaise)
      : value !== undefined
      ? value
      : "₹0.00";

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white p-5 shadow-[0_3px_14px_rgba(20,43,73,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C49F] hover:shadow-[0_10px_25px_rgba(20,43,73,0.09)] sm:p-6 ${className}`}
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF7F0] transition-transform duration-300 group-hover:scale-110" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold tracking-wide text-[#777777]">
            {title}
          </p>

          <p className="mt-4 break-words text-2xl font-extrabold leading-tight tracking-tight text-[#142B49] sm:text-3xl">
            {displayValue}
          </p>

          {subtitle && (
            <p className="mt-2 text-xs font-medium leading-5 text-[#999999]">
              {subtitle}
            </p>
          )}

          {trend && (
            <p
              className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                trend.positive
                  ? "border border-green-100 bg-green-50 text-green-700"
                  : "border border-red-100 bg-red-50 text-red-700"
              }`}
            >
              <span className="text-sm">
                {trend.positive ? "↑" : "↓"}
              </span>
              {trend.value}
            </p>
          )}
        </div>

        {icon && (
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F5DCC8] bg-[#FFF1E7] text-xl text-[#D96510] transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 sm:h-14 sm:w-14">
            {icon}
          </div>
        )}
      </div>

      <div className="relative mt-6 flex items-center gap-2">
        <div className="h-1 w-10 rounded-full bg-[#F47B20] transition-all duration-300 group-hover:w-16" />
        <div className="h-1 w-5 rounded-full bg-[#FCE2CE]" />
      </div>
    </div>
  );
};

export default EarningsStatCard;