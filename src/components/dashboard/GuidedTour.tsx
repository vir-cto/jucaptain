// "use client";

// import React, { useState, useEffect } from "react";
// import { useLanguage } from "@/i18n/LanguageContext";

// interface GuidedTourProps {
//   forceShow?: boolean;
//   onClose?: () => void;
// }

// export function GuidedTour({ forceShow, onClose }: GuidedTourProps) {
//   const { t } = useLanguage();
//   const [stepIndex, setStepIndex] = useState(0);
//   const [visible, setVisible] = useState(false);

//   const steps = [
//     {
//       title: t("tourWelcome"),
//       desc: t("tourWelcomeDesc"),
//       icon: "👋",
//       highlightId: "none",
//     },
//     {
//       title: t("tourDuty"),
//       desc: t("tourDutyDesc"),
//       icon: "⚡",
//       highlightId: "duty-toggle",
//     },
//     {
//       title: t("tourMap"),
//       desc: t("tourMapDesc"),
//       icon: "🗺️",
//       highlightId: "live-map",
//     },
//     {
//       title: t("tourEarnings"),
//       desc: t("tourEarningsDesc"),
//       icon: "💰",
//       highlightId: "earnings-card",
//     },
//   ];

//   useEffect(() => {
//     if (forceShow) {
//       setVisible(true);
//       return;
//     }

//     if (typeof window !== "undefined") {
//       const done =
//         localStorage.getItem("ju_guided_tour_completed") === "true";

//       if (!done) {
//         setVisible(true);
//       }
//     }
//   }, [forceShow]);

//   const handleFinish = () => {
//     setVisible(false);

//     if (typeof window !== "undefined") {
//       localStorage.setItem("ju_guided_tour_completed", "true");
//     }

//     if (onClose) onClose();
//   };

//   const handleNext = () => {
//     if (stepIndex < steps.length - 1) {
//       setStepIndex((i) => i + 1);
//     } else {
//       handleFinish();
//     }
//   };

//   const handlePrev = () => {
//     if (stepIndex > 0) {
//       setStepIndex((i) => i - 1);
//     }
//   };

//   if (!visible) return null;

//   const current = steps[stepIndex];

//   return (
//     <div
//       className="
//         fixed inset-0 z-[100]
//         flex items-center justify-center
//         bg-[#07152D]/75
//         p-3 sm:p-5
//         backdrop-blur-md
//         animate-in fade-in duration-300
//       "
//     >
//       <div
//         className="
//           relative w-full max-w-md
//           overflow-hidden rounded-3xl
//           border border-[#F0E5DC]
//           bg-white
//           shadow-[0_25px_80px_rgba(7,21,45,0.3)]
//           animate-in zoom-in-95 duration-300
//         "
//       >
//         {/* Decorative Header */}
//         <div className="
//           relative overflow-hidden
//           bg-[#142B49]
//           px-5 pb-5 pt-5
//           sm:px-6
//         ">
//           <div className="
//             absolute -right-10 -top-12
//             h-36 w-36 rounded-full
//             bg-white/5
//           " />
//           <div className="
//             absolute -bottom-16 right-20
//             h-32 w-32 rounded-full
//             bg-[#F47B20]/10
//           " />

//           <div className="relative flex items-center justify-between gap-3">
//             <div>
//               <p className="
//                 text-[10px] font-extrabold
//                 uppercase tracking-[0.2em]
//                 text-[#F7A15F]
//               ">
//                 JU CAPTAIN
//               </p>

//               <h2 className="mt-1 text-lg font-extrabold text-white">
//                 Quick Start Guide
//               </h2>
//             </div>

//             <div className="
//               flex h-10 w-10 items-center justify-center
//               rounded-xl border border-white/10
//               bg-white/10 text-xl
//             ">
//               ✨
//             </div>
//           </div>

//           {/* Progress Indicator */}
//           <div className="relative mt-5 flex items-center justify-between">
//             <div className="flex flex-1 items-center gap-1.5">
//               {steps.map((_, idx) => (
//                 <div
//                   key={idx}
//                   className={`
//                     h-1.5 rounded-full
//                     transition-all duration-300
//                     ${
//                       idx <= stepIndex
//                         ? "flex-[2] bg-[#F47B20]"
//                         : "flex-1 bg-white/20"
//                     }
//                   `}
//                 />
//               ))}
//             </div>

//             <span className="
//               ml-4 shrink-0 text-xs
//               font-bold tabular-nums text-white/75
//             ">
//               {stepIndex + 1} / {steps.length}
//             </span>
//           </div>
//         </div>

