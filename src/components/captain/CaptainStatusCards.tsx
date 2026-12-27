
// // "use client";

// // import { useEffect, useState } from "react";
// // import { doc, onSnapshot } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { formatPaise } from "@/utils/currency";

// // type Tier = { count: number; bonusPaise: number };

// // interface Inc {
// //   enabled?: boolean;
// //   daily?: Tier[];
// //   weekly?: Tier[];
// // }

// // const IST = 19_800_000;

// // const dayKey = () =>
// //   new Date(Date.now() + IST).toISOString().slice(0, 10);

// // const weekKey = () => {
// //   const d = new Date(Date.now() + IST);
// //   d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
// //   return d.toISOString().slice(0, 10);
// // };

// // function Bar({
// //   label,
// //   value,
// //   tiers,
// // }: {
// //   label: string;
// //   value: number;
// //   tiers: Tier[];
// // }) {
// //   const next = [...tiers]
// //     .sort((a, b) => a.count - b.count)
// //     .find((t) => t.count > value);

// //   if (!next) {
// //     return (
// //       <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
// //         <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-lg font-bold text-emerald-700">
// //           ✓
// //         </span>
// //         <div>
// //           <p className="text-sm font-extrabold text-emerald-800">
// //             {label}
// //           </p>
// //           <p className="mt-0.5 text-xs font-medium text-emerald-700">
// //             All available bonuses earned!
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const pct = Math.min(100, Math.round((value / next.count) * 100));

// //   return (
// //     <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
// //       <div className="flex flex-wrap items-center justify-between gap-3">
// //         <div>
// //           <p className="text-sm font-extrabold text-[#172B49]">
// //             {label}
// //           </p>
// //           <p className="mt-1 text-xs font-medium text-[#888]">
// //             {value} of {next.count} trips completed
// //           </p>
// //         </div>

// //         <div className="rounded-xl border border-orange-100 bg-white px-3 py-2">
// //           <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
// //             Next reward
// //           </p>
// //           <p className="mt-0.5 text-sm font-black text-[#D96510]">
// //             {formatPaise(next.bonusPaise)}
// //           </p>
// //         </div>
// //       </div>

// //       <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#F0E5DC]">
// //         <div
// //           className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFAA64] transition-all duration-300"
// //           style={{ width: `${pct}%` }}
// //         />
// //       </div>

// //       <div className="mt-2 flex items-center justify-between">
// //         <span className="text-[10px] font-semibold text-[#999]">
// //           Progress
// //         </span>
// //         <span className="text-xs font-extrabold text-[#D96510]">
// //           {pct}%
// //         </span>
// //       </div>
// //     </div>
// //   );
// // }

// // function AlertCard({
// //   type,
// //   icon,
// //   title,
// //   children,
// // }: {
// //   type: "danger" | "warning" | "success";
// //   icon: string;
// //   title: string;
// //   children: React.ReactNode;
// // }) {
// //   const styles = {
// //     danger: {
// //       border: "border-red-200",
// //       background: "bg-white",
// //       iconBg: "bg-red-50",
// //       iconText: "text-red-600",
// //       title: "text-red-800",
// //       body: "text-red-700",
// //       accent: "bg-red-500",
// //       label: "ACTION REQUIRED",
// //       labelStyle: "bg-red-50 text-red-700",
// //     },
// //     warning: {
// //       border: "border-amber-200",
// //       background: "bg-white",
// //       iconBg: "bg-amber-50",
// //       iconText: "text-amber-600",
// //       title: "text-amber-800",
// //       body: "text-amber-700",
// //       accent: "bg-amber-400",
// //       label: "REMINDER",
// //       labelStyle: "bg-amber-50 text-amber-700",
// //     },
// //     success: {
// //       border: "border-emerald-200",
// //       background: "bg-white",
// //       iconBg: "bg-emerald-50",
// //       iconText: "text-emerald-600",
// //       title: "text-emerald-800",
// //       body: "text-emerald-700",
// //       accent: "bg-emerald-500",
// //       label: "ACTIVE",
// //       labelStyle: "bg-emerald-50 text-emerald-700",
// //     },
// //   };

// //   const style = styles[type];

// //   return (
// //     <div
// //       className={`relative flex overflow-hidden rounded-2xl border ${style.border} ${style.background} shadow-sm transition-shadow hover:shadow-md`}
// //     >
// //       <div className={`w-1 shrink-0 ${style.accent}`} />

// //       <div className="flex min-w-0 flex-1 items-start gap-3 p-4 sm:gap-4 sm:p-5">
// //         <span
// //           className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} text-xl font-black`}
// //         >
// //           {icon}
// //         </span>

// //         <div className="min-w-0 flex-1">
// //           <div className="flex flex-wrap items-center gap-2">
// //             <h3 className={`text-sm font-extrabold ${style.title}`}>
// //               {title}
// //             </h3>
// //             <span
// //               className={`rounded-full px-2 py-1 text-[9px] font-extrabold tracking-wide ${style.labelStyle}`}
// //             >
// //               {style.label}
// //             </span>
// //           </div>

// //           <div className={`mt-2 text-xs leading-6 ${style.body}`}>
// //             {children}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default function CaptainStatusCards() {
// //   const [id, setId] = useState<string | null>(null);
// //   const [c, setC] = useState<any>(null);
// //   const [inc, setInc] = useState<Inc | null>(null);
// //   const [warnDays, setWarnDays] = useState(15);

// //   useEffect(() => subscribeCaptainId(setId), []);

