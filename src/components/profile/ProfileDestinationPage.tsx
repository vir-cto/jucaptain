
// "use client";

// import Link from "next/link";

// type ProfileDestinationPageProps = {
//   title: string;
//   description: string;
//   notice: string;
// };

// export default function ProfileDestinationPage({
//   title,
//   description,
//   notice,
// }: ProfileDestinationPageProps) {
//   return (
//     <main className="flex min-h-screen items-start justify-center bg-[#FFFAF6] px-4 py-8 sm:px-6 sm:py-12">
//       <section className="w-full max-w-3xl">

//         {/* Back Button */}
//         <Link
//           href="/profile"
//           className="group inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-4 py-2.5 text-sm font-bold text-[#475569] shadow-sm transition-all duration-200 hover:border-[#F5C49F] hover:bg-[#FFF7F0] hover:text-[#D96510] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
//         >
//           <span
//             aria-hidden="true"
//             className="transition-transform duration-200 group-hover:-translate-x-1"
//           >
//             ←
//           </span>
//           Back to Profile
//         </Link>

//         {/* Main Content Card */}
//         <section className="relative mt-6 overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_8px_28px_rgba(20,43,73,0.06)] sm:rounded-[26px]">

//           {/* Navy Header */}
//           <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] px-5 py-7 text-white sm:px-8 sm:py-9">
//             <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
//             <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-40 w-40 rounded-full bg-white/[0.05] blur-3xl" />

//             <div className="relative flex items-center gap-4">
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-sm">
//                 <span aria-hidden="true">👤</span>
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFB477] sm:text-xs">
//                   JUONE CAPTAIN
//                 </p>

//                 <h1 className="mt-1 break-words text-2xl font-black tracking-tight text-white sm:text-3xl">
//                   {title}
//                 </h1>
//               </div>
//             </div>

//             <div className="relative mt-5 h-1 w-14 rounded-full bg-[#F47B20]" />
//           </div>

//           {/* Main Content */}
//           <div className="p-5 sm:p-8">

//             {/* Description */}
//             <div>
//               <h2 className="text-base font-extrabold text-[#142B49]">
//                 Overview
//               </h2>

//               <p className="mt-2 text-sm leading-7 text-[#77716B] sm:text-base">
//                 {description}
//               </p>
//             </div>

//             {/* Information Notice */}
//             <div
//               role="status"
//               className="mt-7 flex items-start gap-3 rounded-2xl border border-[#F5DCC8] bg-[#FFF7F0] p-4 sm:p-5"
//             >
//               <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5DCC8] bg-white text-lg">
//                 💡
//               </span>

//               <div className="min-w-0 flex-1">
//                 <p className="mb-1 text-sm font-extrabold text-[#9C4B13]">
//                   Information
//                 </p>

//                 <p className="text-sm leading-6 text-[#805F48]">
//                   {notice}
//                 </p>
//               </div>
//             </div>

//             {/* Bottom Accent */}
//             <div className="mt-7 flex items-center gap-2 border-t border-[#EEE7E1] pt-5">
//               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//               <p className="text-xs font-semibold text-[#888078]">
//                 JUONE CAPTAIN · Profile
//               </p>
//             </div>

//           </div>
//         </section>
//       </section>
//     </main>
//   );
// }





















"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

type ProfileDestinationPageProps = {
  title: string;
  description: string;
  notice: string;
};

export default function ProfileDestinationPage({
  title,
  description,
  notice,
}: ProfileDestinationPageProps) {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen items-start justify-center bg-[#FFFAF6] px-4 py-8 sm:px-6 sm:py-12">
      <section className="w-full max-w-3xl">

        {/* Back Button */}
        <Link
          href="/profile"
          className="group inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-4 py-2.5 text-sm font-bold text-[#475569] shadow-sm transition-all duration-200 hover:border-[#F5C49F] hover:bg-[#FFF7F0] hover:text-[#D96510] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
        >
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-1"
          >
            ←
          </span>
          {t("profileBackToProfile")}
        </Link>

        {/* Main Content Card */}
        <section className="relative mt-6 overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_8px_28px_rgba(20,43,73,0.06)] sm:rounded-[26px]">

          {/* Navy Header */}
          <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] px-5 py-7 text-white sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-40 w-40 rounded-full bg-white/[0.05] blur-3xl" />

            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-sm">
                <span aria-hidden="true">👤</span>
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFB477] sm:text-xs">
                  JUONE CAPTAIN
                </p>

                <h1 className="mt-1 break-words text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {title}
                </h1>
              </div>
            </div>

            <div className="relative mt-5 h-1 w-14 rounded-full bg-[#F47B20]" />
          </div>

          {/* Main Content */}
          <div className="p-5 sm:p-8">

            {/* Description */}
            <div>
              <h2 className="text-base font-extrabold text-[#142B49]">
                {t("profileOverview")}
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#77716B] sm:text-base">
                {description}
              </p>
            </div>

            {/* Information Notice */}
            <div
              role="status"
              className="mt-7 flex items-start gap-3 rounded-2xl border border-[#F5DCC8] bg-[#FFF7F0] p-4 sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5DCC8] bg-white text-lg">
                💡
              </span>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-sm font-extrabold text-[#9C4B13]">
                  {t("profileInformation")}
                </p>

                <p className="text-sm leading-6 text-[#805F48]">
                  {notice}
                </p>
              </div>
            </div>

            {/* Bottom Accent */}
            <div className="mt-7 flex items-center gap-2 border-t border-[#EEE7E1] pt-5">
              <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
              <p className="text-xs font-semibold text-[#888078]">
                JUONE CAPTAIN · {t("profileLabel")}
              </p>
            </div>

          </div>
        </section>
      </section>
    </main>
  );
}