//         {/* Skip Button */}
//         <div className="flex justify-end px-5 pt-4 sm:px-6">
//           <button
//             type="button"
//             onClick={handleFinish}
//             className="
//               rounded-lg px-3 py-1.5
//               text-[11px] font-extrabold
//               uppercase tracking-wider
//               text-gray-400
//               transition-colors
//               hover:bg-orange-50 hover:text-[#D96510]
//               active:scale-95
//             "
//           >
//             {t("tourSkip")}
//           </button>
//         </div>

//         {/* Tour Content */}
//         <div className="px-5 pb-5 pt-2 text-center sm:px-8 sm:pb-7">
//           {/* Icon */}
//           <div className="
//             relative mx-auto mb-6
//             flex h-24 w-24 items-center justify-center
//             rounded-[28px]
//             border border-orange-100
//             bg-[#FFFAF6]
//             shadow-sm
//           ">
//             <div className="
//               absolute inset-2 rounded-[22px]
//               border border-dashed border-orange-200/70
//             " />

//             <span className="relative text-5xl">
//               {current.icon}
//             </span>
//           </div>

//           {/* Step Details */}
//           <div key={stepIndex} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
//             <h3 className="
//               text-xl font-extrabold
//               tracking-tight text-[#142B49]
//               sm:text-2xl
//             ">
//               {current.title}
//             </h3>

//             <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-[#F47B20]" />

//             <p className="
//               mx-auto mt-4 max-w-sm
//               text-sm font-medium
//               leading-7 text-gray-600
//             ">
//               {current.desc}
//             </p>
//           </div>

//           {/* Navigation Buttons */}
//           <div className="mt-8 flex items-center gap-3">
//             {stepIndex > 0 && (
//               <button
//                 type="button"
//                 onClick={handlePrev}
//                 className="
//                   flex-1 rounded-xl
//                   border border-[#E8E2DC]
//                   bg-white px-4 py-3.5
//                   text-sm font-bold text-[#142B49]
//                   transition-all duration-200
//                   hover:border-orange-200
//                   hover:bg-[#FFFAF6]
//                   active:scale-[0.97]
//                 "
//               >
//                 <span className="mr-1.5">←</span>
//                 {t("tourPrev")}
//               </button>
//             )}

//             <button
//               type="button"
//               onClick={handleNext}
//               className="
//                 flex-1 inline-flex items-center
//                 justify-center gap-2
//                 rounded-xl bg-[#F47B20]
//                 px-4 py-3.5
//                 text-sm font-extrabold text-white
//                 shadow-md shadow-orange-200/60
//                 transition-all duration-200
//                 hover:bg-[#D96510]
//                 hover:shadow-lg hover:shadow-orange-200/70
//                 active:scale-[0.97]
//               "
//             >
//               {stepIndex === steps.length - 1
//                 ? t("tourFinish")
//                 : t("tourNext")}

//               {stepIndex === steps.length - 1 ? (
//                 <span>✓</span>
//               ) : (
//                 <span>→</span>
//               )}
//             </button>
//           </div>

//           {/* Bottom Step Indicators */}
//           <div className="mt-6 flex items-center justify-center gap-2">
//             {steps.map((_, idx) => (
//               <span
//                 key={idx}
//                 className={`
//                   rounded-full transition-all duration-300
//                   ${
//                     idx === stepIndex
//                       ? "h-2 w-6 bg-[#F47B20]"
//                       : "h-2 w-2 bg-orange-100"
//                   }
//                 `}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




















"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

interface GuidedTourProps {
  forceShow?: boolean;
  onClose?: () => void;
}