// //   useEffect(() => {
// //     if (!id) return;

// //     return onSnapshot(
// //       doc(db, "captains", id),
// //       (s) => setC(s.data() ?? null),
// //       () => setC(null)
// //     );
// //   }, [id]);

// //   useEffect(
// //     () =>
// //       onSnapshot(
// //         doc(db, "erp_config", "captain_extra"),
// //         (s) => {
// //           setInc((s.data()?.incentives as Inc) ?? null);
// //           setWarnDays(Number(s.data()?.docs?.warnDays ?? 15));
// //         },
// //         () => setInc(null)
// //       ),
// //     []
// //   );

// //   if (!c) return null;

// //   const now = Date.now();
// //   const suspended = Number(c.suspendedUntilMs ?? 0) > now;
// //   const sub = c.activeSubscription;

// //   const subActive =
// //     sub?.status === "ACTIVE" &&
// //     Number(sub.expiresAtMs ?? 0) > now;

// //   const daysLeft = subActive
// //     ? Math.ceil((Number(sub.expiresAtMs) - now) / 86_400_000)
// //     : 0;

// //   const docs = Object.entries(
// //     (c.documents ?? {}) as Record<string, { expiresAtMs?: number }>
// //   )
// //     .map(([t, v]) => ({
// //       t,
// //       days: v?.expiresAtMs
// //         ? Math.ceil((Number(v.expiresAtMs) - now) / 86_400_000)
// //         : null,
// //     }))
// //     .filter((d) => d.days !== null && (d.days as number) <= warnDays)
// //     .sort((a, b) => (a.days as number) - (b.days as number));

// //   const dTrips =
// //     c.incentive?.dayKey === dayKey()
// //       ? Number(c.incentive.dayTrips ?? 0)
// //       : 0;

// //   const wTrips =
// //     c.incentive?.weekKey === weekKey()
// //       ? Number(c.incentive.weekTrips ?? 0)
// //       : 0;

// //   const alertCount =
// //     Number(suspended) +
// //     Number(!!c.gpsFlagged) +
// //     Number(!!c.docsExpired) +
// //     Number(!c.docsExpired && docs.length > 0);

// //   return (
// //     <div className="w-full space-y-5">

// //       {/* NOTIFICATIONS HEADER */}
// //       <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-5 text-white shadow-lg sm:p-6">
// //         <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //         <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

// //         <div className="relative flex items-center justify-between gap-4">
// //           <div>
// //             <div className="flex items-center gap-2">
// //               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //               <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFAA64]">
// //                 JU CAPTAIN
// //               </p>
// //             </div>

// //             <h2 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">
// //               Account Notifications
// //             </h2>

// //             <p className="mt-1.5 max-w-lg text-xs leading-5 text-slate-300">
// //               Important updates about your account, documents and rewards.
// //             </p>
// //           </div>

// //           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl">
// //             🔔
// //           </div>
// //         </div>

// //         <div className="relative mt-5 flex flex-wrap gap-2">
// //           <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2">
// //             <span className="h-2 w-2 rounded-full bg-red-400" />
// //             <span className="text-[11px] font-bold text-white">
// //               {alertCount} account alert{alertCount !== 1 ? "s" : ""}
// //             </span>
// //           </div>

// //           {subActive && (
// //             <div className="flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-400/10 px-3 py-2">
// //               <span className="text-xs">✓</span>
// //               <span className="text-[11px] font-bold text-emerald-100">
// //                 Plan active
// //               </span>
// //             </div>
// //           )}
// //         </div>

// //         <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
// //       </section>

// //       {/* ACCOUNT ALERTS */}
// //       <section className="space-y-3">
// //         <div className="flex items-center justify-between gap-3 px-1">
// //           <div>
// //             <h3 className="text-sm font-extrabold text-[#172B49]">
// //               Account & Document Updates
// //             </h3>
// //             <p className="mt-1 text-xs text-[#888]">
// //               Important information about your captain account
// //             </p>
// //           </div>

// //           {alertCount > 0 && (
// //             <span className="shrink-0 rounded-full bg-red-50 px-3 py-1.5 text-[10px] font-extrabold text-red-600">
// //               {alertCount} ALERT{alertCount !== 1 ? "S" : ""}
// //             </span>
// //           )}
// //         </div>

// //         {suspended && (
// //           <AlertCard
// //             type="danger"
// //             icon="!"
// //             title="Account temporarily paused"
// //           >
// //             Account paused until{" "}
// //             {new Date(Number(c.suspendedUntilMs)).toLocaleString()} due to
// //             cancellations.
// //           </AlertCard>
// //         )}

// //         {c.gpsFlagged && (
// //           <AlertCard
// //             type="danger"
// //             icon="!"
// //             title="Location verification required"
// //           >
// //             Your location looked unreliable and your account is under review.
// //             Raise a support request to restore access.
// //           </AlertCard>
// //         )}

// //         {c.docsExpired && (
// //           <AlertCard
// //             type="danger"
// //             icon="!"
// //             title="Documents expired"
// //           >
// //             Expired: {(c.docsExpiredList ?? []).join(", ") || "a document"}.
// //             Upload the renewed document to go online.
// //           </AlertCard>
// //         )}

// //         {!c.docsExpired && docs.length > 0 && (
// //           <AlertCard
// //             type="warning"
// //             icon="!"
// //             title="Document expiry reminder"
// //           >
// //             {docs
// //               .map(
// //                 (d) =>
// //                   `${d.t} expires in ${Math.max(0, d.days as number)} day(s)`
// //               )
// //               .join(" · ")}
// //           </AlertCard>
// //         )}

