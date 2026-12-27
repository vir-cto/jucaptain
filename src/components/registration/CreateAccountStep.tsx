// "use client";

// import { useState } from "react";
// import type { CreateAccountStepData } from "@/types/captain-registration";

// interface Props {
//   value: CreateAccountStepData;
//   onChange: (v: CreateAccountStepData) => void;
//   onNext: () => void;
//   onBack: () => void;
//   /** Shown so user knows what to use at login */
//   loginIdentifierHint?: string;
// }

// export function CreateAccountStep({
//   value,
//   onChange,
//   onNext,
//   onBack,
//   loginIdentifierHint,
// }: Props) {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const canContinue =
//     value.password.length >= 6 && value.password === value.confirmPassword;

//   return (
//     <div className="mx-auto w-full max-w-3xl space-y-6 sm:space-y-7">
//       {/* Header */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
//         <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
//         <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

//         <div className="relative flex items-center gap-4">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-inner">
//             🔒
//           </div>

//           <div className="min-w-0">
//             <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
//               JUONE CAPTAIN
//             </p>
//             <h2 className="text-lg font-black tracking-tight sm:text-xl">
//               Create Security Credentials
//             </h2>
//             <p className="mt-1 text-xs leading-relaxed text-white/70">
//               Set up your password to secure your Captain account.
//             </p>
//           </div>
//         </div>

//         <div className="relative mt-5 flex items-center gap-2">
//           <span className="h-1 w-10 rounded-full bg-[#F47B20]" />
//           <span className="h-1 w-5 rounded-full bg-white/30" />
//           <span className="h-1 w-5 rounded-full bg-white/20" />
//           <span className="ml-auto text-[10px] font-bold text-white/60">
//             ACCOUNT SETUP
//           </span>
//         </div>
//       </div>

//       {/* Login identifier */}
//       {loginIdentifierHint && (
//         <div className="overflow-hidden rounded-2xl border border-[#F6D5BE] bg-white shadow-sm">
//           <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-[#FFF7F0] px-4 py-3">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
//               👤
//             </span>
//             <div>
//               <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#D96510]">
//                 Assigned Login Identity
//               </p>
//               <p className="mt-0.5 text-[11px] text-[#888078]">
//                 Your registered login information
//               </p>
//             </div>
//             <span className="ml-auto rounded-full bg-[#EAF5EE] px-2.5 py-1 text-[9px] font-extrabold text-[#25834B]">
//               ASSIGNED
//             </span>
//           </div>

//           <div className="p-4">
//             <p className="break-all rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 font-mono text-sm font-bold text-[#142B49]">
//               {loginIdentifierHint}
//             </p>
//             <p className="mt-2 text-[11px] leading-relaxed text-[#77716B]">
//               Use this identifier on the Login page (Email / Mobile tab) with
//               the password you set below.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Referral code */}
//       <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//         <div className="mb-4 flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
//             🎁
//           </div>
//           <div className="min-w-0">
//             <h3 className="text-sm font-black text-[#142B49]">
//               Referral Code
//               <span className="ml-2 text-[10px] font-bold text-[#99918A]">
//                 OPTIONAL
//               </span>
//             </h3>
//             <p className="mt-0.5 text-[11px] text-[#888078]">
//               Have a friend's referral code?
//             </p>
//           </div>
//         </div>

//         <input
//           className="w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3.5 font-mono text-sm font-bold uppercase tracking-widest text-[#142B49] outline-none transition placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
//           type="text"
//           placeholder="e.g. JU7K9X2A"
//           value={value.referralCode || ""}
//           onChange={(e) =>
//             onChange({
//               ...value,
//               referralCode: e.target.value.toUpperCase().trim(),
//             })
//           }
//         />

//         <p className="mt-2 text-[11px] leading-relaxed text-[#888078]">
//           Entering a friend's referral code connects your partner accounts for
//           bonus rewards.
//         </p>
//       </div>

//       {/* Password section */}
//       <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//         <div className="mb-5 flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B49] text-lg text-white">
//             🔐
//           </div>
//           <div>
//             <h3 className="text-sm font-black text-[#142B49]">
//               Password Setup
//             </h3>
//             <p className="mt-0.5 text-[11px] text-[#888078]">
//               Create and confirm your account password.
//             </p>
//           </div>
//         </div>

//         <div className="space-y-5">
//           {/* Create password */}
//           <div>
//             <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]">
//               Create Password <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
//                 🔑
//               </span>

//               <input
//                 className="w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-3.5 pl-11 pr-14 text-sm font-semibold text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Minimum 6 characters"
//                 value={value.password}
//                 onChange={(e) =>
//                   onChange({ ...value, password: e.target.value })
//                 }
//               />

//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#77716B] transition hover:bg-[#FFF2E8] hover:text-[#D96510]"
//                 onClick={() => setShowPassword((s) => !s)}
//                 title={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? "👁️" : "🙈"}
//               </button>
//             </div>

