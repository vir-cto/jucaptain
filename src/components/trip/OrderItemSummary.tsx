// "use client";

// import React from "react";

// export interface OrderItemSummaryItem {
//   itemId: string;
//   name: string;
//   quantity: number;
//   unitPricePaise?: number;
//   totalPricePaise?: number;
//   imageUrl?: string;
//   variant?: string;
//   description?: string;
// }

// export interface OrderItemSummaryProps {
//   items: OrderItemSummaryItem[];
//   title?: string;
//   showPrices?: boolean;
//   showImages?: boolean;
//   showDescription?: boolean;
//   className?: string;
// }

// const formatPaise = (amountPaise?: number): string => {
//   if (
//     amountPaise === undefined ||
//     !Number.isFinite(amountPaise)
//   ) {
//     return "—";
//   }

//   return `₹${(amountPaise / 100).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;
// };

// const OrderItemSummary: React.FC<OrderItemSummaryProps> = ({
//   items,
//   title = "Order Items",
//   showPrices = true,
//   showImages = true,
//   showDescription = false,
//   className = "",
// }) => {
//   return (
//     <div
//       className={`w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm ${className}`}
//     >
//       {/* Header */}
//       <div className="flex items-center justify-between gap-3 border-b border-[#E9E2DC] bg-[#142B49] px-4 py-4 sm:px-5">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-white">
//             🛍️
//           </div>

//           <div className="min-w-0">
//             <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#FFB77F]">
//               ORDER SUMMARY
//             </p>
//             <h3 className="mt-0.5 truncate text-sm font-black text-white">
//               {title}
//             </h3>
//             <p className="mt-0.5 text-[10px] font-medium text-white/65">
//               {items.length} {items.length === 1 ? "item" : "items"}
//             </p>
//           </div>
//         </div>

//         <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold text-white">
//           {items.length} Items
//         </span>
//       </div>

//       {/* Empty State */}
//       {items.length === 0 ? (
//         <div className="px-4 py-12 text-center">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F0E5DC] bg-[#FFF5EC] text-[#D96510]">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               className="h-7 w-7"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 2h12M9 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm9 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
//               />
//             </svg>
//           </div>

//           <p className="mt-4 text-sm font-black text-[#142B49]">
//             No order items
//           </p>

//           <p className="mt-1 text-xs font-medium text-[#99918A]">
//             Items will appear here when available.
//           </p>
//         </div>
//       ) : (
//         /* Item List */
//         <div className="divide-y divide-[#F0E5DC]">
//           {items.map((item) => (
//             <div
//               key={item.itemId}
//               className="flex gap-3 px-4 py-4 transition-colors hover:bg-[#FFFAF6] sm:gap-4 sm:px-5"
//             >
//               {/* Product Image */}
//               {showImages && (
//                 <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] sm:h-[72px] sm:w-[72px]">
//                   {item.imageUrl ? (
//                     <img
//                       src={item.imageUrl}
//                       alt={item.name}
//                       className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
//                     />
//                   ) : (
//                     <div className="flex h-full w-full items-center justify-center text-[#C7B8AC]">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="1.7"
//                         className="h-7 w-7"
//                       >
//                         <rect
//                           x="3"
//                           y="3"
//                           width="18"
//                           height="18"
//                           rx="2"
//                         />
//                         <circle cx="8.5" cy="8.5" r="1.5" />
//                         <path d="M21 15l-5-5L5 21" />
//                       </svg>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Item Details */}
//               <div className="min-w-0 flex-1">
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="min-w-0">
//                     <p className="line-clamp-2 text-sm font-extrabold leading-snug text-[#142B49]">
//                       {item.name}
//                     </p>

//                     {item.variant && (
//                       <p className="mt-1 text-[11px] font-medium text-[#888078]">
//                         {item.variant}
//                       </p>
//                     )}
//                   </div>

//                   {showPrices && (
//                     <p className="shrink-0 text-sm font-black tabular-nums text-[#D96510]">
//                       {formatPaise(item.totalPricePaise)}
//                     </p>
//                   )}
//                 </div>

//                 {/* Description */}
//                 {showDescription && item.description && (
//                   <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#777777]">
//                     {item.description}
//                   </p>
//                 )}

//                 {/* Quantity and Unit Price */}
//                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
//                   <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E2DC] bg-[#FFFAF6] px-2.5 py-1.5">
//                     <span className="text-[10px] font-semibold text-[#777777]">
//                       QTY
//                     </span>
//                     <span className="text-[11px] font-extrabold text-[#142B49]">
//                       {item.quantity}
//                     </span>
//                   </div>