// //         {subActive && (
// //           <AlertCard
// //             type="success"
// //             icon="✓"
// //             title="Zero-commission plan active"
// //           >
// //             {sub.planName} · {daysLeft} day
// //             {daysLeft > 1 ? "s" : ""} left
// //           </AlertCard>
// //         )}

// //         {alertCount === 0 && !subActive && (
// //           <div className="flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
// //             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
// //               ✓
// //             </div>
// //             <div>
// //               <h3 className="text-sm font-extrabold text-[#172B49]">
// //                 No account alerts
// //               </h3>
// //               <p className="mt-1 text-xs leading-5 text-[#888]">
// //                 You currently have no urgent account or document notifications.
// //               </p>
// //             </div>
// //           </div>
// //         )}
// //       </section>

// //       {/* INCENTIVES */}
// //       {inc?.enabled &&
// //         ((inc.daily?.length ?? 0) > 0 ||
// //           (inc.weekly?.length ?? 0) > 0) && (
// //           <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

// //             <div className="relative overflow-hidden bg-gradient-to-r from-[#172B49] to-[#213F60] p-5 text-white sm:p-6">
// //               <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#F47B20]/20 blur-2xl" />

// //               <div className="relative flex items-center gap-4">
// //                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl">
// //                   🏆
// //                 </div>

// //                 <div>
// //                   <h3 className="text-base font-black">
// //                     Incentives & Rewards
// //                   </h3>
// //                   <p className="mt-1 text-xs text-slate-300">
// //                     Complete more trips and earn extra bonuses.
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-3 py-1.5">
// //                 <span className="text-sm">🎯</span>
// //                 <span className="text-[10px] font-bold text-orange-100">
// //                   Your reward progress
// //                 </span>
// //               </div>
// //             </div>

// //             <div className="space-y-5 p-4 sm:p-6">
// //               {(inc.daily?.length ?? 0) > 0 && (
// //                 <div className="space-y-3">
// //                   <div className="flex items-center justify-between">
// //                     <p className="text-xs font-extrabold uppercase tracking-wider text-[#172B49]">
// //                       Daily target
// //                     </p>
// //                     <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[10px] font-bold text-[#D96510]">
// //                       Today
// //                     </span>
// //                   </div>

// //                   <Bar
// //                     label="Daily trips"
// //                     value={dTrips}
// //                     tiers={inc.daily!}
// //                   />
// //                 </div>
// //               )}

// //               {(inc.daily?.length ?? 0) > 0 &&
// //                 (inc.weekly?.length ?? 0) > 0 && (
// //                   <div className="border-t border-dashed border-[#F0E5DC]" />
// //                 )}

// //               {(inc.weekly?.length ?? 0) > 0 && (
// //                 <div className="space-y-3">
// //                   <div className="flex items-center justify-between">
// //                     <p className="text-xs font-extrabold uppercase tracking-wider text-[#172B49]">
// //                       Weekly target
// //                     </p>
// //                     <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[10px] font-bold text-[#D96510]">
// //                       This week
// //                     </span>
// //                   </div>

// //                   <Bar
// //                     label="Weekly trips"
// //                     value={wTrips}
// //                     tiers={inc.weekly!}
// //                   />
// //                 </div>
// //               )}
// //             </div>
// //           </section>
// //         )}
// //     </div>
// //   );
// // }












// "use client";

// import { useEffect, useState } from "react";
// import { doc, onSnapshot } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { formatPaise } from "@/utils/currency";

// type Tier = { count: number; bonusPaise: number };

// interface Inc {
//   enabled?: boolean;
//   daily?: Tier[];
//   weekly?: Tier[];
// }

// const IST = 19_800_000;

// const dayKey = () =>
//   new Date(Date.now() + IST).toISOString().slice(0, 10);

// const weekKey = () => {
//   const d = new Date(Date.now() + IST);
//   d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
//   return d.toISOString().slice(0, 10);
// };

// function Bar({
//   label,
//   value,
//   tiers,
// }: {
//   label: string;
//   value: number;
//   tiers: Tier[];
// }) {
//   const next = [...tiers]
//     .sort((a, b) => a.count - b.count)
//     .find((t) => t.count > value);

//   if (!next) {
//     return (
//       <div className="flex items-center gap-2.5 rounded-lg border border-emerald-100 bg-emerald-50 p-2.5 sm:gap-3 sm:rounded-xl sm:p-3">
//         <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-base font-bold text-emerald-700 sm:h-9 sm:w-9 sm:rounded-xl sm:text-lg">
//           ✓
//         </span>
//         <div>
//           <p className="text-xs font-extrabold text-emerald-800 sm:text-sm">
//             {label}
//           </p>
//           <p className="mt-0.5 text-[10px] font-medium text-emerald-700 sm:text-xs">
//             All available bonuses earned!
//           </p>
//         </div>
//       </div>
//     );
//   }

//   const pct = Math.min(100, Math.round((value / next.count) * 100));

//   return (
//     <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:rounded-2xl sm:p-4">
//       <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
//         <div>
//           <p className="text-xs font-extrabold text-[#172B49] sm:text-sm">
//             {label}
//           </p>
//           <p className="mt-1 text-[10px] font-medium text-[#888] sm:text-xs">
//             {value} of {next.count} trips completed
//           </p>
//         </div>

