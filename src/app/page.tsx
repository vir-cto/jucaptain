// // src/app/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";

// export default function SplashPage() {
//   const router = useRouter();
//   const [showSplash, setShowSplash] = useState(true);

//   useEffect(() => {
//     // Standard splash duration (2.2 seconds)
//     const t = setTimeout(() => setShowSplash(false), 2200);
//     return () => clearTimeout(t);
//   }, []);

//   useEffect(() => {
//     if (showSplash) return;

//     // Check if Captain has completed initial language selection
//     const isLanguageSelected =
//       typeof window !== "undefined" &&
//       localStorage.getItem("ju_language_selected") === "true";

//     // 1. First-time launch / unselected language MUST navigate to /language
//     if (!isLanguageSelected) {
//       router.replace("/language");
//       return;
//     }

//     // 2. If language selected, check authentication state
//     const unsub = onAuthStateChanged(auth, async (user) => {
//       try {
//         if (!user) {
//           router.replace("/login");
//           return;
//         }

//         // Captain is logged in → check verification & dashboard status
//         const captainId = user.uid;
//         const snap = await getDoc(doc(db, "captains", captainId));

//         if (!snap.exists()) {
//           router.replace("/onboarding/module");
//           return;
//         }

//         const data = snap.data();
//         const status = data?.verificationStatus;
//         if (status === "ACTIVE" && data?.onboardingMode === "RENTALS") {
//           router.replace("/captain/rentals");
//           return;
//         }
//         if (status === "ACTIVE" && data?.onboardingMode === "LOGISTICS") {
//           router.replace("/captain/logistics");
//           return;
//         }
//         if (status === "ACTIVE" && data?.onboardingMode === "PACKERS_MOVERS") {
//           router.replace("/captain/packers");
//           return;
//         }

//         const primary = data?.primaryService || "JURIDE";
//         const serviceKey =
//           primary === "JUPACKERS"
//             ? "packers"
//             : primary === "JURENTALS"
//             ? "rentals"
//             : primary === "JULOGISTICS"
//             ? "logistics"
//             : "ride";

//         if (status === "ACTIVE") {
//           const workingService =
//             typeof window !== "undefined"
//               ? localStorage.getItem("ju_working_service")
//               : null;
//           if (workingService) {
//             const serviceKey =
//               workingService === "JUPACKERS"
//                 ? "packers"
//                 : workingService === "JURENTALS"
//                 ? "rentals"
//                 : workingService === "JULOGISTICS"
//                 ? "logistics"
//                 : "ride";
//             router.replace(`/captain/${serviceKey}`);
//           } else {
//             router.replace("/select-service");
//           }
//         } else {
//           router.replace("/waiting-approval");
//         }
//       } catch (err) {
//         console.error(err);
//         router.replace("/login");
//       }
//     });

//     return () => unsub();
//   }, [showSplash, router]);

//   return (
//     <div className="flex h-screen w-full flex-col items-center justify-center bg-linear-to-b from-slate-950 via-slate-900 to-blue-950 px-6 text-center select-none">
//       {/* Official App Logo */}
//       <div className="mb-6 overflow-hidden rounded-3xl shadow-2xl ring-2 ring-white/10 animate-in zoom-in-95 duration-500">
//         <img
//           src="/logo.png"
//           alt="JUOne Captain Logo"
//           className="h-32 w-32 object-cover"
//         />
//       </div>

//       {/* Brand Name & Tagline */}
//       <h1 className="text-3xl font-black text-white tracking-tight">
//         JUOne Captain
//       </h1>
//       <p className="mt-2 text-sm font-semibold text-blue-200">
//         One Partner App. Many Services.
//       </p>

//       {/* Subtle loader */}
//       <div className="mt-10 flex items-center gap-1.5">
//         <div className="h-2 w-2 rounded-full bg-orange-500 animate-bounce" />
//         <div className="h-2 w-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]" />
//         <div className="h-2 w-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
//       </div>
//     </div>
//   );
// }


































"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

export default function SplashPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showSplash) return;

    const isLanguageSelected =
      typeof window !== "undefined" &&
      localStorage.getItem("ju_language_selected") === "true";

    if (!isLanguageSelected) {
      router.replace("/language");
      return;
    }

    const unsub = onAuthStateChanged(auth, async (user) => {
      try {
        if (!user) {
          router.replace("/login");
          return;
        }

        const captainId = user.uid;
        const snap = await getDoc(doc(db, "captains", captainId));

        if (!snap.exists()) {
          router.replace("/onboarding/module");
          return;
        }

        const data = snap.data();
        const status = data?.verificationStatus;

        if (status === "ACTIVE" && data?.onboardingMode === "RENTALS") {
          router.replace("/captain/rentals");
          return;
        }

        if (status === "ACTIVE" && data?.onboardingMode === "LOGISTICS") {
          router.replace("/captain/logistics");
          return;
        }

        if (status === "ACTIVE" && data?.onboardingMode === "PACKERS_MOVERS") {
          router.replace("/captain/packers");
          return;
        }

        if (status === "ACTIVE") {
          const workingService =
            typeof window !== "undefined"
              ? localStorage.getItem("ju_working_service")
              : null;

          if (workingService) {
            const serviceKey =
              workingService === "JUPACKERS"
                ? "packers"
                : workingService === "JURENTALS"
                  ? "rentals"
                  : workingService === "JULOGISTICS"
                    ? "logistics"
                    : "ride";

            router.replace(`/captain/${serviceKey}`);
          } else {
            router.replace("/select-service");
          }
        } else {
          router.replace("/waiting-approval");
        }
      } catch (err) {
        console.error(err);
        router.replace("/login");
      }
    });

    return () => unsub();
  }, [showSplash, router]);

  return (
    <div className="flex h-screen w-full select-none flex-col items-center justify-center bg-linear-to-b from-slate-950 via-slate-900 to-blue-950 px-6 text-center">
      {/* Official App Logo */}
      <div className="mb-6 overflow-hidden rounded-3xl shadow-2xl ring-2 ring-white/10 animate-in zoom-in-95 duration-500">
        <img
          src="/logo.png"
          alt="JUOne Captain Logo"
          className="h-32 w-32 object-cover"
        />
      </div>

      {/* Brand Name & Tagline */}
      <h1 className="text-3xl font-black tracking-tight text-white">
        JUOne Captain
      </h1>

      <p className="mt-2 text-sm font-semibold text-blue-200">
        {t("splashTagline")}
      </p>

      {/* Subtle loader */}
      <div className="mt-10 flex items-center gap-1.5">
        <div className="h-2 w-2 animate-bounce rounded-full bg-orange-500" />
        <div className="h-2 w-2 animate-bounce rounded-full bg-blue-400 [animation-delay:0.2s]" />
        <div className="h-2 w-2 animate-bounce rounded-full bg-white [animation-delay:0.4s]" />
      </div>
    </div>
  );
}