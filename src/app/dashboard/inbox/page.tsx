


// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import { onAuthStateChanged } from "firebase/auth";
// // import {
// //   collection,
// //   doc,
// //   limit,
// //   onSnapshot,
// //   orderBy,
// //   query,
// //   updateDoc,
// //   where,
// //   type Timestamp,
// // } from "firebase/firestore";

// // import BottomNavigation from "@/components/common/BottomNavigation";
// // import { auth, db } from "@/lib/firebase";

// // type CaptainNotification = {
// //   id: string;
// //   captainId: string;
// //   title: string;
// //   body: string;
// //   type: string;
// //   route: string;
// //   read: boolean;
// //   createdAt: Timestamp | null;
// // };

// // function safeRoute(route: unknown): string {
// //   if (
// //     typeof route !== "string" ||
// //     !route.startsWith("/") ||
// //     route.startsWith("//") ||
// //     route.includes("\\")
// //   ) {
// //     return "/dashboard/inbox";
// //   }

// //   return route;
// // }

// // function formatDate(timestamp: Timestamp | null): string {
// //   if (!timestamp) return "Just now";

// //   return timestamp.toDate().toLocaleString("en-IN", {
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric",
// //     hour: "2-digit",
// //     minute: "2-digit",
// //   });
// // }

// // export default function InboxPage() {
// //   const [notifications, setNotifications] = useState<
// //     CaptainNotification[]
// //   >([]);

// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [captainId, setCaptainId] = useState<string | null>(
// //     null
// //   );
// //   const [filter, setFilter] = useState<"all" | "unread">(
// //     "all"
// //   );

// //   useEffect(() => {
// //     let stopNotifications: (() => void) | undefined;

// //     const stopAuth = onAuthStateChanged(auth, (user) => {
// //       stopNotifications?.();
// //       stopNotifications = undefined;

// //       setNotifications([]);
// //       setError("");
// //       setLoading(true);

// //       if (!user) {
// //         setCaptainId(null);
// //         setLoading(false);
// //         return;
// //       }

// //       const currentCaptainId = user.uid;
// //       setCaptainId(currentCaptainId);

// //       const notificationsQuery = query(
// //         collection(db, "captain_notifications"),
// //         where("captainId", "==", currentCaptainId),
// //         orderBy("createdAt", "desc"),
// //         limit(100)
// //       );

// //       stopNotifications = onSnapshot(
// //         notificationsQuery,
// //         (snapshot) => {
// //           const items: CaptainNotification[] =
// //             snapshot.docs.map((item) => {
// //               const data = item.data();

// //               return {
// //                 id: item.id,
// //                 captainId: data.captainId,
// //                 title:
// //                   typeof data.title === "string"
// //                     ? data.title
// //                     : "JuCaptain Notification",
// //                 body:
// //                   typeof data.body === "string"
// //                     ? data.body
// //                     : "",
// //                 type:
// //                   typeof data.type === "string"
// //                     ? data.type
// //                     : "general",
// //                 route: safeRoute(data.route),
// //                 read: data.read === true,
// //                 createdAt:
// //                   data.createdAt &&
// //                   typeof data.createdAt.toDate ===
// //                     "function"
// //                     ? (data.createdAt as Timestamp)
// //                     : null,
// //               };
// //             });

// //           setNotifications(items);
// //           setLoading(false);
// //           setError("");
// //         },
// //         (snapshotError) => {
// //           console.error(
// //             "Captain notification listener failed:",
// //             snapshotError
// //           );

// //           setError(
// //             snapshotError.code === "permission-denied"
// //               ? "Permission denied. Check Firestore notification rules."
// //               : snapshotError.code ===
// //                   "failed-precondition"
// //                 ? "A Firestore composite index is required for this query."
// //                 : "Unable to load notifications."
// //           );

// //           setLoading(false);
// //         }
// //       );
// //     });

// //     return () => {
// //       stopNotifications?.();
// //       stopAuth();
// //     };
// //   }, []);

// //   async function markAsRead(notificationId: string) {
// //     if (!captainId) return;

// //     try {
// //       await updateDoc(
// //         doc(db, "captain_notifications", notificationId),
// //         { read: true }
// //       );
// //     } catch (markError) {
// //       console.error(
// //         "Unable to mark notification as read:",
// //         markError
// //       );
// //       setError("Unable to mark notification as read.");
// //     }
// //   }

// //   const unreadCount = notifications.filter(
// //     (notification) => !notification.read
// //   ).length;