//         <div className="rounded-lg border border-orange-100 bg-white px-2.5 py-1.5 sm:rounded-xl sm:px-3 sm:py-2">
//           <p className="text-[8px] font-bold uppercase tracking-wider text-[#999] sm:text-[9px]">
//             Next reward
//           </p>
//           <p className="mt-0.5 text-xs font-black text-[#D96510] sm:text-sm">
//             {formatPaise(next.bonusPaise)}
//           </p>
//         </div>
//       </div>

//       <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F0E5DC] sm:mt-4 sm:h-3">
//         <div
//           className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFAA64] transition-all duration-300"
//           style={{ width: `${pct}%` }}
//         />
//       </div>

//       <div className="mt-1.5 flex items-center justify-between sm:mt-2">
//         <span className="text-[9px] font-semibold text-[#999] sm:text-[10px]">
//           Progress
//         </span>
//         <span className="text-[11px] font-extrabold text-[#D96510] sm:text-xs">
//           {pct}%
//         </span>
//       </div>
//     </div>
//   );
// }

// function AlertCard({
//   type,
//   icon,
//   title,
//   children,
// }: {
//   type: "danger" | "warning" | "success";
//   icon: string;
//   title: string;
//   children: React.ReactNode;
// }) {
//   const styles = {
//     danger: {
//       border: "border-red-200",
//       background: "bg-white",
//       iconBg: "bg-red-50",
//       iconText: "text-red-600",
//       title: "text-red-800",
//       body: "text-red-700",
//       accent: "bg-red-500",
//       label: "ACTION REQUIRED",
//       labelStyle: "bg-red-50 text-red-700",
//     },
//     warning: {
//       border: "border-amber-200",
//       background: "bg-white",
//       iconBg: "bg-amber-50",
//       iconText: "text-amber-600",
//       title: "text-amber-800",
//       body: "text-amber-700",
//       accent: "bg-amber-400",
//       label: "REMINDER",
//       labelStyle: "bg-amber-50 text-amber-700",
//     },
//     success: {
//       border: "border-emerald-200",
//       background: "bg-white",
//       iconBg: "bg-emerald-50",
//       iconText: "text-emerald-600",
//       title: "text-emerald-800",
//       body: "text-emerald-700",
//       accent: "bg-emerald-500",
//       label: "ACTIVE",
//       labelStyle: "bg-emerald-50 text-emerald-700",
//     },
//   };

//   const style = styles[type];

//   return (
//     <div
//       className={`relative flex overflow-hidden rounded-xl border ${style.border} ${style.background} shadow-sm transition-shadow hover:shadow-md sm:rounded-2xl`}
//     >
//       <div className={`w-1 shrink-0 ${style.accent}`} />

//       <div className="flex min-w-0 flex-1 items-start gap-2.5 p-3 sm:gap-4 sm:p-5">
//         <span
//           className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.iconBg} ${style.iconText} text-lg font-black sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl`}
//         >
//           {icon}
//         </span>

//         <div className="min-w-0 flex-1">
//           <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
//             <h3 className={`text-xs font-extrabold sm:text-sm ${style.title}`}>
//               {title}
//             </h3>
//             <span
//               className={`rounded-full px-2 py-1 text-[8px] font-extrabold tracking-wide sm:text-[9px] ${style.labelStyle}`}
//             >
//               {style.label}
//             </span>
//           </div>

//           <div className={`mt-1.5 text-[11px] leading-5 sm:mt-2 sm:text-xs sm:leading-6 ${style.body}`}>
//             {children}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function CaptainStatusCards() {
//   const [id, setId] = useState<string | null>(null);
//   const [c, setC] = useState<any>(null);
//   const [inc, setInc] = useState<Inc | null>(null);
//   const [warnDays, setWarnDays] = useState(15);

//   useEffect(() => subscribeCaptainId(setId), []);

//   useEffect(() => {
//     if (!id) return;

//     return onSnapshot(
//       doc(db, "captains", id),
//       (s) => setC(s.data() ?? null),
//       () => setC(null)
//     );
//   }, [id]);

//   useEffect(
//     () =>
//       onSnapshot(
//         doc(db, "erp_config", "captain_extra"),
//         (s) => {
//           setInc((s.data()?.incentives as Inc) ?? null);
//           setWarnDays(Number(s.data()?.docs?.warnDays ?? 15));
//         },
//         () => setInc(null)
//       ),
//     []
//   );

//   if (!c) return null;

//   const now = Date.now();
//   const suspended = Number(c.suspendedUntilMs ?? 0) > now;
//   const sub = c.activeSubscription;

//   const subActive =
//     sub?.status === "ACTIVE" &&
//     Number(sub.expiresAtMs ?? 0) > now;

//   const daysLeft = subActive
//     ? Math.ceil((Number(sub.expiresAtMs) - now) / 86_400_000)
//     : 0;

//   const docs = Object.entries(
//     (c.documents ?? {}) as Record<string, { expiresAtMs?: number }>
//   )
//     .map(([t, v]) => ({
//       t,
//       days: v?.expiresAtMs
//         ? Math.ceil((Number(v.expiresAtMs) - now) / 86_400_000)
//         : null,
//     }))
//     .filter((d) => d.days !== null && (d.days as number) <= warnDays)
//     .sort((a, b) => (a.days as number) - (b.days as number));

//   const dTrips =
//     c.incentive?.dayKey === dayKey()
//       ? Number(c.incentive.dayTrips ?? 0)
//       : 0;

