// "use client";

// import { useEffect, useState } from "react";
// import {
//   collection,
//   doc,
//   documentId,
//   onSnapshot,
//   query,
//   where,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import type { ActiveOrder } from "@/hooks/useActiveTrip";
// import { stopWord } from "@/components/trip/DeliveryStepper";

// type Step = { orderId: string; stopIndex: number };

// export default function BatchRouteBar({
//   batchId,
//   currentOrderId,
// }: {
//   batchId: string;
//   currentOrderId: string;
// }) {
//   const [ids, setIds] = useState<string[]>([]);
//   const [route, setRoute] = useState<Step[]>([]);
//   const [orders, setOrders] = useState<Record<string, ActiveOrder>>({});

//   useEffect(
//     () =>
//       onSnapshot(doc(db, "batches", batchId), (s) => {
//         setIds((s.data()?.orderIds as string[]) ?? []);
//         setRoute((s.data()?.route as Step[]) ?? []);
//       }),
//     [batchId],
//   );

//   const key = ids.join(",");

//   useEffect(() => {
//     if (!ids.length) return;

//     return onSnapshot(
//       query(
//         collection(db, "orders"),
//         where(documentId(), "in", ids),
//       ),
//       (s) =>
//         setOrders(
//           Object.fromEntries(
//             s.docs.map((d) => [
//               d.id,
//               { id: d.id, ...d.data() } as ActiveOrder,
//             ]),
//           ),
//         ),
//     );
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [key]);

//   if (!route.length) return null;

//   return (
//     <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
//       {/* Header */}
//       <div className="flex items-center gap-3 border-b border-[#E9E2DC] bg-[#142B49] p-4">
//         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-white">
//           🗺️
//         </div>

//         <div className="min-w-0 flex-1">
//           <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFB77F]">
//             DELIVERY OVERVIEW
//           </p>
//           <h3 className="mt-0.5 text-sm font-black text-white">
//             Batch Route
//           </h3>
//           <p className="mt-0.5 text-[11px] font-medium text-white/65">
//             Follow the recommended delivery sequence
//           </p>
//         </div>

//         <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold text-white">
//           {ids.length} Orders
//         </span>
//       </div>

//       {/* Route Steps */}
//       <div className="p-4 sm:p-5">
//         <ol className="space-y-3">
//           {route.map((st, i) => {
//             const o = orders[st.orderId];
//             const s = o?.stops[st.stopIndex];

//             if (!o || !s) return null;

//             const letter = String.fromCharCode(
//               65 + ids.indexOf(st.orderId),
//             );

//             const isDone = s.status === "DONE";

//             const isCurrent =
//               st.orderId === currentOrderId &&
//               o.currentStopIndex === st.stopIndex;

//             return (
//               <li
//                 key={i}
//                 className={`relative flex items-start gap-3 overflow-hidden rounded-2xl border p-3.5 transition-all sm:p-4 ${
//                   isDone
//                     ? "border-[#E9E2DC] bg-[#FFFAF6]"
//                     : isCurrent
//                       ? "border-[#F4B27F] bg-[#FFF7F0] shadow-[0_4px_16px_rgba(244,123,32,0.08)]"
//                       : "border-[#E9E2DC] bg-white hover:border-[#F4B27F]"
//                 }`}
//               >
//                 {/* Current Stop Accent */}
//                 {isCurrent && (
//                   <div className="absolute bottom-0 left-0 top-0 w-1 bg-[#F47B20]" />
//                 )}

//                 {/* Sequence Number */}
//                 <div
//                   className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
//                     isDone
//                       ? "bg-[#DDF3E5] text-[#23834D]"
//                       : isCurrent
//                         ? "bg-[#F47B20] text-white shadow-sm shadow-orange-200"
//                         : "bg-[#FFF2E8] text-[#C9560A]"
//                   }`}
//                 >
//                   {isDone ? "✓" : i + 1}
//                 </div>

//                 {/* Stop Details */}
//                 <div className="min-w-0 flex-1">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <span
//                       className={`text-[10px] font-extrabold uppercase tracking-[0.12em] ${
//                         isDone
//                           ? "text-[#99918A]"
//                           : isCurrent
//                             ? "text-[#C9560A]"
//                             : "text-[#526174]"
//                       }`}
//                     >
//                       Order {letter}
//                     </span>

//                     {isCurrent && (
//                       <span className="rounded-full border border-[#F6D5BE] bg-[#FFE9D8] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#C9560A]">
//                         CURRENT STOP
//                       </span>
//                     )}

//                     {isDone && (
//                       <span className="rounded-full bg-[#DDF3E5] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#23834D]">
//                         COMPLETED
//                       </span>
//                     )}
//                   </div>

//                   <p
//                     className={`mt-1.5 text-xs font-extrabold leading-relaxed sm:text-sm ${
//                       isDone
//                         ? "text-[#AAA39D] line-through"
//                         : "text-[#142B49]"
//                     }`}
//                   >
//                     {stopWord(o.service, o.category, s.type)}
//                   </p>

//                   <p
//                     className={`mt-1 text-xs leading-relaxed ${
//                       isDone
//                         ? "text-[#AAA39D] line-through"
//                         : "text-[#777777]"
//                     }`}
//                   >
//                     {s.name}
//                   </p>
//                 </div>

//                 {/* Status Indicator */}
//                 <div className="shrink-0 pt-1">
//                   {isDone ? (
//                     <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DDF3E5] text-xs font-black text-[#23834D]">
//                       ✓
//                     </span>
//                   ) : isCurrent ? (
//                     <span className="h-2.5 w-2.5 block animate-pulse rounded-full bg-[#F47B20] ring-4 ring-[#FCE4D2]" />
//                   ) : (
//                     <span className="block h-2.5 w-2.5 rounded-full border-2 border-[#D9CEC5] bg-white" />
//                   )}
//                 </div>
//               </li>
//             );
//           })}
//         </ol>
//       </div>