// //   const visibleNotifications = notifications.filter(
// //     (notification) =>
// //       filter === "all" || !notification.read
// //   );

// //   return (
// //     <main className="min-h-screen bg-gray-50 pb-24">
// //       <header className="border-b border-gray-200 bg-white p-5">
// //         <Link
// //           href="/dashboard"
// //           className="mb-3 inline-block text-sm text-gray-500 hover:text-gray-900"
// //         >
// //           ← Back to Home
// //         </Link>

// //         <div className="flex items-center justify-between gap-3">
// //           <h1 className="text-2xl font-bold text-gray-900">
// //             Inbox
// //           </h1>

// //           {unreadCount > 0 && (
// //             <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
// //               {unreadCount} unread
// //             </span>
// //           )}
// //         </div>

// //         <p className="mt-2 text-sm text-gray-500">
// //           Your orders, rides, and account notifications.
// //         </p>
// //       </header>

// //       <section className="mx-auto max-w-lg p-5">
// //         {captainId && (
// //           <div className="mb-4 flex gap-2">
// //             <button
// //               type="button"
// //               onClick={() => setFilter("all")}
// //               className={`rounded-lg px-4 py-2 text-sm font-medium ${
// //                 filter === "all"
// //                   ? "bg-gray-900 text-white"
// //                   : "bg-white text-gray-700"
// //               }`}
// //             >
// //               All
// //             </button>

// //             <button
// //               type="button"
// //               onClick={() => setFilter("unread")}
// //               className={`rounded-lg px-4 py-2 text-sm font-medium ${
// //                 filter === "unread"
// //                   ? "bg-gray-900 text-white"
// //                   : "bg-white text-gray-700"
// //               }`}
// //             >
// //               Unread ({unreadCount})
// //             </button>
// //           </div>
// //         )}

// //         {error && (
// //           <div
// //             role="alert"
// //             className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
// //           >
// //             {error}
// //           </div>
// //         )}

// //         {loading ? (
// //           <div className="rounded-2xl bg-white p-5 text-sm text-gray-500 shadow-sm">
// //             Loading notifications...
// //           </div>
// //         ) : !captainId ? (
// //           <div className="rounded-2xl bg-white p-5 shadow-sm">
// //             <h2 className="font-bold text-gray-900">
// //               Sign in required
// //             </h2>
// //             <p className="mt-2 text-sm text-gray-500">
// //               Sign in to view your captain notifications.
// //             </p>
// //           </div>
// //         ) : visibleNotifications.length === 0 ? (
// //           <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
// //             <h2 className="font-bold text-gray-900">
// //               {filter === "unread"
// //                 ? "No unread notifications"
// //                 : "No notifications yet"}
// //             </h2>
// //             <p className="mt-2 text-sm leading-6 text-gray-500">
// //               Order, ride, and account notifications will
// //               appear here when your backend records them.
// //             </p>
// //           </div>
// //         ) : (
// //           <div className="space-y-3">
// //             {visibleNotifications.map((notification) => (
// //               <article
// //                 key={notification.id}
// //                 className={`rounded-2xl border p-4 shadow-sm ${
// //                   notification.read
// //                     ? "border-gray-100 bg-white"
// //                     : "border-orange-200 bg-orange-50"
// //                 }`}
// //               >
// //                 <div className="flex items-start justify-between gap-3">
// //                   <div className="min-w-0 flex-1">
// //                     <h2 className="font-semibold text-gray-900">
// //                       {notification.title}
// //                     </h2>

// //                     <p className="mt-2 whitespace-pre-wrap break-words text-sm text-gray-600">
// //                       {notification.body}
// //                     </p>

// //                     <p className="mt-3 text-xs text-gray-400">
// //                       {formatDate(notification.createdAt)}
// //                     </p>
// //                   </div>

// //                   {!notification.read && (
// //                     <span
// //                       aria-label="Unread"
// //                       className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500"
// //                     />
// //                   )}
// //                 </div>

// //                 <div className="mt-4 flex flex-wrap items-center gap-4">
// //                   <Link
// //                     href={notification.route === "/dashboard/jobs"
// //       ? "/dashboard"
// //       : notification.route}
// //                     className="text-sm font-semibold text-orange-700"
// //                   >
// //                     View details →
// //                   </Link>

