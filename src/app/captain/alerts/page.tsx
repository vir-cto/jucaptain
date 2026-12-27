
// "use client";

// import { useEffect, useState } from "react";
// import {
//   collection,
//   doc,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   updateDoc,
//   where,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";

// interface N {
//   id: string;
//   type: string;
//   title?: string;
//   body?: string;
//   read?: boolean;
//   createdAtMs: number;
// }

// export default function AlertsPage() {
//   const [id, setId] = useState<string | null>(null);
//   const [items, setItems] = useState<N[]>([]);
//   const [err, setErr] = useState<string | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     return subscribeCaptainId(setId);
//   }, []);

//   useEffect(() => {
//     if (!id) {
//       setItems([]);
//       setLoading(false);
//       return;
//     }

//     setLoading(true);
//     setErr(null);

//     const q = query(
//       collection(db, "notifications"),
//       where("toCaptainId", "==", id),
//       orderBy("createdAtMs", "desc"),
//       limit(50)
//     );

//     return onSnapshot(
//       q,
//       (s) => {
//         const list = s.docs
//           .map((d) => ({
//             id: d.id,
//             ...(d.data() as Omit<N, "id">),
//           }))
//           .filter((n) => n.title);

//         setItems(list);
//         setLoading(false);
//         setErr(null);
//       },
//       (e) => {
//         console.error("Alerts listener error:", e);
//         setErr(e.message);
//         setLoading(false);
//       }
//     );
//   }, [id]);

//   const markRead = (n: N) => {
//     if (!n.read) {
//       void updateDoc(doc(db, "notifications", n.id), {
//         read: true,
//       }).catch((error) => {
//         console.error("Could not mark alert as read:", error);
//       });
//     }
//   };

//   const unreadCount = items.filter((n) => !n.read).length;

//   const getAlertIcon = (type: string) => {
//     const value = type.toLowerCase();

//     if (value.includes("order")) return "📦";
//     if (value.includes("payment") || value.includes("wallet")) return "💰";
//     if (value.includes("offer")) return "🎯";
//     if (value.includes("warning") || value.includes("alert")) return "⚠️";
//     if (value.includes("success")) return "✅";
//     if (value.includes("promotion") || value.includes("bonus")) return "🎁";

//     return "🔔";
//   };

//   const formatDate = (timestamp: number) => {
//     if (!timestamp) return "Recently";

//     return new Date(timestamp).toLocaleString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   return (
//     <main className="min-h-screen w-full bg-[#FFF9F3] px-4 py-6 pb-28 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
//       <div className="w-full max-w-none space-y-7">

//         {/* PAGE INTRODUCTION */}
//         <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
//               CAPTAIN WORKSPACE
//             </p>

//             <h1 className="mt-1 text-2xl font-black tracking-tight text-[#07152D] sm:text-3xl">
//               Notifications
//             </h1>

//             <p className="mt-2 max-w-xl text-sm leading-6 text-[#777777]">
//               Stay updated with your orders, wallet activity and latest account notifications.
//             </p>
//           </div>

//           <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#697386] shadow-sm">
//             <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//             {unreadCount} Unread updates
//           </span>
//         </div>

//         {/* NAVY HERO CARD */}
//         <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07152D] via-[#102440] to-[#172B49] p-6 text-white shadow-xl shadow-[#102440]/10 sm:p-9 lg:p-10">
//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

//           <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
//             <div className="max-w-3xl">
//               <div className="flex items-center gap-2">
//                 <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20] shadow-[0_0_12px_#F47B20]" />

//                 <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF984B]">
//                   JUONE CAPTAIN WORKSPACE
//                 </p>
//               </div>

//               <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Never miss an{" "}
//                 <span className="text-[#FF8A32]">important update</span>
//               </h2>

//               <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
//                 Keep track of order updates, payments, wallet activity and important account notifications in one place.
//               </p>

//               <div className="mt-6 flex flex-wrap items-center gap-3">
//                 <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
//                   🔔 {items.length} Total Alerts
//                 </span>

//                 <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-4 py-2 text-xs font-bold text-white">
//                   {unreadCount} Unread Alerts
//                 </span>
//               </div>
//             </div>

//             <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-inner lg:h-24 lg:w-24 lg:self-center">
//               🔔
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent" />
//         </section>

//         {/* SUMMARY CARDS */}
//         <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//           <div className="group rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
//             <div className="flex items-start justify-between">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
//                   Total Alerts
//                 </p>

//                 <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
//                   {items.length}
//                 </p>

//                 <p className="mt-2 text-xs text-[#969EAA]">
//                   Latest account notifications
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl transition-transform duration-300 group-hover:scale-110">
//                 🔔
//               </div>
//             </div>