export function GuidedTour({ forceShow, onClose }: GuidedTourProps) {
  const { t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  const steps = [
    {
      title: t("tourWelcome"),
      desc: t("tourWelcomeDesc"),
      icon: "👋",
      highlightId: "none",
    },
    {
      title: t("tourDuty"),
      desc: t("tourDutyDesc"),
      icon: "⚡",
      highlightId: "duty-toggle",
    },
    {
      title: t("tourMap"),
      desc: t("tourMapDesc"),
      icon: "🗺️",
      highlightId: "live-map",
    },
    {
      title: t("tourEarnings"),
      desc: t("tourEarningsDesc"),
      icon: "💰",
      highlightId: "earnings-card",
    },
  ];

  useEffect(() => {
    if (forceShow) {
      setVisible(true);
      return;
    }

    if (typeof window !== "undefined") {
      const done =
        localStorage.getItem("ju_guided_tour_completed") === "true";

      if (!done) {
        setVisible(true);
      }
    }
  }, [forceShow]);

  const handleFinish = () => {
    setVisible(false);

    if (typeof window !== "undefined") {
      localStorage.setItem("ju_guided_tour_completed", "true");
    }

    if (onClose) onClose();
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  if (!visible) return null;

  const current = steps[stepIndex];

  return (
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-[#07152D]/75
        p-3 sm:p-5
        backdrop-blur-md
        animate-in fade-in duration-300
      "
    >
      <div
        className="
          relative w-full max-w-md
          overflow-hidden rounded-3xl
          border border-[#F0E5DC]
          bg-white
          shadow-[0_25px_80px_rgba(7,21,45,0.3)]
          animate-in zoom-in-95 duration-300
        "
      >
        {/* Decorative Header */}
        <div
          className="
            relative overflow-hidden
            bg-[#142B49]
            px-5 pb-5 pt-5
            sm:px-6
          "
        >
          <div
            className="
              absolute -right-10 -top-12
              h-36 w-36 rounded-full
              bg-white/5
            "
          />

          <div
            className="
              absolute -bottom-16 right-20
              h-32 w-32 rounded-full
              bg-[#F47B20]/10
            "
          />

          <div className="relative flex items-center justify-between gap-3">
            <div>
              <p
                className="
                  text-[10px] font-extrabold
                  uppercase tracking-[0.2em]
                  text-[#F7A15F]
                "
              >
                JU CAPTAIN
              </p>

              <h2 className="mt-1 text-lg font-extrabold text-white">
                {t("tourQuickStartGuide")}
              </h2>
            </div>

            <div
              className="
                flex h-10 w-10 items-center justify-center
                rounded-xl border border-white/10
                bg-white/10 text-xl
              "
            >
              ✨
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="relative mt-5 flex items-center justify-between">
            <div className="flex flex-1 items-center gap-1.5">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`
                    h-1.5 rounded-full
                    transition-all duration-300
                    ${
                      idx <= stepIndex
                        ? "flex-[2] bg-[#F47B20]"
                        : "flex-1 bg-white/20"
                    }
                  `}
                />
              ))}
            </div>

            <span
              className="
                ml-4 shrink-0 text-xs
                font-bold tabular-nums text-white/75
              "
            >
              {stepIndex + 1} / {steps.length}
            </span>
          </div>
        </div>

        {/* Skip Button */}
        <div className="flex justify-end px-5 pt-4 sm:px-6">
          <button
            type="button"
            onClick={handleFinish}
            className="
              rounded-lg px-3 py-1.5
              text-[11px] font-extrabold
              uppercase tracking-wider
              text-gray-400
              transition-colors
              hover:bg-orange-50 hover:text-[#D96510]
              active:scale-95
            "
          >
            {t("tourSkip")}
          </button>
        </div>

        {/* Tour Content */}
        <div className="px-5 pb-5 pt-2 text-center sm:px-8 sm:pb-7">
          {/* Icon */}
          <div
            className="
              relative mx-auto mb-6
              flex h-24 w-24 items-center justify-center
              rounded-[28px]
              border border-orange-100
              bg-[#FFFAF6]
              shadow-sm
            "
          >
            <div
              className="
                absolute inset-2 rounded-[22px]
                border border-dashed border-orange-200/70
              "
            />

            <span className="relative text-5xl">
              {current.icon}
            </span>
          </div>

          {/* Step Details */}
          <div
            key={stepIndex}
            className="animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            <h3
              className="
                text-xl font-extrabold
                tracking-tight text-[#142B49]
                sm:text-2xl
              "
            >
              {current.title}
            </h3>

            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-[#F47B20]" />

            <p
              className="
                mx-auto mt-4 max-w-sm
                text-sm font-medium
                leading-7 text-gray-600
              "
            >
              {current.desc}
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center gap-3">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                className="
                  flex-1 rounded-xl
                  border border-[#E8E2DC]
                  bg-white px-4 py-3.5
                  text-sm font-bold text-[#142B49]
                  transition-all duration-200
                  hover:border-orange-200
                  hover:bg-[#FFFAF6]
                  active:scale-[0.97]
                "
              >
                <span className="mr-1.5">←</span>
                {t("tourPrev")}
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="
                flex-1 inline-flex items-center
                justify-center gap-2
                rounded-xl bg-[#F47B20]
                px-4 py-3.5
                text-sm font-extrabold text-white
                shadow-md shadow-orange-200/60
                transition-all duration-200
                hover:bg-[#D96510]
                hover:shadow-lg hover:shadow-orange-200/70
                active:scale-[0.97]
              "
            >
              {stepIndex === steps.length - 1
                ? t("tourFinish")
                : t("tourNext")}

              {stepIndex === steps.length - 1 ? (
                <span>✓</span>
              ) : (
                <span>→</span>
              )}
            </button>
          </div>

          {/* Bottom Step Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {steps.map((_, idx) => (
              <span
                key={idx}
                className={`
                  rounded-full transition-all duration-300
                  ${
                    idx === stepIndex
                      ? "h-2 w-6 bg-[#F47B20]"
                      : "h-2 w-2 bg-orange-100"
                  }
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}