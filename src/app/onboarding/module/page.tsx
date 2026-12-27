
// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "@/lib/firebase";

// const MODULES = [
//   {
//     id: "VEHICLE",
//     title: "Captain",
//     subtitle: "Ride & Delivery Services",
//     text: "Bike, auto, or cab. Ride, food, and small parcel services.",
//     icon: "🚗",
//   },
//   {
//     id: "RENTALS",
//     title: "Rentals",
//     subtitle: "Vehicle Rental Business",
//     text: "Your bikes and cars, with a driver or without.",
//     icon: "🚙",
//   },
//   {
//     id: "LOGISTICS",
//     title: "Logistics",
//     subtitle: "Transport & Truck Services",
//     text: "Manage your trucks and transport services.",
//     icon: "🚚",
//   },
//   {
//     id: "PACKERS",
//     title: "Packers and Movers",
//     subtitle: "Moving & Relocation Services",
//     text: "Offer moving, packing and relocation services.",
//     icon: "📦",
//   },
// ];

// export default function ModulePage() {
//   const router = useRouter();
//   const [selectedModule, setSelectedModule] = useState("");

//   useEffect(() => {
//     return onAuthStateChanged(auth, (user) => {
//       if (!user) router.replace("/login");
//     });
//   }, [router]);

//   const handleContinue = () => {
//     if (!selectedModule) return;

//     if (selectedModule === "VEHICLE") {
//       router.push("/register/captain");
//     } else {
//       router.push(`/onboarding/company?module=${selectedModule}`);
//     }
//   };

//   return (
//     <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07152F] px-4 py-7 text-[#101D32] sm:px-6">

//       {/* Background glow */}
//       <div className="pointer-events-none absolute -left-24 -top-28 h-[430px] w-[430px] rounded-full bg-[#F47B20]/35 blur-[110px]" />

//       <div className="pointer-events-none absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[110px]" />

//       {/* Orange curved bottom */}
//       <div
//         className="pointer-events-none absolute -bottom-24 left-[-10%] h-[190px] w-[120%] rounded-[50%] bg-gradient-to-r from-[#F47B20] via-[#FF963B] to-[#F47B20]"
//         style={{ transform: "rotate(-2deg)" }}
//       />

//       {/* Registration card */}
//       <section className="relative z-10 my-auto w-full max-w-[490px] rounded-[24px] border border-white/60 bg-white px-5 py-6 shadow-[0_25px_80px_rgba(0,0,0,0.28)] sm:px-6 sm:py-7">

//         {/* Brand */}
//         <header className="mb-6 flex flex-col items-center text-center">
//           <img
//             src="/logo.png"
//             alt="JUOne Captain"
//             className="h-[70px] w-[70px] rounded-2xl object-contain shadow-[0_8px_25px_rgba(0,0,0,0.12)]"
//           />

//           <h2 className="mt-2 text-sm font-extrabold text-[#101D32]">
//             JUOne Captain
//           </h2>

//           <p className="mt-1 text-[11px] font-medium text-[#818B9A]">
//             Partner Portal
//           </p>
//         </header>

//         {/* Progress */}
//         <div className="mb-5">
//           <div className="mb-2 flex items-center justify-between">
//             <span className="rounded-full border border-orange-200 bg-[#FFF3E8] px-3 py-1.5 text-[10px] font-extrabold tracking-wide text-[#D96510]">
//               STEP 1 OF 6
//             </span>
//           </div>

//           <div className="h-[4px] w-full overflow-hidden rounded-full bg-[#EDF1F5]">
//             <div className="h-full w-1/6 rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFAA61]" />
//           </div>
//         </div>

//         {/* Heading */}
//         <div className="mb-5">
//           <h1 className="text-[23px] font-black tracking-tight text-[#101D32] sm:text-[25px]">
//             Choose one module
//           </h1>

//           <p className="mt-1.5 text-xs leading-[19px] text-[#788496]">
//             This application is for a single business type. A second module
//             needs its own application and JuERP approval.
//           </p>
//         </div>

//         {/* Module selection */}
//         <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
//           {MODULES.map((item) => {
//             const isSelected = selectedModule === item.id;

