// // "use client";

// // import { useState, useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import Link from "next/link";
// // import {
// //   collection,
// //   query,
// //   where,
// //   orderBy,
// //   limit,
// //   onSnapshot,
// //   doc,
// // } from "firebase/firestore";
// // import { httpsCallable } from "firebase/functions";

// // import { functions, db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import { useLanguage } from "@/i18n/LanguageContext";
// // import type { CaptainService } from "@/components/common/BottomNav";
// // import { formatPaise } from "@/utils/currency";
// // import { formatDistanceMeters } from "@/utils/haversine";
// // import {
// //   getOrderCategoryMeta,
// //   type IncomingOffer,
// // } from "@/components/captain/FloatingIncomingOrderCard";

// // interface Props {
// //   service: CaptainService;
// // }

// // interface WalletTransaction {
// //   id: string;
// //   type:
// //     | "EARNING"
// //     | "DEDUCTION"
// //     | "COMMISSION"
// //     | "SETTLEMENT"
// //     | "RECHARGE"
// //     | "BONUS";
// //   title: string;
// //   amountPaise: number;
// //   isCredit: boolean;
// //   orderId?: string;
// //   referenceId?: string;
// //   createdAt?: { seconds: number };
// //   dateGroup: "Today" | "Yesterday" | "Last Week" | "Earlier";
// // }

// // interface MessageItem {
// //   id: string;
// //   title: string;
// //   body: string;
// //   type?: string;
// //   read?: boolean;
// //   createdAt?: { seconds: number };
// //   timestampStr: string;
// // }

// // type NotificationTab = "orders" | "wallet" | "messages";

// // function getDateGroup(
// //   timestampSeconds?: number
// // ): "Today" | "Yesterday" | "Last Week" | "Earlier" {
// //   if (!timestampSeconds) return "Earlier";

// //   const date = new Date(timestampSeconds * 1000);
// //   const now = new Date();

// //   const isToday =
// //     date.getDate() === now.getDate() &&
// //     date.getMonth() === now.getMonth() &&
// //     date.getFullYear() === now.getFullYear();

// //   if (isToday) return "Today";

// //   const yesterday = new Date(now);
// //   yesterday.setDate(now.getDate() - 1);

// //   const isYesterday =
// //     date.getDate() === yesterday.getDate() &&
// //     date.getMonth() === yesterday.getMonth() &&
// //     date.getFullYear() === yesterday.getFullYear();

// //   if (isYesterday) return "Yesterday";

// //   const oneWeekAgo = new Date(now);
// //   oneWeekAgo.setDate(now.getDate() - 7);

// //   if (date >= oneWeekAgo) return "Last Week";

// //   return "Earlier";
// // }

// // function SectionHeading({
// //   title,
// //   subtitle,
// //   right,
// // }: {
// //   title: string;
// //   subtitle?: string;
// //   right?: React.ReactNode;
// // }) {
// //   return (
// //     <div className="flex items-center justify-between gap-3 px-1">
// //       <div>
// //         <h2 className="text-sm font-extrabold text-[#242424]">{title}</h2>
// //         {subtitle && (
// //           <p className="mt-0.5 text-xs text-[#888]">{subtitle}</p>
// //         )}
// //       </div>
// //       {right}
// //     </div>
// //   );
// // }

// // function EmptyState({
// //   icon,
// //   title,
// //   description,
// // }: {
// //   icon: string;
// //   title: string;
// //   description: string;
// // }) {
// //   return (
// //     <div className="rounded-3xl border border-[#F0E5DC] bg-white px-6 py-10 text-center shadow-sm">
// //       <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3E9] text-3xl">
// //         {icon}
// //       </div>
// //       <h3 className="mt-4 text-base font-extrabold text-[#242424]">
// //         {title}
// //       </h3>
// //       <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#888]">
// //         {description}
// //       </p>
// //     </div>
// //   );
// // }

// // function LoadingState({ text }: { text: string }) {
// //   return (
// //     <div className="flex flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-12">
// //       <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
// //       <p className="mt-3 text-xs font-semibold text-[#888]">{text}</p>
// //     </div>
// //   );
// // }

// // export function NotificationsView({ service }: Props) {
// //   const router = useRouter();
// //   const { t } = useLanguage();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [activeTab, setActiveTab] = useState<NotificationTab>("orders");

// //   const [orders, setOffers] = useState<IncomingOffer[]>([]);
// //   const [walletTransactions, setWalletTransactions] = useState<
// //     WalletTransaction[]
// //   >([]);
// //   const [messages, setMessages] = useState<MessageItem[]>([]);

// //   const [walletStats, setWalletStats] = useState({
// //     balancePaise: 0,
// //     duePaise: 0,
// //   });

// //   const [loadingOrders, setLoadingOrders] = useState(true);
// //   const [loadingWallet, setLoadingWallet] = useState(true);
// //   const [loadingMessages, setLoadingMessages] = useState(true);

// //   const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
// //   const [now, setNow] = useState(Date.now());

// //   // Captain authentication
// //   useEffect(() => {
// //     return subscribeCaptainId((id) => setCaptainId(id));
// //   }, []);

// //   // Update offer countdown every second
// //   useEffect(() => {
// //     const ticker = setInterval(() => setNow(Date.now()), 1000);
// //     return () => clearInterval(ticker);
// //   }, []);

// //   // Live customer offers
// //   useEffect(() => {
// //     if (!captainId) {
// //       setOffers([]);
// //       setLoadingOrders(false);
// //       return;
// //     }

// //     setLoadingOrders(true);

// //     const offersQ = query(
// //       collection(db, "offers"),
// //       where("captainId", "==", captainId),
// //       orderBy("createdAt", "desc"),
// //       limit(25)
// //     );

// //     let fallbackUnsub: (() => void) | undefined;

// //     const unsub = onSnapshot(
// //       offersQ,
// //       (snap) => {
// //         const list: IncomingOffer[] = snap.docs.map((d) => {
// //           const data = d.data();

// //           return {
// //             offerId: d.id,
// //             orderId: data.orderId || d.id,
// //             serviceType: data.serviceType || "JURIDE",
// //             vehicleType: data.vehicleType,
// //             totalPaise: Number(data.totalPaise || 0),
// //             distanceMeters: Number(data.distanceMeters || 0),
// //             pickup: data.pickup,
// //             drop: data.drop,
// //             expiresAt: data.expiresAt,
// //             status: data.status || "PENDING",
// //             notes: data.notes,
// //           };
// //         });

// //         setOffers(list);
// //         setLoadingOrders(false);
// //       },
// //       (err) => {
// //         console.warn("incomingOffers listener warning:", err);

// //         const fallbackQ = query(
// //           collection(db, "offers"),
// //           where("captainId", "==", captainId),
// //           limit(25)
// //         );

// //         fallbackUnsub = onSnapshot(fallbackQ, (snap) => {
// //           setOffers(
// //             snap.docs.map(
// //               (d) =>
// //                 ({ offerId: d.id, ...d.data() }) as IncomingOffer
// //             )
// //           );
// //           setLoadingOrders(false);
// //         });
// //       }
// //     );

// //     return () => {
// //       unsub();
// //       fallbackUnsub?.();
// //     };
// //   }, [captainId]);

// //   // Wallet balance and transaction history
// //   useEffect(() => {
// //     if (!captainId) {
// //       setWalletTransactions([]);
// //       setLoadingWallet(false);
// //       return;
// //     }

// //     setLoadingWallet(true);

// //     const unsubWalletDoc = onSnapshot(
// //       doc(db, "wallets", captainId),
// //       (snap) => {
// //         if (snap.exists()) {
// //           const data = snap.data();

// //           setWalletStats({
// //             balancePaise: Number(data.balancePaise || 0),
// //             duePaise: Number(data.duePaise || 0),
// //           });
// //         } else {
// //           setWalletStats({ balancePaise: 0, duePaise: 0 });
// //         }
// //       }
// //     );

// //     const ledgerQ = query(
// //       collection(db, "ledger"),
// //       where("captainId", "==", captainId),
// //       orderBy("createdAt", "desc"),
// //       limit(50)
// //     );

// //     let fallbackUnsub: (() => void) | undefined;

// //     const unsubLedger = onSnapshot(
// //       ledgerQ,
// //       (snap) => {
// //         const list: WalletTransaction[] = snap.docs.map((d) => {
// //           const data = d.data();
// //           const amount = Number(data.amountPaise || 0);
// //           const type = (data.type || "EARNING").toUpperCase();

// //           const isCredit =
// //             type === "EARNING" ||
// //             type === "BONUS" ||
// //             type === "PAYOUT" ||
// //             type === "RECHARGE";

// //           let title = "Wallet Credit";

// //           if (type === "EARNING") title = "Order Earnings Settled";
// //           else if (type === "COMMISSION") title = "Platform Commission";
// //           else if (type === "DUE_SETTLEMENT") title = "Due Payment";
// //           else if (type === "BONUS") title = "Incentive Bonus";

// //           const seconds = data.createdAt?.seconds;

// //           return {
// //             id: d.id,
// //             type: type as WalletTransaction["type"],
// //             title: data.title || title,
// //             amountPaise: amount,
// //             isCredit,
// //             orderId: data.orderId,
// //             referenceId: data.referenceId,
// //             createdAt: data.createdAt,
// //             dateGroup: getDateGroup(seconds),
// //           };
// //         });

// //         setWalletTransactions(list);
// //         setLoadingWallet(false);
// //       },
// //       (err) => {
// //         console.warn("Ledger listener fallback:", err);

// //         const settlementsQ = query(
// //           collection(db, "settlements"),
// //           where("captainId", "==", captainId),
// //           limit(50)
// //         );

// //         fallbackUnsub = onSnapshot(settlementsQ, (snap) => {
// //           const list: WalletTransaction[] = snap.docs.map((d) => {
// //             const data = d.data();
// //             const amount = Number(
// //               data.payoutPaise || data.grossEarningPaise || 0
// //             );

// //             return {
// //               id: d.id,
// //               type: "EARNING",
// //               title: "Trip Settlement",
// //               amountPaise: amount,
// //               isCredit: true,
// //               orderId: data.orderId,
// //               createdAt: data.createdAt,
// //               dateGroup: getDateGroup(data.createdAt?.seconds),
// //             };
// //           });

// //           setWalletTransactions(list);
// //           setLoadingWallet(false);
// //         });
// //       }
// //     );

// //     return () => {
// //       unsubWalletDoc();
// //       unsubLedger();
// //       fallbackUnsub?.();
// //     };
// //   }, [captainId]);

// //   // Captain messages and platform notifications
// //   useEffect(() => {
// //     if (!captainId) {
// //       setMessages([]);
// //       setLoadingMessages(false);
// //       return;
// //     }

// //     setLoadingMessages(true);