// //                   {!notification.read && (
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         void markAsRead(notification.id)
// //                       }
// //                       className="text-sm font-medium text-gray-600 hover:text-gray-900"
// //                     >
// //                       Mark as read
// //                     </button>
// //                   )}
// //                 </div>
// //               </article>
// //             ))}
// //           </div>
// //         )}
// //       </section>

// //       <BottomNavigation />
// //     </main>
// //   );
// // }





// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   onAuthStateChanged,
// } from "firebase/auth";
// import {
//   collection,
//   doc,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   updateDoc,
//   where,
//   type Timestamp,
// } from "firebase/firestore";

// import BottomNavigation from "@/components/common/BottomNavigation";
// import { auth, db } from "@/lib/firebase";

// type CaptainNotification = {
//   id: string;
//   captainId: string;
//   title: string;
//   body: string;
//   type: string;
//   route: string;
//   read: boolean;
//   createdAt: Timestamp | null;
//   orderId?: string;
//   assignmentId?: string;
//   jobId?: string;
//   serviceType?: string;
// };

// /** Only allow safe internal paths. */
// function safeRoute(route: unknown): string {
//   if (
//     typeof route !== "string" ||
//     !route.startsWith("/") ||
//     route.startsWith("//") ||
//     route.includes("\\")
//   ) {
//     return "/dashboard/inbox";
//   }

//   return route;
// }

// /**
//  * Map backend routes / notification types to real app routes.
//  * Deep-link with query params when we have IDs.
//  */
// function resolveNotificationHref(
//   notification: CaptainNotification
// ): string {
//   const base = safeRoute(notification.route);

//   if (
//     base === "/dashboard/jobs" ||
//     notification.type === "ORDER_OFFER" ||
//     notification.type === "JOB_OFFER" ||
//     notification.type === "RIDE_OFFER" ||
//     notification.type === "PACKERS_OFFER" ||
//     notification.type === "RENTAL_OFFER" ||
//     notification.type === "LOGISTICS_OFFER"
//   ) {
//     const params = new URLSearchParams();

//     if (notification.orderId) {
//       params.set("orderId", notification.orderId);
//     }

//     if (notification.jobId) {
//       params.set("jobId", notification.jobId);
//     }

//     if (notification.assignmentId) {
//       params.set("assignmentId", notification.assignmentId);
//     }

//     if (notification.serviceType) {
//       params.set("service", notification.serviceType);
//     }

//     const qs = params.toString();

//     return qs ? `/dashboard/jobs?${qs}` : "/dashboard/jobs";
//   }

//   return base;
// }

// function formatDate(timestamp: Timestamp | null): string {
//   if (!timestamp) return "Just now";

//   return timestamp.toDate().toLocaleString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// }

// function serviceBadgeLabel(
//   type: string,
//   serviceType?: string
// ): string | null {
//   const key = (serviceType || type || "").toUpperCase();

//   if (key.includes("ORDER") || key === "DELIVERY") {
//     return "Delivery";
//   }

//   if (key.includes("RIDE")) {
//     return "Ride";
//   }

//   if (key.includes("PACKERS")) {
//     return "Packers & Movers";
//   }

//   if (key.includes("RENTAL")) {
//     return "Rentals";
//   }

//   if (key.includes("LOGISTICS")) {
//     return "Logistics";
//   }

//   return null;
// }

// export default function InboxPage() {
//   const [notifications, setNotifications] = useState<
//     CaptainNotification[]
//   >([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [filter, setFilter] = useState<"all" | "unread">("all");

//   useEffect(() => {
//     let stopNotifications: (() => void) | undefined;

//     const stopAuth = onAuthStateChanged(auth, (user) => {
//       stopNotifications?.();
//       stopNotifications = undefined;

//       setNotifications([]);
//       setError("");
//       setLoading(true);

//       if (!user) {
//         setCaptainId(null);
//         setLoading(false);
//         return;
//       }

//       const currentCaptainId = user.uid;
//       setCaptainId(currentCaptainId);

//       const notificationsQuery = query(
//         collection(db, "captain_notifications"),
//         where("captainId", "==", currentCaptainId),
//         orderBy("createdAt", "desc"),
//         limit(100)
//       );

//       stopNotifications = onSnapshot(
//         notificationsQuery,
//         (snapshot) => {
//           const items: CaptainNotification[] =
//             snapshot.docs.map((item) => {
//               const data = item.data();

