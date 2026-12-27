
// import type { ReactNode } from "react";
// import BottomNavigation from "@/components/common/BottomNavigation";

// export default function ProfileLayout({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   return (
//     <>
//       <div className="min-h-screen pb-24">
//         {children}
//       </div>

//       <BottomNavigation />
//     </>
//   );
// }


"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { BottomNav, type BottomNavActive } from "@/components/common/BottomNav";

function activeFromPath(pathname: string): BottomNavActive {
  if (pathname.startsWith("/profile/earnings")) return "earnings";
  return "profile";
}

export default function ProfileLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <div className="min-h-screen pb-24 bg-gray-50">{children}</div>
      <BottomNav active={activeFromPath(pathname)} service="ride" />
    </>
  );
}