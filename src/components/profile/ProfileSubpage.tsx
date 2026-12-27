// // import type { ReactNode } from "react";
// // import Link from "next/link";

// // type ProfileSubpageProps = {
// //   title: string;
// //   description: string;
// //   children?: ReactNode;
// //   backHref?: string;
// //   backLabel?: string;
// // };

// // export default function ProfileSubpage({
// //   title,
// //   description,
// //   children,
// //   backHref = "/profile",
// //   backLabel = "Back to Profile",
// // }: ProfileSubpageProps) {
// //   return (
// //     <main className="min-h-screen w-full bg-[#FFFAF6] px-3 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-7">
// //       <section className="mx-auto w-full max-w-[1580px]">
// //         {/* Back Button */}
// //         <Link
// //           href={backHref}
// //           className="mb-5 inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-4 py-2.5 text-sm font-bold text-[#142B49] shadow-sm transition-all duration-200 hover:border-[#F5C49F] hover:bg-[#FFF3E8] hover:text-[#D96510] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
// //         >
// //           <span className="text-lg leading-none" aria-hidden="true">
// //             ←
// //           </span>
// //           {backLabel}
// //         </Link>

// //         {/* Main Content Card */}
// //         <div className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_8px_30px_rgba(20,43,73,0.06)]">
// //           {/* Top Accent */}
// //           <div className="h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#F99A50] to-[#D96510]" />

// //           {/* Header */}
// //           <div className="relative overflow-hidden border-b border-[#F0E5DC] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] px-5 py-6 sm:px-7 sm:py-7 lg:px-9">
// //             <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border-[28px] border-white/[0.04]" />
// //             <div className="pointer-events-none absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-[#F47B20]/10 blur-3xl" />

// //             <div className="relative flex items-start gap-4">
// //               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-xl text-[#FFB477] shadow-inner sm:h-14 sm:w-14">
// //                 <span aria-hidden="true">▤</span>
// //               </div>

// //               <div className="min-w-0 flex-1">
// //                 <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FFB477] sm:text-xs">
// //                   JUONE CAPTAIN
// //                 </p>

// //                 <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
// //                   {title}
// //                 </h1>

// //                 <p className="mt-2 max-w-3xl text-sm leading-6 text-white/70 sm:text-[15px]">
// //                   {description}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Page Content */}
// //           {children ? (
// //             <div className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
// //               {children}
// //             </div>
// //           ) : null}
// //         </div>

// //         {/* Footer Label */}
// //         <div className="mt-4 flex items-center justify-between px-1">
// //           <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A39A91]">
// //             JUONE CAPTAIN · Profile
// //           </p>
// //           <div className="h-1 w-10 rounded-full bg-[#F47B20]" />
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }




// import type { ReactNode } from "react";
// import Link from "next/link";

// type ProfileSubpageProps = {
//   title: string;
//   description: string;
//   children?: ReactNode;
//   backHref?: string;
//   backLabel?: string;
// };

// export default function ProfileSubpage({
//   title,
//   description,
//   children,
//   backHref = "/profile",
//   backLabel = "Back to Profile",
// }: ProfileSubpageProps) {
//   return (
//     <main className="min-h-screen w-full bg-[#FFFAF6] px-3 py-3 sm:px-5 sm:py-5 lg:px-6 lg:py-5">
//       <section className="mx-auto w-full max-w-[1580px]">
//         {/* Back Button */}
//         <Link
//           href={backHref}
//           className="mb-3 inline-flex min-h-9 items-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-3.5 py-2 text-xs font-bold text-[#142B49] shadow-sm transition-all duration-200 hover:border-[#F5C49F] hover:bg-[#FFF3E8] hover:text-[#D96510] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30 sm:mb-4 sm:min-h-10 sm:px-4 sm:text-sm"
//         >
//           <span className="text-base leading-none" aria-hidden="true">
//             ←
//           </span>
//           {backLabel}
//         </Link>

//         {/* Main Content Card */}
//         <div className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_5px_20px_rgba(20,43,73,0.05)]">
//           {/* Top Accent */}
//           <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F99A50] to-[#D96510]" />