//               return {
//                 id: item.id,
//                 captainId: data.captainId,
//                 title:
//                   typeof data.title === "string"
//                     ? data.title
//                     : "JuCaptain Notification",
//                 body:
//                   typeof data.body === "string"
//                     ? data.body
//                     : "",
//                 type:
//                   typeof data.type === "string"
//                     ? data.type
//                     : "general",
//                 route: safeRoute(data.route),
//                 read: data.read === true,
//                 createdAt:
//                   data.createdAt &&
//                   typeof data.createdAt.toDate === "function"
//                     ? (data.createdAt as Timestamp)
//                     : null,
//                 orderId:
//                   typeof data.orderId === "string"
//                     ? data.orderId
//                     : undefined,
//                 assignmentId:
//                   typeof data.assignmentId === "string"
//                     ? data.assignmentId
//                     : undefined,
//                 jobId:
//                   typeof data.jobId === "string"
//                     ? data.jobId
//                     : undefined,
//                 serviceType:
//                   typeof data.serviceType === "string"
//                     ? data.serviceType
//                     : undefined,
//               };
//             });

//           setNotifications(items);
//           setLoading(false);
//           setError("");
//         },
//         (snapshotError) => {
//           console.error(
//             "Captain notification listener failed:",
//             snapshotError
//           );

//           setError(
//             snapshotError.code === "permission-denied"
//               ? "Permission denied. Check Firestore notification rules."
//               : snapshotError.code === "failed-precondition"
//                 ? "A Firestore composite index is required for this query."
//                 : "Unable to load notifications."
//           );

//           setLoading(false);
//         }
//       );
//     });

//     return () => {
//       stopNotifications?.();
//       stopAuth();
//     };
//   }, []);

//   async function markAsRead(notificationId: string) {
//     if (!captainId) return;

//     try {
//       await updateDoc(
//         doc(db, "captain_notifications", notificationId),
//         {
//           read: true,
//         }
//       );
//     } catch (markError) {
//       console.error(
//         "Unable to mark notification as read:",
//         markError
//       );

//       setError("Unable to mark notification as read.");
//     }
//   }

//   const unreadCount = notifications.filter((n) => !n.read).length;

//   const visibleNotifications = notifications.filter(
//     (n) => filter === "all" || !n.read
//   );

//   return (
//     <main className="min-h-screen overflow-x-clip bg-[#FFFAF6] pb-28">

//       {/* PAGE HEADER */}
//       <header className="border-b border-[#F0E5DC] bg-white px-4 py-5 shadow-sm sm:px-6 sm:py-6">
//        <div className="mx-auto w-full max-w-[1600px]">

//           <Link
//             href="/dashboard"
//             className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#C66A19] transition hover:text-[#D96510]"
//           >
//             <span>←</span>
//             Back to Home
//           </Link>

//           {/* NAVY HERO */}
//           <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 text-white shadow-[0_10px_30px_rgba(20,43,73,0.13)] sm:rounded-[26px] sm:p-7 lg:p-8">
//             <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-[#F47B20]/25 blur-3xl" />
//             <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

//             <div className="flex items-center justify-between gap-4">
//               <div className="min-w-0">
//                 <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
//                   <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                   <span className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-100">
//                     JU Captain
//                   </span>
//                 </div>

//                 <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl">
//                   Inbox
//                 </h1>

//                 <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
//                   Your orders, rides, rentals, packers & movers,
//                   logistics and account notifications.
//                 </p>
//               </div>

//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl shadow-sm sm:h-16 sm:w-16 sm:text-4xl">
//                 🔔
//               </div>
//             </div>

//             <div className="mt-6 flex flex-wrap gap-2">
//               <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//                 📋 Updates
//               </span>

//               <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//                 🚗 Service offers
//               </span>

//               <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//                 📦 Job notifications
//               </span>
//             </div>

//             {unreadCount > 0 && (
//               <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-200/20 bg-[#F47B20]/20 px-3.5 py-2 text-xs font-bold text-orange-100">
//                 <span className="h-2 w-2 rounded-full bg-[#FDBA74]" />
//                 {unreadCount} unread notifications
//               </div>
//             )}
//           </section>
//         </div>
//       </header>

//       {/* MAIN CONTENT */}
//       <section className="mx-auto w-full max-w-[1600px] space-y-5 px-4 py-6 sm:px-6 sm:py-7 lg:px-8">

//         {/* FILTERS AND COUNTS */}
//         {captainId && (
//           <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
//             <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//               <div>
//                 <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#D96510]">
//                   Notifications Center
//                 </p>

