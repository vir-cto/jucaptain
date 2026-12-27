
// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";

// export default function GatePage() {
//   const router = useRouter();

//   useEffect(
//     () =>
//       onAuthStateChanged(auth, async (user) => {
//         if (!user) return router.replace("/login");

//         const snap = await getDoc(doc(db, "captains", user.uid));

//         if (!snap.exists()) return router.replace("/onboarding/module");

//         const data = snap.data();

//         if (data.verificationStatus !== "ACTIVE")
//           return router.replace("/waiting-approval");

//         if (data.onboardingMode === "RENTALS")
//           return router.replace("/captain/rentals");

//         if (data.onboardingMode === "LOGISTICS")
//           return router.replace("/captain/logistics");

//         if (data.onboardingMode === "PACKERS_MOVERS")
//           return router.replace("/captain/packers");

//         router.replace("/select-service");
//       }),
//     [router]
//   );

//   return (
//     <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FFFAF6] px-4 py-8 sm:px-8">

//       {/* BACKGROUND DECORATION */}
//       <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F47B20]/10 blur-3xl" />
//       <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#142B49]/10 blur-3xl" />

//       {/* MAIN LOADING CONTAINER */}
//       <section className="relative w-full max-w-none overflow-hidden rounded-[28px] border border-[#F0E5DC] bg-white shadow-[0_20px_60px_rgba(20,43,73,0.10)] sm:rounded-[32px]">
//         {/* NAVY BRAND HEADER */}
//         <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-6 py-8 text-white sm:px-10 sm:py-10 lg:px-14 lg:py-12">

//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

//           <div className="flex items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F47B20] text-xl font-black text-white shadow-lg sm:h-14 sm:w-14 sm:text-2xl">
//                 JU
//               </div>

//               <div>
//                 <h1 className="text-base font-black tracking-wide sm:text-lg">
//                   JUONE CAPTAIN
//                 </h1>
//                 <p className="mt-0.5 text-xs font-medium text-blue-100/75">
//                   Captain Service Portal
//                 </p>
//               </div>
//             </div>

//             <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 sm:flex">
//               <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
//               <span className="text-xs font-bold text-white">
//                 SECURE ACCESS
//               </span>
//             </div>
//           </div>

//           <div className="mt-9 max-w-2xl sm:mt-12">
//             <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
//               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//               <span className="text-[10px] font-black tracking-[0.16em] text-orange-100">
//                 YOUR WORKSPACE
//               </span>
//             </div>

//             <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//               Welcome to JUOne Captain
//             </h2>

//             <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base sm:leading-7">
//               Your services, bookings and work opportunities are all
//               connected in one place. We're preparing your workspace.
//             </p>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//         </div>

//         {/* LOADING AREA */}
//         <div className="flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-14 lg:py-16">

//           {/* ANIMATED ICON */}
//           <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
//             <div className="absolute inset-0 animate-ping rounded-[28px] bg-[#F47B20]/10" />

//             <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border border-orange-100 bg-gradient-to-br from-[#FFF1E6] to-[#FFE0C5] text-4xl shadow-sm sm:h-24 sm:w-24 sm:text-5xl">
//               🚀
//             </div>
//           </div>

//           <h3 className="mt-7 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
//             Opening your dashboard...
//           </h3>

//           <p className="mt-2 max-w-md text-sm leading-6 text-[#888078] sm:text-base">
//             Please wait while we verify your account and prepare your
//             workspace.
//           </p>

//           {/* LOADING INDICATOR */}
//           <div className="mt-8 flex items-center gap-2">
//             <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#F47B20]" />
//             <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#F47B20] [animation-delay:150ms]" />
//             <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#F47B20] [animation-delay:300ms]" />
//           </div>

//           {/* PROGRESS MESSAGE */}
//           <div className="mt-8 w-full max-w-md rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 sm:p-5">
//             <div className="flex items-center justify-center gap-3">
//               <div className="h-5 w-5 animate-spin rounded-full border-[2.5px] border-[#F0E5DC] border-t-[#F47B20]" />

