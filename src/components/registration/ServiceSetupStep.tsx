// // // src/components/registration/ServiceSetupStep.tsx
// // "use client";

// // import type { ServiceSetupStepData, ServiceType } from "@/types/captain-registration";

// // const SERVICES: {
// //   id: ServiceType;
// //   label: string;
// //   icon: string;
// //   subtitle: string;
// //   color: string;
// //   includedChannels?: string[];
// // }[] = [
// //   {
// //     id: "JURIDE",
// //     label: "JuRide Passenger & Fleet Deliveries",
// //     icon: "🛵",
// //     subtitle: "Passenger mobility, JuCart food/grocery & JuParcel (<10kg)",
// //     color: "from-blue-500 to-indigo-600",
// //     includedChannels: [
// //       "Passenger Rides",
// //       "JuCart Food Delivery",
// //       "JuCart Grocery Delivery",
// //       "JuCart Pharmacy Delivery",
// //       "JuParcel Courier (<10kg)",
// //     ],
// //   },
// //   {
// //     id: "JULOGISTICS",
// //     label: "JuLogistics Cargo & Freight",
// //     icon: "🚚",
// //     subtitle: "Commercial freight & heavy cargo logistics",
// //     color: "from-rose-500 to-red-600",
// //   },
// //   {
// //     id: "JUPACKERS",
// //     label: "JuPackers & Movers",
// //     icon: "🚛",
// //     subtitle: "House & office relocation teams",
// //     color: "from-amber-500 to-orange-600",
// //   },
// //   {
// //     id: "JURENTALS",
// //     label: "JuRentals Vehicle Lease",
// //     icon: "🚘",
// //     subtitle: "Daily & hourly car/bike rentals with or without driver",
// //     color: "from-emerald-500 to-teal-600",
// //   },
// // ];

// // interface Props {
// //   value: ServiceSetupStepData;
// //   onChange: (v: ServiceSetupStepData) => void;
// //   onNext: () => void;
// //   onBack: () => void;
// //   alreadyRegisteredServices?: string[];
// // }

// // export function ServiceSetupStep({
// //   value,
// //   onChange,
// //   onNext,
// //   onBack,
// //   alreadyRegisteredServices = [],
// // }: Props) {
// //   // Normalize legacy JUCART / JUPARCEL entries to parent service JURIDE
// //   const normalizedAlreadyRegistered = Array.from(
// //     new Set(
// //       alreadyRegisteredServices.map((s) =>
// //         s === "JUCART" || s === "JUPARCEL" || s === "JUFOOD" ? "JURIDE" : s
// //       )
// //     )
// //   );

// //   const toggle = (id: ServiceType) => {
// //     // If service is already approved on existing account, do not allow duplicate re-application
// //     if (normalizedAlreadyRegistered.includes(id)) {
// //       return;
// //     }

// //     const current = value.selectedServices;
// //     const next = current.includes(id)
// //       ? current.filter((s) => s !== id)
// //       : [...current, id];
// //     onChange({ selectedServices: next });
// //   };

// //   const hasNewSelection = value.selectedServices.some(
// //     (s) => !normalizedAlreadyRegistered.includes(s)
// //   );

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <div className="flex items-center gap-2 mb-1.5">
// //           <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700 text-sm font-black">
// //             ⚡
// //           </span>
// //           <h2 className="text-xl font-black text-slate-900 tracking-tight">
// //             Service Selection
// //           </h2>
// //         </div>
// //         <p className="text-xs font-medium text-slate-500 leading-relaxed">
// //           {normalizedAlreadyRegistered.length > 0
// //             ? "Your account is already active. Select additional services you want to add to your JUOne Captain profile."
// //             : "Select all services you wish to provide. You can choose multiple categories matching your vehicle and permits."}
// //         </p>
// //       </div>