//             <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E4]">
//               <div className="h-full w-full rounded-full bg-[#F47B20]" />
//             </div>
//           </div>

//           <div className="group rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
//             <div className="flex items-start justify-between">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
//                   Unread Alerts
//                 </p>

//                 <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
//                   {unreadCount}
//                 </p>

//                 <p className="mt-2 text-xs text-[#969EAA]">
//                   Notifications waiting for you
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl transition-transform duration-300 group-hover:scale-110">
//                 ✉️
//               </div>
//             </div>

//             <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E4]">
//               <div
//                 className="h-full rounded-full bg-[#F47B20] transition-all duration-300"
//                 style={{
//                   width: `${items.length ? (unreadCount / items.length) * 100 : 0}%`,
//                 }}
//               />
//             </div>
//           </div>
//         </section>

//         {/* NOTIFICATIONS CONTENT */}
//         <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

//           {/* SECTION HEADER */}
//           <div className="flex flex-col justify-between gap-4 border-b border-[#F0E5DC] p-5 sm:flex-row sm:items-center sm:p-6 lg:p-7">
//             <div>
//               <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
//                 YOUR UPDATES
//               </p>

//               <h2 className="mt-2 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
//                 Recent Notifications
//               </h2>

//               <p className="mt-2 text-sm leading-6 text-[#777F8C]">
//                 Your latest account and service updates.
//               </p>
//             </div>

//             {unreadCount > 0 && (
//               <div className="flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2.5">
//                 <span className="relative flex h-2.5 w-2.5">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F47B20] opacity-50" />
//                   <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//                 </span>

//                 <span className="text-xs font-extrabold text-[#C66A19]">
//                   {unreadCount} NEW
//                 </span>
//               </div>
//             )}
//           </div>

//           <div className="w-full p-4 sm:p-6 lg:p-7">

//             {/* ERROR */}
//             {err && (
//               <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4">
//                 <div className="flex items-start gap-3">
//                   <span className="text-xl">⚠️</span>

//                   <div>
//                     <p className="text-sm font-bold text-red-700">
//                       Unable to load alerts
//                     </p>

//                     <p className="mt-1 text-xs leading-5 text-red-600">
//                       Please check your connection and try again.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* LOADING */}
//             {loading && (
//               <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] py-14">
//                 <div className="h-11 w-11 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

//                 <p className="mt-4 text-sm font-semibold text-[#777F8C]">
//                   Loading your notifications...
//                 </p>
//               </div>
//             )}

//             {/* EMPTY STATE */}
//             {!loading && !err && items.length === 0 && (
//               <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#EBDCCE] bg-[#FFF9F3] px-6 py-12 text-center">
//                 <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-100 bg-[#FFF0E4] text-4xl">
//                   🔔
//                 </div>

//                 <h3 className="mt-5 text-xl font-extrabold text-[#07152D]">
//                   You're All Caught Up!
//                 </h3>

//                 <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#777F8C]">
//                   You don't have any notifications right now. New updates will appear here.
//                 </p>
//               </div>
//             )}

//             {/* NOTIFICATION CARDS */}
//             {!loading && items.length > 0 && (
//               <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
//                 {items.map((n) => (
//                   <button
//                     key={n.id}
//                     type="button"
//                     onClick={() => markRead(n)}
//                     className={`group w-full rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
//                       n.read
//                         ? "border-[#F0E5DC] bg-white hover:border-orange-200"
//                         : "border-orange-200 bg-[#FFFAF5] shadow-sm ring-1 ring-orange-100"
//                     }`}
//                   >
//                     <div className="flex items-start gap-3 sm:gap-4">
//                       {/* ICON */}
//                       <div
//                         className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-xl transition-colors sm:h-14 sm:w-14 sm:text-2xl ${
//                           n.read
//                             ? "border-[#F0E5DC] bg-[#FFF9F3]"
//                             : "border-orange-200 bg-[#FFF0E4]"
//                         }`}
//                       >
//                         {getAlertIcon(n.type)}
//                       </div>

//                       {/* NOTIFICATION DETAILS */}
//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-start justify-between gap-2">
//                           <h3 className="break-words text-sm font-extrabold text-[#07152D] transition-colors group-hover:text-[#D96510] sm:text-base">
//                             {n.title}
//                           </h3>

//                           {!n.read && (
//                             <span className="shrink-0 rounded-full bg-[#F47B20] px-2.5 py-1 text-[9px] font-black tracking-wide text-white">
//                               NEW
//                             </span>
//                           )}
//                         </div>