// //     const messagesQ = query(
// //       collection(db, "captains", captainId, "notifications"),
// //       orderBy("createdAt", "desc"),
// //       limit(40)
// //     );

// //     const unsub = onSnapshot(
// //       messagesQ,
// //       (snap) => {
// //         const list: MessageItem[] = snap.docs.map((d) => {
// //           const data = d.data();
// //           const seconds = data.createdAt?.seconds;

// //           const timeStr = seconds
// //             ? new Date(seconds * 1000).toLocaleTimeString([], {
// //                 hour: "2-digit",
// //                 minute: "2-digit",
// //               })
// //             : "Recent";

// //           return {
// //             id: d.id,
// //             title: data.title || "Notification",
// //             body: data.body || data.description || data.message || "",
// //             type: data.type || "INFO",
// //             read: data.read || false,
// //             createdAt: data.createdAt,
// //             timestampStr: timeStr,
// //           };
// //         });

// //         setMessages(list);
// //         setLoadingMessages(false);
// //       },
// //       () => {
// //         setMessages([]);
// //         setLoadingMessages(false);
// //       }
// //     );

// //     return () => unsub();
// //   }, [captainId]);

// //   // Accept or decline an incoming offer
// //   const handleRespondOffer = async (
// //     offerId: string,
// //     action: "ACCEPT" | "REJECT"
// //   ) => {
// //     setActionLoadingId(offerId);

// //     try {
// //       const fn = httpsCallable(functions, "respondToOffer");
// //       await fn({ offerId, action });

// //       if (action === "ACCEPT") {
// //         const matchingOffer = orders.find((o) => o.offerId === offerId);
// //         const type = (matchingOffer?.serviceType || service).toUpperCase();
// //         const orderId = matchingOffer?.orderId || "";

// //         if (type === "JUPACKERS" || type.includes("PACKER")) {
// //           router.push(`/captain/packers/active?orderId=${orderId}`);
// //         } else if (type === "JURENTALS" || type.includes("RENTAL")) {
// //           router.push(`/captain/rentals/active?orderId=${orderId}`);
// //         } else if (
// //           type === "JULOGISTICS" ||
// //           type === "JUPARCEL" ||
// //           type.includes("PARCEL") ||
// //           type.includes("LOGISTICS")
// //         ) {
// //           router.push(`/captain/logistics/active?orderId=${orderId}`);
// //         } else {
// //           router.push(`/captain/ride/active?orderId=${orderId}`);
// //         }
// //       }
// //     } catch (err: unknown) {
// //       console.error("Order response error:", err);
// //       alert(err instanceof Error ? err.message : "Action failed");
// //     } finally {
// //       setActionLoadingId(null);
// //     }
// //   };

// //   const pendingOrdersCount = orders.filter(
// //     (o) => o.status === "PENDING"
// //   ).length;

// //   const unreadMessagesCount = messages.filter((m) => !m.read).length;

// //   const tabs: {
// //     id: NotificationTab;
// //     label: string;
// //     icon: string;
// //     count?: number;
// //   }[] = [
// //     {
// //       id: "orders",
// //       label: "Orders",
// //       icon: "📋",
// //       count: pendingOrdersCount,
// //     },
// //     {
// //       id: "wallet",
// //       label: "Wallet",
// //       icon: "💰",
// //     },
// //     {
// //       id: "messages",
// //       label: "Messages",
// //       icon: "💬",
// //       count: unreadMessagesCount,
// //     },
// //   ];

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="orders"
// //       title={t("notifications")}
// //       showDutyToggle={true}
// //       onBack={() => router.push(`/captain/${service}`)}
// //     >
// //       <div className="mx-auto w-full max-w-[1500px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
// //         {/* HERO */}
// //         <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-5 text-white shadow-lg sm:p-7">
// //           <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

// //           <div className="relative flex items-center justify-between gap-4">
// //             <div className="min-w-0">
// //               <div className="flex items-center gap-2">
// //                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //                 <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FFAA64]">
// //                   JU CAPTAIN WORKSPACE
// //                 </p>
// //               </div>
// //               <h2 className="mt-3 text-2xl font-black sm:text-3xl">
// //                 Notifications
// //               </h2>
// //               <p className="mt-2 max-w-lg text-xs leading-6 text-slate-300 sm:text-sm">
// //                 Stay updated with incoming orders, wallet activity and important account messages.
// //               </p>
// //             </div>
// //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-3xl">
// //               🔔
// //             </div>
// //           </div>

// //           <div className="relative mt-6 grid grid-cols-2 gap-3">
// //             <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-3">
// //               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
// //                 Pending orders
// //               </p>
// //               <p className="mt-1 text-2xl font-black">{pendingOrdersCount}</p>
// //             </div>
// //             <div className="rounded-2xl border border-[#F47B20]/25 bg-[#F47B20]/10 p-3">
// //               <p className="text-[10px] font-bold uppercase tracking-wider text-orange-100">
// //                 Unread messages
// //               </p>
// //               <p className="mt-1 text-2xl font-black text-[#FFAA64]">
// //                 {unreadMessagesCount}
// //               </p>
// //             </div>
// //           </div>
// //           <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent" />
// //         </section>

// //         {/* TABS */}
// //         <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#F0E5DC] bg-white p-2 shadow-sm">
// //           {tabs.map((tab) => {
// //             const selected = activeTab === tab.id;
// //             return (
// //               <button
// //                 key={tab.id}
// //                 type="button"
// //                 onClick={() => setActiveTab(tab.id)}
// //                 className={`flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-3 transition-all ${
// //                   selected
// //                     ? "bg-gradient-to-br from-[#F47B20] to-[#D96510] text-white shadow-md shadow-orange-200"
// //                     : "text-[#777] hover:bg-[#FFF5ED] hover:text-[#D96510]"
// //                 }`}
// //               >
// //                 <span className="text-xl">{tab.icon}</span>
// //                 <span className="text-[11px] font-extrabold">{tab.label}</span>
// //                 {!!tab.count && tab.count > 0 && (
// //                   <span
// //                     className={`rounded-full px-2 py-0.5 text-[9px] font-black ${
// //                       selected
// //                         ? "bg-white text-[#D96510]"
// //                         : "bg-[#FFF0E4] text-[#D96510]"
// //                     }`}
// //                   >
// //                     {tab.count > 99 ? "99+" : tab.count}
// //                   </span>
// //                 )}
// //               </button>
// //             );
// //           })}
// //         </div>

// //         {/* ORDERS TAB */}
// //         {activeTab === "orders" && (
// //           <div className="space-y-5">
// //             <div className="flex items-center justify-between gap-3">
// //               <div>
// //                 <h3 className="text-base font-black text-[#172B49]">
// //                   Incoming Orders
// //                 </h3>
// //                 <p className="mt-1 text-xs text-[#888]">
// //                   Customer requests matching your services
// //                 </p>
// //               </div>
// //               <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2 text-[10px] font-extrabold text-emerald-700">
// //                 <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
// //                 LIVE
// //               </span>
// //             </div>

// //             {loadingOrders ? (
// //               <LoadingState text="Checking for customer requests..." />
// //             ) : orders.length === 0 ? (
// //               <EmptyState
// //                 icon="📡"
// //                 title="No New Customer Requests"
// //                 description="When customers place orders matching your approved vehicle and services, live dispatch cards will appear here."
// //               />
// //             ) : (
// //               <div className="grid grid-cols-1 gap-4 2xl:grid-cols-2">
// //                 {orders.map((offer) => {
// //                   const meta = getOrderCategoryMeta(
// //                     offer.serviceType,
// //                     offer.notes
// //                   );
// //                   const isPending = offer.status === "PENDING";
// //                   const isAccepted = offer.status === "ACCEPTED";
// //                   const isRejected = offer.status === "REJECTED";
// //                   const orderLabel = (
// //                     offer.orderId ?? offer.offerId
// //                   ).slice(0, 8);
// //                   const distanceMeters = offer.distanceMeters ?? 0;
// //                   const expiresIn = offer.expiresAt
// //                     ? Math.max(
// //                         0,
// //                         Math.floor(
// //                           (offer.expiresAt.seconds * 1000 - now) / 1000
// //                         )
// //                       )
// //                     : 30;

// //                   return (
// //                     <article
// //                       key={offer.offerId}
// //                       className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-md ${
// //                         isPending
// //                           ? "border-[#F47B20] ring-1 ring-orange-100"
// //                           : "border-[#F0E5DC]"
// //                       }`}
// //                     >
// //                       <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
// //                         <div className="flex min-w-0 items-center gap-2">
// //                           <span className="text-xl">{meta.icon}</span>
// //                           <span
// //                             className={`truncate rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${meta.badgeColor}`}
// //                           >
// //                             {meta.label}
// //                           </span>
// //                           <span className="truncate text-[10px] font-semibold text-[#999]">
// //                             #{orderLabel}
// //                           </span>
// //                         </div>
// //                         {isPending ? (
// //                           <span
// //                             className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-black ${
// //                               expiresIn <= 10
// //                                 ? "animate-pulse bg-red-500 text-white"
// //                                 : "bg-[#FFF0E4] text-[#D96510]"
// //                             }`}
// //                           >
// //                             ⏱ {expiresIn}s
// //                           </span>
// //                         ) : (
// //                           <span
// //                             className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase ${
// //                               isAccepted
// //                                 ? "bg-emerald-50 text-emerald-700"
// //                                 : isRejected
// //                                   ? "bg-gray-100 text-gray-600"
// //                                   : "bg-red-50 text-red-700"
// //                             }`}
// //                           >
// //                             {offer.status}
// //                           </span>
// //                         )}
// //                       </div>

// //                       <div className="space-y-4 p-4 sm:p-5">
// //                         <div className="flex items-center justify-between gap-3">
// //                           <div>
// //                             <p className="text-[10px] font-bold uppercase tracking-wider text-[#999]">
// //                               Order amount
// //                             </p>
// //                             <p className="mt-1 text-2xl font-black tracking-tight text-[#172B49]">
// //                               {formatPaise(offer.totalPaise ?? 0)}
// //                             </p>
// //                           </div>
// //                           <div className="rounded-2xl border border-orange-100 bg-[#FFF5ED] px-4 py-3 text-right">
// //                             <p className="text-lg font-black text-[#D96510]">
// //                               {formatDistanceMeters(distanceMeters)}
// //                             </p>
// //                             <p className="text-[10px] font-semibold text-[#999]">
// //                               {offer.vehicleType || "Eligible"}
// //                             </p>
// //                           </div>
// //                         </div>