// //       {normalizedAlreadyRegistered.length > 0 && (
// //         <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs text-emerald-950 flex items-start gap-2.5">
// //           <span className="text-base">✓</span>
// //           <div>
// //             <p className="font-extrabold">Existing Registered Services Active</p>
// //             <p className="text-[11px] text-emerald-800 leading-normal mt-0.5">
// //               You already have active authorizations for:{" "}
// //               <strong>{normalizedAlreadyRegistered.join(", ")}</strong>. Choose any new service below to expand your earnings.
// //             </p>
// //           </div>
// //         </div>
// //       )}

// //       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
// //         {SERVICES.map((s) => {
// //           const isAlreadyRegistered = normalizedAlreadyRegistered.includes(s.id);
// //           const selected = value.selectedServices.includes(s.id) || isAlreadyRegistered;

// //           return (
// //             <button
// //               key={s.id}
// //               type="button"
// //               disabled={isAlreadyRegistered}
// //               onClick={() => toggle(s.id)}
// //               className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition active:scale-[0.98] ${
// //                 isAlreadyRegistered
// //                   ? "border-emerald-300 bg-emerald-50/40 opacity-90 cursor-default"
// //                   : selected
// //                     ? "border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20 shadow-xs"
// //                     : "border-slate-200 bg-white hover:border-slate-300"
// //               }`}
// //             >
// //               <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-2xl shadow-2xs">
// //                 {s.icon}
// //               </span>
// //               <div className="min-w-0 flex-1">
// //                 <div className="flex items-center justify-between">
// //                   <h3 className="text-xs font-black text-slate-900 tracking-tight">
// //                     {s.label}
// //                   </h3>
// //                   <div
// //                     className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition ${
// //                       isAlreadyRegistered
// //                         ? "border-emerald-600 bg-emerald-600 text-white"
// //                         : selected
// //                           ? "border-blue-600 bg-blue-600 text-white"
// //                           : "border-slate-300 bg-white"
// //                     }`}
// //                   >
// //                     {(selected || isAlreadyRegistered) && (
// //                       <span className="text-[10px] font-black">✓</span>
// //                     )}
// //                   </div>
// //                 </div>

// //                 <div className="mt-1 flex items-center gap-1.5 flex-wrap">
// //                   {isAlreadyRegistered ? (
// //                     <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-800">
// //                       Already Registered
// //                     </span>
// //                   ) : selected ? (
// //                     <span className="rounded-md bg-blue-100 px-1.5 py-0.5 text-[10px] font-black text-blue-800">
// //                       Adding Service
// //                     </span>
// //                   ) : null}
// //                   <p className="text-[11px] font-medium text-slate-500 leading-tight">
// //                     {s.subtitle}
// //                   </p>
// //                 </div>

// //                 {s.includedChannels && (
// //                   <div className="mt-2.5 flex flex-wrap gap-1">
// //                     {s.includedChannels.map((ch) => (
// //                       <span
// //                         key={ch}
// //                         className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-700 border border-slate-200"
// //                       >
// //                         ✓ {ch}
// //                       </span>
// //                     ))}
// //                   </div>
// //                 )}
// //               </div>
// //             </button>
// //           );
// //         })}
// //       </div>

// //       <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-3 text-xs text-blue-900 flex items-start gap-2">
// //         <span className="text-sm">💡</span>
// //         <div className="leading-relaxed space-y-1">
// //           <p>
// //             <strong>Unified Mobility & Deliveries:</strong> JuCart (Food, Grocery & Pharmacy) and JuParcel (&lt;10kg) are operational channels included under JuRide for eligible vehicles.
// //           </p>
// //           <p className="text-[11px] text-blue-800">
// //             <strong>Multi-Service Policy:</strong> You use one Captain login for all services. Independent services (JuLogistics, JuPackers, JuRentals) are added to your existing account without creating separate logins.
// //           </p>
// //         </div>
// //       </div>

// //       <div className="flex gap-3">
// //         <button
// //           type="button"
// //           onClick={onBack}
// //           className="flex-1 rounded-2xl border border-slate-300 py-3.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition active:scale-[0.99]"
// //         >
// //           ← Back
// //         </button>
// //         <button
// //           type="button"
// //           disabled={!hasNewSelection && alreadyRegisteredServices.length === 0}
// //           onClick={onNext}
// //           className="flex-2 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 py-3.5 text-xs font-black text-white shadow-md shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed"
// //         >
// //           Continue to Service Details →
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }


