//   const wTrips =
//     c.incentive?.weekKey === weekKey()
//       ? Number(c.incentive.weekTrips ?? 0)
//       : 0;

//   const alertCount =
//     Number(suspended) +
//     Number(!!c.gpsFlagged) +
//     Number(!!c.docsExpired) +
//     Number(!c.docsExpired && docs.length > 0);

//   return (
//     <div className="w-full space-y-3 sm:space-y-4">

//       {/* Notifications Header */}
//       <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-2.5 text-white shadow-md sm:rounded-2xl sm:p-4 lg:p-5">
//         <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

//         <div className="relative flex items-center justify-between gap-2 sm:gap-3">
//           <div className="min-w-0">
//             <div className="flex items-center gap-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20] sm:h-2 sm:w-2" />
//               <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFAA64] sm:text-[9px]">
//                 JU CAPTAIN
//               </p>
//             </div>

//             <h2 className="mt-1 text-sm font-black tracking-tight sm:mt-1.5 sm:text-lg lg:text-xl">
//               Account Notifications
//             </h2>

//             <p className="mt-0.5 max-w-lg text-[9px] leading-3.5 text-slate-300 sm:mt-1 sm:text-[10px] sm:leading-4">
//               Important updates about your account, documents and rewards.
//             </p>
//           </div>

//           <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-base sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg">
//             🔔
//           </div>
//         </div>

//         <div className="relative mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
//           <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/10 px-2 py-1 sm:rounded-lg sm:px-2.5 sm:py-1.5">
//             <span className="h-1.5 w-1.5 rounded-full bg-red-400 sm:h-2 sm:w-2" />
//             <span className="text-[9px] font-bold text-white sm:text-[10px]">
//               {alertCount} account alert{alertCount !== 1 ? "s" : ""}
//             </span>
//           </div>

//           {subActive && (
//             <div className="flex items-center gap-1.5 rounded-md border border-emerald-300/20 bg-emerald-400/10 px-2 py-1 sm:rounded-lg sm:px-2.5 sm:py-1.5">
//               <span className="text-xs">✓</span>
//               <span className="text-[10px] font-bold text-emerald-100 sm:text-[11px]">
//                 Plan active
//               </span>
//             </div>
//           )}
//         </div>

//         <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
//       </section>

//       {/* Account Alerts */}
//       <section className="space-y-2.5 sm:space-y-3">
//         <div className="flex items-center justify-between gap-3 px-1">
//           <div>
//             <h3 className="text-xs font-extrabold text-[#172B49] sm:text-sm">
//               Account & Document Updates
//             </h3>
//             <p className="mt-1 text-[10px] text-[#888] sm:text-xs">
//               Important information about your captain account
//             </p>
//           </div>

//           {alertCount > 0 && (
//             <span className="shrink-0 rounded-full bg-red-50 px-2.5 py-1 text-[9px] font-extrabold text-red-600 sm:px-3 sm:py-1.5 sm:text-[10px]">
//               {alertCount} ALERT{alertCount !== 1 ? "S" : ""}
//             </span>
//           )}
//         </div>

//         {suspended && (
//           <AlertCard type="danger" icon="!" title="Account temporarily paused">
//             Account paused until{" "}
//             {new Date(Number(c.suspendedUntilMs)).toLocaleString()} due to
//             cancellations.
//           </AlertCard>
//         )}

//         {c.gpsFlagged && (
//           <AlertCard type="danger" icon="!" title="Location verification required">
//             Your location looked unreliable and your account is under review.
//             Raise a support request to restore access.
//           </AlertCard>
//         )}

//         {c.docsExpired && (
//           <AlertCard type="danger" icon="!" title="Documents expired">
//             Expired: {(c.docsExpiredList ?? []).join(", ") || "a document"}.
//             Upload the renewed document to go online.
//           </AlertCard>
//         )}

//         {!c.docsExpired && docs.length > 0 && (
//           <AlertCard type="warning" icon="!" title="Document expiry reminder">
//             {docs
//               .map(
//                 (d) =>
//                   `${d.t} expires in ${Math.max(0, d.days as number)} day(s)`
//               )
//               .join(" · ")}
//           </AlertCard>
//         )}

//         {subActive && (
//           <AlertCard type="success" icon="✓" title="Zero-commission plan active">
//             {sub.planName} · {daysLeft} day
//             {daysLeft > 1 ? "s" : ""} left
//           </AlertCard>
//         )}

//         {alertCount === 0 && !subActive && (
//           <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-3 shadow-sm sm:gap-4 sm:rounded-2xl sm:p-5">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
//               ✓
//             </div>
//             <div>
//               <h3 className="text-xs font-extrabold text-[#172B49] sm:text-sm">
//                 No account alerts
//               </h3>
//               <p className="mt-1 text-[10px] leading-4 text-[#888] sm:text-xs sm:leading-5">
//                 You currently have no urgent account or document notifications.
//               </p>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Incentives */}
//       {inc?.enabled &&
//         ((inc.daily?.length ?? 0) > 0 ||
//           (inc.weekly?.length ?? 0) > 0) && (
//           <section className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm sm:rounded-3xl">

//             <div className="relative overflow-hidden bg-gradient-to-r from-[#172B49] to-[#213F60] p-3.5 text-white sm:p-6">
//               <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#F47B20]/20 blur-2xl" />

//               <div className="relative flex items-center gap-2.5 sm:gap-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
//                   🏆
//                 </div>