// //                         <div className="space-y-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
// //                           <div className="flex items-start gap-3">
// //                             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm">
// //                               🟢
// //                             </span>
// //                             <div className="min-w-0">
// //                               <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999]">
// //                                 Pickup location
// //                               </p>
// //                               <p className="mt-1 break-words text-xs font-semibold leading-5 text-[#333]">
// //                                 {offer.pickup?.address || "Pickup Point"}
// //                               </p>
// //                             </div>
// //                           </div>
// //                           <div className="ml-4 h-3 border-l-2 border-dashed border-[#E8D7C8]" />
// //                           <div className="flex items-start gap-3">
// //                             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm">
// //                               🏁
// //                             </span>
// //                             <div className="min-w-0">
// //                               <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#999]">
// //                                 Drop location
// //                               </p>
// //                               <p className="mt-1 break-words text-xs font-semibold leading-5 text-[#333]">
// //                                 {offer.drop?.address || "Drop Point"}
// //                               </p>
// //                             </div>
// //                           </div>
// //                         </div>

// //                         {isPending ? (
// //                           <div className="grid grid-cols-[0.8fr_1.2fr] gap-2">
// //                             <button
// //                               type="button"
// //                               disabled={actionLoadingId === offer.offerId}
// //                               onClick={() =>
// //                                 handleRespondOffer(offer.offerId, "REJECT")
// //                               }
// //                               className="rounded-xl border border-[#E8DED6] bg-white py-3 text-xs font-extrabold text-[#666] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
// //                             >
// //                               Decline
// //                             </button>
// //                             <button
// //                               type="button"
// //                               disabled={actionLoadingId === offer.offerId}
// //                               onClick={() =>
// //                                 handleRespondOffer(offer.offerId, "ACCEPT")
// //                               }
// //                               className="rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3 text-xs font-extrabold text-white shadow-md shadow-orange-200 transition hover:brightness-105 disabled:opacity-50"
// //                             >
// //                               {actionLoadingId === offer.offerId
// //                                 ? "Processing..."
// //                                 : "Accept Order →"}
// //                             </button>
// //                           </div>
// //                         ) : isAccepted ? (
// //                           <Link
// //                             href={`/captain/${service}/active`}
// //                             className="block rounded-xl bg-emerald-600 py-3 text-center text-xs font-extrabold text-white transition hover:bg-emerald-700"
// //                           >
// //                             Open Active Trip Navigation →
// //                           </Link>
// //                         ) : null}
// //                       </div>
// //                     </article>
// //                   );
// //                 })}
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* WALLET TAB */}
// //         {activeTab === "wallet" && (
// //           <div className="space-y-5">
// //             <div>
// //               <h3 className="text-base font-black text-[#172B49]">
// //                 Wallet Overview
// //               </h3>
// //               <p className="mt-1 text-xs text-[#888]">
// //                 Your balance and financial activity
// //               </p>
// //             </div>

// //             <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-5 text-white shadow-lg sm:p-6">
// //               <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //               <div className="relative flex items-start justify-between gap-3">
// //                 <div>
// //                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
// //                     Available Wallet Balance
// //                   </p>
// //                   <p className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
// //                     {formatPaise(walletStats.balancePaise)}
// //                   </p>
// //                 </div>
// //                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-2xl">
// //                   💰
// //                 </div>
// //               </div>

// //               <div className="relative my-5 border-t border-white/15" />

// //               <div className="relative flex flex-wrap items-center justify-between gap-3">
// //                 <div>
// //                   <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
// //                     Outstanding Due
// //                   </p>
// //                   <p className="mt-1 text-xl font-black">
// //                     {formatPaise(walletStats.duePaise)}
// //                   </p>
// //                 </div>
// //                 <Link
// //                   href={`/captain/${service}/profile/payment-methods`}
// //                   className="rounded-xl bg-[#F47B20] px-4 py-3 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-[#D96510]"
// //                 >
// //                   Pay Dues / Recharge →
// //                 </Link>
// //               </div>
// //               <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F47B20] to-transparent" />
// //             </section>

// //             <div className="flex items-center justify-between gap-3">
// //               <div>
// //                 <h3 className="text-sm font-black text-[#172B49]">
// //                   Financial Transactions
// //                 </h3>
// //                 <p className="mt-1 text-xs text-[#888]">
// //                   Recent wallet credits and deductions
// //                 </p>
// //               </div>
// //               <span className="rounded-full bg-[#FFF0E4] px-3 py-1.5 text-[10px] font-extrabold text-[#D96510]">
// //                 {walletTransactions.length} records
// //               </span>
// //             </div>

// //             {loadingWallet ? (
// //               <LoadingState text="Loading wallet transactions..." />
// //             ) : walletTransactions.length === 0 ? (
// //               <EmptyState
// //                 icon="💳"
// //                 title="No Wallet Transactions Yet"
// //                 description="Completed customer order earnings, bonuses and commission settlements will appear here."
// //               />
// //             ) : (
// //               <div className="space-y-3">
// //                 {walletTransactions.map((tx) => (
// //                   <article
// //                     key={tx.id}
// //                     className="flex items-start justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition hover:shadow-md"
// //                   >
// //                     <div className="flex min-w-0 items-start gap-3">
// //                       <div
// //                         className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-black ${
// //                           tx.isCredit
// //                             ? "bg-emerald-50 text-emerald-600"
// //                             : "bg-red-50 text-red-600"
// //                         }`}
// //                       >
// //                         {tx.isCredit ? "↗" : "↘"}
// //                       </div>
// //                       <div className="min-w-0">
// //                         <p className="break-words text-sm font-extrabold text-[#172B49]">
// //                           {tx.title}
// //                         </p>
// //                         {tx.orderId && (
// //                           <p className="mt-1 text-[11px] font-medium text-[#888]">
// //                             Order #{tx.orderId.slice(0, 10)}
// //                           </p>
// //                         )}
// //                         <span className="mt-2 inline-block rounded-full bg-[#FFF5ED] px-2.5 py-1 text-[10px] font-bold text-[#B96A2B]">
// //                           {tx.dateGroup}
// //                         </span>
// //                       </div>
// //                     </div>
// //                     <span
// //                       className={`shrink-0 text-sm font-black ${
// //                         tx.isCredit ? "text-emerald-600" : "text-red-600"
// //                       }`}
// //                     >
// //                       {tx.isCredit ? "+" : "−"}
// //                       {formatPaise(tx.amountPaise)}
// //                     </span>
// //                   </article>
// //                 ))}
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* MESSAGES TAB */}
// //         {activeTab === "messages" && (
// //           <div className="space-y-5">
// //             <div className="flex items-center justify-between gap-3">
// //               <div>
// //                 <h3 className="text-base font-black text-[#172B49]">
// //                   Service & Platform Updates
// //                 </h3>
// //                 <p className="mt-1 text-xs text-[#888]">
// //                   Important announcements for your account
// //                 </p>
// //               </div>
// //               {unreadMessagesCount > 0 && (
// //                 <span className="shrink-0 rounded-full bg-[#FFF0E4] px-3 py-2 text-[10px] font-extrabold text-[#D96510]">
// //                   {unreadMessagesCount} unread
// //                 </span>
// //               )}
// //             </div>

// //             {loadingMessages ? (
// //               <LoadingState text="Loading messages..." />
// //             ) : messages.length === 0 ? (
// //               <EmptyState
// //                 icon="📬"
// //                 title="No New Messages"
// //                 description="Customer trip cancellations, Work Zone alerts and platform announcements will be delivered here."
// //               />
// //             ) : (
// //               <div className="space-y-3">
// //                 {messages.map((msg) => (
// //                   <article
// //                     key={msg.id}
// //                     className={`relative overflow-hidden rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5 ${
// //                       !msg.read
// //                         ? "border-[#F4C49F] bg-[#FFFCF9]"
// //                         : "border-[#F0E5DC]"
// //                     }`}
// //                   >
// //                     {!msg.read && (
// //                       <div className="absolute bottom-0 left-0 top-0 w-1 bg-[#F47B20]" />
// //                     )}
// //                     <div className="flex items-start gap-3">
// //                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-[#FFF0E4] text-xl">
// //                         📢
// //                       </div>
// //                       <div className="min-w-0 flex-1">
// //                         <div className="flex flex-wrap items-start justify-between gap-2">
// //                           <div className="flex min-w-0 items-center gap-2">
// //                             <h3 className="break-words text-sm font-extrabold text-[#172B49]">
// //                               {msg.title}
// //                             </h3>
// //                             {!msg.read && (
// //                               <span className="h-2 w-2 shrink-0 rounded-full bg-[#F47B20]" />
// //                             )}
// //                           </div>
// //                           {!msg.read && (
// //                             <span className="shrink-0 rounded-full bg-[#FFF0E4] px-2.5 py-1 text-[9px] font-extrabold text-[#D96510]">
// //                               NEW
// //                             </span>
// //                           )}
// //                         </div>
// //                         <p className="mt-2 break-words text-xs leading-6 text-[#666]">
// //                           {msg.body}
// //                         </p>
// //                         <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-[#AAA]">
// //                           <span>🕒</span>
// //                           <span>{msg.timestampStr}</span>
// //                           {msg.type && (
// //                             <>
// //                               <span>·</span>
// //                               <span className="uppercase">{msg.type}</span>
// //                             </>
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>
// //                   </article>
// //                 ))}
// //               </div>
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </CaptainShell>
// //   );
// // }

// // export default NotificationsView;










// "use client";

// import type { ReactNode } from "react";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   collection,
//   query,
//   where,
//   orderBy,
//   limit,
//   onSnapshot,
//   doc,
// } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";

// import { functions, db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import { useLanguage } from "@/i18n/LanguageContext";
// import type { CaptainService } from "@/components/common/BottomNav";
// import { formatPaise } from "@/utils/currency";
// import { formatDistanceMeters } from "@/utils/haversine";
// import {
//   getOrderCategoryMeta,
//   type IncomingOffer,
// } from "@/components/captain/FloatingIncomingOrderCard";

// interface Props {
//   service: CaptainService;
// }

// interface WalletTransaction {
//   id: string;
//   type:
//     | "EARNING"
//     | "DEDUCTION"
//     | "COMMISSION"
//     | "SETTLEMENT"
//     | "RECHARGE"
//     | "BONUS";
//   title: string;
//   amountPaise: number;
//   isCredit: boolean;
//   orderId?: string;
//   referenceId?: string;
//   createdAt?: { seconds: number };
//   dateGroup: "Today" | "Yesterday" | "Last Week" | "Earlier";
// }

// interface MessageItem {
//   id: string;
//   title: string;
//   body: string;
//   type?: string;
//   read?: boolean;
//   createdAt?: { seconds: number };
//   timestampStr: string;
// }

// type NotificationTab = "orders" | "wallet" | "messages";

// function getDateGroup(
//   timestampSeconds?: number
// ): "Today" | "Yesterday" | "Last Week" | "Earlier" {
//   if (!timestampSeconds) return "Earlier";

//   const date = new Date(timestampSeconds * 1000);
//   const now = new Date();