//                 <h2 className="mt-1 text-lg font-black text-[#142B49]">
//                   Your Notifications
//                 </h2>

//                 <p className="mt-1 text-xs text-[#888078] sm:text-sm">
//                   Stay updated on your latest activity.
//                 </p>
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setFilter("all")}
//                   aria-pressed={filter === "all"}
//                   className={`rounded-full border px-4 py-2.5 text-xs font-extrabold transition ${
//                     filter === "all"
//                       ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.20)]"
//                       : "border-[#F0E5DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
//                   }`}
//                 >
//                   All ({notifications.length})
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setFilter("unread")}
//                   aria-pressed={filter === "unread"}
//                   className={`rounded-full border px-4 py-2.5 text-xs font-extrabold transition ${
//                     filter === "unread"
//                       ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.20)]"
//                       : "border-[#F0E5DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
//                   }`}
//                 >
//                   Unread ({unreadCount})
//                 </button>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* ERROR MESSAGE */}
//         {error && (
//           <div
//             role="alert"
//             className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
//           >
//             <div className="flex items-start gap-3">
//               <span className="text-lg">⚠️</span>
//               <p>{error}</p>
//             </div>
//           </div>
//         )}

//         {/* LOADING */}
//         {loading ? (
//           <div className="flex flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white px-5 py-14 text-center shadow-sm">
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1E6]">
//               <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
//             </div>

//             <p className="mt-4 text-base font-extrabold text-[#142B49]">
//               Loading notifications
//             </p>

//             <p className="mt-1 text-sm text-[#888078]">
//               Please wait while we fetch your latest updates.
//             </p>
//           </div>
//         ) : !captainId ? (
//           /* SIGN IN REQUIRED */
//           <div className="rounded-3xl border border-[#F0E5DC] bg-white px-5 py-12 text-center shadow-sm">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E6] text-3xl">
//               🔐
//             </div>

//             <h2 className="mt-4 text-lg font-black text-[#142B49]">
//               Sign in required
//             </h2>

//             <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#77716B]">
//               Sign in to view your captain notifications.
//             </p>
//           </div>
//         ) : visibleNotifications.length === 0 ? (
//           /* EMPTY STATE */
//           <div className="rounded-3xl border border-[#F0E5DC] bg-white px-5 py-14 text-center shadow-sm">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E6] text-3xl">
//               🔔
//             </div>

//             <h2 className="mt-4 text-lg font-black text-[#142B49]">
//               {filter === "unread"
//                 ? "No unread notifications"
//                 : "No notifications yet"}
//             </h2>

//             <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#888078]">
//               Delivery, ride, rental, packers & movers, and logistics
//               offers will appear here when they are offered to you.
//             </p>

//             {filter === "unread" && (
//               <button
//                 type="button"
//                 onClick={() => setFilter("all")}
//                 className="mt-5 rounded-xl bg-[#FFF1E6] px-5 py-2.5 text-sm font-bold text-[#C66A19] transition hover:bg-[#FFE5D0]"
//               >
//                 View all notifications
//               </button>
//             )}
//           </div>
//         ) : (
//           /* NOTIFICATION LIST */
//           <div className="space-y-3">
//             {visibleNotifications.map((notification) => {
//               const badge = serviceBadgeLabel(
//                 notification.type,
//                 notification.serviceType
//               );

//               const href = resolveNotificationHref(notification);

//               return (
//                 <article
//                   key={notification.id}
//                   className={`group overflow-hidden rounded-2xl border shadow-[0_3px_14px_rgba(60,35,15,0.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
//                     notification.read
//                       ? "border-[#F0E5DC] bg-white"
//                       : "border-[#F3C49F] bg-[#FFFAF6]"
//                   }`}
//                 >
//                   {!notification.read && (
//                     <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] to-[#FFB36F]" />
//                   )}

//                   <div className="p-4 sm:p-5">
//                     <div className="flex items-start gap-3 sm:gap-4">
//                       <div
//                         className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl sm:h-12 sm:w-12 ${
//                           notification.read
//                             ? "bg-[#F6F3F0]"
//                             : "bg-[#FFF0E4]"
//                         }`}
//                       >
//                         {badge === "Ride"
//                           ? "🚗"
//                           : badge === "Delivery"
//                             ? "🛍️"
//                             : badge === "Packers & Movers"
//                               ? "📦"
//                               : badge === "Rentals"
//                                 ? "🚙"
//                                 : badge === "Logistics"
//                                   ? "🚚"
//                                   : "🔔"}
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <h2 className="break-words text-sm font-extrabold text-[#142B49] sm:text-base">
//                             {notification.title}
//                           </h2>