//                 <div className="min-w-0">
//                   <h3 className="text-sm font-black sm:text-base">
//                     Incentives & Rewards
//                   </h3>
//                   <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
//                     Complete more trips and earn extra bonuses.
//                   </p>
//                 </div>
//               </div>

//               <div className="relative mt-3 inline-flex items-center gap-2 rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1 sm:mt-4 sm:px-3 sm:py-1.5">
//                 <span className="text-xs">🎯</span>
//                 <span className="text-[9px] font-bold text-orange-100 sm:text-[10px]">
//                   Your reward progress
//                 </span>
//               </div>
//             </div>

//             <div className="space-y-4 p-3.5 sm:space-y-5 sm:p-6">
//               {(inc.daily?.length ?? 0) > 0 && (
//                 <div className="space-y-2.5 sm:space-y-3">
//                   <div className="flex items-center justify-between">
//                     <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#172B49] sm:text-xs">
//                       Daily target
//                     </p>
//                     <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[9px] font-bold text-[#D96510] sm:text-[10px]">
//                       Today
//                     </span>
//                   </div>

//                   <Bar
//                     label="Daily trips"
//                     value={dTrips}
//                     tiers={inc.daily!}
//                   />
//                 </div>
//               )}

//               {(inc.daily?.length ?? 0) > 0 &&
//                 (inc.weekly?.length ?? 0) > 0 && (
//                   <div className="border-t border-dashed border-[#F0E5DC]" />
//                 )}

//               {(inc.weekly?.length ?? 0) > 0 && (
//                 <div className="space-y-2.5 sm:space-y-3">
//                   <div className="flex items-center justify-between">
//                     <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#172B49] sm:text-xs">
//                       Weekly target
//                     </p>
//                     <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[9px] font-bold text-[#D96510] sm:text-[10px]">
//                       This week
//                     </span>
//                   </div>

//                   <Bar
//                     label="Weekly trips"
//                     value={wTrips}
//                     tiers={inc.weekly!}
//                   />
//                 </div>
//               )}
//             </div>
//           </section>
//         )}
//     </div>
//   );
// }














"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";

type Tier = {
  count: number;
  bonusPaise: number;
};

interface Inc {
  enabled?: boolean;
  daily?: Tier[];
  weekly?: Tier[];
}

type Translate = ReturnType<typeof useLanguage>["t"];

const IST = 19_800_000;

const dayKey = () =>
  new Date(Date.now() + IST).toISOString().slice(0, 10);

const weekKey = () => {
  const d = new Date(Date.now() + IST);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};

function Bar({
  label,
  value,
  tiers,
  t,
}: {
  label: string;
  value: number;
  tiers: Tier[];
  t: Translate;
}) {
  const next = [...tiers]
    .sort((a, b) => a.count - b.count)
    .find((tier) => tier.count > value);

  if (!next) {
    return (
      <div className="flex items-center gap-2.5 rounded-lg border border-emerald-100 bg-emerald-50 p-2.5 sm:gap-3 sm:rounded-xl sm:p-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-base font-bold text-emerald-700 sm:h-9 sm:w-9 sm:rounded-xl sm:text-lg">
          ✓
        </span>

        <div>
          <p className="text-xs font-extrabold text-emerald-800 sm:text-sm">
            {label}
          </p>

          <p className="mt-0.5 text-[10px] font-medium text-emerald-700 sm:text-xs">
            {t("allBonusesEarned" as TranslationKey)}
          </p>
        </div>
      </div>
    );
  }

  const pct = Math.min(
    100,
    Math.round((value / next.count) * 100)
  );

  return (
    <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 sm:rounded-2xl sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div>
          <p className="text-xs font-extrabold text-[#172B49] sm:text-sm">
            {label}
          </p>

          <p className="mt-1 text-[10px] font-medium text-[#888] sm:text-xs">
            {t("tripsCompletedProgress" as TranslationKey, {
              value,
              total: next.count,
            })}
          </p>
        </div>

        <div className="rounded-lg border border-orange-100 bg-white px-2.5 py-1.5 sm:rounded-xl sm:px-3 sm:py-2">
          <p className="text-[8px] font-bold uppercase tracking-wider text-[#999] sm:text-[9px]">
            {t("nextReward" as TranslationKey)}
          </p>

          <p className="mt-0.5 text-xs font-black text-[#D96510] sm:text-sm">
            {formatPaise(next.bonusPaise)}
          </p>
        </div>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F0E5DC] sm:mt-4 sm:h-3">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#FFAA64] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-1.5 flex items-center justify-between sm:mt-2">
        <span className="text-[9px] font-semibold text-[#999] sm:text-[10px]">
          {t("progress" as TranslationKey)}
        </span>

        <span className="text-[11px] font-extrabold text-[#D96510] sm:text-xs">
          {pct}%
        </span>
      </div>
    </div>
  );
}

