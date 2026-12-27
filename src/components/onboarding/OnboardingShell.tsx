// "use client";

// import type { ReactNode } from "react";

// export interface ShellStep {
//   key: string;
//   label: string;
// }

// /**
//  * Responsive onboarding layout.
//  * Mobile  : full-width screen, progress bar on top, sticky action bar at the bottom.
//  * Desktop : centered card, dark sidebar with the step list, form on the right.
//  */
// export default function OnboardingShell({
//   title,
//   subtitle,
//   steps,
//   current,
//   children,
//   footer,
// }: {
//   title: string;
//   subtitle?: string;
//   steps: ShellStep[];
//   current: string;
//   children: ReactNode;
//   footer?: ReactNode;
// }) {
//   const idx = Math.max(0, steps.findIndex((s) => s.key === current));

//   return (
//     <div className="min-h-screen bg-[#FFFAF6] lg:flex lg:items-center lg:justify-center lg:p-6 xl:p-8">
//       <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col overflow-hidden bg-white lg:min-h-[700px] lg:flex-row lg:rounded-[28px] lg:border lg:border-[#E9E2DC] lg:shadow-[0_24px_70px_rgba(20,43,73,0.10)]">

//         {/* Desktop Sidebar */}
//         <aside className="relative hidden w-[290px] shrink-0 flex-col overflow-hidden bg-[#142B49] p-8 text-white lg:flex">
//           <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
//           <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />

//           <div className="relative z-10">
//             <div className="text-xl font-extrabold tracking-tight">
//               JUOne <span className="text-[#F47B20]">Captain</span>
//             </div>

//             <p className="mt-2 text-sm font-medium text-white/55">
//               Partner registration
//             </p>

//             <div className="mt-8 h-1 w-12 rounded-full bg-[#F47B20]" />

//             <div className="mt-10">
//               <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
//                 Registration journey
//               </p>

//               <ol className="mt-6 space-y-7">
//                 {steps.map((s, i) => (
//                   <li key={s.key} className="flex items-center gap-3">
//                     <span
//                       className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-all duration-200 ${
//                         i < idx
//                           ? "bg-[#F47B20] text-white"
//                           : i === idx
//                           ? "bg-white text-[#D96510] ring-4 ring-[#F47B20]/20"
//                           : "border border-white/10 bg-white/[0.06] text-white/40"
//                       }`}
//                     >
//                       {i < idx ? "✓" : i + 1}
//                     </span>

//                     <span
//                       className={`text-sm ${
//                         i === idx
//                           ? "font-extrabold text-white"
//                           : i < idx
//                           ? "font-semibold text-white/75"
//                           : "font-medium text-white/40"
//                       }`}
//                     >
//                       {s.label}
//                     </span>

//                     {i === idx && (
//                       <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                     )}
//                   </li>
//                 ))}
//               </ol>
//             </div>
//           </div>

//           <div className="relative z-10 mt-auto rounded-2xl border border-white/10 bg-white/[0.06] p-4">
//             <div className="mb-2 flex items-center gap-2">
//               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//               <span className="text-xs font-bold text-white/80">
//                 Almost there!
//               </span>
//             </div>

//             <p className="text-xs leading-relaxed text-white/45">
//               Complete your registration to get started with JUOne Captain.
//             </p>
//           </div>
//         </aside>

//         {/* Main Content */}
//         <section className="flex min-w-0 flex-1 flex-col bg-white">

//           {/* Mobile Header */}
//           <header className="border-b border-[#E9E2DC] bg-white px-4 pb-5 pt-5 sm:px-6 lg:hidden">
//             <div className="mb-5 flex items-center justify-between gap-3">
//               <div>
//                 <div className="text-lg font-extrabold tracking-tight text-[#142B49]">
//                   JUOne <span className="text-[#F47B20]">Captain</span>
//                 </div>
//                 <p className="mt-0.5 text-xs font-medium text-[#999087]">
//                   Partner registration
//                 </p>
//               </div>

//               <span className="shrink-0 rounded-xl border border-[#F5D2B8] bg-[#FFF1E7] px-3 py-2 text-xs font-extrabold text-[#D96510]">
//                 Step {idx + 1} of {steps.length}
//               </span>
//             </div>

