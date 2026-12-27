
// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";

// import FloatingIncomingOrderCard from "@/components/captain/FloatingIncomingOrderCard";
// import BottomNav from "@/components/common/BottomNav";

// import { TERMINAL, useActiveTrip } from "@/hooks/useActiveTrip";
// import { activePathFor } from "@/lib/service-vehicle-map";
// import { useActiveTripStore } from "@/store/activeTripStore";

// export default function IncomingOrdersPage() {
//   const router = useRouter();

//   const { order, loading } = useActiveTrip();

//   const soundOn = useActiveTripStore((s) => s.requestSoundEnabled);
//   const setSound = useActiveTripStore((s) => s.setRequestSound);

//   // A live trip always takes priority over new offers.
//   useEffect(() => {
//     if (!loading && order && !TERMINAL.includes(order.status)) {
//       router.replace(activePathFor(order.service, order.rental?.mode));
//     }
//   }, [loading, order, router]);

//   return (
//     <div className="min-h-screen w-full overflow-x-hidden bg-[#FFFAF6] pb-28 text-[#292524]">

//       <main className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 pt-5 sm:space-y-7 sm:px-5 sm:pt-6 lg:px-6 lg:pt-7">

//         {/* PAGE HERO */}
//         <section className="relative isolate w-full overflow-hidden rounded-3xl border border-[#243F5E] bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] p-5 shadow-[0_8px_28px_rgba(20,43,73,0.12)] sm:p-7 lg:p-9">

//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/15 blur-3xl" />

//           <div className="pointer-events-none absolute -bottom-24 right-1/3 -z-10 h-52 w-52 rounded-full bg-[#F47B20]/10 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

//             {/* TITLE */}
//             <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#FDBA74] shadow-lg sm:h-[68px] sm:w-[68px]">
//                 <svg
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.8"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   className="h-8 w-8 sm:h-9 sm:w-9"
//                   aria-hidden="true"
//                 >
//                   <rect x="5" y="4" width="14" height="17" rx="2" />
//                   <path d="M9 4V2h6v2" />
//                   <path d="M9 10h6M9 14h6M9 18h4" />
//                 </svg>
//               </div>

//               <div className="min-w-0">
//                 <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold tracking-wider text-white sm:text-xs">
//                   <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                   JU CAPTAIN
//                 </span>

//                 <h1 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//                   Incoming Orders
//                 </h1>

//                 <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base sm:leading-7">
//                   Find new booking requests, review their details and manage
//                   your incoming work.
//                 </p>
//               </div>
//             </div>

//             {/* SOUND SETTINGS */}
//             <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:min-w-[290px] sm:max-w-[340px] sm:p-5 lg:w-auto">

