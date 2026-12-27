// // import React from "react";

// // export type DeliveryStepStatus =
// //   | "completed"
// //   | "current"
// //   | "upcoming"
// //   | "cancelled";

// // export interface DeliveryStep {
// //   id: string;
// //   label: string;
// //   description?: string;
// //   status: DeliveryStepStatus;
// // }

// // export interface DeliveryStepperProps {
// //   currentStatus?: string;
// //   steps?: DeliveryStep[];
// //   className?: string;
// //   compact?: boolean;
// // }

// // const DEFAULT_STEPS: DeliveryStep[] = [
// //   {
// //     id: "ACCEPTED",
// //     label: "Accepted",
// //     description: "Order accepted",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "PREPARING",
// //     label: "Preparing",
// //     description: "Order is being prepared",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "READY",
// //     label: "Ready",
// //     description: "Order is ready for pickup",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "ASSIGNED",
// //     label: "Assigned",
// //     description: "Captain assigned",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "PICKED_UP",
// //     label: "Picked Up",
// //     description: "Order picked up",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "OUT_FOR_DELIVERY",
// //     label: "Out for Delivery",
// //     description: "Order is on the way",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "DELIVERED",
// //     label: "Delivered",
// //     description: "Order delivered",
// //     status: "upcoming",
// //   },
// //   {
// //     id: "SETTLED",
// //     label: "Settled",
// //     description: "Order settlement completed",
// //     status: "upcoming",
// //   },
// // ];

// // const STATUS_ORDER = [
// //   "ACCEPTED",
// //   "PREPARING",
// //   "READY",
// //   "ASSIGNED",
// //   "PICKED_UP",
// //   "OUT_FOR_DELIVERY",
// //   "DELIVERED",
// //   "SETTLED",
// // ];

// // const getStepStatus = (
// //   stepId: string,
// //   currentStatus?: string
// // ): DeliveryStepStatus => {
// //   if (!currentStatus) {
// //     return "upcoming";
// //   }

// //   const currentIndex = STATUS_ORDER.indexOf(currentStatus);
// //   const stepIndex = STATUS_ORDER.indexOf(stepId);

// //   if (currentStatus === "CANCELLED") {
// //     return "cancelled";
// //   }

// //   if (currentIndex === -1 || stepIndex === -1) {
// //     return "upcoming";
// //   }

// //   if (stepIndex < currentIndex) {
// //     return "completed";
// //   }

// //   if (stepIndex === currentIndex) {
// //     return "current";
// //   }

// //   return "upcoming";
// // };

// // const formatStatus = (status: string): string => {
// //   return status
// //     .replace(/_/g, " ")
// //     .toLowerCase()
// //     .replace(/\b\w/g, (character) => character.toUpperCase());
// // };

// // const DeliveryStepper: React.FC<DeliveryStepperProps> = ({
// //   currentStatus,
// //   steps,
// //   className = "",
// //   compact = false,
// // }) => {
// //   const displaySteps = steps
// //     ? steps.map((step) => ({
// //         ...step,
// //         status:
// //           step.status === "cancelled"
// //             ? "cancelled"
// //             : currentStatus
// //               ? getStepStatus(step.id, currentStatus)
// //               : step.status,
// //       }))
// //     : DEFAULT_STEPS.map((step) => ({
// //         ...step,
// //         status: getStepStatus(step.id, currentStatus),
// //       }));

// //   return (
// //     <div
// //       className={`w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm ${className}`}
// //     >
// //       {/* Header */}
// //       <div className="mb-5 flex items-center justify-between">
// //         <div>
// //           <h3 className="text-base font-semibold text-gray-900">
// //             Delivery Status
// //           </h3>

// //           {currentStatus && (
// //             <p className="mt-1 text-sm text-gray-500">
// //               {formatStatus(currentStatus)}
// //             </p>
// //           )}
// //         </div>

// //         {currentStatus === "DELIVERED" && (
// //           <div className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
// //             <span className="h-2 w-2 rounded-full bg-green-500" />
// //             Completed
// //           </div>
// //         )}

// //         {currentStatus === "CANCELLED" && (
// //           <div className="flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
// //             <span className="h-2 w-2 rounded-full bg-red-500" />
// //             Cancelled
// //           </div>
// //         )}
// //       </div>

