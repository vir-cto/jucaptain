
// // "use client";

// // import { useRouter, useSearchParams } from "next/navigation";
// // import { Suspense, useState } from "react";
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import {
// //   type SupportedLanguage,
// //   SUPPORTED_LANGUAGES,
// // } from "@/i18n/types";

// // function LanguageContent() {
// //   const router = useRouter();
// //   const searchParams = useSearchParams();
// //   const returnTo = searchParams.get("returnTo");

// //   const { language, setLanguage, markLanguageSelected, t } = useLanguage();

// //   const [selected, setSelected] = useState<SupportedLanguage>(
// //     language || "en"
// //   );

// //   const handleSelect = (code: SupportedLanguage) => {
// //     setSelected(code);
// //     setLanguage(code);
// //   };

// //   const continueHandler = () => {
// //     setLanguage(selected);
// //     markLanguageSelected();

// //     if (returnTo) {
// //       router.replace(returnTo);
// //     } else {
// //       router.replace("/login");
// //     }
// //   };

// //   return (
// //     <main className="min-h-screen w-full bg-[#FFFAF6] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">

// //       <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-none flex-col">

// //         {/* Header */}
// //         <header className="mb-8 w-full">

// //           {returnTo && (
// //             <button
// //               type="button"
// //               onClick={() => router.back()}
// //               className="mb-7 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#555] transition hover:bg-orange-50 hover:text-[#D96510]"
// //             >
// //               <span className="text-lg">←</span>
// //               {t("back")}
// //             </button>
// //           )}

// //           {/* Brand */}
// //           <div className="mb-8 flex items-center gap-4">
// //             <img
// //               src="/logo.png"
// //               alt="JUOne Captain"
// //               className="h-14 w-14 rounded-2xl bg-white object-contain p-2 shadow-sm ring-1 ring-[#F0E5DC] sm:h-16 sm:w-16"
// //             />

// //             <div>
// //               <p className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl">
// //                 JUOne Captain
// //               </p>
// //               <p className="mt-1 text-sm font-medium text-[#777]">
// //                 One Partner App. Many Services.
// //               </p>
// //             </div>
// //           </div>

// //           {/* Page Heading */}
// //           <div className="flex flex-col gap-5 rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-6 text-white shadow-lg shadow-orange-200/40 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">

// //             <div>
// //               <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
// //                 🌐
// //               </div>

// //               <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
// //                 {t("selectLanguage")}
// //               </h1>

// //               <p className="mt-3 max-w-2xl text-sm leading-6 text-white/90 sm:text-base">
// //                 {t("chooseLanguageDesc")}
// //               </p>
// //             </div>

// //             <div className="hidden shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 px-10 py-8 lg:flex">
// //               <span className="text-7xl">🌍</span>
// //             </div>
// //           </div>
// //         </header>

// //         {/* Language Options */}
// //         <section className="w-full flex-1 pb-8">

// //           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// //             <div>
// //               <h2 className="text-lg font-extrabold text-[#242424] sm:text-xl">
// //                 Available Languages
// //               </h2>
// //               <p className="mt-1 text-sm text-[#888]">
// //                 Choose your preferred language
// //               </p>
// //             </div>

// //             <span className="rounded-full bg-[#FFF0E3] px-4 py-2 text-xs font-bold text-[#D96510]">
// //               {SUPPORTED_LANGUAGES.length} Languages
// //             </span>
// //           </div>

// //           {/* Responsive language grid */}
// //           <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
// //             {SUPPORTED_LANGUAGES.map((lang) => {
// //               const isSelected = selected === lang.code;

// //               return (
// //                 <button
// //                   key={lang.code}
// //                   type="button"
// //                   onClick={() => handleSelect(lang.code)}
// //                   aria-pressed={isSelected}
// //                   className={`group flex min-h-28 w-full items-center justify-between gap-4 rounded-2xl border-2 p-5 text-left transition-all duration-200 active:scale-[0.99] sm:p-6 ${
// //                     isSelected
// //                       ? "border-[#F47B20] bg-[#FFF4EA] shadow-[0_4px_16px_rgba(244,123,32,0.10)]"
// //                       : "border-[#F0E5DC] bg-white hover:border-[#F4B27F] hover:bg-[#FFFCF9] hover:shadow-md"
// //                   }`}
// //                 >
// //                   <div className="flex min-w-0 items-center gap-4">

// //                     {/* Selection Indicator */}
// //                     <div
// //                       className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
// //                         isSelected
// //                           ? "border-[#F47B20] bg-[#F47B20] text-white"
// //                           : "border-[#D8D0CA] bg-white"
// //                       }`}
// //                     >
// //                       {isSelected && (
// //                         <span className="text-sm font-bold">✓</span>
// //                       )}
// //                     </div>

// //                     {/* Language Names */}
// //                     <div className="min-w-0">
// //                       <p className="text-base font-bold text-[#242424] sm:text-lg">
// //                         {lang.native}
// //                       </p>

// //                       <p className="mt-1 text-xs font-medium text-[#888] sm:text-sm">
// //                         {lang.label}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   {isSelected && (
// //                     <span className="shrink-0 rounded-full bg-[#F47B20]/10 px-3 py-1.5 text-xs font-bold text-[#D96510]">
// //                       {t("active")}
// //                     </span>
// //                   )}
// //                 </button>
// //               );
// //             })}
// //           </div>
// //         </section>

// //         {/* Continue Button */}
// //         <footer className="sticky bottom-0 -mx-4 border-t border-[#F0E5DC] bg-[#FFFAF6]/95 px-4 pb-4 pt-5 backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:pb-0">

// //           <button
// //             type="button"
// //             onClick={continueHandler}
// //             className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47B20] py-4 text-base font-bold text-white shadow-lg shadow-orange-200/70 transition hover:bg-[#D96510] active:scale-[0.99]"
// //           >
// //             {t("continue")}
// //             <span className="text-lg">→</span>
// //           </button>

// //           <p className="mt-3 text-center text-xs text-[#999]">
// //             You can change your language anytime from settings.
// //           </p>
// //         </footer>

// //       </div>
// //     </main>
// //   );
// // }

// // export default function LanguagePage() {
// //   return (
// //     <Suspense
// //       fallback={
// //         <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-[#777]">
// //           Loading languages...
// //         </div>
// //       }
// //     >
// //       <LanguageContent />
// //     </Suspense>
// //   );
// // }












// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { Suspense, useState } from "react";
// import { useLanguage } from "@/i18n/LanguageContext";
// import {
//   type SupportedLanguage,
//   SUPPORTED_LANGUAGES,
// } from "@/i18n/types";

// function LanguageContent() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const returnTo = searchParams.get("returnTo");

//   const { language, setLanguage, markLanguageSelected, t } = useLanguage();

//   const [selected, setSelected] = useState<SupportedLanguage>(
//     language || "en"
//   );

//   const handleSelect = (code: SupportedLanguage) => {
//     setSelected(code);
//     setLanguage(code);
//   };

//   const continueHandler = () => {
//     setLanguage(selected);
//     markLanguageSelected();

//     if (returnTo) {
//       router.replace(returnTo);
//     } else {
//       router.replace("/login");
//     }
//   };

//   return (
//     <main className="relative min-h-screen w-full overflow-hidden bg-[#07152D] px-3 py-4 sm:px-5 sm:py-5 lg:px-8">

//       {/* BACKGROUND DECORATION */}
//       <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F47B20]/20 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />

//       <div className="relative mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-6xl flex-col">

//         {/* HEADER */}
//         <header className="mb-4 flex items-center justify-between gap-3 sm:mb-5">

//           <div className="flex items-center gap-2.5">
//             <img
//               src="/logo.png"
//               alt="JUOne Captain"
//               className="h-10 w-10 rounded-xl bg-white object-contain p-1.5 shadow sm:h-12 sm:w-12"
//             />

//             <div>
//               <p className="text-sm font-extrabold tracking-wide text-white sm:text-base">
//                 JUOne Captain
//               </p>
//               <p className="mt-0.5 text-[10px] text-blue-100/70 sm:text-xs">
//                 One Partner App. Many Services.
//               </p>
//             </div>
//           </div>

//           {returnTo && (
//             <button
//               type="button"
//               onClick={() => router.back()}
//               className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
//             >
//               <span className="text-base">←</span>
//               {t("back")}
//             </button>
//           )}
//         </header>

//         {/* MAIN LANGUAGE PANEL */}
//         <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-black/20">

//           {/* ORANGE / NAVY HERO */}
//           <section className="relative overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-4 text-white sm:px-6 sm:py-5">

//             <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />

//             <div className="relative flex items-center justify-between gap-3">
//               <div className="min-w-0">
//                 <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-orange-100">
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                   PARTNER REGISTRATION
//                 </span>

//                 <h1 className="mt-2 text-xl font-black tracking-tight sm:text-2xl lg:text-3xl">
//                   {t("selectLanguage")}
//                 </h1>

//                 <p className="mt-1 max-w-xl text-[11px] leading-5 text-blue-100/80 sm:text-xs sm:leading-5">
//                   {t("chooseLanguageDesc")}
//                 </p>
//               </div>

//               <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-3xl sm:flex">
//                 🌐
//               </div>
//             </div>

//             <div className="mt-3 h-1 w-12 rounded-full bg-[#F47B20]" />
//           </section>

//           {/* LANGUAGE OPTIONS */}
//           <section className="flex-1 px-3 py-4 sm:px-5 sm:py-5 lg:px-6">

//             <div className="mb-3 flex items-center justify-between gap-2">
//               <div>
//                 <h2 className="text-sm font-extrabold text-[#142B49] sm:text-base">
//                   Available Languages
//                 </h2>
//                 <p className="mt-0.5 text-[10px] text-[#888] sm:text-xs">
//                   Choose your preferred language
//                 </p>
//               </div>

//               <span className="shrink-0 rounded-full bg-[#FFF0E3] px-2.5 py-1.5 text-[9px] font-bold text-[#D96510] sm:text-[10px]">
//                 {SUPPORTED_LANGUAGES.length} Languages
//               </span>
//             </div>

//             {/* LANGUAGE GRID */}
//             <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
//               {SUPPORTED_LANGUAGES.map((lang) => {
//                 const isSelected = selected === lang.code;

//                 return (
//                   <button
//                     key={lang.code}
//                     type="button"
//                     onClick={() => handleSelect(lang.code)}
//                     aria-pressed={isSelected}
//                     className={`flex min-h-[64px] w-full items-center justify-between gap-2 rounded-xl border p-3 text-left transition-all duration-200 active:scale-[0.99] sm:min-h-[70px] ${
//                       isSelected
//                         ? "border-[#F47B20] bg-[#FFF4EA] shadow-sm shadow-orange-100"
//                         : "border-[#F0E5DC] bg-white hover:border-[#F4B27F] hover:bg-[#FFFCF9]"
//                     }`}
//                   >
//                     <div className="flex min-w-0 items-center gap-2.5">

//                       {/* RADIO INDICATOR */}
//                       <div
//                         className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
//                           isSelected
//                             ? "border-[#F47B20] bg-[#F47B20] text-white"
//                             : "border-[#D8D0CA] bg-white"
//                         }`}
//                       >
//                         {isSelected && (
//                           <span className="text-[10px] font-bold">✓</span>
//                         )}
//                       </div>

//                       {/* LANGUAGE NAME */}
//                       <div className="min-w-0">
//                         <p className="truncate text-sm font-bold text-[#242424]">
//                           {lang.native}
//                         </p>

//                         <p className="mt-0.5 truncate text-[10px] font-medium text-[#888]">
//                           {lang.label}
//                         </p>
//                       </div>
//                     </div>

//                     {isSelected && (
//                       <span className="shrink-0 rounded-full bg-[#F47B20]/10 px-2 py-1 text-[9px] font-bold text-[#D96510]">
//                         {t("active")}
//                       </span>
//                     )}
//                   </button>
//                 );
//               })}
//             </div>
//           </section>

//           {/* FOOTER */}
//           <footer className="border-t border-[#F0E5DC] bg-[#FFFAF6] px-3 py-3 sm:px-5">

//             <button
//               type="button"
//               onClick={continueHandler}
//               className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
//             >
//               {t("continue")}
//               <span className="text-base">→</span>
//             </button>

//             <p className="mt-2 text-center text-[9px] text-[#999] sm:text-[10px]">
//               You can change your language anytime from settings.
//             </p>
//           </footer>
//         </div>

//         {/* BOTTOM BRANDING */}
//         <p className="py-3 text-center text-[9px] font-semibold tracking-wider text-blue-100/50">
//           JUONE CAPTAIN · PARTNER REGISTRATION
//         </p>
//       </div>
//     </main>
//   );
// }

// export default function LanguagePage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="flex min-h-screen items-center justify-center bg-[#07152D] text-sm font-medium text-white">
//           Loading languages...
//         </div>
//       }
//     >
//       <LanguageContent />
//     </Suspense>
//   );
// }









// "use client";

// import { useRouter, useSearchParams } from "next/navigation";
// import { Suspense, useState } from "react";
// import { useLanguage } from "@/i18n/LanguageContext";
// import {
//   type SupportedLanguage,
//   SUPPORTED_LANGUAGES,
// } from "@/i18n/types";

// function LanguageContent() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const returnTo = searchParams.get("returnTo");

//   const { language, setLanguage, markLanguageSelected, t } = useLanguage();

//   const [selected, setSelected] = useState<SupportedLanguage>(
//     language || "en"
//   );

//   const handleSelect = (code: SupportedLanguage) => {
//     setSelected(code);
//     setLanguage(code);
//   };

//  const continueHandler = () => {
//   setLanguage(selected);
//   markLanguageSelected();

//   if (returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")) {
//     router.replace(returnTo);
//   } else {
//     router.replace("/login");
//   }
// };

//   return (
//     <main className="min-h-screen w-full bg-[#FFFAF6] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
//       <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-none flex-col">
//         <header className="mb-8 w-full">
//           {returnTo && (
//             <button
//               type="button"
//               onClick={() => router.back()}
//               className="mb-7 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#555] transition hover:bg-orange-50 hover:text-[#D96510]"
//             >
//               <span className="text-lg">←</span>
//               {t("back")}
//             </button>
//           )}

//           <div className="mb-8 flex items-center gap-4">
//             <img
//               src="/logo.png"
//               alt={t("splashTitle")}
//               className="h-14 w-14 rounded-2xl bg-white object-contain p-2 shadow-sm ring-1 ring-[#F0E5DC] sm:h-16 sm:w-16"
//             />

//             <div>
//               <p className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl">
//                 {t("splashTitle")}
//               </p>

//               <p className="mt-1 text-sm font-medium text-[#777]">
//                 {t("splashTagline")}
//               </p>
//             </div>
//           </div>

//           <div className="flex flex-col gap-5 rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-6 text-white shadow-lg shadow-orange-200/40 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
//             <div>
//               <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
//                 🌐
//               </div>

//               <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
//                 {t("selectLanguage")}
//               </h1>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-white/90 sm:text-base">
//                 {t("chooseLanguageDesc")}
//               </p>
//             </div>

//             <div className="hidden shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 px-10 py-8 lg:flex">
//               <span className="text-7xl">🌍</span>
//             </div>
//           </div>
//         </header>

//         <section className="w-full flex-1 pb-8">
//           <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-lg font-extrabold text-[#242424] sm:text-xl">
//                 {t("availableLanguages")}
//               </h2>

//               <p className="mt-1 text-sm text-[#888]">
//                 {t("choosePreferredLanguage")}
//               </p>
//             </div>

//             <span className="rounded-full bg-[#FFF0E3] px-4 py-2 text-xs font-bold text-[#D96510]">
//               {t("languageCount", {
//                 count: SUPPORTED_LANGUAGES.length,
//               })}
//             </span>
//           </div>

//           <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
//             {SUPPORTED_LANGUAGES.map((lang) => {
//               const isSelected = selected === lang.code;

//               return (
//                 <button
//                   key={lang.code}
//                   type="button"
//                   onClick={() => handleSelect(lang.code)}
//                   aria-pressed={isSelected}
//                   className={`group flex min-h-28 w-full items-center justify-between gap-4 rounded-2xl border-2 p-5 text-left transition-all duration-200 active:scale-[0.99] sm:p-6 ${
//                     isSelected
//                       ? "border-[#F47B20] bg-[#FFF4EA] shadow-[0_4px_16px_rgba(244,123,32,0.10)]"
//                       : "border-[#F0E5DC] bg-white hover:border-[#F4B27F] hover:bg-[#FFFCF9] hover:shadow-md"
//                   }`}
//                 >
//                   <div className="flex min-w-0 items-center gap-4">
//                     <div
//                       className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
//                         isSelected
//                           ? "border-[#F47B20] bg-[#F47B20] text-white"
//                           : "border-[#D8D0CA] bg-white"
//                       }`}
//                     >
//                       {isSelected && (
//                         <span className="text-sm font-bold">✓</span>
//                       )}
//                     </div>

//                     <div className="min-w-0">
//                       <p className="text-base font-bold text-[#242424] sm:text-lg">
//                         {lang.native}
//                       </p>

//                       <p className="mt-1 text-xs font-medium text-[#888] sm:text-sm">
//                         {lang.label}
//                       </p>
//                     </div>
//                   </div>

//                   {isSelected && (
//                     <span className="shrink-0 rounded-full bg-[#F47B20]/10 px-3 py-1.5 text-xs font-bold text-[#D96510]">
//                       {t("active")}
//                     </span>
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         </section>

//         <footer className="sticky bottom-0 -mx-4 border-t border-[#F0E5DC] bg-[#FFFAF6]/95 px-4 pb-4 pt-5 backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:pb-0">
//           <button
//             type="button"
//             onClick={continueHandler}
//             className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47B20] py-4 text-base font-bold text-white shadow-lg shadow-orange-200/70 transition hover:bg-[#D96510] active:scale-[0.99]"
//           >
//             {t("continue")}
//             <span className="text-lg">→</span>
//           </button>

//           <p className="mt-3 text-center text-xs text-[#999]">
//             {t("changeLanguageSettings")}
//           </p>
//         </footer>
//       </div>
//     </main>
//   );
// }

// function LanguageLoading() {
//   const { t } = useLanguage();

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-[#777]">
//       {t("loading")}
//     </div>
//   );
// }

// export default function LanguagePage() {
//   return (
//     <Suspense fallback={<LanguageLoading />}>
//       <LanguageContent />
//     </Suspense>
//   );
// }



"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  type SupportedLanguage,
  SUPPORTED_LANGUAGES,
} from "@/i18n/types";

function LanguageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo");

  const {
    language,
    setLanguage,
    markLanguageSelected,
    t,
  } = useLanguage();

  const [selected, setSelected] = useState<SupportedLanguage>(
    language || "en"
  );

  const handleSelect = (code: SupportedLanguage) => {
    setSelected(code);
    setLanguage(code);
  };

  const continueHandler = () => {
    setLanguage(selected);
    markLanguageSelected();

    if (
      returnTo &&
      returnTo.startsWith("/") &&
      !returnTo.startsWith("//")
    ) {
      router.replace(returnTo);
    } else {
      router.replace("/login");
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07152D] px-4 py-8 sm:px-6">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F47719]/20 blur-[100px]" />

        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
      </div>

      {/* Orange curved bottom background */}
      <div
        className="pointer-events-none absolute -bottom-20 left-[-10%] h-40 w-[120%] rounded-[50%_50%_0_0] bg-gradient-to-r from-[#F47B20] to-[#FF981F]"
        aria-hidden="true"
      />

      {/* Compact centered card */}
      <div className="relative z-10 mx-auto w-full max-w-[580px]">

        <div className="overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl shadow-black/30">

          {/* Header */}
          <header className="flex items-center justify-between border-b border-[#F0E5DC] px-4 py-3 sm:px-5">

            <div className="flex items-center gap-3">

              <img
                src="/logo.png"
                alt={t("splashTitle")}
                className="h-10 w-10 rounded-xl bg-white object-contain p-1 shadow-sm ring-1 ring-[#F0E5DC]"
              />

              <div>
                <p className="text-base font-extrabold tracking-tight text-[#242424]">
                  {t("splashTitle")}
                </p>

                <p className="text-[11px] font-medium text-[#777]">
                  {t("splashTagline")}
                </p>
              </div>

            </div>

            {returnTo && (
              <button
                type="button"
                onClick={() => router.back()}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold text-[#555] transition hover:bg-orange-50 hover:text-[#D96510]"
              >
                <span className="text-base">←</span>
                {t("back")}
              </button>
            )}

          </header>

          {/* Main card content */}
          <div className="px-4 py-4 sm:px-5 sm:py-5">

            {/* Orange banner */}
            <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#F47B20] to-[#D96510] px-4 py-4 text-white shadow-md sm:px-5 sm:py-5">

              <div className="relative z-10 flex items-center justify-between gap-3">

                <div>
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-lg">
                    🌐
                  </div>

                  <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    {t("selectLanguage")}
                  </h1>

                  <p className="mt-1 text-[11px] leading-5 text-white/90 sm:text-xs">
                    {t("chooseLanguageDesc")}
                  </p>
                </div>

                <div className="hidden shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 py-3 sm:flex">
                  <span className="text-3xl">🌍</span>
                </div>

              </div>

              {/* Decorative circles */}
              <div className="pointer-events-none absolute -right-10 -top-16 h-32 w-32 rounded-full border border-white/10" />

              <div className="pointer-events-none absolute -bottom-20 right-24 h-28 w-28 rounded-full border border-white/10" />

            </section>

            {/* Available languages */}
            <section className="mt-4">

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                <div>
                  <h2 className="text-base font-extrabold text-[#242424]">
                    {t("availableLanguages")}
                  </h2>

                  <p className="mt-0.5 text-[11px] text-[#888]">
                    {t("choosePreferredLanguage")}
                  </p>
                </div>

                <span className="rounded-full bg-[#FFF0E3] px-3 py-1.5 text-[10px] font-bold text-[#D96510]">
                  {t("languageCount", {
                    count: SUPPORTED_LANGUAGES.length,
                  })}
                </span>

              </div>

              {/* Language selection grid */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                {SUPPORTED_LANGUAGES.map((lang) => {
                  const isSelected = selected === lang.code;

                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[55px] w-full items-center justify-between gap-2 rounded-lg border-2 px-3 py-2 text-left transition-all duration-200 active:scale-[0.99] ${
                        isSelected
                          ? "border-[#F47B20] bg-[#FFF4EA] shadow-[0_3px_10px_rgba(244,123,32,0.10)]"
                          : "border-[#F0E5DC] bg-white hover:border-[#F4B27F] hover:bg-[#FFFCF9]"
                      }`}
                    >

                      <div className="flex min-w-0 items-center gap-3">

                        {/* Selection indicator */}
                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                            isSelected
                              ? "border-[#F47B20] bg-[#F47B20] text-white"
                              : "border-[#D8D0CA] bg-white"
                          }`}
                        >
                          {isSelected && (
                            <span className="text-[10px] font-bold">
                              ✓
                            </span>
                          )}
                        </div>

                        {/* Language names */}
                        <div className="min-w-0">

                          <p className="text-sm font-bold text-[#242424]">
                            {lang.native}
                          </p>

                          <p className="mt-0.5 text-[10px] font-medium text-[#888]">
                            {lang.label}
                          </p>

                        </div>

                      </div>

                      {/* Active badge */}
                      {isSelected && (
                        <span className="shrink-0 rounded-full bg-[#F47B20]/10 px-2.5 py-1 text-[9px] font-bold text-[#D96510]">
                          {t("active")}
                        </span>
                      )}

                    </button>
                  );
                })}

              </div>

            </section>

            {/* Continue button */}
            <footer className="mt-4 border-t border-[#F0E5DC] pt-3">

              <button
                type="button"
                onClick={continueHandler}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#F47B20] to-[#E96B13] py-3 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:from-[#E96B13] hover:to-[#D96510] active:scale-[0.99]"
              >
                {t("continue")}

                <span className="text-base">→</span>
              </button>

              <p className="mt-2 text-center text-[10px] text-[#999]">
                {t("changeLanguageSettings")}
              </p>

            </footer>

          </div>

        </div>
      </div>

    </main>
  );
}

function LanguageLoading() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#07152D] text-sm font-medium text-white">
      {t("loading")}
    </div>
  );
}

export default function LanguagePage() {
  return (
    <Suspense fallback={<LanguageLoading />}>
      <LanguageContent />
    </Suspense>
  );
}