//                         {n.body && (
//                           <p className="mt-2 break-words text-xs leading-6 text-[#777F8C] sm:text-sm">
//                             {n.body}
//                           </p>
//                         )}

//                         <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0E5DC] pt-3">
//                           <span className="text-[10px] font-semibold text-[#969EAA] sm:text-xs">
//                             {formatDate(n.createdAtMs)}
//                           </span>

//                           <span
//                             className={`text-[10px] font-bold sm:text-xs ${
//                               n.read
//                                 ? "text-[#A0A6B0]"
//                                 : "text-[#D96510]"
//                             }`}
//                           >
//                             {n.read ? "Read" : "Tap to mark as read"}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             )}

//             {/* FOOTER */}
//             {!loading && items.length > 0 && (
//               <p className="pt-5 text-center text-xs font-medium text-[#A0A6B0]">
//                 Showing your latest {items.length} notifications
//               </p>
//             )}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }












































"use client";

import { useEffect, useState } from "react";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { useLanguage } from "@/i18n/LanguageContext";

interface N {
  id: string;
  type: string;
  title?: string;
  body?: string;
  read?: boolean;
  createdAtMs: number;
}

export default function AlertsPage() {
  const { t } = useLanguage();

  const [id, setId] = useState<string | null>(null);
  const [items, setItems] = useState<N[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return subscribeCaptainId(setId);
  }, []);

  useEffect(() => {
    if (!id) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setErr(null);

    const q = query(
      collection(db, "notifications"),
      where("toCaptainId", "==", id),
      orderBy("createdAtMs", "desc"),
      limit(50)
    );

    return onSnapshot(
      q,
      (s) => {
        const list = s.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<N, "id">),
          }))
          .filter((n) => n.title);

        setItems(list);
        setLoading(false);
        setErr(null);
      },
      (e) => {
        console.error("Alerts listener error:", e);
        setErr(e.message);
        setLoading(false);
      }
    );
  }, [id]);

  const markRead = (n: N) => {
    if (!n.read) {
      void updateDoc(doc(db, "notifications", n.id), {
        read: true,
      }).catch((error) => {
        console.error("Could not mark alert as read:", error);
      });
    }
  };

  const unreadCount = items.filter((n) => !n.read).length;

  const getAlertIcon = (type: string) => {
    const value = type.toLowerCase();

    if (value.includes("order")) return "📦";
    if (value.includes("payment") || value.includes("wallet")) return "💰";
    if (value.includes("offer")) return "🎯";
    if (value.includes("warning") || value.includes("alert")) return "⚠️";
    if (value.includes("success")) return "✅";
    if (value.includes("promotion") || value.includes("bonus")) return "🎁";

    return "🔔";
  };

  const formatDate = (timestamp: number) => {
    if (!timestamp) return t("alertsRecently");

    return new Date(timestamp).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="min-h-screen w-full bg-[#FFF9F3] px-4 py-6 pb-28 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
      <div className="w-full max-w-none space-y-7">
        {/* PAGE INTRODUCTION */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F47B20]">
              {t("captainWorkspace")}
            </p>

            <h1 className="mt-1 text-2xl font-black tracking-tight text-[#07152D] sm:text-3xl">
              {t("alertsPageTitle")}
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#777777]">
              {t("alertsPageDescription")}
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F0E5DC] bg-white px-4 py-2 text-xs font-bold text-[#697386] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
            {unreadCount} {t("alertsUnreadUpdates")}
          </span>
        </div>

        {/* NAVY HERO CARD */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07152D] via-[#102440] to-[#172B49] p-6 text-white shadow-xl shadow-[#102440]/10 sm:p-9 lg:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20] shadow-[0_0_12px_#F47B20]" />

                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF984B]">
                  {t("alertsWorkspaceLabel")}
                </p>
              </div>

              <h2 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                {t("alertsNeverMiss")}{" "}
                <span className="text-[#FF8A32]">
                  {t("alertsImportantUpdate")}
                </span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                {t("alertsHeroDescription")}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                  🔔 {items.length} {t("alertsTotalAlerts")}
                </span>

                <span className="rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-4 py-2 text-xs font-bold text-white">
                  {unreadCount} {t("alertsUnreadAlerts")}
                </span>
              </div>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-inner lg:h-24 lg:w-24 lg:self-center">
              🔔
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FF984B] to-transparent" />
        </section>

        {/* SUMMARY CARDS */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="group rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
                  {t("alertsTotalAlerts")}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
                  {items.length}
                </p>

                <p className="mt-2 text-xs text-[#969EAA]">
                  {t("alertsLatestNotifications")}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl transition-transform duration-300 group-hover:scale-110">
                🔔
              </div>
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E4]">
              <div className="h-full w-full rounded-full bg-[#F47B20]" />
            </div>
          </div>

          <div className="group rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 lg:p-7">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#858C98]">
                  {t("alertsUnreadAlerts")}
                </p>

                <p className="mt-3 text-3xl font-black tracking-tight text-[#07152D] sm:text-4xl">
                  {unreadCount}
                </p>

                <p className="mt-2 text-xs text-[#969EAA]">
                  {t("alertsWaitingForYou")}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl transition-transform duration-300 group-hover:scale-110">
                ✉️
              </div>
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#FFF0E4]">
              <div
                className="h-full rounded-full bg-[#F47B20] transition-all duration-300"
                style={{
                  width: `${items.length ? (unreadCount / items.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        </section>

        {/* NOTIFICATIONS CONTENT */}
        <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
          {/* SECTION HEADER */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#F0E5DC] p-5 sm:flex-row sm:items-center sm:p-6 lg:p-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#F47B20]">
                {t("alertsYourUpdates")}
              </p>

              <h2 className="mt-2 text-xl font-black tracking-tight text-[#07152D] sm:text-2xl">
                {t("alertsRecentNotifications")}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#777F8C]">
                {t("alertsRecentDescription")}
              </p>
            </div>

            {unreadCount > 0 && (
              <div className="flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F47B20] opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
                </span>

                <span className="text-xs font-extrabold text-[#C66A19]">
                  {unreadCount} {t("alertsNew")}
                </span>
              </div>
            )}
          </div>

          <div className="w-full p-4 sm:p-6 lg:p-7">
            {/* ERROR */}
            {err && (
              <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4">
                <div className="flex items-start gap-3">
                  <span className="text-xl">⚠️</span>

                  <div>
                    <p className="text-sm font-bold text-red-700">
                      {t("alertsUnableToLoad")}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-red-600">
                      {t("alertsConnectionError")}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* LOADING */}
            {loading && (
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-[#F0E5DC] bg-[#FFF9F3] py-14">
                <div className="h-11 w-11 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

                <p className="mt-4 text-sm font-semibold text-[#777F8C]">
                  {t("alertsLoading")}
                </p>
              </div>
            )}

            {/* EMPTY STATE */}
            {!loading && !err && items.length === 0 && (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#EBDCCE] bg-[#FFF9F3] px-6 py-12 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-100 bg-[#FFF0E4] text-4xl">
                  🔔
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#07152D]">
                  {t("alertsAllCaughtUp")}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#777F8C]">
                  {t("alertsEmptyDescription")}
                </p>
              </div>
            )}

            {/* NOTIFICATION CARDS */}
            {!loading && items.length > 0 && (
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {items.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => markRead(n)}
                    className={`group w-full rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
                      n.read
                        ? "border-[#F0E5DC] bg-white hover:border-orange-200"
                        : "border-orange-200 bg-[#FFFAF5] shadow-sm ring-1 ring-orange-100"
                    }`}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      {/* ICON */}
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-xl transition-colors sm:h-14 sm:w-14 sm:text-2xl ${
                          n.read
                            ? "border-[#F0E5DC] bg-[#FFF9F3]"
                            : "border-orange-200 bg-[#FFF0E4]"
                        }`}
                      >
                        {getAlertIcon(n.type)}
                      </div>

                      {/* NOTIFICATION DETAILS */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="break-words text-sm font-extrabold text-[#07152D] transition-colors group-hover:text-[#D96510] sm:text-base">
                            {n.title}
                          </h3>

                          {!n.read && (
                            <span className="shrink-0 rounded-full bg-[#F47B20] px-2.5 py-1 text-[9px] font-black tracking-wide text-white">
                              {t("alertsNew")}
                            </span>
                          )}
                        </div>

                        {n.body && (
                          <p className="mt-2 break-words text-xs leading-6 text-[#777F8C] sm:text-sm">
                            {n.body}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F0E5DC] pt-3">
                          <span className="text-[10px] font-semibold text-[#969EAA] sm:text-xs">
                            {formatDate(n.createdAtMs)}
                          </span>

                          <span
                            className={`text-[10px] font-bold sm:text-xs ${
                              n.read
                                ? "text-[#A0A6B0]"
                                : "text-[#D96510]"
                            }`}
                          >
                            {n.read
                              ? t("alertsRead")
                              : t("alertsTapToMarkRead")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* FOOTER */}
            {!loading && items.length > 0 && (
              <p className="pt-5 text-center text-xs font-medium text-[#A0A6B0]">
                {t("alertsShowingLatest")} {items.length}{" "}
                {t("alertsNotifications")}
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