//             <div className="flex gap-1.5">
//               {steps.map((s, i) => (
//                 <div
//                   key={s.key}
//                   className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
//                     i <= idx ? "bg-[#F47B20]" : "bg-[#F0EAE4]"
//                   }`}
//                 />
//               ))}
//             </div>
//           </header>

//           {/* Form Content */}
//           <div className="flex-1 px-4 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-12">
//             <div className="mx-auto w-full max-w-xl space-y-7 [&_input:not([type=checkbox]):not([type=file])]:min-h-11 [&_select]:min-h-11">
//               <div>
//                 <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-[#FFF7F0] px-3 py-1.5">
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                   <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B96B36]">
//                     Registration details
//                   </span>
//                 </div>

//                 <h1 className="text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
//                   {title}
//                 </h1>

//                 {subtitle && (
//                   <p className="mt-2 text-sm leading-relaxed text-[#888078]">
//                     {subtitle}
//                   </p>
//                 )}

//                 <div className="mt-5 h-1 w-12 rounded-full bg-[#F47B20]" />
//               </div>

//               {children}
//             </div>
//           </div>

//           {/* Sticky Footer */}
//           {footer && (
//             <div
//               className="sticky bottom-0 border-t border-[#E9E2DC] bg-white/95 px-4 pt-4 backdrop-blur-md sm:px-8 lg:px-12"
//               style={{
//                 paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
//               }}
//             >
//               <div className="mx-auto flex w-full max-w-xl gap-3">
//                 {footer}
//               </div>
//             </div>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// }

// /** Centered card for single-screen pages (choose module, waiting, rejected). */
// export function CenteredCard({
//   title,
//   subtitle,
//   children,
//   wide = false,
// }: {
//   title: string;
//   subtitle?: string;
//   children: ReactNode;
//   wide?: boolean;
// }) {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 py-8 sm:py-12">
//       <div
//         className={`relative w-full overflow-hidden ${
//           wide ? "max-w-3xl" : "max-w-xl"
//         } rounded-[26px] border border-[#E9E2DC] bg-white shadow-[0_16px_50px_rgba(20,43,73,0.08)]`}
//       >
//         <div className="h-1.5 w-full bg-gradient-to-r from-[#142B49] via-[#F47B20] to-[#D96510]" />

//         <div className="p-5 sm:p-8 lg:p-9">
//           <div className="mb-6 flex items-center justify-between gap-3">
//             <div className="text-lg font-extrabold tracking-tight text-[#142B49]">
//               JUOne <span className="text-[#F47B20]">Captain</span>
//             </div>

//             <span className="rounded-lg border border-[#F5DCC8] bg-[#FFF7F0] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#B96B36]">
//               Partner portal
//             </span>
//           </div>

//           <div className="mb-5 h-1 w-12 rounded-full bg-[#F47B20]" />

//           <h1 className="text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
//             {title}
//           </h1>

//           {subtitle && (
//             <p className="mt-2 text-sm leading-relaxed text-[#888078]">
//               {subtitle}
//             </p>
//           )}

//           <div className="mt-7 space-y-4">
//             {children}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



















"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface ShellStep {
  key: string;
  label: string;
}

/**
 * Responsive onboarding layout.
 * Mobile  : full-width screen, progress bar on top, sticky action bar at the bottom.
 * Desktop : centered card, dark sidebar with the step list, form on the right.
 */
