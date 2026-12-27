// "use client";

// import { useRouter } from "next/navigation";

// export function RegistrationComplete() {
//   const router = useRouter();

//   return (
//     <div className="flex min-h-[85vh] animate-in zoom-in-95 flex-col items-center justify-center bg-[#FFFAF6] px-5 py-10 text-center duration-300">
//       <div className="w-full max-w-lg">
//         {/* Success Icon */}
//         <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-[32px] border border-emerald-200 bg-white shadow-xl shadow-emerald-900/5">
//           <div className="absolute inset-2 rounded-[25px] bg-emerald-50" />

//           <span className="relative animate-in bounce-in text-6xl font-black text-emerald-600">
//             ✓
//           </span>

//           <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#F47B20] text-xs font-black text-white shadow-md">
//             ★
//           </span>
//         </div>

//         {/* Submission Status */}
//         <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-emerald-800">
//           <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
//           Application Submitted
//         </span>

//         {/* Heading */}
//         <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D96510]">
//           JUONE CAPTAIN
//         </p>

//         <h1 className="text-2xl font-black tracking-tight text-[#142B49] sm:text-3xl">
//           Welcome to JUOne Captain!
//         </h1>

//         <p className="mx-auto mt-3 max-w-md text-xs font-medium leading-relaxed text-[#77716B] sm:text-sm">
//           Your registration details and vehicle documents have been submitted
//           to our District Operations & ERP verification team.
//         </p>

//         {/* Next Steps Card */}
//         <div className="mt-8 overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white text-left shadow-sm">
//           <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] px-5 py-4">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//               ⚡
//             </div>

//             <div>
//               <h2 className="text-sm font-black text-[#142B49]">
//                 What Happens Next?
//               </h2>
//               <p className="mt-0.5 text-[10px] text-[#99918A]">
//                 Your registration journey continues
//               </p>
//             </div>
//           </div>

//           <div className="space-y-5 p-5">
//             <div className="flex gap-3">
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-sm font-black text-[#D96510]">
//                 01
//               </div>

//               <div className="pt-0.5">
//                 <p className="text-xs font-extrabold text-[#142B49]">
//                   Document Verification
//                 </p>
//                 <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
//                   Document verification takes 2-4 business hours.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-3">
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-sm font-black text-[#D96510]">
//                 02
//               </div>

//               <div className="pt-0.5">
//                 <p className="text-xs font-extrabold text-[#142B49]">
//                   Approval Notification
//                 </p>
//                 <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
//                   You will receive an SMS alert upon approval.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-3">
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-sm font-black text-[#D96510]">
//                 03
//               </div>

//               <div className="pt-0.5">
//                 <p className="text-xs font-extrabold text-[#142B49]">
//                   Track Your Account
//                 </p>
//                 <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
//                   Sign in anytime to track your account status.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Dashboard Button */}
//         <button
//           type="button"
//           onClick={() => router.replace("/")}
//           className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-4 text-sm font-black text-white shadow-[0_7px_18px_rgba(217,101,16,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98]"
//         >
//           Go to Dashboard
//           <span className="text-base">→</span>
//         </button>

//         {/* Footer */}
//         <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-wide text-[#A39A91]">
//           <span className="h-px w-8 bg-[#E9E2DC]" />
//           THANK YOU FOR JOINING JUONE
//           <span className="h-px w-8 bg-[#E9E2DC]" />
//         </div>
//       </div>
//     </div>
//   );
// }



































"use client";

import { useRouter } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

export function RegistrationComplete() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[85vh] animate-in zoom-in-95 flex-col items-center justify-center bg-[#FFFAF6] px-5 py-10 text-center duration-300">
      <div className="w-full max-w-lg">
        {/* Success Icon */}
        <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-[32px] border border-emerald-200 bg-white shadow-xl shadow-emerald-900/5">
          <div className="absolute inset-2 rounded-[25px] bg-emerald-50" />

          <span className="relative animate-in bounce-in text-6xl font-black text-emerald-600">
            ✓
          </span>

          <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#F47B20] text-xs font-black text-white shadow-md">
            ★
          </span>
        </div>

        {/* Submission Status */}
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-emerald-800">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          {t("registrationCompleteSubmitted")}
        </span>

        {/* Heading */}
        <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D96510]">
          JUONE CAPTAIN
        </p>

        <h1 className="text-2xl font-black tracking-tight text-[#142B49] sm:text-3xl">
          {t("registrationCompleteWelcome")}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-xs font-medium leading-relaxed text-[#77716B] sm:text-sm">
          {t("registrationCompleteDescription")}
        </p>

        {/* Next Steps Card */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white text-left shadow-sm">
          <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
              ⚡
            </div>

            <div>
              <h2 className="text-sm font-black text-[#142B49]">
                {t("registrationCompleteNextTitle")}
              </h2>
              <p className="mt-0.5 text-[10px] text-[#99918A]">
                {t("registrationCompleteNextDescription")}
              </p>
            </div>
          </div>

          <div className="space-y-5 p-5">
            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-sm font-black text-[#D96510]">
                01
              </div>

              <div className="pt-0.5">
                <p className="text-xs font-extrabold text-[#142B49]">
                  {t("registrationCompleteDocumentVerification")}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
                  {t("registrationCompleteVerificationTime")}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-sm font-black text-[#D96510]">
                02
              </div>

              <div className="pt-0.5">
                <p className="text-xs font-extrabold text-[#142B49]">
                  {t("registrationCompleteApprovalTitle")}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
                  {t("registrationCompleteApprovalDescription")}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-sm font-black text-[#D96510]">
                03
              </div>

              <div className="pt-0.5">
                <p className="text-xs font-extrabold text-[#142B49]">
                  {t("registrationCompleteTrackTitle")}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
                  {t("registrationCompleteTrackDescription")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Button */}
        <button
          type="button"
          onClick={() => router.replace("/")}
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-4 text-sm font-black text-white shadow-[0_7px_18px_rgba(217,101,16,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98]"
        >
          {t("registrationCompleteDashboard")}
          <span className="text-base">→</span>
        </button>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-wide text-[#A39A91]">
          <span className="h-px w-8 bg-[#E9E2DC]" />
          {t("registrationCompleteThankYou")}
          <span className="h-px w-8 bg-[#E9E2DC]" />
        </div>
      </div>
    </div>
  );
}
