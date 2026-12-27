
// "use client";

// import { useEffect, useState } from "react";
// import { doc, onSnapshot, setDoc } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { errMsg, useCaptainUid } from "@/hooks/useActiveTrip";

// export default function DispatchPreferences() {
//   const uid = useCaptainUid();

//   const [c, setC] = useState<Record<string, any> | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(
//     () =>
//       uid
//         ? onSnapshot(doc(db, "captains", uid), (s) =>
//             setC(s.data() ?? null)
//           )
//         : undefined,
//     [uid]
//   );

//   if (
//     !c ||
//     c.vehicleClass !== "CAR" ||
//     !c.approvedServices?.includes("JURIDE")
//   ) {
//     return null;
//   }

//   const toggle = async () => {
//     setError(null);

//     try {
//       if (!uid) return;

//       await setDoc(
//         doc(db, "captains", uid),
//         { outstationOptIn: !c.outstationOptIn },
//         { merge: true }
//       );
//     } catch (e) {
//       setError(errMsg(e));
//     }
//   };

//   const enabled = !!c.outstationOptIn;

//   return (
//     <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-shadow hover:shadow-md">

//       {/* HEADER */}
//       <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-4 py-4 sm:px-5">
//         <div className="flex items-center gap-3">
//           <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//             🚗
//           </div>

//           <div>
//             <p className="text-sm font-extrabold text-[#172B49]">
//               Dispatch Preferences
//             </p>
//             <p className="mt-0.5 text-[11px] font-medium text-[#888]">
//               Manage the trips you want to receive
//             </p>
//           </div>
//         </div>

//         <span className="rounded-full bg-[#FFF0E4] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#D96510]">
//           Optional
//         </span>
//       </div>

//       {/* OUTSTATION OPTION */}
//       <div className="p-4 sm:p-5">
//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

//           <div className="flex min-w-0 items-start gap-3">
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#172B49] text-2xl shadow-sm">
//               🛣️
//             </div>

//             <div className="min-w-0">
//               <div className="flex flex-wrap items-center gap-2">
//                 <h3 className="text-sm font-extrabold text-[#172B49]">
//                   Outstation Trips
//                 </h3>

//                 <span
//                   className={`rounded-full px-2 py-1 text-[9px] font-extrabold ${
//                     enabled
//                       ? "bg-emerald-50 text-emerald-700"
//                       : "bg-gray-100 text-gray-500"
//                   }`}
//                 >
//                   {enabled ? "ENABLED" : "DISABLED"}
//                 </span>
//               </div>

//               <p className="mt-1.5 max-w-md text-xs leading-5 text-[#777]">
//                 Accept multi-hour and multi-day car trips outside your
//                 regular city service area.
//               </p>
//             </div>
//           </div>

//           {/* TOGGLE */}
//           <button
//             type="button"
//             role="switch"
//             aria-checked={enabled}
//             aria-label="Accept outstation trips"
//             onClick={toggle}
//             className={`flex shrink-0 items-center gap-3 self-start rounded-xl border px-3 py-2.5 transition-all sm:self-center ${
//               enabled
//                 ? "border-emerald-200 bg-emerald-50"
//                 : "border-[#F0E5DC] bg-[#FFFAF6]"
//             }`}
//           >
//             <span
//               className={`relative h-6 w-11 rounded-full transition-colors ${
//                 enabled ? "bg-emerald-500" : "bg-gray-300"
//               }`}
//             >
//               <span
//                 className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
//                   enabled ? "translate-x-[22px]" : "translate-x-0.5"
//                 }`}
//               />
//             </span>

//             <span
//               className={`text-xs font-extrabold ${
//                 enabled ? "text-emerald-700" : "text-[#777]"
//               }`}
//             >
//               {enabled ? "ON" : "OFF"}
//             </span>
//           </button>
//         </div>

//         {/* STATUS PANEL */}
//         <div
//           className={`mt-5 flex items-start gap-3 rounded-2xl border p-3.5 ${
//             enabled
//               ? "border-emerald-100 bg-emerald-50/70"
//               : "border-[#F0E5DC] bg-[#FFFAF6]"
//           }`}
//         >
//           <span className="text-base">
//             {enabled ? "✓" : "ℹ️"}
//           </span>

