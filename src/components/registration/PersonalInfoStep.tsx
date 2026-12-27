// "use client";

// import type { PersonalInfoStepData } from "@/types/captain-registration";
// import { VoiceAssistant } from "./VoiceAssistant";

// interface Props {
//   value: PersonalInfoStepData;
//   onChange: (v: PersonalInfoStepData) => void;
//   onNext: () => void;
//   onBack: () => void;
// }

// function isValidEmail(email: string): boolean {
//   if (!email.trim()) return true;
//   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
// }

// export function PersonalInfoStep({
//   value,
//   onChange,
//   onNext,
//   onBack,
// }: Props) {
//   const mobileDigits = value.mobile.replace(/\D/g, "");

//   const canContinue =
//     value.fullName.trim().length > 2 &&
//     mobileDigits.length >= 10 &&
//     isValidEmail(value.email || "");

//   const inputClass =
//     "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-3.5 pl-11 pr-4 text-sm font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

//   const labelClass =
//     "mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]";

//   return (
//     <div className="mx-auto w-full max-w-3xl space-y-6 sm:space-y-7">
//       {/* Header */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
//         <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
//         <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

//         <div className="relative flex items-center gap-4">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-inner">
//             👤
//           </div>

//           <div className="min-w-0">
//             <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
//               Step 01 · Profile
//             </p>
//             <h2 className="text-xl font-black tracking-tight sm:text-2xl">
//               Personal Information
//             </h2>
//             <p className="mt-1 text-xs leading-relaxed text-white/70">
//               Enter your basic profile and contact details.
//             </p>
//           </div>
//         </div>

//         <div className="relative mt-5 flex items-center gap-2">
//           <span className="h-1 w-10 rounded-full bg-[#F47B20]" />
//           <span className="h-1 w-5 rounded-full bg-white/30" />
//           <span className="h-1 w-5 rounded-full bg-white/20" />
//           <span className="ml-auto text-[10px] font-bold text-white/60">
//             PROFILE DETAILS
//           </span>
//         </div>
//       </div>

//       {/* Information note */}
//       <div className="flex items-start gap-3 rounded-2xl border border-[#F6D5BE] bg-[#FFF7F0] p-4">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
//           💡
//         </div>

//         <div>
//           <p className="text-xs font-extrabold text-[#C9560A]">
//             Keep your details accurate
//           </p>
//           <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
//             Enter your details exactly as shown on your identity documents.
//             Profile photos will be captured via camera in the documents step.
//           </p>
//         </div>
//       </div>

//       {/* Voice Assistant */}
//       <VoiceAssistant step="personal" />

//       {/* Personal details */}
//       <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//         <div className="mb-5 flex items-center gap-3 border-b border-[#F0E5DC] pb-4">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
//             📋
//           </div>
//           <div>
//             <h3 className="text-sm font-black text-[#142B49]">
//               Basic Details
//             </h3>
//             <p className="mt-0.5 text-[11px] text-[#99918A]">
//               Fill in your personal information below.
//             </p>
//           </div>
//         </div>

//         <div className="space-y-5">
//           {/* Full Name */}
//           <div>
//             <label className={labelClass}>
//               Full Name <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
//                 📛
//               </span>

//               <input
//                 className={inputClass}
//                 placeholder="As printed on Aadhaar / DL"
//                 value={value.fullName}
//                 onChange={(e) =>
//                   onChange({ ...value, fullName: e.target.value })
//                 }
//               />
//             </div>

//             <p className="mt-1.5 text-[10px] font-medium text-[#99918A]">
//               Enter your name exactly as shown on your identity document.
//             </p>
//           </div>

//           {/* Mobile Number */}
//           <div>
//             <label className={labelClass}>
//               Mobile Number <span className="text-red-500">*</span>
//             </label>

//             <div className="flex rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-1 transition focus-within:border-[#F47B20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#F47B20]/10">
//               <span className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E9E2DC] bg-white px-3 text-xs font-extrabold text-[#142B49]">
//                 <span>🇮🇳</span>
//                 <span>+91</span>
//               </span>

//               <input
//                 className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm font-bold tracking-wider text-[#142B49] outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-[#AAA39D]"
//                 type="tel"
//                 maxLength={10}
//                 placeholder="10-digit mobile number"
//                 value={value.mobile}
//                 onChange={(e) =>
//                   onChange({
//                     ...value,
//                     mobile: e.target.value.replace(/\D/g, ""),
//                   })
//                 }
//               />
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <label className={labelClass}>
//               Email Address{" "}
//               <span className="font-medium normal-case tracking-normal text-[#99918A]">
//                 (Optional)
//               </span>
//             </label>