// "use client";

// import type { StepProps } from "@/types/captain-registration";

// export default function ServiceSetupStep({ draft, onChange }: StepProps) {
//   const selected = draft.mode === "VEHICLE";

//   return (
//     <div className="mx-auto w-full max-w-5xl space-y-6">
//       {/* Heading */}
//       <div className="flex items-center gap-4">
//         <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#142B49] text-3xl shadow-sm">
//           🚗
//         </div>

//         <div className="min-w-0">
//           <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
//             STEP 2 · SERVICE SELECTION
//           </p>
//           <h2 className="mt-1 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
//             Choose Your Service
//           </h2>
//           <p className="mt-1 text-xs text-[#777777] sm:text-sm">
//             Start your earning journey with JUOne
//           </p>
//         </div>
//       </div>

//       {/* Description */}
//       <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
//         <div className="flex items-start gap-3">
//           <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-[#D96510]">
//             <span className="text-lg">✦</span>
//           </div>

//           <div>
//             <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
//               How do you want to work?
//             </h3>
//             <p className="mt-1 text-xs leading-6 text-[#777777] sm:text-sm">
//               Select the vehicle-based Captain service to continue your
//               registration.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Information */}
//       <div className="flex items-start gap-3 rounded-2xl border border-[#F6C29F] bg-[#FFF7F0] p-4 sm:p-5">
//         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
//           ℹ️
//         </span>

//         <p className="pt-1 text-xs font-medium leading-6 text-[#8A4B24] sm:text-sm">
//           Choose the vehicle service below. You can select your specific
//           vehicle type on the next page.
//         </p>
//       </div>

//       {/* Vehicle Service Card */}
//       <button
//         type="button"
//         onClick={() =>
//           onChange({
//             mode: "VEHICLE",
//           })
//         }
//         aria-pressed={selected}
//         className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl border-2 p-5 text-left transition-all duration-300 sm:gap-6 sm:p-7 ${
//           selected
//             ? "border-[#F47B20] bg-[#FFF8F2] shadow-[0_8px_28px_rgba(244,123,32,0.12)]"
//             : "border-[#E9E2DC] bg-white hover:border-[#F4B27F] hover:shadow-md"
//         }`}
//       >
//         {/* Decorative Background */}
//         <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#F47B20]/5 transition-transform duration-300 group-hover:scale-125" />

//         {/* Vehicle Icon */}
//         <div
//           className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl transition-all duration-300 sm:h-20 sm:w-20 ${
//             selected
//               ? "bg-[#F47B20] text-white shadow-lg shadow-orange-200/60"
//               : "border border-[#F0E5DC] bg-[#FFF2E8]"
//           }`}
//         >
//           🚗
//         </div>

//         {/* Text */}
//         <div className="relative min-w-0 flex-1">
//           <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#D96510]">
//             CAPTAIN SERVICE
//           </p>

//           <h3
//             className={`text-base font-black sm:text-xl ${
//               selected ? "text-[#142B49]" : "text-[#242424]"
//             }`}
//           >
//             Select a Vehicle
//           </h3>

//           <p className="mt-1 max-w-xl text-xs leading-6 text-[#777777] sm:text-sm">
//             Bike, Auto, Car or Truck. Choose your vehicle type in the next
//             step.
//           </p>

//           <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#D96510]">
//             Continue to vehicle selection
//             <span className="text-lg transition-transform group-hover:translate-x-1">
//               →
//             </span>
//           </span>
//         </div>

//         {/* Selection Indicator */}
//         <div
//           className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
//             selected
//               ? "border-[#F47B20] bg-[#F47B20] text-white"
//               : "border-[#D9CEC5] bg-white"
//           }`}
//         >
//           {selected && <span className="text-sm font-black">✓</span>}
//         </div>
//       </button>

