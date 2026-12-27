
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const navigationItems = [
//   { label: "Home", href: "/dashboard", icon: "⌂" },
//   { label: "Inbox", href: "/dashboard/inbox", icon: "✉" },
//   { label: "Profile", href: "/profile", icon: "♙" },
// ];

// export default function BottomNavigation() {
//   const pathname = usePathname();

//   return (
//     <nav
//       aria-label="Main navigation"
//       className="fixed inset-x-0 bottom-0 z-[1000] border-t border-gray-200 bg-white px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
//     >
//       <div className="mx-auto flex max-w-lg items-center justify-around">
//         {navigationItems.map((item) => {
//           const active =
//             item.href === "/dashboard"
//               ? pathname === "/dashboard"
//               : item.href === "/profile"
//                 ? pathname === "/profile" ||
//                   pathname.startsWith("/profile/")
//                 : pathname === item.href ||
//                   pathname.startsWith(`${item.href}/`);

//           return (
//             <Link
//               key={item.href}
//               href={item.href}
//               aria-current={active ? "page" : undefined}
//               className={`flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-xs transition ${
//                 active
//                   ? "font-bold text-gray-950"
//                   : "text-gray-500 hover:text-gray-900"
//               }`}
//             >
//               <span
//                 className={`flex h-9 w-11 items-center justify-center rounded-xl text-xl ${
//                   active ? "bg-orange-100 text-orange-700" : ""
//                 }`}
//               >
//                 {item.icon}
//               </span>

//               <span>{item.label}</span>
//             </Link>
//           );
//         })}
//       </div>
//     </nav>
//   );
// }


// src/components/common/BottomNavigation.tsx
"use client";

import { BottomNav } from "@/components/common/BottomNav";
import { usePathname } from "next/navigation";

/** Deprecated wrapper — keeps old imports working with the unified captain nav. */
export default function BottomNavigation() {
  const pathname = usePathname();

  let active: "home" | "earnings" | "history" | "profile" = "home";

  if (pathname.startsWith("/profile/earnings")) {
    active = "earnings";
  } else if (pathname.startsWith("/profile")) {
    active = "profile";
  } else if (pathname.includes("/history")) {
    active = "history";
  }

  return <BottomNav active={active} service="ride" />;
}