//   const isToday =
//     date.getDate() === now.getDate() &&
//     date.getMonth() === now.getMonth() &&
//     date.getFullYear() === now.getFullYear();

//   if (isToday) return "Today";

//   const yesterday = new Date(now);
//   yesterday.setDate(now.getDate() - 1);

//   const isYesterday =
//     date.getDate() === yesterday.getDate() &&
//     date.getMonth() === yesterday.getMonth() &&
//     date.getFullYear() === yesterday.getFullYear();

//   if (isYesterday) return "Yesterday";

//   const oneWeekAgo = new Date(now);
//   oneWeekAgo.setDate(now.getDate() - 7);

//   if (date >= oneWeekAgo) return "Last Week";

//   return "Earlier";
// }

// function SectionHeading({
//   title,
//   subtitle,
//   right,
// }: {
//   title: string;
//   subtitle?: string;
//   right?: ReactNode;
// }) {
//   return (
//     <div className="flex items-center justify-between gap-3 px-1">
//       <div>
//         <h2 className="text-sm font-extrabold text-[#242424]">{title}</h2>
//         {subtitle && (
//           <p className="mt-0.5 text-xs text-[#888]">{subtitle}</p>
//         )}
//       </div>
//       {right}
//     </div>
//   );
// }

// function EmptyState({
//   icon,
//   title,
//   description,
// }: {
//   icon: string;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-[#F0E5DC] bg-white px-5 py-7 text-center shadow-sm sm:rounded-3xl sm:px-6 sm:py-9">
//       <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3E9] text-2xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
//         {icon}
//       </div>
//       <h3 className="mt-3 text-sm font-extrabold text-[#242424] sm:mt-4 sm:text-base">
//         {title}
//       </h3>
//       <p className="mx-auto mt-1.5 max-w-xs text-xs leading-5 text-[#888] sm:mt-2 sm:text-sm sm:leading-6">
//         {description}
//       </p>
//     </div>
//   );
// }

// function LoadingState({ text }: { text: string }) {
//   return (
//     <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F0E5DC] bg-white py-8 sm:rounded-3xl sm:py-10">
//       <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
//       <p className="mt-3 text-xs font-semibold text-[#888]">{text}</p>
//     </div>
//   );
// }

// export function NotificationsView({ service }: Props) {
//   const router = useRouter();
//   const { t } = useLanguage();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [activeTab, setActiveTab] = useState<NotificationTab>("orders");

//   const [orders, setOffers] = useState<IncomingOffer[]>([]);
//   const [walletTransactions, setWalletTransactions] = useState<
//     WalletTransaction[]
//   >([]);
//   const [messages, setMessages] = useState<MessageItem[]>([]);

//   const [walletStats, setWalletStats] = useState({
//     balancePaise: 0,
//     duePaise: 0,
//   });

//   const [loadingOrders, setLoadingOrders] = useState(true);
//   const [loadingWallet, setLoadingWallet] = useState(true);
//   const [loadingMessages, setLoadingMessages] = useState(true);

//   const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
//   const [now, setNow] = useState(Date.now());

//   useEffect(() => {
//     return subscribeCaptainId((id) => setCaptainId(id));
//   }, []);

//   useEffect(() => {
//     const ticker = setInterval(() => setNow(Date.now()));
//     return () => clearInterval(ticker);
//   }, []);

//   useEffect(() => {
//     if (!captainId) {
//       setOffers([]);
//       setLoadingOrders(false);
//       return;
//     }

//     setLoadingOrders(true);

//     const offersQ = query(
//       collection(db, "offers"),
//       where("captainId", "==", captainId),
//       orderBy("createdAt", "desc"),
//       limit(25)
//     );

//     let fallbackUnsub: (() => void) | undefined;

//     const unsub = onSnapshot(
//       offersQ,
//       (snap) => {
//         const list: IncomingOffer[] = snap.docs.map((d) => {
//           const data = d.data();

//           return {
//             offerId: d.id,
//             orderId: data.orderId || d.id,
//             serviceType: data.serviceType || "JURIDE",
//             vehicleType: data.vehicleType,
//             totalPaise: Number(data.totalPaise || 0),
//             distanceMeters: Number(data.distanceMeters || 0),
//             pickup: data.pickup,
//             drop: data.drop,
//             expiresAt: data.expiresAt,
//             status: data.status || "PENDING",
//             notes: data.notes,
//           };
//         });

//         setOffers(list);
//         setLoadingOrders(false);
//       },
//       (err) => {
//         console.warn("incomingOffers listener warning:", err);

//         const fallbackQ = query(
//           collection(db, "offers"),
//           where("captainId", "==", captainId),
//           limit(25)
//         );

//         fallbackUnsub = onSnapshot(fallbackQ, (snap) => {
//           setOffers(
//             snap.docs.map(
//               (d) =>
//                 ({ offerId: d.id, ...d.data() }) as IncomingOffer
//             )
//           );
//           setLoadingOrders(false);
//         });
//       }
//     );

//     return () => {
//       unsub();
//       fallbackUnsub?.();
//     };
//   }, [captainId]);

//   useEffect(() => {
//     if (!captainId) {
//       setWalletTransactions([]);
//       setLoadingWallet(false);
//       return;
//     }

//     setLoadingWallet(true);

//     const unsubWalletDoc = onSnapshot(
//       doc(db, "wallets", captainId),
//       (snap) => {
//         if (snap.exists()) {
//           const data = snap.data();

//           setWalletStats({
//             balancePaise: Number(data.balancePaise || 0),
//             duePaise: Number(data.duePaise || 0),
//           });
//         } else {
//           setWalletStats({ balancePaise: 0, duePaise: 0 });
//         }
//       }
//     );

//     const ledgerQ = query(
//       collection(db, "ledger"),
//       where("captainId", "==", captainId),
//       orderBy("createdAt", "desc"),
//       limit(50)
//     );

//     let fallbackUnsub: (() => void) | undefined;

//     const unsubLedger = onSnapshot(
//       ledgerQ,
//       (snap) => {
//         const list: WalletTransaction[] = snap.docs.map((d) => {
//           const data = d.data();
//           const amount = Number(data.amountPaise || 0);
//           const type = (data.type || "EARNING").toUpperCase();

//           const isCredit =
//             type === "EARNING" ||
//             type === "BONUS" ||
//             type === "PAYOUT" ||
//             type === "RECHARGE";

//           let title = "Wallet Credit";

//           if (type === "EARNING") title = "Order Earnings Settled";
//           else if (type === "COMMISSION") title = "Platform Commission";
//           else if (type === "DUE_SETTLEMENT") title = "Due Payment";
//           else if (type === "BONUS") title = "Incentive Bonus";

//           const seconds = data.createdAt?.seconds;

//           return {
//             id: d.id,
//             type: type as WalletTransaction["type"],
//             title: data.title || title,
//             amountPaise: amount,
//             isCredit,
//             orderId: data.orderId,
//             referenceId: data.referenceId,
//             createdAt: data.createdAt,
//             dateGroup: getDateGroup(seconds),
//           };
//         });

//         setWalletTransactions(list);
//         setLoadingWallet(false);
//       },
//       (err) => {
//         console.warn("Ledger listener fallback:", err);

//         const settlementsQ = query(
//           collection(db, "settlements"),
//           where("captainId", "==", captainId),
//           limit(50)
//         );

//         fallbackUnsub = onSnapshot(settlementsQ, (snap) => {
//           const list: WalletTransaction[] = snap.docs.map((d) => {
//             const data = d.data();

//             const amount = Number(
//               data.payoutPaise || data.grossEarningPaise || 0
//             );

//             return {
//               id: d.id,
//               type: "EARNING",
//               title: "Trip Settlement",
//               amountPaise: amount,
//               isCredit: true,
//               orderId: data.orderId,
//               createdAt: data.createdAt,
//               dateGroup: getDateGroup(data.createdAt?.seconds),
//             };
//           });

//           setWalletTransactions(list);
//           setLoadingWallet(false);
//         });
//       }
//     );

//     return () => {
//       unsubWalletDoc();
//       unsubLedger();
//       fallbackUnsub?.();
//     };
//   }, [captainId]);

//   useEffect(() => {
//     if (!captainId) {
//       setMessages([]);
//       setLoadingMessages(false);
//       return;
//     }

//     setLoadingMessages(true);

//     const messagesQ = query(
//       collection(db, "captains", captainId, "notifications"),
//       orderBy("createdAt", "desc"),
//       limit(40)
//     );

//     const unsub = onSnapshot(
//       messagesQ,
//       (snap) => {
//         const list: MessageItem[] = snap.docs.map((d) => {
//           const data = d.data();
//           const seconds = data.createdAt?.seconds;

//           const timeStr = seconds
//             ? new Date(seconds * 1000).toLocaleTimeString([], {
//                 hour: "2-digit",
//                 minute: "2-digit",
//               })
//             : "Recent";

//           return {
//             id: d.id,
//             title: data.title || "Notification",
//             body: data.body || data.description || data.message || "",
//             type: data.type || "INFO",
//             read: data.read || false,
//             createdAt: data.createdAt,
//             timestampStr: timeStr,
//           };
//         });

//         setMessages(list);
//         setLoadingMessages(false);
//       },
//       () => {
//         setMessages([]);
//         setLoadingMessages(false);
//       }
//     );

//     return () => unsub();
//   }, [captainId]);

//   const handleRespondOffer = async (
//     offerId: string,
//     action: "ACCEPT" | "REJECT"
//   ) => {
//     setActionLoadingId(offerId);

//     try {
//       const fn = httpsCallable(functions, "respondToOffer");
//       await fn({ offerId, action });

//       if (action === "ACCEPT") {
//         const matchingOffer = orders.find((o) => o.offerId === offerId);
//         const type = (matchingOffer?.serviceType || service).toUpperCase();
//         const orderId = matchingOffer?.orderId || "";

//         if (type === "JUPACKERS" || type.includes("PACKER")) {
//           router.push(`/captain/packers/active?orderId=${orderId}`);
//         } else if (type === "JURENTALS" || type.includes("RENTAL")) {
//           router.push(`/captain/rentals/active?orderId=${orderId}`);
//         } else if (
//           type === "JULOGISTICS" ||
//           type === "JUPARCEL" ||
//           type.includes("PARCEL") ||
//           type.includes("LOGISTICS")
//         ) {
//           router.push(`/captain/logistics/active?orderId=${orderId}`);
//         } else {
//           router.push(`/captain/ride/active?orderId=${orderId}`);
//         }
//       }
//     } catch (err: unknown) {
//       console.error("Order response error:", err);
//       alert(err instanceof Error ? err.message : "Action failed");
//     } finally {
//       setActionLoadingId(null);
//     }
//   };

//   const pendingOrdersCount = orders.filter(
//     (o) => o.status === "PENDING"
//   ).length;

