// "use client";

// import { useEffect, useRef, useState } from "react";
// import { httpsCallable } from "firebase/functions";
// import { functions } from "@/lib/firebase";
// import { errMsg } from "@/hooks/useActiveTrip";
// import { getPosition } from "@/utils/geo";

// const HOLD_MS = 1500;

// export default function SosButton({ orderId }: { orderId?: string }) {
//   const [holding, setHolding] = useState(false);
//   const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
//   const [error, setError] = useState<string | null>(null);
//   const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   useEffect(
//     () => () => {
//       if (timer.current) clearTimeout(timer.current);
//     },
//     [],
//   );

//   const fire = async () => {
//     setState("sending");
//     setError(null);

//     try {
//       const pos = await getPosition();
//       await httpsCallable(functions, "triggerSos")({
//         orderId,
//         ...(pos ?? {}),
//       });
//       setState("sent");
//     } catch (e) {
//       setError(errMsg(e));
//       setState("idle");
//     }
//   };

//   const start = () => {
//     if (state !== "idle") return;

//     setHolding(true);
//     timer.current = setTimeout(() => {
//       setHolding(false);
//       void fire();
//     }, HOLD_MS);
//   };

//   const stop = () => {
//     if (timer.current) clearTimeout(timer.current);
//     timer.current = null;
//     setHolding(false);
//   };

//   if (state === "sent") {
//     return (
//       <div className="flex items-start gap-3 rounded-2xl border border-[#BFE5CE] bg-[#F0FAF4] p-4 text-left shadow-sm">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF3E5] text-lg font-black text-[#23834D]">
//           ✓
//         </div>

//         <div className="min-w-0 flex-1">
//           <div className="flex flex-wrap items-center gap-2">
//             <p className="text-sm font-black text-[#176B3A]">
//               SOS Alert Sent
//             </p>
//             <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#23834D]">
//               Delivered
//             </span>
//           </div>

//           <p className="mt-1 text-xs font-medium leading-relaxed text-[#43845B]">
//             Alert sent to your district support team.
//           </p>

//           <p className="mt-2 text-xs font-medium text-[#526174]">
//             In immediate danger,{" "}
//             <a
//               className="font-black text-red-700 underline underline-offset-2"
//               href="tel:112"
//             >
//               call 112
//             </a>.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col items-end gap-2">
//       <button
//         type="button"
//         aria-label="SOS: press and hold for 2 seconds"
//         onPointerDown={start}
//         onPointerUp={stop}
//         onPointerLeave={stop}
//         onPointerCancel={stop}
//         disabled={state === "sending"}
//         className={`group flex min-h-11 select-none items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-black text-white shadow-md transition-all duration-200 active:scale-95 disabled:cursor-wait disabled:opacity-80 ${
//           holding || state === "sending"
//             ? "border-[#991B1B] bg-[#991B1B] shadow-red-900/20"
//             : "border-[#DC2626] bg-[#DC2626] shadow-red-600/15 hover:bg-[#B91C1C]"
//         }`}
//       >
//         <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-sm font-black">
//           !
//         </span>

//         <span className="tracking-wide">
//           {state === "sending"
//             ? "Sending..."
//             : holding
//               ? "Hold..."
//               : "SOS"}
//         </span>

//         {holding && (
//           <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
//         )}
//       </button>

//       {state === "idle" && !holding && (
//         <p className="text-[10px] font-semibold text-[#8A817A]">
//           Press and hold for 1.5 seconds
//         </p>
//       )}

//       {holding && (
//         <p className="text-[10px] font-bold text-red-600">
//           Keep holding to send alert...
//         </p>
//       )}

//       {state === "sending" && (
//         <p className="text-[10px] font-semibold text-[#8A817A]">
//           Sending your emergency alert...
//         </p>
//       )}

//       {error && (
//         <p
//           role="alert"
//           className="max-w-[240px] rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-right text-[10px] font-semibold leading-relaxed text-red-700"
//         >
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }
































"use client";

import { useEffect, useRef, useState } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "@/lib/firebase";
import { errMsg } from "@/hooks/useActiveTrip";
import { getPosition } from "@/utils/geo";
import { useLanguage } from "@/i18n/LanguageContext";

const HOLD_MS = 1500;

export default function SosButton({ orderId }: { orderId?: string }) {
  const { t } = useLanguage();

  const [holding, setHolding] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const fire = async () => {
    setState("sending");
    setError(null);

    try {
      const pos = await getPosition();

      await httpsCallable(functions, "triggerSos")({
        orderId,
        ...(pos ?? {}),
      });

      setState("sent");
    } catch (e) {
      setError(errMsg(e));
      setState("idle");
    }
  };

  const start = () => {
    if (state !== "idle") return;

    setHolding(true);

    timer.current = setTimeout(() => {
      setHolding(false);
      timer.current = null;
      void fire();
    }, HOLD_MS);
  };

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);

    timer.current = null;
    setHolding(false);
  };

  if (state === "sent") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-[#BFE5CE] bg-[#F0FAF4] p-4 text-left shadow-sm">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF3E5] text-lg font-black text-[#23834D]">
          ✓
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-black text-[#176B3A]">
              {t("sosAlertSent")}
            </p>

            <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#23834D]">
              {t("sosDelivered")}
            </span>
          </div>

          <p className="mt-1 text-xs font-medium leading-relaxed text-[#43845B]">
            {t("sosSentDescription")}
          </p>

          <p className="mt-2 text-xs font-medium text-[#526174]">
            {t("sosImmediateDanger")}{" "}
            <a
              className="font-black text-red-700 underline underline-offset-2"
              href="tel:112"
            >
              112
            </a>
            {t("sosCallEnding")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        aria-label={t("sosButtonAriaLabel")}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        disabled={state === "sending"}
        className={`group flex min-h-11 select-none items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-black text-white shadow-md transition-all duration-200 active:scale-95 disabled:cursor-wait disabled:opacity-80 ${
          holding || state === "sending"
            ? "border-[#991B1B] bg-[#991B1B] shadow-red-900/20"
            : "border-[#DC2626] bg-[#DC2626] shadow-red-600/15 hover:bg-[#B91C1C]"
        }`}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-sm font-black">
          !
        </span>

        <span className="tracking-wide">
          {state === "sending"
            ? t("sosSending")
            : holding
              ? t("sosHold")
              : "SOS"}
        </span>

        {holding && (
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
        )}
      </button>

      {state === "idle" && !holding && (
        <p className="text-[10px] font-semibold text-[#8A817A]">
          {t("sosHoldInstruction")}
        </p>
      )}

      {holding && (
        <p className="text-[10px] font-bold text-red-600">
          {t("sosKeepHolding")}
        </p>
      )}

      {state === "sending" && (
        <p className="text-[10px] font-semibold text-[#8A817A]">
          {t("sosSendingDescription")}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="max-w-[240px] rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-right text-[10px] font-semibold leading-relaxed text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}