//             {value.password && value.password.length < 6 && (
//               <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600">
//                 <span>⚠️</span>
//                 Must be at least 6 characters
//               </p>
//             )}

//             {value.password && value.password.length >= 6 && (
//               <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
//                 <span>✓</span>
//                 Password length requirement met
//               </p>
//             )}
//           </div>

//           {/* Confirm password */}
//           <div>
//             <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]">
//               Confirm Password <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">
//               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
//                 🔐
//               </span>

//               <input
//                 className="w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-3.5 pl-11 pr-14 text-sm font-semibold text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
//                 type={showConfirmPassword ? "text" : "password"}
//                 placeholder="Re-enter password"
//                 value={value.confirmPassword}
//                 onChange={(e) =>
//                   onChange({ ...value, confirmPassword: e.target.value })
//                 }
//               />

//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#77716B] transition hover:bg-[#FFF2E8] hover:text-[#D96510]"
//                 onClick={() => setShowConfirmPassword((s) => !s)}
//                 title={
//                   showConfirmPassword ? "Hide password" : "Show password"
//                 }
//               >
//                 {showConfirmPassword ? "👁️" : "🙈"}
//               </button>
//             </div>

//             {value.confirmPassword &&
//               value.password !== value.confirmPassword && (
//                 <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600">
//                   <span>⚠️</span>
//                   Passwords do not match
//                 </p>
//               )}

//             {value.confirmPassword &&
//               value.password === value.confirmPassword && (
//                 <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
//                   <span>✓</span>
//                   Passwords match
//                 </p>
//               )}
//           </div>
//         </div>
//       </div>

//       {/* Security note */}
//       <div className="flex items-start gap-3 rounded-2xl border border-[#DCE6EF] bg-[#F3F7FB] p-4">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
//           🛡️
//         </div>

//         <div>
//           <p className="text-xs font-extrabold text-[#142B49]">
//             Your account security matters
//           </p>
//           <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#68798B]">
//             Keep your password private. You will use these credentials to
//             access your JUOne Captain account.
//           </p>
//         </div>
//       </div>

//       {/* Navigation buttons */}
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
//           className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3.5 text-xs font-black text-white shadow-[0_6px_16px_rgba(217,101,16,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:w-auto sm:min-w-[220px]"
//         >
//           Continue to Documents
//           <span>→</span>
//         </button>
//       </div>
//     </div>
//   );
// }


























"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { CreateAccountStepData } from "@/types/captain-registration";

interface Props {
  value: CreateAccountStepData;
  onChange: (v: CreateAccountStepData) => void;
  onNext: () => void;
  onBack: () => void;
  loginIdentifierHint?: string;
}