//             <div className="relative">
//               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
//                 ✉️
//               </span>

//               <input
//                 className={inputClass}
//                 type="email"
//                 placeholder="captain@example.com"
//                 value={value.email || ""}
//                 onChange={(e) =>
//                   onChange({ ...value, email: e.target.value })
//                 }
//               />
//             </div>

//             {value.email && !isValidEmail(value.email) && (
//               <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600">
//                 <span>⚠️</span>
//                 Enter a valid email address
//               </p>
//             )}
//           </div>

//           {/* Gender */}
//           <div>
//             <label className={labelClass}>Gender</label>

//             <div className="grid grid-cols-3 gap-2 sm:gap-3">
//               {(
//                 [
//                   { id: "MALE", label: "Male", icon: "👨" },
//                   { id: "FEMALE", label: "Female", icon: "👩" },
//                   { id: "OTHER", label: "Other", icon: "🧑" },
//                 ] as const
//               ).map((g) => (
//                 <button
//                   key={g.id}
//                   type="button"
//                   onClick={() => onChange({ ...value, gender: g.id })}
//                   className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 px-2 py-4 text-xs font-extrabold transition active:scale-[0.98] ${
//                     value.gender === g.id
//                       ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A] shadow-sm"
//                       : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F6C29F] hover:bg-white"
//                   }`}
//                 >
//                   <span className="text-2xl">{g.icon}</span>
//                   <span>{g.label}</span>

//                   {value.gender === g.id && (
//                     <span className="text-[10px] font-black text-[#D96510]">
//                       ✓ Selected
//                     </span>
//                   )}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Residential Address */}
//           <div>
//             <label className={labelClass}>Residential Address</label>

//             <textarea
//               rows={3}
//               className="w-full resize-none rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
//               placeholder="House no, Street, Landmark, Locality"
//               value={value.address || ""}
//               onChange={(e) =>
//                 onChange({ ...value, address: e.target.value })
//               }
//             />

//             <p className="mt-1.5 text-[10px] font-medium text-[#99918A]">
//               Provide your current residential address.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2DC] pt-5 sm:flex-row sm:justify-between">
//         <button
//           type="button"
//           onClick={onBack}
//           className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCD3CB] bg-white px-6 py-3.5 text-xs font-extrabold text-[#142B49] transition hover:border-[#142B49] hover:bg-[#F7F9FC] active:scale-[0.99] sm:w-auto sm:min-w-[150px]"
//         >
//           <span>←</span>
//           Back
//         </button>

//         <button
//           type="button"
//           disabled={!canContinue}
//           onClick={onNext}
//           className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3.5 text-xs font-black text-white shadow-[0_6px_16px_rgba(217,101,16,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:w-auto sm:min-w-[230px]"
//         >
//           Continue to Service Setup
//           <span>→</span>
//         </button>
//       </div>
//     </div>
//   );
// }








































"use client";

import type { PersonalInfoStepData } from "@/types/captain-registration";
import { VoiceAssistant } from "./VoiceAssistant";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  value: PersonalInfoStepData;
  onChange: (v: PersonalInfoStepData) => void;
  onNext: () => void;
  onBack: () => void;
}

function isValidEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function PersonalInfoStep({
  value,
  onChange,
  onNext,
  onBack,
}: Props) {
  const { t } = useLanguage();

  const mobileDigits = value.mobile.replace(/\D/g, "");

  const canContinue =
    value.fullName.trim().length > 2 &&
    mobileDigits.length >= 10 &&
    isValidEmail(value.email || "");

  const inputClass =
    "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-3.5 pl-11 pr-4 text-sm font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

  const labelClass =
    "mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]";

  const genders = [
    { id: "MALE", label: t("personalStepMale"), icon: "👨" },
    { id: "FEMALE", label: t("personalStepFemale"), icon: "👩" },
    { id: "OTHER", label: t("personalStepOther"), icon: "🧑" },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 sm:space-y-7">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-inner">
            👤
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
              {t("personalStepNumber")} · {t("personalStepProfile")}
            </p>

            <h2 className="text-xl font-black tracking-tight sm:text-2xl">
              {t("personalStepTitle")}
            </h2>

            <p className="mt-1 text-xs leading-relaxed text-white/70">
              {t("personalStepDescription")}
            </p>
          </div>
        </div>

        <div className="relative mt-5 flex items-center gap-2">
          <span className="h-1 w-10 rounded-full bg-[#F47B20]" />
          <span className="h-1 w-5 rounded-full bg-white/30" />
          <span className="h-1 w-5 rounded-full bg-white/20" />

          <span className="ml-auto text-[10px] font-bold text-white/60">
            {t("personalStepProfileDetails")}
          </span>
        </div>
      </div>

      {/* Information note */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#F6D5BE] bg-[#FFF7F0] p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
          💡
        </div>

        <div>
          <p className="text-xs font-extrabold text-[#C9560A]">
            {t("personalStepKeepDetailsAccurate")}
          </p>

          <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
            {t("personalStepAccuracyDescription")}
          </p>
        </div>
      </div>

      {/* Voice Assistant */}
      <VoiceAssistant step="personal" />

      {/* Personal details */}
      <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex items-center gap-3 border-b border-[#F0E5DC] pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
            📋
          </div>

          <div>
            <h3 className="text-sm font-black text-[#142B49]">
              {t("personalStepBasicDetails")}
            </h3>

            <p className="mt-0.5 text-[11px] text-[#99918A]">
              {t("personalStepFillInformation")}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Full Name */}
          <div>
            <label className={labelClass}>
              {t("personalStepFullName")}{" "}
              <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
                📛
              </span>

              <input
                className={inputClass}
                placeholder={t("personalStepNamePlaceholder")}
                value={value.fullName}
                onChange={(e) =>
                  onChange({ ...value, fullName: e.target.value })
                }
              />
            </div>

            <p className="mt-1.5 text-[10px] font-medium text-[#99918A]">
              {t("personalStepNameHint")}
            </p>
          </div>

          {/* Mobile Number */}
          <div>
            <label className={labelClass}>
              {t("personalStepMobile")}{" "}
              <span className="text-red-500">*</span>
            </label>

            <div className="flex rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-1 transition focus-within:border-[#F47B20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#F47B20]/10">
              <span className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E9E2DC] bg-white px-3 text-xs font-extrabold text-[#142B49]">
                <span>🇮🇳</span>
                <span>+91</span>
              </span>

              <input
                className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm font-bold tracking-wider text-[#142B49] outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-[#AAA39D]"
                type="tel"
                maxLength={10}
                placeholder={t("personalStepMobilePlaceholder")}
                value={value.mobile}
                onChange={(e) =>
                  onChange({
                    ...value,
                    mobile: e.target.value.replace(/\D/g, ""),
                  })
                }
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className={labelClass}>
              {t("personalStepEmail")}{" "}
              <span className="font-medium normal-case tracking-normal text-[#99918A]">
                ({t("personalStepOptional")})
              </span>
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
                ✉️
              </span>

              <input
                className={inputClass}
                type="email"
                placeholder="captain@example.com"
                value={value.email || ""}
                onChange={(e) =>
                  onChange({ ...value, email: e.target.value })
                }
              />
            </div>

            {value.email && !isValidEmail(value.email) && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                <span>⚠️</span>
                {t("personalStepInvalidEmail")}
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className={labelClass}>
              {t("personalStepGender")}
            </label>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {genders.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onChange({ ...value, gender: g.id })}
                  className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 px-2 py-4 text-xs font-extrabold transition active:scale-[0.98] ${
                    value.gender === g.id
                      ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A] shadow-sm"
                      : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F6C29F] hover:bg-white"
                  }`}
                >
                  <span className="text-2xl">{g.icon}</span>
                  <span>{g.label}</span>

                  {value.gender === g.id && (
                    <span className="text-[10px] font-black text-[#D96510]">
                      ✓ {t("personalStepSelected")}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Residential Address */}
          <div>
            <label className={labelClass}>
              {t("personalStepAddress")}
            </label>

            <textarea
              rows={3}
              className="w-full resize-none rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
              placeholder={t("personalStepAddressPlaceholder")}
              value={value.address || ""}
              onChange={(e) =>
                onChange({ ...value, address: e.target.value })
              }
            />

            <p className="mt-1.5 text-[10px] font-medium text-[#99918A]">
              {t("personalStepAddressHint")}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2DC] pt-5 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCD3CB] bg-white px-6 py-3.5 text-xs font-extrabold text-[#142B49] transition hover:border-[#142B49] hover:bg-[#F7F9FC] active:scale-[0.99] sm:w-auto sm:min-w-[150px]"
        >
          <span>←</span>
          {t("personalStepBack")}
        </button>

        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3.5 text-xs font-black text-white shadow-[0_6px_16px_rgba(217,101,16,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:w-auto sm:min-w-[230px]"
        >
          {t("personalStepContinue")}
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
