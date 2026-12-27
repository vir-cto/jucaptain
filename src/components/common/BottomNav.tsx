// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// export type CaptainService =
//   | "ride"
//   | "packers"
//   | "logistics"
//   | "rentals";

// export type BottomNavActive =
//   | "home"
//   | "orders"
//   | "earnings"
//   | "wallet"
//   | "history"
//   | "profile";

// interface Props {
//   active?: BottomNavActive;
//   service?: CaptainService;
// }

// const HOME: Record<CaptainService, string> = {
//   ride: "/captain/ride",
//   packers: "/captain/packers",
//   logistics: "/captain/logistics",
//   rentals: "/captain/rentals",
// };

// function NavIcon({ name }: { name: string }) {
//   const common = {
//     width: 23,
//     height: 23,
//     viewBox: "0 0 24 24",
//     fill: "none",
//     stroke: "currentColor",
//     strokeWidth: 1.8,
//     strokeLinecap: "round" as const,
//     strokeLinejoin: "round" as const,
//     "aria-hidden": true as const,
//   };

//   switch (name) {
//     case "home":
//       return (
//         <svg {...common}>
//           <path d="m3 10 9-7 9 7" />
//           <path d="M5 9v12h14V9" />
//           <path d="M9 21v-7h6v7" />
//         </svg>
//       );

//     case "orders":
//       return (
//         <svg {...common}>
//           <rect x="5" y="4" width="14" height="17" rx="2" />
//           <path d="M9 4V2h6v2" />
//           <path d="M9 10h6" />
//           <path d="M9 14h6" />
//           <path d="M9 18h4" />
//         </svg>
//       );

//     case "earnings":
//       return (
//         <svg {...common}>
//           <path d="M12 2v20" />
//           <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" />
//         </svg>
//       );

//     case "profile":
//       return (
//         <svg {...common}>
//           <circle cx="12" cy="8" r="4" />
//           <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
//         </svg>
//       );

//     default:
//       return null;
//   }
// }

// export function BottomNav({
//   active = "home",
//   service = "ride",
// }: Props) {
//   const pathname = usePathname();

//   const items = [
//     {
//       id: "home" as const,
//       label: "Home",
//       href: HOME[service],
//       icon: "home",
//     },
//     {
//       id: "orders" as const,
//       label: "Orders",
//       href: `/captain/${service}/incoming`,
//       icon: "orders",
//     },
//     {
//       id: "earnings" as const,
//       label: "Earnings",
//       href: `/captain/${service}/earnings`,
//       icon: "earnings",
//     },
//     {
//       id: "profile" as const,
//       label: "Profile",
//       href: `/captain/${service}/profile`,
//       icon: "profile",
//     },
//   ];

//   const isRouteActive = (id: BottomNavActive) => {
//     if (id === "home") {
//       return pathname === HOME[service];
//     }

//     if (id === "orders") {
//       return (
//         pathname.startsWith(`/captain/${service}/incoming`) ||
//         pathname.startsWith(`/captain/${service}/active`)
//       );
//     }

//     if (id === "earnings") {
//       return pathname.startsWith(`/captain/${service}/earnings`);
//     }

//     if (id === "profile") {
//       return pathname.startsWith(`/captain/${service}/profile`);
//     }

//     return false;
//   };

//   const hasMatchingRoute = items.some((item) =>
//     isRouteActive(item.id)
//   );

//   return (
//     <nav
//       aria-label="Main navigation"
//       className="
//         fixed inset-x-0 bottom-0 z-40
//         w-full
//         border-t border-white/10
//         bg-[#142B49]
//         px-3 pt-2
//         pb-[max(8px,env(safe-area-inset-bottom))]
//         shadow-[0_-8px_30px_rgba(20,43,73,0.18)]
//         md:bottom-5
//         md:left-1/2
//         md:right-auto
//         md:w-fit
//         md:-translate-x-1/2
//         md:rounded-2xl
//         md:border
//         md:border-white/10
//         md:px-3
//         md:py-2
//       "
//     >
//       <div
//         className="
//           mx-auto grid w-full max-w-lg
//           grid-cols-4 gap-1
//           md:w-max
//           md:max-w-none
//           md:gap-2
//         "
//       >
//         {items.map((item) => {
//           const isActive =
//             isRouteActive(item.id) ||
//             (!hasMatchingRoute && active === item.id);