//                           {badge && (
//                             <span className="rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#C66A19]">
//                               {badge}
//                             </span>
//                           )}
//                         </div>

//                         <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#625C56]">
//                           {notification.body}
//                         </p>

//                         <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#99918A]">
//                           <span>🕒</span>
//                           <span>{formatDate(notification.createdAt)}</span>
//                         </div>
//                       </div>

//                       {!notification.read && (
//                         <span
//                           aria-label="Unread"
//                           className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F47B20] ring-4 ring-orange-100"
//                         />
//                       )}
//                     </div>

//                     <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#F0E5DC] pt-4 pl-0 sm:pl-15">
//                       <Link
//                         href={href}
//                         className="inline-flex items-center gap-1 text-sm font-extrabold text-[#C66A19] transition hover:text-[#D96510]"
//                       >
//                         View details
//                         <span className="transition-transform group-hover:translate-x-1">
//                           →
//                         </span>
//                       </Link>

//                       {!notification.read && (
//                         <button
//                           type="button"
//                           onClick={() => void markAsRead(notification.id)}
//                           className="text-sm font-semibold text-[#77716B] transition hover:text-[#142B49]"
//                         >
//                           Mark as read
//                         </button>
//                       )}

//                       {notification.read && (
//                         <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
//                           <span>✓</span>
//                           Read
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         )}
//       </section>

//       <BottomNavigation />
//     </main>
//   );
// }





























"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore";

import BottomNavigation from "@/components/common/BottomNavigation";
import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

type CaptainNotification = {
  id: string;
  captainId: string;
  title: string;
  body: string;
  type: string;
  route: string;
  read: boolean;
  createdAt: Timestamp | null;
  orderId?: string;
  assignmentId?: string;
  jobId?: string;
  serviceType?: string;
};

function safeRoute(route: unknown): string {
  if (
    typeof route !== "string" ||
    !route.startsWith("/") ||
    route.startsWith("//") ||
    route.includes("\\")
  ) {
    return "/dashboard/inbox";
  }

  return route;
}

function resolveNotificationHref(
  notification: CaptainNotification
): string {
  const base = safeRoute(notification.route);

  if (
    base === "/dashboard/jobs" ||
    notification.type === "ORDER_OFFER" ||
    notification.type === "JOB_OFFER" ||
    notification.type === "RIDE_OFFER" ||
    notification.type === "PACKERS_OFFER" ||
    notification.type === "RENTAL_OFFER" ||
    notification.type === "LOGISTICS_OFFER"
  ) {
    const params = new URLSearchParams();

    if (notification.orderId) params.set("orderId", notification.orderId);
    if (notification.jobId) params.set("jobId", notification.jobId);
    if (notification.assignmentId) {
      params.set("assignmentId", notification.assignmentId);
    }
    if (notification.serviceType) {
      params.set("service", notification.serviceType);
    }

    const qs = params.toString();
    return qs ? `/dashboard/jobs?${qs}` : "/dashboard/jobs";
  }

  return base;
}