// //       {/* Cancelled state */}
// //       {currentStatus === "CANCELLED" ? (
// //         <div className="rounded-xl border border-red-100 bg-red-50 p-4">
// //           <div className="flex items-center gap-3">
// //             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
// //               <svg
// //                 xmlns="http://www.w3.org/2000/svg"
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="2"
// //                 className="h-5 w-5"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   d="M6 18L18 6M6 6l12 12"
// //                 />
// //               </svg>
// //             </div>

// //             <div>
// //               <p className="font-medium text-red-800">
// //                 Delivery Cancelled
// //               </p>

// //               <p className="mt-0.5 text-sm text-red-600">
// //                 This delivery is no longer active.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       ) : (
// //         <div>
// //           {displaySteps.map((step, index) => {
// //             const isLast = index === displaySteps.length - 1;

// //             return (
// //               <div
// //                 key={step.id}
// //                 className="relative flex gap-3"
// //               >
// //                 {/* Timeline */}
// //                 <div className="flex w-7 shrink-0 flex-col items-center">
// //                   {/* Circle */}
// //                   <div
// //                     className={[
// //                       "relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all",
// //                       step.status === "completed"
// //                         ? "border-orange-500 bg-orange-500 text-white"
// //                         : "",
// //                       step.status === "current"
// //                         ? "border-orange-500 bg-white text-orange-500 ring-4 ring-orange-100"
// //                         : "",
// //                       step.status === "upcoming"
// //                         ? "border-gray-300 bg-white text-gray-400"
// //                         : "",
// //                       step.status === "cancelled"
// //                         ? "border-red-500 bg-red-500 text-white"
// //                         : "",
// //                     ].join(" ")}
// //                   >
// //                     {step.status === "completed" ? (
// //                       <svg
// //                         xmlns="http://www.w3.org/2000/svg"
// //                         viewBox="0 0 24 24"
// //                         fill="none"
// //                         stroke="currentColor"
// //                         strokeWidth="3"
// //                         className="h-3.5 w-3.5"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           d="M5 12l4 4L19 6"
// //                         />
// //                       </svg>
// //                     ) : step.status === "current" ? (
// //                       <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
// //                     ) : (
// //                       <span className="h-2 w-2 rounded-full bg-gray-300" />
// //                     )}
// //                   </div>

// //                   {/* Connector */}
// //                   {!isLast && (
// //                     <div
// //                       className={[
// //                         "min-h-[42px] w-0.5 flex-1",
// //                         step.status === "completed"
// //                           ? "bg-orange-500"
// //                           : "bg-gray-200",
// //                       ].join(" ")}
// //                     />
// //                   )}
// //                 </div>

// //                 {/* Step content */}
// //                 <div
// //                   className={[
// //                     "min-w-0 flex-1",
// //                     isLast ? "pb-0" : "pb-5",
// //                   ].join(" ")}
// //                 >
// //                   <div className="flex items-start justify-between gap-3">
// //                     <div>
// //                       <p
// //                         className={[
// //                           "text-sm font-semibold",
// //                           step.status === "completed"
// //                             ? "text-gray-900"
// //                             : "",
// //                           step.status === "current"
// //                             ? "text-orange-600"
// //                             : "",
// //                           step.status === "upcoming"
// //                             ? "text-gray-400"
// //                             : "",
// //                         ].join(" ")}
// //                       >
// //                         {step.label}
// //                       </p>

// //                       {!compact && step.description && (
// //                         <p className="mt-0.5 text-xs text-gray-500">
// //                           {step.description}
// //                         </p>
// //                       )}
// //                     </div>

// //                     {step.status === "current" && (
// //                       <span className="shrink-0 rounded-full bg-orange-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-orange-600">
// //                         Current
// //                       </span>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>
// //             );
// //           })}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default DeliveryStepper;












// "use client";

// import { TERMINAL, type TripStop } from "@/hooks/useActiveTrip";
// import type {
//   CartCategory,
//   Service,
//   StopType,
// } from "@/lib/service-vehicle-map";