//             return (
//               <button
//                 key={item.id}
//                 type="button"
//                 onClick={() => setSelectedModule(item.id)}
//                 aria-pressed={isSelected}
//                 className={`group flex min-h-[78px] items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-200 ${
//                   isSelected
//                     ? "border-[#F47B20] bg-[#FFF6EE] shadow-[0_3px_12px_rgba(244,123,32,0.12)]"
//                     : "border-[#E8ECF0] bg-white hover:border-orange-200 hover:bg-[#FFFCF9]"
//                 }`}
//               >
//                 <span
//                   className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${
//                     isSelected
//                       ? "bg-[#FFE5CF]"
//                       : "bg-[#FFF3E8] group-hover:bg-[#FFEAD8]"
//                   }`}
//                 >
//                   {item.icon}
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block text-xs font-extrabold text-[#101D32]">
//                     {item.title}
//                   </span>

//                   <span className="mt-1 block text-[10px] font-semibold text-[#D96510]">
//                     {item.subtitle}
//                   </span>

//                   <span className="mt-1 block text-[10px] leading-[15px] text-[#7D8998]">
//                     {item.text}
//                   </span>
//                 </span>

//                 <span
//                   className={`flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
//                     isSelected
//                       ? "border-[#F47B20] bg-[#F47B20] text-white"
//                       : "border-[#D9E0E7] text-transparent"
//                   }`}
//                 >
//                   ✓
//                 </span>
//               </button>
//             );
//           })}
//         </div>

//         {/* Continue */}
//         <button
//           type="button"
//           onClick={handleContinue}
//           disabled={!selectedModule}
//           className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#F47B20] to-[#F99A5C] px-5 py-3 text-xs font-extrabold text-white shadow-[0_7px_18px_rgba(244,123,32,0.22)] transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
//         >
//           Continue
//           <span className="ml-2 text-base">→</span>
//         </button>

//       </section>
//     </main>
//   );
// }
















"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ModulePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState("");

  const MODULES = [
    {
      id: "VEHICLE",
      title: t("moduleCaptain"),
      subtitle: t("moduleCaptainSubtitle"),
      text: t("moduleCaptainDescription"),
      icon: "🚗",
    },
    {
      id: "RENTALS",
      title: t("moduleRentals"),
      subtitle: t("moduleRentalsSubtitle"),
      text: t("moduleRentalsDescription"),
      icon: "🚙",
    },
    {
      id: "LOGISTICS",
      title: t("moduleLogistics"),
      subtitle: t("moduleLogisticsSubtitle"),
      text: t("moduleLogisticsDescription"),
      icon: "🚚",
    },
    {
      id: "PACKERS",
      title: t("modulePackers"),
      subtitle: t("modulePackersSubtitle"),
      text: t("modulePackersDescription"),
      icon: "📦",
    },
  ];

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      if (!user) router.replace("/login");
    });
  }, [router]);

  const handleContinue = () => {
    if (!selectedModule) return;

    if (selectedModule === "VEHICLE") {
      router.push("/register/captain");
    } else {
      router.push(`/onboarding/company?module=${selectedModule}`);
    }
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07152F] px-4 py-7 text-[#101D32] sm:px-6">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-24 -top-28 h-[430px] w-[430px] rounded-full bg-[#F47B20]/35 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[110px]" />

      {/* Orange curved bottom */}
      <div
        className="pointer-events-none absolute -bottom-24 left-[-10%] h-[190px] w-[120%] rounded-[50%] bg-gradient-to-r from-[#F47B20] via-[#FF963B] to-[#F47B20]"
        style={{ transform: "rotate(-2deg)" }}
      />

      {/* Registration card */}
      <section className="relative z-10 my-auto w-full max-w-[490px] rounded-[24px] border border-white/60 bg-white px-5 py-6 shadow-[0_25px_80px_rgba(0,0,0,0.28)] sm:px-6 sm:py-7">
        {/* Brand */}
        <header className="mb-6 flex flex-col items-center text-center">
          <img
            src="/logo.png"
            alt={t("moduleLogoAlt")}
            className="h-[70px] w-[70px] rounded-2xl object-contain shadow-[0_8px_25px_rgba(0,0,0,0.12)]"
          />

          <h2 className="mt-2 text-sm font-extrabold text-[#101D32]">
            JUOne Captain
          </h2>

          <p className="mt-1 text-[11px] font-medium text-[#818B9A]">
            {t("modulePartnerPortal")}
          </p>
        </header>

        {/* Progress */}
        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full border border-orange-200 bg-[#FFF3E8] px-3 py-1.5 text-[10px] font-extrabold tracking-wide text-[#D96510]">
              {t("moduleStep")} 1 {t("moduleOf")} 6
            </span>
          </div>

          <div className="h-[4px] w-full overflow-hidden rounded-full bg-[#EDF1F5]">
            <div className="h-full w-1/6 rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFAA61]" />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-5">
          <h1 className="text-[23px] font-black tracking-tight text-[#101D32] sm:text-[25px]">
            {t("moduleChooseTitle")}
          </h1>

          <p className="mt-1.5 text-xs leading-[19px] text-[#788496]">
            {t("moduleChooseDescription")}
          </p>
        </div>

        {/* Module selection */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {MODULES.map((item) => {
            const isSelected = selectedModule === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedModule(item.id)}
                aria-pressed={isSelected}
                className={`group flex min-h-[78px] items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-[#F47B20] bg-[#FFF6EE] shadow-[0_3px_12px_rgba(244,123,32,0.12)]"
                    : "border-[#E8ECF0] bg-white hover:border-orange-200 hover:bg-[#FFFCF9]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${
                    isSelected
                      ? "bg-[#FFE5CF]"
                      : "bg-[#FFF3E8] group-hover:bg-[#FFEAD8]"
                  }`}
                >
                  {item.icon}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-extrabold text-[#101D32]">
                    {item.title}
                  </span>

                  <span className="mt-1 block text-[10px] font-semibold text-[#D96510]">
                    {item.subtitle}
                  </span>

                  <span className="mt-1 block text-[10px] leading-[15px] text-[#7D8998]">
                    {item.text}
                  </span>
                </span>

                <span
                  className={`flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
                    isSelected
                      ? "border-[#F47B20] bg-[#F47B20] text-white"
                      : "border-[#D9E0E7] text-transparent"
                  }`}
                >
                  ✓
                </span>
              </button>
            );
          })}
        </div>

        {/* Continue */}
        <button
          type="button"
          onClick={handleContinue}
          disabled={!selectedModule}
          className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#F47B20] to-[#F99A5C] px-5 py-3 text-xs font-extrabold text-white shadow-[0_7px_18px_rgba(244,123,32,0.22)] transition-all hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {t("moduleContinue")}
          <span className="ml-2 text-base">→</span>
        </button>
      </section>
    </main>
  );
}