//               <div className="flex min-w-0 items-center gap-3">
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47B20]/20 text-[#FDBA74]">
//                   <svg
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.8"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="h-6 w-6"
//                     aria-hidden="true"
//                   >
//                     <path d="M11 5 6 9H3v6h3l5 4V5Z" />
//                     {soundOn && (
//                       <>
//                         <path d="M15.5 8.5a5 5 0 0 1 0 7" />
//                         <path d="M18.5 5.5a9 9 0 0 1 0 13" />
//                       </>
//                     )}
//                   </svg>
//                 </div>

//                 <div className="min-w-0">
//                   <p className="text-sm font-extrabold text-white sm:text-base">
//                     Order Sound
//                   </p>
//                   <p className="mt-1 text-xs font-medium text-blue-100">
//                     {soundOn
//                       ? "Sound notifications on"
//                       : "Sound notifications off"}
//                   </p>
//                 </div>
//               </div>

//               <label className="relative inline-flex shrink-0 cursor-pointer items-center">
//                 <input
//                   type="checkbox"
//                   checked={soundOn}
//                   onChange={(e) => setSound(e.target.checked)}
//                   className="peer sr-only"
//                   aria-label="Enable order sound notifications"
//                 />

//                 <span className="h-7 w-12 rounded-full bg-white/30 transition-colors peer-checked:bg-[#F47B20] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white" />

//                 <span className="absolute left-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
//               </label>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-32 rounded-r-full bg-[#F47B20] sm:w-44" />
//         </section>

//         {/* AVAILABLE REQUESTS */}
//         <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-[0_5px_22px_rgba(41,37,36,0.045)]">

//           <div className="flex flex-col justify-between gap-4 border-b border-[#F0E5DC] p-5 sm:flex-row sm:items-center sm:p-6 lg:p-7">

//             <div>
//               <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#D96510]">
//                 YOUR BOOKINGS
//               </p>

//               <h2 className="mt-1 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
//                 Available Requests
//               </h2>

//               <p className="mt-2 text-sm leading-6 text-[#78716C]">
//                 New customer booking requests will appear here automatically.
//               </p>
//             </div>

//             <div className="flex w-fit items-center gap-2.5 rounded-full border border-[#F5DCC7] bg-[#FFF5EC] px-4 py-2.5">
//               <span className="relative flex h-2.5 w-2.5">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F47B20] opacity-50" />
//                 <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//               </span>

//               <span className="text-xs font-extrabold text-[#C66A19]">
//                 Live Requests
//               </span>
//             </div>
//           </div>

//           {/* Incoming Orders Component */}
//           <div className="w-full p-3 sm:p-5 lg:p-6">
//             <FloatingIncomingOrderCard inline />
//           </div>
//         </section>

//         {/* HELPFUL INFORMATION */}
//         <section className="flex w-full items-start gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6">

//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E2] text-[#D96510]">
//             <svg
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.8"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               className="h-6 w-6"
//               aria-hidden="true"
//             >
//               <circle cx="12" cy="12" r="9" />
//               <path d="M12 11v5M12 8h.01" />
//             </svg>
//           </div>

//           <div className="min-w-0">
//             <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
//               Stay ready for new requests
//             </h3>

//             <p className="mt-2 text-sm leading-6 text-[#78716C]">
//               Keep your order sound enabled to hear new booking notifications.
//               Make sure you're online and your preferred services are active
//               to receive eligible requests.
//             </p>
//           </div>
//         </section>

//       </main>

//       {/* BOTTOM NAVIGATION */}
//       <BottomNav active="orders" service="ride" />
//     </div>
//   );
// }










"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

import FloatingIncomingOrderCard from "@/components/captain/FloatingIncomingOrderCard";
import BottomNav from "@/components/common/BottomNav";

import { TERMINAL, useActiveTrip } from "@/hooks/useActiveTrip";
import { activePathFor } from "@/lib/service-vehicle-map";
import { useActiveTripStore } from "@/store/activeTripStore";

export default function IncomingOrdersPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const { order, loading } = useActiveTrip();

  const soundOn = useActiveTripStore((s) => s.requestSoundEnabled);
  const setSound = useActiveTripStore((s) => s.setRequestSound);

  useEffect(() => {
    if (!loading && order && !TERMINAL.includes(order.status)) {
      router.replace(
        activePathFor(order.service, order.rental?.mode)
      );
    }
  }, [loading, order, router]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FFFAF6] text-[#242424]">

      <main className="
        mx-auto min-h-screen w-full max-w-[1440px]
        space-y-4 px-3 pb-24 pt-3
        sm:space-y-6 sm:px-6 sm:pt-5
        lg:space-y-6 lg:px-8 lg:pt-6
      ">

        {/* EXTRA COMPACT INCOMING ORDERS HEADER */}
        <section className="
          w-full rounded-xl
          border border-[#243B5B]
          bg-gradient-to-r from-[#07152F] to-[#234765]
          p-2.5 shadow-sm

          sm:rounded-[22px] sm:p-5
          lg:min-h-[135px] lg:px-7 lg:py-5
        ">

          {/* TITLE ROW */}
          <div className="flex items-center gap-2.5 sm:gap-4">

            <div className="
              flex h-8 w-8 shrink-0 items-center justify-center
              rounded-lg bg-white/10 text-[#FFB66E]
              sm:h-12 sm:w-12
            ">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 sm:h-6 sm:w-6"
              >
                <rect x="6" y="4" width="12" height="17" rx="2" />
                <path d="M9 4V2h6v2M9 9h6M9 13h6M9 17h4" />
              </svg>
            </div>

            <h1 className="
              text-base font-extrabold leading-tight text-white
              sm:text-2xl lg:text-3xl
            ">
              Incoming Orders
            </h1>

          </div>

          {/* DESCRIPTION */}
          <p className="
            mt-1.5 text-[10px] leading-[15px] text-white/80
            sm:mt-3 sm:text-sm sm:leading-5
          ">
            Find new booking requests, review their details and manage your incoming work.
          </p>

          {/* DIVIDER */}
          <div className="my-2 border-t border-white/15 sm:my-4" />

          {/* ORDER SOUND ROW */}
          <label className="
            flex cursor-pointer items-center gap-2.5
            rounded-lg bg-white/5 px-2 py-1
            sm:gap-3 sm:px-3 sm:py-2
          ">

            {/* SPEAKER ICON */}
            <span className="
              flex h-8 w-8 shrink-0 items-center justify-center
              rounded-lg bg-white/10 text-[#FFB66E]
              sm:h-10 sm:w-10
            ">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 sm:h-5 sm:w-5"
              >
                <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            </span>

            {/* SOUND TEXT */}
            <span className="min-w-0 flex-1">
              <span className="
                block text-[11px] font-bold text-white sm:text-sm
              ">
                Order Sound
              </span>

              <span className="block text-[9px] text-white/75 sm:text-xs">
                {soundOn
                  ? "Sound notifications on"
                  : "Sound notifications off"}
              </span>
            </span>

            {/* ORANGE TOGGLE */}
            <span className="
              relative inline-flex h-5 w-9 shrink-0
              items-center sm:h-6 sm:w-11
            ">
              <input
                type="checkbox"
                checked={soundOn}
                onChange={(e) => setSound(e.target.checked)}
                aria-label="Toggle order sound"
                className="peer sr-only"
              />

              <span className="
                absolute inset-0 rounded-full
                bg-white/30 transition-colors
                peer-checked:bg-[#F47B20]
              " />

              <span className="
                absolute left-0.5 h-4 w-4 rounded-full
                bg-white shadow-sm transition-transform
                peer-checked:translate-x-4
                sm:h-5 sm:w-5
                sm:peer-checked:translate-x-5
              " />
            </span>

          </label>

        </section>

        {/* AVAILABLE REQUESTS */}
        <section className="
          overflow-hidden rounded-[18px]
          border border-[#EEE5DD] bg-white shadow-sm
          sm:rounded-[22px]
        ">

          {/* REQUESTS HEADER */}
          <div className="
            flex flex-col justify-between gap-3
            p-4
            sm:flex-row sm:items-center sm:p-5
            lg:px-6 lg:py-5
          ">

            <div>
              <p className="
                mb-1 text-[10px] font-extrabold
                tracking-[0.15em] text-[#C66A1C]
                sm:text-xs
              ">
                YOUR BOOKINGS
              </p>

              <h2 className="
                text-xl font-extrabold text-[#142B49]
                sm:text-2xl
              ">
                Available Requests
              </h2>

              <p className="mt-1 text-xs text-[#777777] sm:text-sm">
                New customer booking requests will appear here automatically.
              </p>
            </div>

            {/* LIVE REQUESTS */}
            <div className="
              flex w-fit shrink-0 items-center gap-2
              rounded-full border border-[#F2DFC9]
              bg-[#FFF5EA] px-3 py-2
              text-xs font-bold text-[#C66A1C]
              sm:px-4 sm:text-sm
            ">
              <span className="
                h-2 w-2 animate-pulse rounded-full bg-[#F47B20]
              " />
              Live Requests
            </div>

          </div>

          {/* EXISTING LIVE ORDER COMPONENT */}
          <div className="
            border-t border-[#F0E5DC]
            p-3 sm:p-4 lg:p-5
          ">
            <FloatingIncomingOrderCard inline />
          </div>

        </section>

      </main>

      {/* BOTTOM NAVIGATION */}
      <BottomNav active="orders" service="ride" />

    </div>
  );
}