function formatDate(
  timestamp: Timestamp | null,
  t: (key: any) => string
): string {
  if (!timestamp) return t("inboxJustNow");

  return timestamp.toDate().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function serviceBadgeLabel(
  type: string,
  serviceType: string | undefined,
  t: (key: any) => string
): string | null {
  const key = (serviceType || type || "").toUpperCase();

  if (key.includes("ORDER") || key === "DELIVERY") {
    return t("inboxDelivery");
  }
  if (key.includes("RIDE")) return t("inboxRide");
  if (key.includes("PACKERS")) return t("inboxPackersMovers");
  if (key.includes("RENTAL")) return t("inboxRentals");
  if (key.includes("LOGISTICS")) return t("inboxLogistics");

  return null;
}

export default function InboxPage() {
  const { t } = useLanguage();

  const [notifications, setNotifications] = useState<
    CaptainNotification[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [captainId, setCaptainId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    let stopNotifications: (() => void) | undefined;

    const stopAuth = onAuthStateChanged(auth, (user) => {
      stopNotifications?.();
      stopNotifications = undefined;

      setNotifications([]);
      setError("");
      setLoading(true);

      if (!user) {
        setCaptainId(null);
        setLoading(false);
        return;
      }

      const currentCaptainId = user.uid;
      setCaptainId(currentCaptainId);

      const notificationsQuery = query(
        collection(db, "captain_notifications"),
        where("captainId", "==", currentCaptainId),
        orderBy("createdAt", "desc"),
        limit(100)
      );

      stopNotifications = onSnapshot(
        notificationsQuery,
        (snapshot) => {
          const items: CaptainNotification[] = snapshot.docs.map((item) => {
            const data = item.data();

            return {
              id: item.id,
              captainId: data.captainId,
              title:
                typeof data.title === "string"
                  ? data.title
                  : t("inboxDefaultNotificationTitle"),
              body: typeof data.body === "string" ? data.body : "",
              type: typeof data.type === "string" ? data.type : "general",
              route: safeRoute(data.route),
              read: data.read === true,
              createdAt:
                data.createdAt &&
                typeof data.createdAt.toDate === "function"
                  ? (data.createdAt as Timestamp)
                  : null,
              orderId:
                typeof data.orderId === "string" ? data.orderId : undefined,
              assignmentId:
                typeof data.assignmentId === "string"
                  ? data.assignmentId
                  : undefined,
              jobId:
                typeof data.jobId === "string" ? data.jobId : undefined,
              serviceType:
                typeof data.serviceType === "string"
                  ? data.serviceType
                  : undefined,
            };
          });

          setNotifications(items);
          setLoading(false);
          setError("");
        },
        (snapshotError) => {
          console.error(
            "Captain notification listener failed:",
            snapshotError
          );

          setError(
            snapshotError.code === "permission-denied"
              ? t("inboxPermissionDenied")
              : snapshotError.code === "failed-precondition"
                ? t("inboxIndexRequired")
                : t("inboxLoadFailed")
          );

          setLoading(false);
        }
      );
    });

    return () => {
      stopNotifications?.();
      stopAuth();
    };
  }, [t]);

  async function markAsRead(notificationId: string) {
    if (!captainId) return;

    try {
      await updateDoc(
        doc(db, "captain_notifications", notificationId),
        { read: true }
      );
    } catch (markError) {
      console.error(
        "Unable to mark notification as read:",
        markError
      );
      setError(t("inboxMarkReadFailed"));
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  const visibleNotifications = notifications.filter(
    (n) => filter === "all" || !n.read
  );

  return (
    <main className="min-h-screen overflow-x-clip bg-[#FFFAF6] pb-28">
      <header className="border-b border-[#F0E5DC] bg-white px-4 py-5 shadow-sm sm:px-6 sm:py-6">
        <div className="mx-auto w-full max-w-[1600px]">
          <Link
            href="/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#C66A19] transition hover:text-[#D96510]"
          >
            <span>←</span>
            {t("inboxBackHome")}
          </Link>

          <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 text-white shadow-[0_10px_30px_rgba(20,43,73,0.13)] sm:rounded-[26px] sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-56 w-56 rounded-full bg-[#F47B20]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-100">
                    JU Captain
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl">
                  {t("inboxTitle")}
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
                  {t("inboxHeroDescription")}
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl shadow-sm sm:h-16 sm:w-16 sm:text-4xl">
                🔔
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                📋 {t("inboxUpdates")}
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                🚗 {t("inboxServiceOffers")}
              </span>
              <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                📦 {t("inboxJobNotifications")}
              </span>
            </div>

            {unreadCount > 0 && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-200/20 bg-[#F47B20]/20 px-3.5 py-2 text-xs font-bold text-orange-100">
                <span className="h-2 w-2 rounded-full bg-[#FDBA74]" />
                {unreadCount} {t("inboxUnreadNotifications")}
              </div>
            )}
          </section>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1600px] space-y-5 px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        {captainId && (
          <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#D96510]">
                  {t("inboxNotificationsCenter")}
                </p>
                <h2 className="mt-1 text-lg font-black text-[#142B49]">
                  {t("inboxYourNotifications")}
                </h2>
                <p className="mt-1 text-xs text-[#888078] sm:text-sm">
                  {t("inboxStayUpdated")}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  aria-pressed={filter === "all"}
                  className={`rounded-full border px-4 py-2.5 text-xs font-extrabold transition ${
                    filter === "all"
                      ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.20)]"
                      : "border-[#F0E5DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
                  }`}
                >
                  {t("inboxAll")} ({notifications.length})
                </button>

                <button
                  type="button"
                  onClick={() => setFilter("unread")}
                  aria-pressed={filter === "unread"}
                  className={`rounded-full border px-4 py-2.5 text-xs font-extrabold transition ${
                    filter === "unread"
                      ? "border-[#F47B20] bg-[#F47B20] text-white shadow-[0_4px_12px_rgba(244,123,32,0.20)]"
                      : "border-[#F0E5DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFF8F2]"
                  }`}
                >
                  {t("inboxUnread")} ({unreadCount})
                </button>
              </div>
            </div>
          </section>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
          >
            <div className="flex items-start gap-3">
              <span className="text-lg">⚠️</span>
              <p>{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white px-5 py-14 text-center shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1E6]">
              <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
            </div>
            <p className="mt-4 text-base font-extrabold text-[#142B49]">
              {t("inboxLoading")}
            </p>
            <p className="mt-1 text-sm text-[#888078]">
              {t("inboxPleaseWait")}
            </p>
          </div>
        ) : !captainId ? (
          <div className="rounded-3xl border border-[#F0E5DC] bg-white px-5 py-12 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E6] text-3xl">
              🔐
            </div>
            <h2 className="mt-4 text-lg font-black text-[#142B49]">
              {t("inboxSignInRequired")}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#77716B]">
              {t("inboxSignInDescription")}
            </p>
          </div>
        ) : visibleNotifications.length === 0 ? (
          <div className="rounded-3xl border border-[#F0E5DC] bg-white px-5 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E6] text-3xl">
              🔔
            </div>
            <h2 className="mt-4 text-lg font-black text-[#142B49]">
              {filter === "unread"
                ? t("inboxNoUnread")
                : t("inboxNoNotifications")}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#888078]">
              {t("inboxEmptyDescription")}
            </p>

            {filter === "unread" && (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-5 rounded-xl bg-[#FFF1E6] px-5 py-2.5 text-sm font-bold text-[#C66A19] transition hover:bg-[#FFE5D0]"
              >
                {t("inboxViewAll")}
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {visibleNotifications.map((notification) => {
              const badge = serviceBadgeLabel(
                notification.type,
                notification.serviceType,
                t
              );

              const href = resolveNotificationHref(notification);

              return (
                <article
                  key={notification.id}
                  className={`group overflow-hidden rounded-2xl border shadow-[0_3px_14px_rgba(60,35,15,0.035)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    notification.read
                      ? "border-[#F0E5DC] bg-white"
                      : "border-[#F3C49F] bg-[#FFFAF6]"
                  }`}
                >
                  {!notification.read && (
                    <div className="h-1 w-full bg-gradient-to-r from-[#F47B20] to-[#FFB36F]" />
                  )}

                  <div className="p-4 sm:p-5">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl sm:h-12 sm:w-12 ${
                          notification.read
                            ? "bg-[#F6F3F0]"
                            : "bg-[#FFF0E4]"
                        }`}
                      >
                        {badge === t("inboxRide")
                          ? "🚗"
                          : badge === t("inboxDelivery")
                            ? "🛍️"
                            : badge === t("inboxPackersMovers")
                              ? "📦"
                              : badge === t("inboxRentals")
                                ? "🚙"
                                : badge === t("inboxLogistics")
                                  ? "🚚"
                                  : "🔔"}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="break-words text-sm font-extrabold text-[#142B49] sm:text-base">
                            {notification.title}
                          </h2>

                          {badge && (
                            <span className="rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#C66A19]">
                              {badge}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#625C56]">
                          {notification.body}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#99918A]">
                          <span>🕒</span>
                          <span>
                            {formatDate(notification.createdAt, t)}
                          </span>
                        </div>
                      </div>

                      {!notification.read && (
                        <span
                          aria-label={t("inboxUnread")}
                          className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F47B20] ring-4 ring-orange-100"
                        />
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#F0E5DC] pt-4 pl-0 sm:pl-15">
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1 text-sm font-extrabold text-[#C66A19] transition hover:text-[#D96510]"
                      >
                        {t("inboxViewDetails")}
                        <span className="transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </Link>

                      {!notification.read && (
                        <button
                          type="button"
                          onClick={() => void markAsRead(notification.id)}
                          className="text-sm font-semibold text-[#77716B] transition hover:text-[#142B49]"
                        >
                          {t("inboxMarkAsRead")}
                        </button>
                      )}

                      {notification.read && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <span>✓</span>
                          {t("inboxRead")}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <BottomNavigation />
    </main>
  );
}