export default function OnboardingShell({
  title,
  subtitle,
  steps,
  current,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  steps: ShellStep[];
  current: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const { t } = useLanguage();

  const idx = Math.max(0, steps.findIndex((s) => s.key === current));

  return (
    <div className="min-h-screen bg-[#FFFAF6] lg:flex lg:items-center lg:justify-center lg:p-6 xl:p-8">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col overflow-hidden bg-white lg:min-h-[700px] lg:flex-row lg:rounded-[28px] lg:border lg:border-[#E9E2DC] lg:shadow-[0_24px_70px_rgba(20,43,73,0.10)]">

        {/* Desktop Sidebar */}
        <aside className="relative hidden w-[290px] shrink-0 flex-col overflow-hidden bg-[#142B49] p-8 text-white lg:flex">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />

          <div className="relative z-10">
            <div className="text-xl font-extrabold tracking-tight">
              JUOne <span className="text-[#F47B20]">Captain</span>
            </div>

            <p className="mt-2 text-sm font-medium text-white/55">
              {t("onboardingPartnerRegistration")}
            </p>

            <div className="mt-8 h-1 w-12 rounded-full bg-[#F47B20]" />

            <div className="mt-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                {t("onboardingRegistrationJourney")}
              </p>

              <ol className="mt-6 space-y-7">
                {steps.map((s, i) => (
                  <li key={s.key} className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-all duration-200 ${
                        i < idx
                          ? "bg-[#F47B20] text-white"
                          : i === idx
                          ? "bg-white text-[#D96510] ring-4 ring-[#F47B20]/20"
                          : "border border-white/10 bg-white/[0.06] text-white/40"
                      }`}
                    >
                      {i < idx ? "✓" : i + 1}
                    </span>

                    <span
                      className={`text-sm ${
                        i === idx
                          ? "font-extrabold text-white"
                          : i < idx
                          ? "font-semibold text-white/75"
                          : "font-medium text-white/40"
                      }`}
                    >
                      {s.label}
                    </span>

                    {i === idx && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="relative z-10 mt-auto rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
              <span className="text-xs font-bold text-white/80">
                {t("onboardingAlmostThere")}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-white/45">
              {t("onboardingCompleteRegistration")}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <section className="flex min-w-0 flex-1 flex-col bg-white">

          {/* Mobile Header */}
          <header className="border-b border-[#E9E2DC] bg-white px-4 pb-5 pt-5 sm:px-6 lg:hidden">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-lg font-extrabold tracking-tight text-[#142B49]">
                  JUOne <span className="text-[#F47B20]">Captain</span>
                </div>

                <p className="mt-0.5 text-xs font-medium text-[#999087]">
                  {t("onboardingPartnerRegistration")}
                </p>
              </div>

              <span className="shrink-0 rounded-xl border border-[#F5D2B8] bg-[#FFF1E7] px-3 py-2 text-xs font-extrabold text-[#D96510]">
                {t("onboardingStepProgress", {
                  current: idx + 1,
                  total: steps.length,
                })}
              </span>
            </div>

            <div className="flex gap-1.5">
              {steps.map((s, i) => (
                <div
                  key={s.key}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    i <= idx ? "bg-[#F47B20]" : "bg-[#F0EAE4]"
                  }`}
                />
              ))}
            </div>
          </header>

          {/* Form Content */}
          <div className="flex-1 px-4 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-12">
            <div className="mx-auto w-full max-w-xl space-y-7 [&_input:not([type=checkbox]):not([type=file])]:min-h-11 [&_select]:min-h-11">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-[#FFF7F0] px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />

                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B96B36]">
                    {t("onboardingRegistrationDetails")}
                  </span>
                </div>

                <h1 className="text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
                  {title}
                </h1>

                {subtitle && (
                  <p className="mt-2 text-sm leading-relaxed text-[#888078]">
                    {subtitle}
                  </p>
                )}

                <div className="mt-5 h-1 w-12 rounded-full bg-[#F47B20]" />
              </div>

              {children}
            </div>
          </div>

          {/* Sticky Footer */}
          {footer && (
            <div
              className="sticky bottom-0 border-t border-[#E9E2DC] bg-white/95 px-4 pt-4 backdrop-blur-md sm:px-8 lg:px-12"
              style={{
                paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="mx-auto flex w-full max-w-xl gap-3">
                {footer}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/** Centered card for single-screen pages (choose module, waiting, rejected). */
export function CenteredCard({
  title,
  subtitle,
  children,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4 py-8 sm:py-12">
      <div
        className={`relative w-full overflow-hidden ${
          wide ? "max-w-3xl" : "max-w-xl"
        } rounded-[26px] border border-[#E9E2DC] bg-white shadow-[0_16px_50px_rgba(20,43,73,0.08)]`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#142B49] via-[#F47B20] to-[#D96510]" />

        <div className="p-5 sm:p-8 lg:p-9">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="text-lg font-extrabold tracking-tight text-[#142B49]">
              JUOne <span className="text-[#F47B20]">Captain</span>
            </div>

            <span className="rounded-lg border border-[#F5DCC8] bg-[#FFF7F0] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#B96B36]">
              {t("onboardingPartnerPortal")}
            </span>
          </div>

          <div className="mb-5 h-1 w-12 rounded-full bg-[#F47B20]" />

          <h1 className="text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-2 text-sm leading-relaxed text-[#888078]">
              {subtitle}
            </p>
          )}

          <div className="mt-7 space-y-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}