// export function stopWord(
//   service: Service,
//   category: CartCategory | undefined,
//   type: StopType,
// ): string {
//   const store =
//     category === "FOOD"
//       ? "restaurant"
//       : category === "PHARMACY"
//         ? "pharmacy"
//         : "store";

//   if (type === "VENDOR") return store;
//   if (type === "RETURN") return `return to ${store}`;
//   if (type === "PICKUP") return "pickup";
//   if (type === "EXTRA") return "extra stop";

//   return service === "JUCART" ? "customer" : "drop";
// }

// interface Props {
//   stops: TripStop[];
//   currentIndex: number;
//   status: string;
//   service: Service;
//   category?: CartCategory;
// }

// /** One step per stop: restaurant(s) then customer. More than one pickup only when the order carries a stops list. */
// export default function DeliveryStepper({
//   stops,
//   currentIndex,
//   status,
//   service,
//   category,
// }: Props) {
//   const finished = TERMINAL.includes(status);
//   const vendorTotal = stops.filter((s) => s.type === "VENDOR").length;

//   let vendorNo = 0;

//   return (
//     <ol className="space-y-0">
//       {stops.map((s, i) => {
//         const n = s.type === "VENDOR" ? ++vendorNo : 0;

//         const word = stopWord(service, category, s.type);

//         const label =
//           word.charAt(0).toUpperCase() +
//           word.slice(1) +
//           (s.type === "VENDOR" && vendorTotal > 1 ? ` ${n}` : "");

//         const done = s.status === "DONE";
//         const current = !finished && !done && i === currentIndex;
//         const arrived = s.status === "ARRIVED" && !done;

//         return (
//           <li key={i} className="flex gap-3">
//             {/* Timeline */}
//             <div className="flex shrink-0 flex-col items-center">
//               <span
//                 className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-black transition-all ${
//                   done
//                     ? "border border-[#23834D] bg-[#23834D] text-white shadow-sm"
//                     : current
//                       ? "border-2 border-[#F47B20] bg-[#FFF2E8] text-[#C9560A] shadow-[0_0_0_4px_rgba(244,123,32,0.12)]"
//                       : "border border-[#E9E2DC] bg-white text-[#99918A]"
//                 }`}
//               >
//                 {done ? "✓" : i + 1}
//               </span>

//               {i < stops.length - 1 && (
//                 <span
//                   className={`my-1 w-0.5 min-h-9 flex-1 rounded-full ${
//                     done ? "bg-[#62B887]" : "bg-[#E9E2DC]"
//                   }`}
//                 />
//               )}
//             </div>

//             {/* Stop Information */}
//             <div
//               className={`mb-3 min-w-0 flex-1 rounded-2xl border px-3.5 py-3 transition-all sm:px-4 ${
//                 done
//                   ? "border-[#D5EBDD] bg-[#F3FAF5]"
//                   : current
//                     ? "border-[#F4B27F] bg-[#FFF7F0] shadow-[0_4px_16px_rgba(244,123,32,0.08)]"
//                     : "border-[#E9E2DC] bg-white"
//               }`}
//             >
//               <div className="flex flex-wrap items-center gap-2">
//                 <span
//                   className={`text-xs font-extrabold ${
//                     done
//                       ? "text-[#23834D]"
//                       : current
//                         ? "text-[#C9560A]"
//                         : "text-[#142B49]"
//                   }`}
//                 >
//                   {label}
//                 </span>

//                 {current && (
//                   <span className="rounded-full border border-[#F6D5BE] bg-[#FFE9D8] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#C9560A]">
//                     Current
//                   </span>
//                 )}

//                 {done && (
//                   <span className="rounded-full bg-[#DDF3E5] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#23834D]">
//                     Completed
//                   </span>
//                 )}

//                 {arrived && (
//                   <span className="rounded-full border border-[#F5D99A] bg-[#FFF6DF] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#95620A]">
//                     Arrived
//                   </span>
//                 )}
//               </div>

//               <p
//                 className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
//                   done
//                     ? "font-medium text-[#99918A] line-through"
//                     : current
//                       ? "font-bold text-[#142B49]"
//                       : "font-medium text-[#526174]"
//                 }`}
//               >
//                 {s.name}
//               </p>
//             </div>
//           </li>
//         );
//       })}
//     </ol>
//   );
// }