//   const unreadMessagesCount = messages.filter((m) => !m.read).length;

//   const tabs: {
//     id: NotificationTab;
//     label: string;
//     icon: string;
//     count?: number;
//   }[] = [
//     {
//       id: "orders",
//       label: "Orders",
//       icon: "📋",
//       count: pendingOrdersCount,
//     },
//     {
//       id: "wallet",
//       label: "Wallet",
//       icon: "💰",
//     },
//     {
//       id: "messages",
//       label: "Messages",
//       icon: "💬",
//       count: unreadMessagesCount,
//     },
//   ];

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="orders"
//       title={t("notifications")}
//       showDutyToggle={true}
//       onBack={() => router.push(`/captain/${service}`)}
//     >
//       <div className="mx-auto w-full max-w-[1250px] space-y-3 px-2 py-2.5 sm:space-y-4 sm:px-4 sm:py-3 lg:px-5">
//         {/* COMPACT NOTIFICATIONS HEADER */}
//         <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-2.5 text-white shadow-md sm:rounded-2xl sm:p-4 lg:p-4">
//           <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#F47B20]/15 blur-3xl sm:h-36 sm:w-36" />
//           <div className="pointer-events-none absolute -bottom-12 left-1/3 h-24 w-24 rounded-full bg-blue-400/10 blur-3xl sm:h-32 sm:w-32" />

//           <div className="relative flex items-start justify-between gap-2 sm:gap-3">
//             <div className="min-w-0">
//               <div className="flex items-center gap-1.5">
//                 <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                 <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFAA64] sm:text-[10px] sm:tracking-[0.2em]">
//                   JU CAPTAIN WORKSPACE
//                 </p>
//               </div>

//               <h2 className="mt-1.5 text-lg font-black leading-tight sm:mt-2 sm:text-xl">
//                 Notifications
//               </h2>

//               <p className="mt-1 max-w-lg text-[9px] leading-4 text-slate-300 sm:text-[11px] sm:leading-5">
//                 Stay updated with incoming orders, wallet activity and important account messages.
//               </p>
//             </div>

//             <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-base sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
//               🔔
//             </div>
//           </div>

//           <div className="relative mt-2 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
//             <div className="rounded-lg border border-white/10 bg-white/[0.08] p-1.5 sm:rounded-xl sm:p-2.5">
//               <p className="text-[7px] font-bold uppercase tracking-wider text-slate-300 sm:text-[9px]">
//                 Pending orders
//               </p>
//               <p className="mt-0.5 text-lg font-black sm:mt-1 sm:text-xl">
//                 {pendingOrdersCount}
//               </p>
//             </div>

//             <div className="rounded-lg border border-[#F47B20]/25 bg-[#F47B20]/10 p-1.5 sm:rounded-xl sm:p-2.5">
//               <p className="text-[7px] font-bold uppercase tracking-wider text-orange-100 sm:text-[9px]">
//                 Unread messages
//               </p>
//               <p className="mt-0.5 text-lg font-black text-[#FFAA64] sm:mt-1 sm:text-xl">
//                 {unreadMessagesCount}
//               </p>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent sm:h-0.5" />
//         </section>

//         {/* COMPACT ORDERS / WALLET / MESSAGES TABS */}
//         <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#F0E5DC] bg-white p-1 shadow-sm sm:gap-1.5 sm:rounded-xl sm:p-1.5">
//           {tabs.map((tab) => {
//             const selected = activeTab === tab.id;

//             return (
//               <button
//                 key={tab.id}
//                 type="button"
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 transition-all sm:min-h-[52px] sm:gap-1 sm:rounded-xl sm:px-2 sm:py-2 ${
//                   selected
//                     ? "bg-gradient-to-br from-[#F47B20] to-[#D96510] text-white shadow-sm shadow-orange-200"
//                     : "text-[#777] hover:bg-[#FFF5ED] hover:text-[#D96510]"
//                 }`}
//               >
//                 <span className="text-sm sm:text-base">{tab.icon}</span>
//                 <span className="text-[8px] font-extrabold sm:text-[10px]">
//                   {tab.label}
//                 </span>

//                 {!!tab.count && tab.count > 0 && (
//                   <span
//                     className={`rounded-full px-1.5 py-0.5 text-[8px] font-black ${
//                       selected
//                         ? "bg-white text-[#D96510]"
//                         : "bg-[#FFF0E4] text-[#D96510]"
//                     }`}
//                   >
//                     {tab.count > 99 ? "99+" : tab.count}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>

//         {/* ORDERS TAB */}
//         {activeTab === "orders" && (
//           <div className="space-y-4">
//             <div className="flex items-center justify-between gap-3">
//               <div>
//                 <h3 className="text-sm font-black text-[#172B49] sm:text-base">
//                   Incoming Orders
//                 </h3>
//                 <p className="mt-1 text-[10px] text-[#888] sm:text-xs">
//                   Customer requests matching your services
//                 </p>
//               </div>
//               <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[9px] font-extrabold text-emerald-700 sm:px-3 sm:text-[10px]">
//                 <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
//                 LIVE
//               </span>
//             </div>

//             {loadingOrders ? (
//               <LoadingState text="Checking for customer requests..." />
//             ) : orders.length === 0 ? (
//               <EmptyState
//                 icon="📡"
//                 title="No New Customer Requests"
//                 description="When customers place orders matching your approved vehicle and services, live dispatch cards will appear here."
//               />
//             ) : (
//               <div className="grid grid-cols-1 gap-3 2xl:grid-cols-2">
//                 {orders.map((offer) => {
//                   const meta = getOrderCategoryMeta(
//                     offer.serviceType,
//                     offer.notes
//                   );

//                   const isPending = offer.status === "PENDING";
//                   const isAccepted = offer.status === "ACCEPTED";
//                   const isRejected = offer.status === "REJECTED";

//                   const orderLabel = (
//                     offer.orderId ?? offer.offerId
//                   ).slice(0, 8);

//                   const distanceMeters = offer.distanceMeters ?? 0;

//                   const expiresIn = offer.expiresAt
//                     ? Math.max(
//                         0,
//                         Math.floor(
//                           (offer.expiresAt.seconds * 1000 - now) / 1000
//                         )
//                       )
//                     : 30;

//                   return (
//                     <div
//                       key={offer.offerId}
//                       className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition sm:rounded-3xl ${
//                         isPending
//                           ? "border-[#F47B20] ring-2 ring-orange-100"
//                           : "border-[#F0E5DC]"
//                       }`}
//                     >
//                       <div className="flex items-center justify-between gap-3 border-b border-[#F5EDE7] px-3 py-2.5 sm:px-4 sm:py-3">
//                         <div className="flex min-w-0 items-center gap-2">
//                           <span className="text-lg sm:text-xl">{meta.icon}</span>
//                           <span
//                             className={`truncate rounded-full border px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide sm:px-2.5 sm:text-[10px] ${meta.badgeColor}`}
//                           >
//                             {meta.label}
//                           </span>
//                         </div>

//                         {isPending ? (
//                           <span
//                             className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black sm:px-3 sm:text-xs ${
//                               expiresIn <= 10
//                                 ? "animate-pulse bg-red-500 text-white"
//                                 : "bg-[#FFF2E7] text-[#D96510]"
//                             }`}
//                           >
//                             {expiresIn}s left
//                           </span>
//                         ) : (
//                           <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-1 text-[9px] font-bold text-gray-600">
//                             {isAccepted
//                               ? "Accepted"
//                               : isRejected
//                                 ? "Declined"
//                                 : offer.status}
//                           </span>
//                         )}
//                       </div>

//                       <div className="p-3 sm:p-4">
//                         <div className="flex items-center justify-between gap-3">
//                           <div>
//                             <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
//                               Estimated fare
//                             </p>
//                             <p className="mt-1 text-xl font-black tracking-tight text-[#242424] sm:text-2xl">
//                               {formatPaise(offer.totalPaise ?? 0)}
//                             </p>
//                             <p className="mt-1 text-[10px] font-bold text-[#D96510] sm:text-[11px]">
//                               Order #{orderLabel}
//                             </p>
//                           </div>

//                           <div className="rounded-xl bg-[#FFF5ED] px-3 py-2 text-right sm:rounded-2xl sm:px-4 sm:py-3">
//                             <p className="text-base font-black text-[#D96510] sm:text-lg">
//                               {formatDistanceMeters(distanceMeters)}
//                             </p>
//                             <p className="text-[9px] font-semibold text-[#999] sm:text-[10px]">
//                               {offer.vehicleType || "Eligible"}
//                             </p>
//                           </div>
//                         </div>

//                         <div className="mt-3 space-y-2.5 rounded-xl bg-[#FFFAF6] p-2.5 sm:mt-4 sm:space-y-3 sm:rounded-2xl sm:p-3">
//                           <div className="flex items-start gap-2.5 sm:gap-3">
//                             <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] sm:h-7 sm:w-7 sm:text-xs">
//                               🟢
//                             </span>
//                             <div className="min-w-0">
//                               <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
//                                 Pickup location
//                               </p>
//                               <p className="mt-0.5 break-words text-[11px] font-semibold leading-5 text-[#333] sm:text-xs">
//                                 {offer.pickup?.address || "Pickup Point"}
//                               </p>
//                             </div>
//                           </div>

//                           <div className="ml-3 h-2.5 border-l-2 border-dashed border-[#E8D7C8]" />

//                           <div className="flex items-start gap-2.5 sm:gap-3">
//                             <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-[10px] sm:h-7 sm:w-7 sm:text-xs">
//                               🏁
//                             </span>
//                             <div className="min-w-0">
//                               <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
//                                 Drop location
//                               </p>
//                               <p className="mt-0.5 break-words text-[11px] font-semibold leading-5 text-[#333] sm:text-xs">
//                                 {offer.drop?.address || "Drop Point"}
//                               </p>
//                             </div>
//                           </div>
//                         </div>

//                         {isPending ? (
//                           <div className="mt-3 grid grid-cols-[0.8fr_1.2fr] gap-2 sm:mt-4">
//                             <button
//                               type="button"
//                               disabled={actionLoadingId === offer.offerId}
//                               onClick={() =>
//                                 handleRespondOffer(offer.offerId, "REJECT")
//                               }
//                               className="rounded-lg border border-[#E8DED6] bg-white py-2.5 text-[10px] font-extrabold text-[#666] transition hover:bg-gray-50 disabled:opacity-50 sm:rounded-xl sm:py-3 sm:text-xs"
//                             >
//                               Decline
//                             </button>

//                             <button
//                               type="button"
//                               disabled={actionLoadingId === offer.offerId}
//                               onClick={() =>
//                                 handleRespondOffer(offer.offerId, "ACCEPT")
//                               }
//                               className="rounded-lg bg-gradient-to-r from-[#F47B20] to-[#D96510] py-2.5 text-[10px] font-extrabold text-white shadow-sm shadow-orange-200 transition hover:brightness-105 disabled:opacity-50 sm:rounded-xl sm:py-3 sm:text-xs"
//                             >
//                               {actionLoadingId === offer.offerId
//                                 ? "Processing..."
//                                 : "Accept Order →"}
//                             </button>
//                           </div>
//                         ) : isAccepted ? (
//                           <Link
//                             href={`/captain/${service}/active`}
//                             className="mt-3 block rounded-xl bg-emerald-600 py-2.5 text-center text-[10px] font-extrabold text-white transition hover:bg-emerald-700 sm:mt-4 sm:py-3 sm:text-xs"
//                           >
//                             Open Active Trip Navigation →
//                           </Link>
//                         ) : null}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         )}

//         {/* WALLET TAB */}
//         {activeTab === "wallet" && (
//           <div className="space-y-3">
//             <SectionHeading
//               title="Wallet Overview"
//               subtitle="Your balance and financial activity"
//             />

//             <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-4 text-white shadow-md shadow-orange-200/50 sm:rounded-3xl sm:p-5">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-[10px] font-bold text-orange-100 sm:text-xs">
//                     Available Wallet Balance
//                   </p>
//                   <p className="mt-1.5 text-2xl font-black tracking-tight sm:mt-2 sm:text-3xl">
//                     {formatPaise(walletStats.balancePaise)}
//                   </p>
//                 </div>
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
//                   💰
//                 </div>
//               </div>

//               <div className="my-3 border-t border-white/20 sm:my-4" />

//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <p className="text-[10px] font-semibold text-orange-100 sm:text-[11px]">
//                     Outstanding Due
//                   </p>
//                   <p className="mt-1 text-lg font-extrabold sm:text-xl">
//                     {formatPaise(walletStats.duePaise)}
//                   </p>
//                 </div>

//                 <Link
//                   href={`/captain/${service}/profile/payment-methods`}
//                   className="rounded-lg bg-white px-3 py-2 text-[10px] font-extrabold text-[#D96510] shadow-sm transition hover:bg-orange-50 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-xs"
//                 >
//                   Pay Dues / Recharge →
//                 </Link>
//               </div>
//             </div>

//             <SectionHeading
//               title="Financial Transactions"
//               subtitle="Recent wallet credits and deductions"
//             />

//             {loadingWallet ? (
//               <LoadingState text="Loading wallet transactions..." />
//             ) : walletTransactions.length === 0 ? (
//               <EmptyState
//                 icon="💳"
//                 title="No Wallet Transactions Yet"
//                 description="Completed customer order earnings, bonuses and commission settlements will appear here."
//               />
//             ) : (
//               <div className="space-y-2">
//                 {walletTransactions.map((tx) => (
//                   <div
//                     key={tx.id}
//                     className="flex items-start justify-between gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4"
//                   >
//                     <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
//                       <div
//                         className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base font-black sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg ${
//                           tx.isCredit
//                             ? "bg-emerald-50 text-emerald-600"
//                             : "bg-red-50 text-red-600"
//                         }`}
//                       >
//                         {tx.isCredit ? "+" : "−"}
//                       </div>

//                       <div className="min-w-0">
//                         <p className="break-words text-xs font-extrabold text-[#242424] sm:text-sm">
//                           {tx.title}
//                         </p>

//                         {tx.orderId && (
//                           <p className="mt-1 text-[10px] font-medium text-[#888] sm:text-xs">
//                             Order #{tx.orderId.slice(0, 10)}
//                           </p>
//                         )}

//                         <span className="mt-1.5 inline-block rounded-full bg-[#FFF5ED] px-2 py-0.5 text-[9px] font-bold text-[#B96A2B] sm:mt-2 sm:px-2.5 sm:py-1 sm:text-[10px]">
//                           {tx.dateGroup}
//                         </span>
//                       </div>
//                     </div>

//                     <span
//                       className={`shrink-0 text-xs font-black sm:text-sm ${
//                         tx.isCredit ? "text-emerald-600" : "text-red-600"
//                       }`}
//                     >
//                       {tx.isCredit ? "+" : "−"}
//                       {formatPaise(tx.amountPaise)}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         {/* MESSAGES TAB */}
//         {activeTab === "messages" && (
//           <div className="space-y-3">
//             <SectionHeading
//               title="Service & Platform Updates"
//               subtitle="Important announcements for your account"
//               right={
//                 unreadMessagesCount > 0 ? (
//                   <span className="rounded-full bg-[#FFF0E4] px-2.5 py-1 text-[9px] font-extrabold text-[#D96510] sm:px-3 sm:py-1.5 sm:text-[10px]">
//                     {unreadMessagesCount} unread
//                   </span>
//                 ) : undefined
//               }
//             />

//             {loadingMessages ? (
//               <LoadingState text="Loading messages..." />
//             ) : messages.length === 0 ? (
//               <EmptyState
//                 icon="📬"
//                 title="No New Messages"
//                 description="Customer trip cancellations, Work Zone alerts and platform announcements will be delivered here."
//               />
//             ) : (
//               <div className="space-y-2.5">
//                 {messages.map((msg) => (
//                   <div
//                     key={msg.id}
//                     className={`rounded-xl border bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4 ${
//                       !msg.read
//                         ? "border-[#F4C49F] bg-[#FFFCF9]"
//                         : "border-[#F0E5DC]"
//                     }`}
//                   >
//                     <div className="flex items-start gap-2.5 sm:gap-3">
//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E4] text-lg sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
//                         📢
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <div className="flex items-start justify-between gap-2">
//                           <div className="flex min-w-0 items-center gap-2">
//                             <h3 className="break-words text-xs font-extrabold text-[#242424] sm:text-sm">
//                               {msg.title}
//                             </h3>

//                             {!msg.read && (
//                               <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F47B20]" />
//                             )}
//                           </div>

//                           {!msg.read && (
//                             <span className="shrink-0 rounded-full bg-[#FFF0E4] px-2 py-0.5 text-[8px] font-extrabold text-[#D96510] sm:py-1 sm:text-[9px]">
//                               NEW
//                             </span>
//                           )}
//                         </div>

//                         <p className="mt-1.5 break-words text-[11px] leading-5 text-[#666] sm:mt-2 sm:text-xs sm:leading-6">
//                           {msg.body}
//                         </p>

//                         <p className="mt-2 text-[9px] font-semibold text-[#AAA] sm:mt-3 sm:text-[10px]">
//                           {msg.timestampStr}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </CaptainShell>
//   );
// }

// export default NotificationsView;










"use client";

import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { TranslationKey } from "@/i18n/translations/en";
import Link from "next/link";
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  doc,
} from "firebase/firestore";
import { httpsCallable } from "firebase/functions";