//           <div>
//             <p
//               className={`text-xs font-extrabold ${
//                 enabled ? "text-emerald-800" : "text-[#172B49]"
//               }`}
//             >
//               {enabled
//                 ? "Outstation requests enabled"
//                 : "Outstation requests disabled"}
//             </p>

//             <p className="mt-1 text-[11px] leading-5 text-[#777]">
//               {enabled
//                 ? "You can receive eligible multi-hour and multi-day outstation trip requests."
//                 : "Turn this option on if you want to receive eligible outstation trip requests."}
//             </p>
//           </div>
//         </div>

//         {error && (
//           <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-xs font-medium leading-5 text-red-700">
//             <span>!</span>
//             <span>{error}</span>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { errMsg, useCaptainUid } from "@/hooks/useActiveTrip";
import { useLanguage } from "@/i18n/LanguageContext";

export default function DispatchPreferences() {
  const uid = useCaptainUid();
  const { t } = useLanguage();

  const [c, setC] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(
    () =>
      uid
        ? onSnapshot(doc(db, "captains", uid), (s) =>
            setC(s.data() ?? null)
          )
        : undefined,
    [uid]
  );

  if (
    !c ||
    c.vehicleClass !== "CAR" ||
    !c.approvedServices?.includes("JURIDE")
  ) {
    return null;
  }

  const toggle = async () => {
    setError(null);

    try {
      if (!uid) return;

      await setDoc(
        doc(db, "captains", uid),
        { outstationOptIn: !c.outstationOptIn },
        { merge: true }
      );
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const enabled = !!c.outstationOptIn;

  return (
    <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm transition-shadow hover:shadow-md">

      {/* HEADER */}
      <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
            🚗
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#172B49]">
              {t("dispatchPreferencesTitle")}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-[#888]">
              {t("dispatchPreferencesDesc")}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#FFF0E4] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-[#D96510]">
          {t("optional")}
        </span>
      </div>

      {/* OUTSTATION OPTION */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#172B49] text-2xl shadow-sm">
              🛣️
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-extrabold text-[#172B49]">
                  {t("outstationTrips")}
                </h3>

                <span
                  className={`rounded-full px-2 py-1 text-[9px] font-extrabold ${
                    enabled
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {enabled ? t("enabled") : t("disabled")}
                </span>
              </div>

              <p className="mt-1.5 max-w-md text-xs leading-5 text-[#777]">
                {t("outstationTripsDesc")}
              </p>
            </div>
          </div>

          {/* TOGGLE */}
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label={t("acceptOutstationTrips")}
            onClick={toggle}
            className={`flex shrink-0 items-center gap-3 self-start rounded-xl border px-3 py-2.5 transition-all sm:self-center ${
              enabled
                ? "border-emerald-200 bg-emerald-50"
                : "border-[#F0E5DC] bg-[#FFFAF6]"
            }`}
          >
            <span
              className={`relative h-6 w-11 rounded-full transition-colors ${
                enabled ? "bg-emerald-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  enabled ? "translate-x-[22px]" : "translate-x-0.5"
                }`}
              />
            </span>

            <span
              className={`text-xs font-extrabold ${
                enabled ? "text-emerald-700" : "text-[#777]"
              }`}
            >
              {enabled ? t("on") : t("off")}
            </span>
          </button>
        </div>

        {/* STATUS PANEL */}
        <div
          className={`mt-5 flex items-start gap-3 rounded-2xl border p-3.5 ${
            enabled
              ? "border-emerald-100 bg-emerald-50/70"
              : "border-[#F0E5DC] bg-[#FFFAF6]"
          }`}
        >
          <span className="text-base">
            {enabled ? "✓" : "ℹ️"}
          </span>

          <div>
            <p
              className={`text-xs font-extrabold ${
                enabled ? "text-emerald-800" : "text-[#172B49]"
              }`}
            >
              {enabled
                ? t("outstationRequestsEnabled")
                : t("outstationRequestsDisabled")}
            </p>

            <p className="mt-1 text-[11px] leading-5 text-[#777]">
              {enabled
                ? t("outstationEnabledDesc")
                : t("outstationDisabledDesc")}
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-xs font-medium leading-5 text-red-700">
            <span>!</span>
            <span>{error}</span>
          </div>
        )}
      </div>
    </section>
  );
}