//           {/* Compact Header */}
//           <div className="relative overflow-hidden border-b border-[#F0E5DC] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] px-3 py-2.5 sm:px-5 sm:py-3 lg:px-6 lg:py-3">
//             <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full border-[16px] border-white/[0.04]" />

//             <div className="relative flex items-center gap-2.5 sm:gap-3">
//               <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-sm text-[#FFB477] sm:h-10 sm:w-10 sm:text-base">
//                 <span aria-hidden="true">▤</span>
//               </div>

//               <div className="min-w-0 flex-1">
//                 <p className="mb-0.5 text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFB477] sm:text-[9px]">
//                   JUONE CAPTAIN
//                 </p>

//                 <h1 className="text-sm font-extrabold leading-tight tracking-tight text-white sm:text-lg lg:text-xl">
//                   {title}
//                 </h1>

//                 <p className="mt-0.5 text-[9px] leading-[14px] text-white/70 sm:text-[11px] sm:leading-4">
//                   {description}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Page Content */}
//           {children ? (
//             <div className="px-3 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5">
//               {children}
//             </div>
//           ) : null}
//         </div>

//         {/* Footer Label */}
//         <div className="mt-3 flex items-center justify-between px-1">
//           <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#A39A91]">
//             JUONE CAPTAIN · Profile
//           </p>
//           <div className="h-1 w-8 rounded-full bg-[#F47B20]" />
//         </div>
//       </section>
//     </main>
//   );
// }























"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";

type ProfileSubpageProps = {
  title: string;
  description: string;
  children?: ReactNode;
  backHref?: string;
  backLabel?: string;
};

export default function ProfileSubpage({
  title,
  description,
  children,
  backHref = "/profile",
  backLabel,
}: ProfileSubpageProps) {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen w-full bg-[#FFFAF6] px-3 py-3 sm:px-5 sm:py-5 lg:px-6 lg:py-5">
      <section className="mx-auto w-full max-w-[1580px]">
        {/* Back Button */}
        <Link
          href={backHref}
          className="mb-3 inline-flex min-h-9 items-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-3.5 py-2 text-xs font-bold text-[#142B49] shadow-sm transition-all duration-200 hover:border-[#F5C49F] hover:bg-[#FFF3E8] hover:text-[#D96510] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30 sm:mb-4 sm:min-h-10 sm:px-4 sm:text-sm"
        >
          <span className="text-base leading-none" aria-hidden="true">
            ←
          </span>
          {backLabel || t("profileBackToProfile")}
        </Link>

        {/* Main Content Card */}
        <div className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_5px_20px_rgba(20,43,73,0.05)]">
          {/* Top Accent */}
          <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#F99A50] to-[#D96510]" />

          {/* Compact Header */}
          <div className="relative overflow-hidden border-b border-[#F0E5DC] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] px-3 py-2.5 sm:px-5 sm:py-3 lg:px-6 lg:py-3">
            <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full border-[16px] border-white/[0.04]" />

            <div className="relative flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-sm text-[#FFB477] sm:h-10 sm:w-10 sm:text-base">
                <span aria-hidden="true">▤</span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-0.5 text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFB477] sm:text-[9px]">
                  JUONE CAPTAIN
                </p>

                <h1 className="text-sm font-extrabold leading-tight tracking-tight text-white sm:text-lg lg:text-xl">
                  {title}
                </h1>

                <p className="mt-0.5 text-[9px] leading-[14px] text-white/70 sm:text-[11px] sm:leading-4">
                  {description}
                </p>
              </div>
            </div>
          </div>

          {/* Page Content */}
          {children ? (
            <div className="px-3 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5">
              {children}
            </div>
          ) : null}
        </div>

        {/* Footer Label */}
        <div className="mt-3 flex items-center justify-between px-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#A39A91]">
            JUONE CAPTAIN · {t("profileLabel")}
          </p>
          <div className="h-1 w-8 rounded-full bg-[#F47B20]" />
        </div>
      </section>
    </main>
  );
}