import { functions, db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import { useLanguage } from "@/i18n/LanguageContext";
import type { CaptainService } from "@/components/common/BottomNav";
import { formatPaise } from "@/utils/currency";
import { formatDistanceMeters } from "@/utils/haversine";
import {
  getOrderCategoryMeta,
  type IncomingOffer,
} from "@/components/captain/FloatingIncomingOrderCard";

interface Props {
  service: CaptainService;
}

interface WalletTransaction {
  id: string;
  type:
    | "EARNING"
    | "DEDUCTION"
    | "COMMISSION"
    | "SETTLEMENT"
    | "RECHARGE"
    | "BONUS";
  title: string;
  amountPaise: number;
  isCredit: boolean;
  orderId?: string;
  referenceId?: string;
  createdAt?: { seconds: number };
  dateGroup: "Today" | "Yesterday" | "Last Week" | "Earlier";
}

interface MessageItem {
  id: string;
  title: string;
  body: string;
  type?: string;
  read?: boolean;
  createdAt?: { seconds: number };
  timestampStr: string;
}

type NotificationTab = "orders" | "wallet" | "messages";

function getDateGroup(
  timestampSeconds?: number
): "Today" | "Yesterday" | "Last Week" | "Earlier" {
  if (!timestampSeconds) return "Earlier";

  const date = new Date(timestampSeconds * 1000);
  const now = new Date();

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (isToday) return "Today";

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isYesterday) return "Yesterday";

  const oneWeekAgo = new Date(now);
  oneWeekAgo.setDate(now.getDate() - 7);

  if (date >= oneWeekAgo) return "Last Week";

  return "Earlier";
}

function SectionHeading({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-1">
      <div>
        <h2 className="text-sm font-extrabold text-[#242424]">{title}</h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-[#888]">{subtitle}</p>
        )}
      </div>
      {right}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#F0E5DC] bg-white px-5 py-7 text-center shadow-sm sm:rounded-3xl sm:px-6 sm:py-9">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3E9] text-2xl sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
        {icon}
      </div>
      <h3 className="mt-3 text-sm font-extrabold text-[#242424] sm:mt-4 sm:text-base">
        {title}
      </h3>
      <p className="mx-auto mt-1.5 max-w-xs text-xs leading-5 text-[#888] sm:mt-2 sm:text-sm sm:leading-6">
        {description}
      </p>
    </div>
  );
}

function LoadingState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F0E5DC] bg-white py-8 sm:rounded-3xl sm:py-10">
      <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
      <p className="mt-3 text-xs font-semibold text-[#888]">{text}</p>
    </div>
  );
}