//       {/* Footer */}
//       <div className="flex items-center gap-2 border-t border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
//         <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//         <p className="text-[10px] font-semibold text-[#777777]">
//           Delivery stops are arranged in the recommended route order.
//         </p>
//       </div>
//     </div>
//   );
// }












"use client";

import { useEffect, useState } from "react";
import {
  collection,
  doc,
  documentId,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { ActiveOrder } from "@/hooks/useActiveTrip";
import { stopWord } from "@/components/trip/DeliveryStepper";
import { useLanguage } from "@/i18n/LanguageContext";

type Step = { orderId: string; stopIndex: number };

export default function BatchRouteBar({
  batchId,
  currentOrderId,
}: {
  batchId: string;
  currentOrderId: string;
}) {
  const { t } = useLanguage();

  const [ids, setIds] = useState<string[]>([]);
  const [route, setRoute] = useState<Step[]>([]);
  const [orders, setOrders] = useState<Record<string, ActiveOrder>>({});

  useEffect(
    () =>
      onSnapshot(doc(db, "batches", batchId), (s) => {
        setIds((s.data()?.orderIds as string[]) ?? []);
        setRoute((s.data()?.route as Step[]) ?? []);
      }),
    [batchId],
  );

  const key = ids.join(",");

  useEffect(() => {
    if (!ids.length) return;

    return onSnapshot(
      query(
        collection(db, "orders"),
        where(documentId(), "in", ids),
      ),
      (s) =>
        setOrders(
          Object.fromEntries(
            s.docs.map((d) => [
              d.id,
              { id: d.id, ...d.data() } as ActiveOrder,
            ]),
          ),
        ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (!route.length) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#E9E2DC] bg-[#142B49] p-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-white">
          🗺️
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFB77F]">
            {t("deliveryOverview")}
          </p>
          <h3 className="mt-0.5 text-sm font-black text-white">
            {t("batchRoute")}
          </h3>
          <p className="mt-0.5 text-[11px] font-medium text-white/65">
            {t("followRecommendedDeliverySequence")}
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold text-white">
          {t("ordersCount", { count: ids.length })}
        </span>
      </div>

      {/* Route Steps */}
      <div className="p-4 sm:p-5">
        <ol className="space-y-3">
          {route.map((st, i) => {
            const o = orders[st.orderId];
            const s = o?.stops[st.stopIndex];

            if (!o || !s) return null;

            const letter = String.fromCharCode(
              65 + ids.indexOf(st.orderId),
            );

            const isDone = s.status === "DONE";

            const isCurrent =
              st.orderId === currentOrderId &&
              o.currentStopIndex === st.stopIndex;

            return (
              <li
                key={i}
                className={`relative flex items-start gap-3 overflow-hidden rounded-2xl border p-3.5 transition-all sm:p-4 ${
                  isDone
                    ? "border-[#E9E2DC] bg-[#FFFAF6]"
                    : isCurrent
                      ? "border-[#F4B27F] bg-[#FFF7F0] shadow-[0_4px_16px_rgba(244,123,32,0.08)]"
                      : "border-[#E9E2DC] bg-white hover:border-[#F4B27F]"
                }`}
              >
                {/* Current Stop Accent */}
                {isCurrent && (
                  <div className="absolute bottom-0 left-0 top-0 w-1 bg-[#F47B20]" />
                )}

                {/* Sequence Number */}
                <div
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                    isDone
                      ? "bg-[#DDF3E5] text-[#23834D]"
                      : isCurrent
                        ? "bg-[#F47B20] text-white shadow-sm shadow-orange-200"
                        : "bg-[#FFF2E8] text-[#C9560A]"
                  }`}
                >
                  {isDone ? "✓" : i + 1}
                </div>

                {/* Stop Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-[0.12em] ${
                        isDone
                          ? "text-[#99918A]"
                          : isCurrent
                            ? "text-[#C9560A]"
                            : "text-[#526174]"
                      }`}
                    >
                      {t("orderLabel", { letter })}
                    </span>

                    {isCurrent && (
                      <span className="rounded-full border border-[#F6D5BE] bg-[#FFE9D8] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#C9560A]">
                        {t("currentStop")}
                      </span>
                    )}

                    {isDone && (
                      <span className="rounded-full bg-[#DDF3E5] px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-[#23834D]">
                        {t("completed")}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-1.5 text-xs font-extrabold leading-relaxed sm:text-sm ${
                      isDone
                        ? "text-[#AAA39D] line-through"
                        : "text-[#142B49]"
                    }`}
                  >
                    {stopWord(o.service, o.category, s.type, t)}
                  </p>

                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isDone
                        ? "text-[#AAA39D] line-through"
                        : "text-[#777777]"
                    }`}
                  >
                    {s.name}
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="shrink-0 pt-1">
                  {isDone ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DDF3E5] text-xs font-black text-[#23834D]">
                      ✓
                    </span>
                  ) : isCurrent ? (
                    <span className="h-2.5 w-2.5 block animate-pulse rounded-full bg-[#F47B20] ring-4 ring-[#FCE4D2]" />
                  ) : (
                    <span className="block h-2.5 w-2.5 rounded-full border-2 border-[#D9CEC5] bg-white" />
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 border-t border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
        <p className="text-[10px] font-semibold text-[#777777]">
          {t("deliveryStopsRecommendedOrder")}
        </p>
      </div>
    </div>
  );
}