//           return (
//             <Link
//               key={item.id}
//               href={item.href}
//               aria-current={isActive ? "page" : undefined}
//               className={`
//                 group relative flex min-w-0 flex-col
//                 items-center justify-center
//                 gap-1.5 rounded-xl
//                 px-2 py-2.5
//                 whitespace-nowrap
//                 transition-all duration-200 ease-out
//                 active:scale-95
//                 md:min-w-[140px]
//                 md:flex-row
//                 md:gap-2.5
//                 md:px-5
//                 md:py-3
//                 ${
//                   isActive
//                     ? "bg-[#F47B20] text-white shadow-lg shadow-orange-950/20"
//                     : "bg-transparent text-white/75 hover:bg-white/10 hover:text-white"
//                 }
//               `}
//             >
//               <span
//                 className={`
//                   flex shrink-0 items-center justify-center
//                   transition-transform duration-200
//                   group-hover:scale-110
//                   ${isActive ? "text-white" : "text-white/80"}
//                 `}
//               >
//                 <NavIcon name={item.icon} />
//               </span>

//               <span
//                 className={`
//                   whitespace-nowrap text-[11px] font-bold
//                   tracking-wide transition-colors
//                   sm:text-xs md:text-sm
//                   ${isActive ? "text-white" : "text-white/80"}
//                 `}
//               >
//                 {item.label}
//               </span>

//               {isActive && (
//                 <span className="
//                   absolute bottom-1
//                   h-1 w-5 rounded-full
//                   bg-white/90
//                   md:hidden
//                 " />
//               )}
//             </Link>
//           );
//         })}
//       </div>
//     </nav>
//   );
// }

// export default BottomNav;







"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

export type CaptainService =
  | "ride"
  | "packers"
  | "logistics"
  | "rentals";

export type BottomNavActive =
  | "home"
  | "orders"
  | "earnings"
  | "wallet"
  | "history"
  | "profile";

interface Props {
  active?: BottomNavActive;
  service?: CaptainService;
}

const HOME: Record<CaptainService, string> = {
  ride: "/captain/ride",
  packers: "/captain/packers",
  logistics: "/captain/logistics",
  rentals: "/captain/rentals",
};

export function BottomNav({
  active = "home",
  service = "ride",
}: Props) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const items = [
    {
      id: "home" as const,
      label: t("navHome"),
      href: HOME[service],
    },
    {
      id: "orders" as const,
      label: t("navOrders"),
      href: `/captain/${service}/incoming`,
    },
    {
      id: "earnings" as const,
      label: t("navEarnings"),
      href: `/captain/${service}/earnings`,
    },
    {
      id: "profile" as const,
      label: t("navProfile"),
      href: `/captain/${service}/profile`,
    },
  ];

  const isRouteActive = (id: BottomNavActive) => {
    if (id === "home") {
      return pathname === HOME[service];
    }

    if (id === "orders") {
      return (
        pathname.startsWith(`/captain/${service}/incoming`) ||
        pathname.startsWith(`/captain/${service}/active`)
      );
    }

    if (id === "earnings") {
      return pathname.startsWith(`/captain/${service}/earnings`);
    }

    if (id === "profile") {
      return pathname.startsWith(`/captain/${service}/profile`);
    }

    return false;
  };

  const hasMatchingRoute = items.some((item) =>
    isRouteActive(item.id)
  );

  return (
    <nav
  aria-label={t("mainNavigation")}
      className="
        fixed bottom-2 left-1/2 z-40
        w-[88%] max-w-[340px]
        -translate-x-1/2
        rounded-xl
        bg-[#142B49]
        px-2 py-1
        shadow-[0_5px_18px_rgba(20,43,73,0.2)]

        md:bottom-4
        md:w-[760px]
        md:max-w-none
        md:rounded-2xl
        md:px-2
        md:py-1.5
      "
    >
      <div className="grid w-full grid-cols-4 gap-1">

        {items.map((item) => {
          const routeActive = isRouteActive(item.id);

          const isActive =
            routeActive ||
            (!hasMatchingRoute && active === item.id);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              style={{
                color: isActive ? "#142B49" : "#FFFFFF",
                backgroundColor: isActive
                  ? "#F47B20"
                  : "transparent",
              }}
              className="
                flex min-h-[42px] min-w-0
                flex-col items-center justify-center
                gap-1 rounded-lg px-1 py-1
                transition-colors duration-200

                md:min-h-[48px]
                md:flex-row
                md:gap-2
                md:px-3
              "
            >

              {/* HOME ICON */}
              <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                {item.id === "home" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M3 10.5 12 3l9 7.5" />
                    <path d="M5 9v12h14V9M9 21v-7h6v7" />
                  </svg>
                )}

                {/* ORDERS ICON */}
                {item.id === "orders" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect x="6" y="4" width="12" height="17" rx="2" />
                    <path d="M9 4V2h6v2M9 9h6M9 13h6M9 17h4" />
                  </svg>
                )}

                {/* EARNINGS ICON */}
                {item.id === "earnings" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                )}

                {/* PROFILE ICON */}
                {item.id === "profile" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                )}
              </span>

              {/* LABEL */}
              <span className="whitespace-nowrap text-[10px] font-semibold leading-tight md:text-sm">
                {item.label}
              </span>

            </Link>
          );
        })}

      </div>
    </nav>
  );
}

export default BottomNav;