//       {/* Selection Confirmation */}
//       {selected && (
//         <div className="flex items-center gap-3 rounded-2xl border border-[#CDE8D8] bg-[#F1FAF4] p-4">
//           <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DDF3E5] text-sm font-black text-[#23834D]">
//             ✓
//           </span>

//           <div>
//             <p className="text-sm font-bold text-[#176B3A]">
//               Vehicle service selected
//             </p>
//             <p className="mt-0.5 text-xs text-[#43845B]">
//               Next, choose your specific vehicle type.
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }























"use client";

import type { StepProps } from "@/types/captain-registration";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ServiceSetupStep({ draft, onChange }: StepProps) {
  const { t } = useLanguage();
  const selected = draft.mode === "VEHICLE";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Heading */}
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#142B49] text-3xl shadow-sm">
          🚗
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
            {t("serviceSetupStepLabel")}
          </p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
            {t("serviceSetupTitle")}
          </h2>
          <p className="mt-1 text-xs text-[#777777] sm:text-sm">
            {t("serviceSetupSubtitle")}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-[#D96510]">
            <span className="text-lg">✦</span>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
              {t("serviceSetupQuestion")}
            </h3>
            <p className="mt-1 text-xs leading-6 text-[#777777] sm:text-sm">
              {t("serviceSetupDescription")}
            </p>
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#F6C29F] bg-[#FFF7F0] p-4 sm:p-5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
          ℹ️
        </span>

        <p className="pt-1 text-xs font-medium leading-6 text-[#8A4B24] sm:text-sm">
          {t("serviceSetupInformation")}
        </p>
      </div>

      {/* Vehicle Service Card */}
      <button
        type="button"
        onClick={() =>
          onChange({
            mode: "VEHICLE",
          })
        }
        aria-pressed={selected}
        className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl border-2 p-5 text-left transition-all duration-300 sm:gap-6 sm:p-7 ${
          selected
            ? "border-[#F47B20] bg-[#FFF8F2] shadow-[0_8px_28px_rgba(244,123,32,0.12)]"
            : "border-[#E9E2DC] bg-white hover:border-[#F4B27F] hover:shadow-md"
        }`}
      >
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#F47B20]/5 transition-transform duration-300 group-hover:scale-125" />

        {/* Vehicle Icon */}
        <div
          className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl transition-all duration-300 sm:h-20 sm:w-20 ${
            selected
              ? "bg-[#F47B20] text-white shadow-lg shadow-orange-200/60"
              : "border border-[#F0E5DC] bg-[#FFF2E8]"
          }`}
        >
          🚗
        </div>

        {/* Text */}
        <div className="relative min-w-0 flex-1">
          <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#D96510]">
            {t("serviceSetupCaptainService")}
          </p>

          <h3
            className={`text-base font-black sm:text-xl ${
              selected ? "text-[#142B49]" : "text-[#242424]"
            }`}
          >
            {t("serviceSetupSelectVehicle")}
          </h3>

          <p className="mt-1 max-w-xl text-xs leading-6 text-[#777777] sm:text-sm">
            {t("serviceSetupVehicleDescription")}
          </p>

          <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#D96510]">
            {t("serviceSetupContinue")}
            <span className="text-lg transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>

        {/* Selection Indicator */}
        <div
          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
            selected
              ? "border-[#F47B20] bg-[#F47B20] text-white"
              : "border-[#D9CEC5] bg-white"
          }`}
        >
          {selected && <span className="text-sm font-black">✓</span>}
        </div>
      </button>

      {/* Selection Confirmation */}
      {selected && (
        <div className="flex items-center gap-3 rounded-2xl border border-[#CDE8D8] bg-[#F1FAF4] p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DDF3E5] text-sm font-black text-[#23834D]">
            ✓
          </span>

          <div>
            <p className="text-sm font-bold text-[#176B3A]">
              {t("serviceSetupSelected")}
            </p>
            <p className="mt-0.5 text-xs text-[#43845B]">
              {t("serviceSetupNextStep")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