export function CreateAccountStep({
  value,
  onChange,
  onNext,
  onBack,
  loginIdentifierHint,
}: Props) {
  const { t } = useLanguage();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const canContinue =
    value.password.length >= 6 &&
    value.password === value.confirmPassword;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 sm:space-y-7">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-inner">
            🔒
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
              JUONE CAPTAIN
            </p>

            <h2 className="text-lg font-black tracking-tight sm:text-xl">
              {t("createAccountSecurityTitle")}
            </h2>

            <p className="mt-1 text-xs leading-relaxed text-white/70">
              {t("createAccountSecurityDescription")}
            </p>
          </div>
        </div>

        <div className="relative mt-5 flex items-center gap-2">
          <span className="h-1 w-10 rounded-full bg-[#F47B20]" />
          <span className="h-1 w-5 rounded-full bg-white/30" />
          <span className="h-1 w-5 rounded-full bg-white/20" />

          <span className="ml-auto text-[10px] font-bold text-white/60">
            {t("createAccountSetup")}
          </span>
        </div>
      </div>

      {/* Login identifier */}
      {loginIdentifierHint && (
        <div className="overflow-hidden rounded-2xl border border-[#F6D5BE] bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-[#FFF7F0] px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
              👤
            </span>

            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#D96510]">
                {t("createAccountAssignedLogin")}
              </p>

              <p className="mt-0.5 text-[11px] text-[#888078]">
                {t("createAccountRegisteredLoginInfo")}
              </p>
            </div>

            <span className="ml-auto rounded-full bg-[#EAF5EE] px-2.5 py-1 text-[9px] font-extrabold text-[#25834B]">
              {t("createAccountAssigned")}
            </span>
          </div>

          <div className="p-4">
            <p className="break-all rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 font-mono text-sm font-bold text-[#142B49]">
              {loginIdentifierHint}
            </p>

            <p className="mt-2 text-[11px] leading-relaxed text-[#77716B]">
              {t("createAccountLoginInstructions")}
            </p>
          </div>
        </div>
      )}

      {/* Referral code */}
      <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
            🎁
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-black text-[#142B49]">
              {t("createAccountReferralCode")}

              <span className="ml-2 text-[10px] font-bold text-[#99918A]">
                {t("createAccountOptional")}
              </span>
            </h3>

            <p className="mt-0.5 text-[11px] text-[#888078]">
              {t("createAccountReferralQuestion")}
            </p>
          </div>
        </div>

        <input
          className="w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3.5 font-mono text-sm font-bold uppercase tracking-widest text-[#142B49] outline-none transition placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
          type="text"
          placeholder="e.g. JU7K9X2A"
          value={value.referralCode || ""}
          onChange={(e) =>
            onChange({
              ...value,
              referralCode: e.target.value.toUpperCase().trim(),
            })
          }
        />

        <p className="mt-2 text-[11px] leading-relaxed text-[#888078]">
          {t("createAccountReferralDescription")}
        </p>
      </div>

      {/* Password section */}
      <div className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B49] text-lg text-white">
            🔐
          </div>

          <div>
            <h3 className="text-sm font-black text-[#142B49]">
              {t("createAccountPasswordSetup")}
            </h3>

            <p className="mt-0.5 text-[11px] text-[#888078]">
              {t("createAccountPasswordDescription")}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Create password */}
          <div>
            <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]">
              {t("createAccountCreatePassword")}{" "}
              <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
                🔑
              </span>

              <input
                className="w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-3.5 pl-11 pr-14 text-sm font-semibold text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
                type={showPassword ? "text" : "password"}
                placeholder={t("createAccountPasswordPlaceholder")}
                value={value.password}
                onChange={(e) =>
                  onChange({ ...value, password: e.target.value })
                }
              />

              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#77716B] transition hover:bg-[#FFF2E8] hover:text-[#D96510]"
                onClick={() => setShowPassword((s) => !s)}
                title={
                  showPassword
                    ? t("createAccountHidePassword")
                    : t("createAccountShowPassword")
                }
                aria-label={
                  showPassword
                    ? t("createAccountHidePassword")
                    : t("createAccountShowPassword")
                }
              >
                {showPassword ? "👁️" : "🙈"}
              </button>
            </div>

            {value.password && value.password.length < 6 && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                <span>⚠️</span>
                {t("createAccountMinimumPasswordError")}
              </p>
            )}

            {value.password && value.password.length >= 6 && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <span>✓</span>
                {t("createAccountPasswordRequirementMet")}
              </p>
            )}
          </div>

          {/* Confirm password */}
          <div>
            <label className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]">
              {t("createAccountConfirmPassword")}{" "}
              <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-[#99918A]">
                🔐
              </span>

              <input
                className="w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-3.5 pl-11 pr-14 text-sm font-semibold text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
                type={showConfirmPassword ? "text" : "password"}
                placeholder={t("createAccountConfirmPasswordPlaceholder")}
                value={value.confirmPassword}
                onChange={(e) =>
                  onChange({
                    ...value,
                    confirmPassword: e.target.value,
                  })
                }
              />

              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#77716B] transition hover:bg-[#FFF2E8] hover:text-[#D96510]"
                onClick={() => setShowConfirmPassword((s) => !s)}
                title={
                  showConfirmPassword
                    ? t("createAccountHidePassword")
                    : t("createAccountShowPassword")
                }
                aria-label={
                  showConfirmPassword
                    ? t("createAccountHidePassword")
                    : t("createAccountShowPassword")
                }
              >
                {showConfirmPassword ? "👁️" : "🙈"}
              </button>
            </div>

            {value.confirmPassword &&
              value.password !== value.confirmPassword && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                  <span>⚠️</span>
                  {t("createAccountPasswordsDoNotMatch")}
                </p>
              )}

            {value.confirmPassword &&
              value.password === value.confirmPassword && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <span>✓</span>
                  {t("createAccountPasswordsMatch")}
                </p>
              )}
          </div>
        </div>
      </div>

      {/* Security note */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#DCE6EF] bg-[#F3F7FB] p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
          🛡️
        </div>

        <div>
          <p className="text-xs font-extrabold text-[#142B49]">
            {t("createAccountSecurityMatters")}
          </p>

          <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#68798B]">
            {t("createAccountSecurityNote")}
          </p>
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex flex-col-reverse gap-3 border-t border-[#E9E2DC] pt-5 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCD3CB] bg-white px-6 py-3.5 text-xs font-extrabold text-[#142B49] transition hover:border-[#142B49] hover:bg-[#F7F9FC] active:scale-[0.99] sm:w-auto sm:min-w-[150px]"
        >
          <span>←</span>
          {t("createAccountBack")}
        </button>

        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3.5 text-xs font-black text-white shadow-[0_6px_16px_rgba(217,101,16,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:w-auto sm:min-w-[220px]"
        >
          {t("createAccountContinueToDocuments")}
          <span>→</span>
        </button>
      </div>
    </div>
  );
}