"use client";
import type { TranslationKey } from "@/i18n";
import { TERMINAL, type TripStop } from "@/hooks/useActiveTrip";
import type {
  CartCategory,
  Service,
  StopType,
} from "@/lib/service-vehicle-map";
import { useLanguage } from "@/i18n/LanguageContext";

export function stopWord(
  service: Service,
  category: CartCategory | undefined,
  type: StopType,
  t: (key: TranslationKey) => string,
): string {
  const store =
    category === "FOOD"
      ? t("restaurant")
      : category === "PHARMACY"
        ? t("categoryPharmacy")
        : t("store");

  if (type === "VENDOR") return store;
  if (type === "RETURN") return `${t("returnTo")} ${store}`;
  if (type === "PICKUP") return t("pickup");
  if (type === "EXTRA") return t("extraStop");

  return service === "JUCART" ? t("customer") : t("drop");
}

interface Props {
  stops: TripStop[];
  currentIndex: number;
  status: string;
  service: Service;
  category?: CartCategory;
}

/** One step per stop: restaurant(s) then customer. More than one pickup only when the order carries a stops list. */
export default function DeliveryStepper({
  stops,
  currentIndex,
  status,
  service,
  category,
}: Props) {
  const { t } = useLanguage();

  const finished = TERMINAL.includes(status);
  const vendorTotal = stops.filter((s) => s.type === "VENDOR").length;

  let vendorNo = 0;

  return (
    <ol className="space-y-0">
      {stops.map((s, i) => {
        const n = s.type === "VENDOR" ? ++vendorNo : 0;

        const word = stopWord(service, category, s.type, t);

        const label =
          word.charAt(0).toUpperCase() +
          word.slice(1) +
          (s.type === "VENDOR" && vendorTotal > 1 ? ` ${n}` : "");

        const done = s.status === "DONE";
        const current = !finished && !done && i === currentIndex;
        const arrived = s.status === "ARRIVED" && !done;

        return (
          <li key={i} className="flex gap-3">
            {/* Timeline */}
            <div className="flex shrink-0 flex-col items-center">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-black transition-all ${
                  done
                    ? "border border-[#23834D] bg-[#23834D] text-white shadow-sm"
                    : current
                      ? "border-2 border-[#F47B20] bg-[#FFF2E8] text-[#C9560A] shadow-[0_0_0_4px_rgba(244,123,32,0.12)]"
                      : "border border-[#E9E2DC] bg-white text-[#99918A]"
                }`}
              >
                {done ? "✓" : i + 1}
              </span>

              {i < stops.length - 1 && (
                <span
                  className={`my-1 w-0.5 min-h-9 flex-1 rounded-full ${
                    done ? "bg-[#62B887]" : "bg-[#E9E2DC]"
                  }`}
                />
              )}
            </div>

            {/* Stop Information */}
            <div
              className={`mb-3 min-w-0 flex-1 rounded-2xl border px-3.5 py-3 transition-all sm:px-4 ${
                done
                  ? "border-[#D5EBDD] bg-[#F3FAF5]"
                  : current
                    ? "border-[#F4B27F] bg-[#FFF7F0] shadow-[0_4px_16px_rgba(244,123,32,0.08)]"
                    : "border-[#E9E2DC] bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-xs font-extrabold ${
                    done
                      ? "text-[#23834D]"
                      : current
                        ? "text-[#C9560A]"
                        : "text-[#142B49]"
                  }`}
                >
                  {label}
                </span>

                {current && (
                  <span className="rounded-full border border-[#F6D5BE] bg-[#FFE9D8] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#C9560A]">
                    {t("current")}
                  </span>
                )}

                {done && (
                  <span className="rounded-full bg-[#DDF3E5] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#23834D]">
                    {t("completed")}
                  </span>
                )}

                {arrived && (
                  <span className="rounded-full border border-[#F5D99A] bg-[#FFF6DF] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#95620A]">
                    {t("arrived")}
                  </span>
                )}
              </div>

              <p
                className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                  done
                    ? "font-medium text-[#99918A] line-through"
                    : current
                      ? "font-bold text-[#142B49]"
                      : "font-medium text-[#526174]"
                }`}
              >
                {s.name}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