//                   {showPrices &&
//                     item.unitPricePaise !== undefined && (
//                       <p className="text-[11px] font-medium text-[#888078]">
//                         {formatPaise(item.unitPricePaise)} each
//                       </p>
//                     )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Footer */}
//       {items.length > 0 && (
//         <div className="flex items-center gap-2 border-t border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3 sm:px-5">
//           <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFF2E8] text-xs">
//             ✓
//           </span>
//           <p className="text-[10px] font-semibold text-[#777777]">
//             Order items and quantities
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OrderItemSummary;






























"use client";

import React from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface OrderItemSummaryItem {
  itemId: string;
  name: string;
  quantity: number;
  unitPricePaise?: number;
  totalPricePaise?: number;
  imageUrl?: string;
  variant?: string;
  description?: string;
}

export interface OrderItemSummaryProps {
  items: OrderItemSummaryItem[];
  title?: string;
  showPrices?: boolean;
  showImages?: boolean;
  showDescription?: boolean;
  className?: string;
}

const formatPaise = (amountPaise?: number): string => {
  if (
    amountPaise === undefined ||
    !Number.isFinite(amountPaise)
  ) {
    return "—";
  }

  return `₹${(amountPaise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const OrderItemSummary: React.FC<OrderItemSummaryProps> = ({
  items,
  title,
  showPrices = true,
  showImages = true,
  showDescription = false,
  className = "",
}) => {
  const { t } = useLanguage();

  const displayTitle = title || t("orderSummaryDefaultTitle");

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E9E2DC] bg-[#142B49] px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-white">
            🛍️
          </div>

          <div className="min-w-0">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#FFB77F]">
              {t("orderSummaryLabel")}
            </p>

            <h3 className="mt-0.5 truncate text-sm font-black text-white">
              {displayTitle}
            </h3>

            <p className="mt-0.5 text-[10px] font-medium text-white/65">
              {items.length}{" "}
              {items.length === 1
                ? t("orderSummaryItem")
                : t("orderSummaryItems")}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold text-white">
          {items.length} {t("orderSummaryItems")}
        </span>
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="px-4 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F0E5DC] bg-[#FFF5EC] text-[#D96510]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-7 w-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 2h12M9 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm9 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
              />
            </svg>
          </div>

          <p className="mt-4 text-sm font-black text-[#142B49]">
            {t("orderSummaryEmptyTitle")}
          </p>

          <p className="mt-1 text-xs font-medium text-[#99918A]">
            {t("orderSummaryEmptyDescription")}
          </p>
        </div>
      ) : (
        /* Item List */
        <div className="divide-y divide-[#F0E5DC]">
          {items.map((item) => (
            <div
              key={item.itemId}
              className="flex gap-3 px-4 py-4 transition-colors hover:bg-[#FFFAF6] sm:gap-4 sm:px-5"
            >
              {/* Product Image */}
              {showImages && (
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] sm:h-[72px] sm:w-[72px]">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#C7B8AC]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        className="h-7 w-7"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="2"
                        />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                  )}
                </div>
              )}

              {/* Item Details */}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-sm font-extrabold leading-snug text-[#142B49]">
                      {item.name}
                    </p>

                    {item.variant && (
                      <p className="mt-1 text-[11px] font-medium text-[#888078]">
                        {item.variant}
                      </p>
                    )}
                  </div>

                  {showPrices && (
                    <p className="shrink-0 text-sm font-black tabular-nums text-[#D96510]">
                      {formatPaise(item.totalPricePaise)}
                    </p>
                  )}
                </div>

                {/* Description */}
                {showDescription && item.description && (
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#777777]">
                    {item.description}
                  </p>
                )}

                {/* Quantity and Unit Price */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9E2DC] bg-[#FFFAF6] px-2.5 py-1.5">
                    <span className="text-[10px] font-semibold text-[#777777]">
                      {t("orderSummaryQuantity")}
                    </span>

                    <span className="text-[11px] font-extrabold text-[#142B49]">
                      {item.quantity}
                    </span>
                  </div>

                  {showPrices &&
                    item.unitPricePaise !== undefined && (
                      <p className="text-[11px] font-medium text-[#888078]">
                        {formatPaise(item.unitPricePaise)}{" "}
                        {t("orderSummaryEach")}
                      </p>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      {items.length > 0 && (
        <div className="flex items-center gap-2 border-t border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3 sm:px-5">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFF2E8] text-xs">
            ✓
          </span>

          <p className="text-[10px] font-semibold text-[#777777]">
            {t("orderSummaryFooter")}
          </p>
        </div>
      )}
    </div>
  );
};

export default OrderItemSummary;