//               <span className="text-sm font-bold text-[#142B49]">
//                 Preparing your captain account
//               </span>
//             </div>
//           </div>

//           <p className="mt-8 text-[11px] font-semibold tracking-wide text-[#A49A91]">
//             JUONE CAPTAIN · YOUR SERVICES, ALL IN ONE PLACE
//           </p>
//         </div>
//       </section>
//     </main>
//   );
// }































"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

export default function GatePage() {
  const router = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/login");
        return;
      }

      try {
        const snap = await getDoc(doc(db, "captains", user.uid));

        if (!snap.exists()) {
          router.replace("/onboarding/module");
          return;
        }

        const data = snap.data();

        if (data.verificationStatus !== "ACTIVE") {
          router.replace("/waiting-approval");
          return;
        }

        if (data.onboardingMode === "RENTALS") {
          router.replace("/captain/rentals");
          return;
        }

        if (data.onboardingMode === "LOGISTICS") {
          router.replace("/captain/logistics");
          return;
        }

        if (data.onboardingMode === "PACKERS_MOVERS") {
          router.replace("/captain/packers");
          return;
        }

        router.replace("/select-service");
      } catch (error) {
        console.error("Unable to verify captain account:", error);
      }
    });

    return () => unsubscribe();
  }, [router]);

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FFFAF6] px-4 py-8 sm:px-8">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F47B20]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#142B49]/10 blur-3xl" />

      {/* MAIN LOADING CONTAINER */}
      <section className="relative w-full max-w-none overflow-hidden rounded-[28px] border border-[#F0E5DC] bg-white shadow-[0_20px_60px_rgba(20,43,73,0.10)] sm:rounded-[32px]">
        {/* NAVY BRAND HEADER */}
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-6 py-8 text-white sm:px-10 sm:py-10 lg:px-14 lg:py-12">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F47B20] text-xl font-black text-white shadow-lg sm:h-14 sm:w-14 sm:text-2xl">
                JU
              </div>

              <div>
                <h1 className="text-base font-black tracking-wide sm:text-lg">
                  {t("gateBrandName")}
                </h1>
                <p className="mt-0.5 text-xs font-medium text-blue-100/75">
                  {t("gatePortalName")}
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 sm:flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-bold text-white">
                {t("gateSecureAccess")}
              </span>
            </div>
          </div>

          <div className="mt-9 max-w-2xl sm:mt-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
              <span className="text-[10px] font-black tracking-[0.16em] text-orange-100">
                {t("gateWorkspaceLabel")}
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
              {t("gateWelcomeTitle")}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base sm:leading-7">
              {t("gateWelcomeDescription")}
            </p>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
        </div>

        {/* LOADING AREA */}
        <div className="flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-14 lg:py-16">
          {/* ANIMATED ICON */}
          <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <div className="absolute inset-0 animate-ping rounded-[28px] bg-[#F47B20]/10" />

            <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border border-orange-100 bg-gradient-to-br from-[#FFF1E6] to-[#FFE0C5] text-4xl shadow-sm sm:h-24 sm:w-24 sm:text-5xl">
              🚀
            </div>
          </div>

          <h3 className="mt-7 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
            {t("gateOpeningDashboard")}
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#888078] sm:text-base">
            {t("gateVerificationDescription")}
          </p>

          {/* LOADING INDICATOR */}
          <div className="mt-8 flex items-center gap-2">
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#F47B20]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#F47B20] [animation-delay:150ms]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#F47B20] [animation-delay:300ms]" />
          </div>

          {/* PROGRESS MESSAGE */}
          <div className="mt-8 w-full max-w-md rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 sm:p-5">
            <div className="flex items-center justify-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-[2.5px] border-[#F0E5DC] border-t-[#F47B20]" />

              <span className="text-sm font-bold text-[#142B49]">
                {t("gatePreparingAccount")}
              </span>
            </div>
          </div>

          <p className="mt-8 text-[11px] font-semibold tracking-wide text-[#A49A91]">
            {t("gateFooter")}
          </p>
        </div>
      </section>
    </main>
  );
}