function AlertCard({
  type,
  icon,
  title,
  children,
  t,
}: {
  type: "danger" | "warning" | "success";
  icon: string;
  title: string;
  children: React.ReactNode;
  t: Translate;
}) {
  const styles = {
    danger: {
      border: "border-red-200",
      background: "bg-white",
      iconBg: "bg-red-50",
      iconText: "text-red-600",
      title: "text-red-800",
      body: "text-red-700",
      accent: "bg-red-500",
      label: t("actionRequired" as TranslationKey),
      labelStyle: "bg-red-50 text-red-700",
    },
    warning: {
      border: "border-amber-200",
      background: "bg-white",
      iconBg: "bg-amber-50",
      iconText: "text-amber-600",
      title: "text-amber-800",
      body: "text-amber-700",
      accent: "bg-amber-400",
      label: t("reminder" as TranslationKey),
      labelStyle: "bg-amber-50 text-amber-700",
    },
    success: {
      border: "border-emerald-200",
      background: "bg-white",
      iconBg: "bg-emerald-50",
      iconText: "text-emerald-600",
      title: "text-emerald-800",
      body: "text-emerald-700",
      accent: "bg-emerald-500",
      label: t("active" as TranslationKey),
      labelStyle: "bg-emerald-50 text-emerald-700",
    },
  };

  const style = styles[type];

  return (
    <div
      className={`relative flex overflow-hidden rounded-xl border ${style.border} ${style.background} shadow-sm transition-shadow hover:shadow-md sm:rounded-2xl`}
    >
      <div className={`w-1 shrink-0 ${style.accent}`} />

      <div className="flex min-w-0 flex-1 items-start gap-2.5 p-3 sm:gap-4 sm:p-5">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.iconBg} ${style.iconText} text-lg font-black sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl`}
        >
          {icon}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <h3 className={`text-xs font-extrabold sm:text-sm ${style.title}`}>
              {title}
            </h3>

            <span
              className={`rounded-full px-2 py-1 text-[8px] font-extrabold tracking-wide sm:text-[9px] ${style.labelStyle}`}
            >
              {style.label}
            </span>
          </div>

          <div
            className={`mt-1.5 text-[11px] leading-5 sm:mt-2 sm:text-xs sm:leading-6 ${style.body}`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaptainStatusCards() {
  const { t } = useLanguage();

  const [id, setId] = useState<string | null>(null);
  const [c, setC] = useState<any>(null);
  const [inc, setInc] = useState<Inc | null>(null);
  const [warnDays, setWarnDays] = useState(15);

  useEffect(() => subscribeCaptainId(setId), []);

  useEffect(() => {
    if (!id) return;

    return onSnapshot(
      doc(db, "captains", id),
      (s) => setC(s.data() ?? null),
      () => setC(null)
    );
  }, [id]);

  useEffect(
    () =>
      onSnapshot(
        doc(db, "erp_config", "captain_extra"),
        (s) => {
          setInc((s.data()?.incentives as Inc) ?? null);
          setWarnDays(Number(s.data()?.docs?.warnDays ?? 15));
        },
        () => setInc(null)
      ),
    []
  );

  if (!c) return null;

  const now = Date.now();

  const suspended =
    Number(c.suspendedUntilMs ?? 0) > now;

  const sub = c.activeSubscription;

  const subActive =
    sub?.status === "ACTIVE" &&
    Number(sub.expiresAtMs ?? 0) > now;

  const daysLeft = subActive
    ? Math.ceil(
        (Number(sub.expiresAtMs) - now) / 86_400_000
      )
    : 0;

  const docs = Object.entries(
    (c.documents ?? {}) as Record<
      string,
      { expiresAtMs?: number }
    >
  )
    .map(([name, v]) => ({
      name,
      days: v?.expiresAtMs
        ? Math.ceil(
            (Number(v.expiresAtMs) - now) / 86_400_000
          )
        : null,
    }))
    .filter(
      (d) =>
        d.days !== null &&
        (d.days as number) <= warnDays
    )
    .sort(
      (a, b) =>
        (a.days as number) - (b.days as number)
    );

  const dTrips =
    c.incentive?.dayKey === dayKey()
      ? Number(c.incentive.dayTrips ?? 0)
      : 0;

  const wTrips =
    c.incentive?.weekKey === weekKey()
      ? Number(c.incentive.weekTrips ?? 0)
      : 0;

  const alertCount =
    Number(suspended) +
    Number(!!c.gpsFlagged) +
    Number(!!c.docsExpired) +
    Number(!c.docsExpired && docs.length > 0);

  return (
    <div className="w-full space-y-3 sm:space-y-4">
      {/* Notifications Header */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-2.5 text-white shadow-md sm:rounded-2xl sm:p-4 lg:p-5">
        <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative flex items-center justify-between gap-2 sm:gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20] sm:h-2 sm:w-2" />

              <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFAA64] sm:text-[9px]">
                JU CAPTAIN
              </p>
            </div>

            <h2 className="mt-1 text-sm font-black tracking-tight sm:mt-1.5 sm:text-lg lg:text-xl">
              {t("accountNotifications" as TranslationKey)}
            </h2>

            <p className="mt-0.5 max-w-lg text-[9px] leading-3.5 text-slate-300 sm:mt-1 sm:text-[10px] sm:leading-4">
              {t("accountNotificationsDesc" as TranslationKey)}
            </p>
          </div>

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-base sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg">
            🔔
          </div>
        </div>

        <div className="relative mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
          <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/10 px-2 py-1 sm:rounded-lg sm:px-2.5 sm:py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 sm:h-2 sm:w-2" />

            <span className="text-[9px] font-bold text-white sm:text-[10px]">
              {t("accountAlertsCount" as TranslationKey, {
                count: alertCount,
              })}
            </span>
          </div>

          {subActive && (
            <div className="flex items-center gap-1.5 rounded-md border border-emerald-300/20 bg-emerald-400/10 px-2 py-1 sm:rounded-lg sm:px-2.5 sm:py-1.5">
              <span className="text-xs">✓</span>

              <span className="text-[10px] font-bold text-emerald-100 sm:text-[11px]">
                {t("planActive" as TranslationKey)}
              </span>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
      </section>

      {/* Account Alerts */}
      <section className="space-y-2.5 sm:space-y-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <div>
            <h3 className="text-xs font-extrabold text-[#172B49] sm:text-sm">
              {t("accountDocumentUpdates" as TranslationKey)}
            </h3>

            <p className="mt-1 text-[10px] text-[#888] sm:text-xs">
              {t("captainAccountInfo" as TranslationKey)}
            </p>
          </div>

          {alertCount > 0 && (
            <span className="shrink-0 rounded-full bg-red-50 px-2.5 py-1 text-[9px] font-extrabold text-red-600 sm:px-3 sm:py-1.5 sm:text-[10px]">
              {t("alertCountLabel" as TranslationKey, {
                count: alertCount,
              })}
            </span>
          )}
        </div>

        {suspended && (
          <AlertCard
            type="danger"
            icon="!"
            title={t("accountTemporarilyPaused" as TranslationKey)}
            t={t}
          >
            {t("accountPausedUntil" as TranslationKey, {
              date: new Date(
                Number(c.suspendedUntilMs)
              ).toLocaleString(),
            })}
          </AlertCard>
        )}

        {c.gpsFlagged && (
          <AlertCard
            type="danger"
            icon="!"
            title={t("locationVerificationRequired" as TranslationKey)}
            t={t}
          >
            {t("locationUnderReview" as TranslationKey)}
          </AlertCard>
        )}

        {c.docsExpired && (
          <AlertCard
            type="danger"
            icon="!"
            title={t("documentsExpired" as TranslationKey)}
            t={t}
          >
            {t("expiredDocumentsMessage" as TranslationKey, {
              documents:
                (c.docsExpiredList ?? []).join(", ") ||
                t("aDocument" as TranslationKey),
            })}
          </AlertCard>
        )}

        {!c.docsExpired && docs.length > 0 && (
          <AlertCard
            type="warning"
            icon="!"
            title={t("documentExpiryReminder" as TranslationKey)}
            t={t}
          >
            {docs
              .map((d) =>
                t("documentExpiresIn" as TranslationKey, {
                  document: d.name,
                  days: Math.max(0, d.days as number),
                })
              )
              .join(" · ")}
          </AlertCard>
        )}

        {subActive && (
          <AlertCard
            type="success"
            icon="✓"
            title={t("zeroCommissionPlanActive" as TranslationKey)}
            t={t}
          >
            {t("subscriptionDaysLeft" as TranslationKey, {
              plan: sub.planName,
              days: daysLeft,
            })}
          </AlertCard>
        )}

        {alertCount === 0 && !subActive && (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-3 shadow-sm sm:gap-4 sm:rounded-2xl sm:p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
              ✓
            </div>

            <div>
              <h3 className="text-xs font-extrabold text-[#172B49] sm:text-sm">
                {t("noAccountAlerts" as TranslationKey)}
              </h3>

              <p className="mt-1 text-[10px] leading-4 text-[#888] sm:text-xs sm:leading-5">
                {t("noAccountAlertsDesc" as TranslationKey)}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Incentives */}
      {inc?.enabled &&
        ((inc.daily?.length ?? 0) > 0 ||
          (inc.weekly?.length ?? 0) > 0) && (
          <section className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm sm:rounded-3xl">
            <div className="relative overflow-hidden bg-gradient-to-r from-[#172B49] to-[#213F60] p-3.5 text-white sm:p-6">
              <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#F47B20]/20 blur-2xl" />

              <div className="relative flex items-center gap-2.5 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
                  🏆
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-black sm:text-base">
                    {t("incentivesRewards" as TranslationKey)}
                  </h3>

                  <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
                    {t("incentivesRewardsDesc" as TranslationKey)}
                  </p>
                </div>
              </div>

              <div className="relative mt-3 inline-flex items-center gap-2 rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1 sm:mt-4 sm:px-3 sm:py-1.5">
                <span className="text-xs">🎯</span>

                <span className="text-[9px] font-bold text-orange-100 sm:text-[10px]">
                  {t("yourRewardProgress" as TranslationKey)}
                </span>
              </div>
            </div>

            <div className="space-y-4 p-3.5 sm:space-y-5 sm:p-6">
              {(inc.daily?.length ?? 0) > 0 && (
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#172B49] sm:text-xs">
                      {t("dailyTarget" as TranslationKey)}
                    </p>

                    <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[9px] font-bold text-[#D96510] sm:text-[10px]">
                      {t("today" as TranslationKey)}
                    </span>
                  </div>

                  <Bar
                    label={t("dailyTrips" as TranslationKey)}
                    value={dTrips}
                    tiers={inc.daily!}
                    t={t}
                  />
                </div>
              )}

              {(inc.daily?.length ?? 0) > 0 &&
                (inc.weekly?.length ?? 0) > 0 && (
                  <div className="border-t border-dashed border-[#F0E5DC]" />
                )}

              {(inc.weekly?.length ?? 0) > 0 && (
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#172B49] sm:text-xs">
                      {t("weeklyTarget" as TranslationKey)}
                    </p>

                    <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[9px] font-bold text-[#D96510] sm:text-[10px]">
                      {t("thisWeek" as TranslationKey)}
                    </span>
                  </div>

                  <Bar
                    label={t("weeklyTrips" as TranslationKey)}
                    value={wTrips}
                    tiers={inc.weekly!}
                    t={t}
                  />
                </div>
              )}
            </div>
          </section>
        )}
    </div>
  );
}