export function NotificationsView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<NotificationTab>("orders");

  const [orders, setOffers] = useState<IncomingOffer[]>([]);
  const [walletTransactions, setWalletTransactions] = useState<
    WalletTransaction[]
  >([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);

  const [walletStats, setWalletStats] = useState({
    balancePaise: 0,
    duePaise: 0,
  });

  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingWallet, setLoadingWallet] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(true);

  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    return subscribeCaptainId((id) => setCaptainId(id));
  }, []);

  useEffect(() => {
    const ticker = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(ticker);
  }, []);

  // INCOMING ORDERS
  useEffect(() => {
    if (!captainId) {
      setOffers([]);
      setLoadingOrders(false);
      return;
    }

    setLoadingOrders(true);

    const offersQ = query(
      collection(db, "offers"),
      where("captainId", "==", captainId),
      orderBy("createdAt", "desc"),
      limit(25)
    );

    let fallbackUnsub: (() => void) | undefined;

    const unsub = onSnapshot(
      offersQ,
      (snap) => {
        const list: IncomingOffer[] = snap.docs.map((d) => {
          const data = d.data();

          return {
            offerId: d.id,
            orderId: data.orderId || d.id,
            serviceType: data.serviceType || "JURIDE",
            vehicleType: data.vehicleType,
            totalPaise: Number(data.totalPaise || 0),
            distanceMeters: Number(data.distanceMeters || 0),
            pickup: data.pickup,
            drop: data.drop,
            expiresAt: data.expiresAt,
            status: data.status || "PENDING",
            notes: data.notes,
          };
        });

        setOffers(list);
        setLoadingOrders(false);
      },
      (err) => {
        console.warn("incomingOffers listener warning:", err);

        const fallbackQ = query(
          collection(db, "offers"),
          where("captainId", "==", captainId),
          limit(25)
        );

        fallbackUnsub = onSnapshot(fallbackQ, (snap) => {
          setOffers(
            snap.docs.map(
              (d) =>
                ({ offerId: d.id, ...d.data() }) as IncomingOffer
            )
          );
          setLoadingOrders(false);
        });
      }
    );

    return () => {
      unsub();
      fallbackUnsub?.();
    };
  }, [captainId]);

  // WALLET INFORMATION
  useEffect(() => {
    if (!captainId) {
      setWalletTransactions([]);
      setLoadingWallet(false);
      return;
    }

    setLoadingWallet(true);

    const unsubWalletDoc = onSnapshot(
      doc(db, "wallets", captainId),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();

          setWalletStats({
            balancePaise: Number(data.balancePaise || 0),
            duePaise: Number(data.duePaise || 0),
          });
        } else {
          setWalletStats({ balancePaise: 0, duePaise: 0 });
        }
      }
    );

    const ledgerQ = query(
      collection(db, "ledger"),
      where("captainId", "==", captainId),
      orderBy("createdAt", "desc"),
      limit(50)
    );

    let fallbackUnsub: (() => void) | undefined;

    const unsubLedger = onSnapshot(
      ledgerQ,
      (snap) => {
        const list: WalletTransaction[] = snap.docs.map((d) => {
          const data = d.data();
          const amount = Number(data.amountPaise || 0);
          const type = (data.type || "EARNING").toUpperCase();

          const isCredit =
            type === "EARNING" ||
            type === "BONUS" ||
            type === "PAYOUT" ||
            type === "RECHARGE";

          let title = "Wallet Credit";

          if (type === "EARNING") title = "Order Earnings Settled";
          else if (type === "COMMISSION") title = "Platform Commission";
          else if (type === "DUE_SETTLEMENT") title = "Due Payment";
          else if (type === "BONUS") title = "Incentive Bonus";

          const seconds = data.createdAt?.seconds;

          return {
            id: d.id,
            type: type as WalletTransaction["type"],
            title: data.title || title,
            amountPaise: amount,
            isCredit,
            orderId: data.orderId,
            referenceId: data.referenceId,
            createdAt: data.createdAt,
            dateGroup: getDateGroup(seconds),
          };
        });

        setWalletTransactions(list);
        setLoadingWallet(false);
      },
      (err) => {
        console.warn("Ledger listener fallback:", err);

        const settlementsQ = query(
          collection(db, "settlements"),
          where("captainId", "==", captainId),
          limit(50)
        );

        fallbackUnsub = onSnapshot(settlementsQ, (snap) => {
          const list: WalletTransaction[] = snap.docs.map((d) => {
            const data = d.data();

            const amount = Number(
              data.payoutPaise || data.grossEarningPaise || 0
            );

            return {
              id: d.id,
              type: "EARNING",
              title: "Trip Settlement",
              amountPaise: amount,
              isCredit: true,
              orderId: data.orderId,
              createdAt: data.createdAt,
              dateGroup: getDateGroup(data.createdAt?.seconds),
            };
          });

          setWalletTransactions(list);
          setLoadingWallet(false);
        });
      }
    );

    return () => {
      unsubWalletDoc();
      unsubLedger();
      fallbackUnsub?.();
    };
  }, [captainId]);

  // NOTIFICATION MESSAGES
  useEffect(() => {
    if (!captainId) {
      setMessages([]);
      setLoadingMessages(false);
      return;
    }

    setLoadingMessages(true);

    const messagesQ = query(
      collection(db, "captains", captainId, "notifications"),
      orderBy("createdAt", "desc"),
      limit(40)
    );

    const unsub = onSnapshot(
      messagesQ,
      (snap) => {
        const list: MessageItem[] = snap.docs.map((d) => {
          const data = d.data();
          const seconds = data.createdAt?.seconds;

          const timeStr = seconds
            ? new Date(seconds * 1000).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "Recent";

          return {
            id: d.id,
            title: data.title || "Notification",
            body: data.body || data.description || data.message || "",
            type: data.type || "INFO",
            read: data.read || false,
            createdAt: data.createdAt,
            timestampStr: timeStr,
          };
        });

        setMessages(list);
        setLoadingMessages(false);
      },
      () => {
        setMessages([]);
        setLoadingMessages(false);
      }
    );

    return () => unsub();
  }, [captainId]);

  // ACCEPT OR REJECT ORDER
  const handleRespondOffer = async (
    offerId: string,
    action: "ACCEPT" | "REJECT"
  ) => {
    setActionLoadingId(offerId);

    try {
      const fn = httpsCallable(functions, "respondToOffer");
      await fn({ offerId, action });

      if (action === "ACCEPT") {
        const matchingOffer = orders.find((o) => o.offerId === offerId);
        const type = (matchingOffer?.serviceType || service).toUpperCase();
        const orderId = matchingOffer?.orderId || "";

        if (type === "JUPACKERS" || type.includes("PACKER")) {
          router.push(`/captain/packers/active?orderId=${orderId}`);
        } else if (type === "JURENTALS" || type.includes("RENTAL")) {
          router.push(`/captain/rentals/active?orderId=${orderId}`);
        } else if (
          type === "JULOGISTICS" ||
          type === "JUPARCEL" ||
          type.includes("PARCEL") ||
          type.includes("LOGISTICS")
        ) {
          router.push(`/captain/logistics/active?orderId=${orderId}`);
        } else {
          router.push(`/captain/ride/active?orderId=${orderId}`);
        }
      }
    } catch (err: unknown) {
      console.error("Order response error:", err);
      alert(err instanceof Error ? err.message : "Action failed");
    } finally {
      setActionLoadingId(null);
    }
  };

  const pendingOrdersCount = orders.filter(
    (o) => o.status === "PENDING"
  ).length;

  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  const tabs: {
    id: NotificationTab;
    label: string;
    icon: string;
    count?: number;
  }[] = [
    {
      id: "orders",
      label: "Orders",
      icon: "📋",
      count: pendingOrdersCount,
    },
    {
      id: "wallet",
      label: t("wallet"),
      icon: "💰",
    },
    {
      id: "messages",
      label: "Messages",
      icon: "💬",
      count: unreadMessagesCount,
    },
  ];

  const getTransactionTitle = (title: string) => {
    switch (title) {
      case "Wallet Credit":
        return t("walletCredit");
      case "Order Earnings Settled":
        return t("orderEarningsSettled");
      case "Platform Commission":
        return t("platformCommission");
      case "Due Payment":
        return t("duePayment");
      case "Incentive Bonus":
        return t("incentiveBonus");
      case "Trip Settlement":
        return t("tripSettlement");
      default:
        return title;
    }
  };

  const getTranslatedDateGroup = (group: WalletTransaction["dateGroup"]) => {
    switch (group) {
      case "Today":
        return t("today");
      case "Yesterday":
        return t("yesterday");
      case "Last Week":
        return t("lastWeek");
      default:
        return t("earlier");
    }
  };

  return (
    <CaptainShell
      service={service}
      activeNav="orders"
      title={t("notifications")}
      showDutyToggle={true}
      onBack={() => router.push(`/captain/${service}`)}
    >
      <div className="mx-auto w-full max-w-[1250px] space-y-3 px-2 py-2.5 sm:space-y-4 sm:px-4 sm:py-3 lg:px-5">

        {/* NOTIFICATIONS HEADER */}
        <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#172B49] via-[#142B49] to-[#0B1930] p-2.5 text-white shadow-md sm:rounded-2xl sm:p-4 lg:p-4">
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#F47B20]/15 blur-3xl sm:h-36 sm:w-36" />
          <div className="pointer-events-none absolute -bottom-12 left-1/3 h-24 w-24 rounded-full bg-blue-400/10 blur-3xl sm:h-32 sm:w-32" />

          <div className="relative flex items-start justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#FFAA64] sm:text-[10px] sm:tracking-[0.2em]">
                  {t("captainWorkspace")}
                </p>
              </div>

              <h2 className="mt-1.5 text-lg font-black leading-tight sm:mt-2 sm:text-xl">
                {t("notifications")}
              </h2>

              <p className="mt-1 max-w-lg text-[9px] leading-4 text-slate-300 sm:text-[11px] sm:leading-5">
                {t("notificationsDescription")}
              </p>
            </div>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-base sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
              🔔
            </div>
          </div>

          <div className="relative mt-2 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.08] p-1.5 sm:rounded-xl sm:p-2.5">
              <p className="text-[7px] font-bold uppercase tracking-wider text-slate-300 sm:text-[9px]">
                {t("pendingOrders")}
              </p>
              <p className="mt-0.5 text-lg font-black sm:mt-1 sm:text-xl">
                {pendingOrdersCount}
              </p>
            </div>

            <div className="rounded-lg border border-[#F47B20]/25 bg-[#F47B20]/10 p-1.5 sm:rounded-xl sm:p-2.5">
              <p className="text-[7px] font-bold uppercase tracking-wider text-orange-100 sm:text-[9px]">
                {t("unreadMessages")}
              </p>
              <p className="mt-0.5 text-lg font-black text-[#FFAA64] sm:mt-1 sm:text-xl">
                {unreadMessagesCount}
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-[#F47B20] via-[#FFAA64] to-transparent sm:h-0.5" />
        </section>

        {/* ORDERS / WALLET / MESSAGES TABS */}
        <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#F0E5DC] bg-white p-1 shadow-sm sm:gap-1.5 sm:rounded-xl sm:p-1.5">
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 transition-all sm:min-h-[52px] sm:gap-1 sm:rounded-xl sm:px-2 sm:py-2 ${
                  selected
                    ? "bg-gradient-to-br from-[#F47B20] to-[#D96510] text-white shadow-sm shadow-orange-200"
                    : "text-[#777] hover:bg-[#FFF5ED] hover:text-[#D96510]"
                }`}
              >
                <span className="text-sm sm:text-base">{tab.icon}</span>
                <span className="text-[8px] font-extrabold sm:text-[10px]">
                  {tab.label}
                </span>

                {!!tab.count && tab.count > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[8px] font-black ${
                      selected
                        ? "bg-white text-[#D96510]"
                        : "bg-[#FFF0E4] text-[#D96510]"
                    }`}
                  >
                    {tab.count > 99 ? "99+" : tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-black text-[#172B49] sm:text-base">
                  {t("incomingOrders")}
                </h3>
                <p className="mt-1 text-[10px] text-[#888] sm:text-xs">
                  {t("matchingCustomerRequests")}
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[9px] font-extrabold text-emerald-700 sm:px-3 sm:text-[10px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                {t("live")}
              </span>
            </div>

            {loadingOrders ? (
              <LoadingState text={t("checkingCustomerRequests")} />
            ) : orders.length === 0 ? (
              <EmptyState
                icon="📡"
                title={t("noNewCustomerRequests")}
                description={t("noCustomerRequestsDescription")}
              />
            ) : (
              <div className="grid grid-cols-1 gap-3 2xl:grid-cols-2">
                {orders.map((offer) => {
                  const meta = getOrderCategoryMeta(
                    offer.serviceType,
                    offer.notes,
                     (key: TranslationKey) => t(key)
                    
                  );

                  const isPending = offer.status === "PENDING";
                  const isAccepted = offer.status === "ACCEPTED";
                  const isRejected = offer.status === "REJECTED";

                  const orderLabel = (
                    offer.orderId ?? offer.offerId
                  ).slice(0, 8);

                  const distanceMeters = offer.distanceMeters ?? 0;

                  const expiresIn = offer.expiresAt
                    ? Math.max(
                        0,
                        Math.floor(
                          (offer.expiresAt.seconds * 1000 - now) / 1000
                        )
                      )
                    : 30;

                  return (
                    <div
                      key={offer.offerId}
                      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition sm:rounded-3xl ${
                        isPending
                          ? "border-[#F47B20] ring-2 ring-orange-100"
                          : "border-[#F0E5DC]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 border-b border-[#F5EDE7] px-3 py-2.5 sm:px-4 sm:py-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="text-lg sm:text-xl">{meta.icon}</span>
                          <span
                            className={`truncate rounded-full border px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide sm:px-2.5 sm:text-[10px] ${meta.badgeColor}`}
                          >
                            {meta.label}
                          </span>
                        </div>

                        {isPending ? (
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black sm:px-3 sm:text-xs ${
                              expiresIn <= 10
                                ? "animate-pulse bg-red-500 text-white"
                                : "bg-[#FFF2E7] text-[#D96510]"
                            }`}
                          >
                            {t("secondsLeft", { seconds: expiresIn })}
                          </span>
                        ) : (
                          <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-1 text-[9px] font-bold text-gray-600">
                            {isAccepted
                              ? t("accepted")
                              : isRejected
                                ? t("declined")
                                : offer.status}
                          </span>
                        )}
                      </div>

                      <div className="p-3 sm:p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
                              {t("estimatedFare")}
                            </p>
                            <p className="mt-1 text-xl font-black tracking-tight text-[#242424] sm:text-2xl">
                              {formatPaise(offer.totalPaise ?? 0)}
                            </p>
                            <p className="mt-1 text-[10px] font-bold text-[#D96510] sm:text-[11px]">
                              {t("orderDetails")} #{orderLabel}
                            </p>
                          </div>

                          <div className="rounded-xl bg-[#FFF5ED] px-3 py-2 text-right sm:rounded-2xl sm:px-4 sm:py-3">
                            <p className="text-base font-black text-[#D96510] sm:text-lg">
                              {formatDistanceMeters(distanceMeters)}
                            </p>
                            <p className="text-[9px] font-semibold text-[#999] sm:text-[10px]">
                              {offer.vehicleType || t("eligible")}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 space-y-2.5 rounded-xl bg-[#FFFAF6] p-2.5 sm:mt-4 sm:space-y-3 sm:rounded-2xl sm:p-3">
                          <div className="flex items-start gap-2.5 sm:gap-3">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] sm:h-7 sm:w-7 sm:text-xs">
                              🟢
                            </span>
                            <div className="min-w-0">
                              <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
                                {t("pickupLocation")}
                              </p>
                              <p className="mt-0.5 break-words text-[11px] font-semibold leading-5 text-[#333] sm:text-xs">
                                {offer.pickup?.address || t("pickupPoint")}
                              </p>
                            </div>
                          </div>

                          <div className="ml-3 h-2.5 border-l-2 border-dashed border-[#E8D7C8]" />

                          <div className="flex items-start gap-2.5 sm:gap-3">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-[10px] sm:h-7 sm:w-7 sm:text-xs">
                              🏁
                            </span>
                            <div className="min-w-0">
                              <p className="text-[9px] font-bold uppercase tracking-wider text-[#999]">
                                {t("dropLocation")}
                              </p>
                              <p className="mt-0.5 break-words text-[11px] font-semibold leading-5 text-[#333] sm:text-xs">
                                {offer.drop?.address || t("dropPoint")}
                              </p>
                            </div>
                          </div>
                        </div>

                        {isPending ? (
                          <div className="mt-3 grid grid-cols-[0.8fr_1.2fr] gap-2 sm:mt-4">
                            <button
                              type="button"
                              disabled={actionLoadingId === offer.offerId}
                              onClick={() =>
                                handleRespondOffer(offer.offerId, "REJECT")
                              }
                              className="rounded-lg border border-[#E8DED6] bg-white py-2.5 text-[10px] font-extrabold text-[#666] transition hover:bg-gray-50 disabled:opacity-50 sm:rounded-xl sm:py-3 sm:text-xs"
                            >
                              {t("decline")}
                            </button>

                            <button
                              type="button"
                              disabled={actionLoadingId === offer.offerId}
                              onClick={() =>
                                handleRespondOffer(offer.offerId, "ACCEPT")
                              }
                              className="rounded-lg bg-gradient-to-r from-[#F47B20] to-[#D96510] py-2.5 text-[10px] font-extrabold text-white shadow-sm shadow-orange-200 transition hover:brightness-105 disabled:opacity-50 sm:rounded-xl sm:py-3 sm:text-xs"
                            >
                              {actionLoadingId === offer.offerId
                                ? t("processing")
                                : `${t("acceptOrder")} →`}
                            </button>
                          </div>
                        ) : isAccepted ? (
                          <Link
                            href={`/captain/${service}/active`}
                            className="mt-3 block rounded-xl bg-emerald-600 py-2.5 text-center text-[10px] font-extrabold text-white transition hover:bg-emerald-700 sm:mt-4 sm:py-3 sm:text-xs"
                          >
                            {t("openActiveTripNavigation")} →
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* WALLET TAB */}
        {activeTab === "wallet" && (
          <div className="space-y-3">
            <SectionHeading
              title={t("walletOverview")}
              subtitle={t("walletOverviewDescription")}
            />

            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-4 text-white shadow-md shadow-orange-200/50 sm:rounded-3xl sm:p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-orange-100 sm:text-xs">
                    {t("availableWalletBalance")}
                  </p>
                  <p className="mt-1.5 text-2xl font-black tracking-tight sm:mt-2 sm:text-3xl">
                    {formatPaise(walletStats.balancePaise)}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
                  💰
                </div>
              </div>

              <div className="my-3 border-t border-white/20 sm:my-4" />

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold text-orange-100 sm:text-[11px]">
                    {t("outstandingDue")}
                  </p>
                  <p className="mt-1 text-lg font-extrabold sm:text-xl">
                    {formatPaise(walletStats.duePaise)}
                  </p>
                </div>

                <Link
                  href={`/captain/${service}/profile/payment-methods`}
                  className="rounded-lg bg-white px-3 py-2 text-[10px] font-extrabold text-[#D96510] shadow-sm transition hover:bg-orange-50 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-xs"
                >
                  {t("payDuesRecharge")} →
                </Link>
              </div>
            </div>

            <SectionHeading
              title={t("financialTransactions")}
              subtitle={t("recentWalletActivity")}
            />

            {loadingWallet ? (
              <LoadingState text={t("loadingWalletTransactions")} />
            ) : walletTransactions.length === 0 ? (
              <EmptyState
                icon="💳"
                title={t("noWalletTransactions")}
                description={t("noWalletTransactionsDescription")}
              />
            ) : (
              <div className="space-y-2">
                {walletTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4"
                  >
                    <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base font-black sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg ${
                          tx.isCredit
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {tx.isCredit ? "+" : "−"}
                      </div>

                      <div className="min-w-0">
                        <p className="break-words text-xs font-extrabold text-[#242424] sm:text-sm">
                          {getTransactionTitle(tx.title)}
                        </p>

                        {tx.orderId && (
                          <p className="mt-1 text-[10px] font-medium text-[#888] sm:text-xs">
                            {t("orderDetails")} #{tx.orderId.slice(0, 10)}
                          </p>
                        )}

                        <span className="mt-1.5 inline-block rounded-full bg-[#FFF5ED] px-2 py-0.5 text-[9px] font-bold text-[#B96A2B] sm:mt-2 sm:px-2.5 sm:py-1 sm:text-[10px]">
                          {getTranslatedDateGroup(tx.dateGroup)}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-black sm:text-sm ${
                        tx.isCredit ? "text-emerald-600" : "text-red-600"
                      }`}
                    >
                      {tx.isCredit ? "+" : "−"}
                      {formatPaise(tx.amountPaise)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MESSAGES TAB */}
        {activeTab === "messages" && (
          <div className="space-y-3">
            <SectionHeading
              title={t("servicePlatformUpdates")}
              subtitle={t("importantAccountAnnouncements")}
              right={
                unreadMessagesCount > 0 ? (
                  <span className="rounded-full bg-[#FFF0E4] px-2.5 py-1 text-[9px] font-extrabold text-[#D96510] sm:px-3 sm:py-1.5 sm:text-[10px]">
                    {t("unreadCount", { count: unreadMessagesCount })}
                  </span>
                ) : undefined
              }
            />

            {loadingMessages ? (
              <LoadingState text={t("loadingMessages")} />
            ) : messages.length === 0 ? (
              <EmptyState
                icon="📬"
                title={t("noNewMessages")}
                description={t("noNewMessagesDescription")}
              />
            ) : (
              <div className="space-y-2.5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl border bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4 ${
                      !msg.read
                        ? "border-[#F4C49F] bg-[#FFFCF9]"
                        : "border-[#F0E5DC]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 sm:gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E4] text-lg sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
                        📢
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <h3 className="break-words text-xs font-extrabold text-[#242424] sm:text-sm">
                              {msg.title}
                            </h3>

                            {!msg.read && (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F47B20]" />
                            )}
                          </div>

                          {!msg.read && (
                            <span className="shrink-0 rounded-full bg-[#FFF0E4] px-2 py-0.5 text-[8px] font-extrabold text-[#D96510] sm:py-1 sm:text-[9px]">
                              {t("new")}
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 break-words text-[11px] leading-5 text-[#666] sm:mt-2 sm:text-xs sm:leading-6">
                          {msg.body}
                        </p>

                        <p className="mt-2 text-[9px] font-semibold text-[#AAA] sm:mt-3 sm:text-[10px]">
                          {msg.timestampStr}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </CaptainShell>
  );
}

export default NotificationsView;
