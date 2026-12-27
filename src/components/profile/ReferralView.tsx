
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import {
// //   collection,
// //   query,
// //   where,
// //   orderBy,
// //   onSnapshot,
// //   doc,
// //   getDoc,
// //   setDoc,
// // } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import { CaptainService } from "@/components/common/BottomNav";

// // interface Props {
// //   service: CaptainService;
// // }

// // interface ReferredCaptainRel {
// //   id: string;
// //   referredCaptainId: string;
// //   referralCode: string;
// //   status: "ACTIVE" | "CAP_REACHED" | "PENDING";
// //   rewardPercentage: number;
// //   maxRewardPaise: number;
// //   totalEarnedPaise: number;
// //   remainingLimitPaise: number;
// //   createdAt?: any;
// // }

// // interface ReferralLedgerItem {
// //   id: string;
// //   orderId: string;
// //   serviceType: string;
// //   basisPaise: number;
// //   percentage: number;
// //   rewardPaise: number;
// //   capRemainingPaise: number;
// //   createdAt?: any;
// // }

// // function copyTextToClipboard(text: string): Promise<boolean> {
// //   return new Promise((resolve) => {
// //     if (typeof window === "undefined") {
// //       resolve(false);
// //       return;
// //     }

// //     if (navigator?.clipboard?.writeText) {
// //       navigator.clipboard
// //         .writeText(text)
// //         .then(() => resolve(true))
// //         .catch(() => resolve(fallbackCopy(text)));

// //       return;
// //     }

// //     resolve(fallbackCopy(text));
// //   });
// // }

// // function fallbackCopy(text: string): boolean {
// //   try {
// //     const textArea = document.createElement("textarea");
// //     textArea.value = text;
// //     textArea.style.position = "fixed";
// //     textArea.style.left = "-999999px";
// //     textArea.style.top = "-999999px";
// //     textArea.setAttribute("readonly", "");

// //     document.body.appendChild(textArea);
// //     textArea.focus();
// //     textArea.select();

// //     const successful = document.execCommand("copy");
// //     document.body.removeChild(textArea);

// //     return successful;
// //   } catch (err) {
// //     console.error("Fallback copy execution error:", err);
// //     return false;
// //   }
// // }

// // const cardClass =
// //   "min-w-0 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_5px_20px_rgba(20,43,73,0.045)] transition-shadow duration-200 hover:shadow-[0_9px_26px_rgba(20,43,73,0.075)] sm:p-5";

// // function SectionTitle({
// //   icon,
// //   title,
// //   subtitle,
// // }: {
// //   icon: string;
// //   title: string;
// //   subtitle?: string;
// // }) {
// //   return (
// //     <div className="mb-5 flex items-center gap-3">
// //       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F6D8C1] bg-[#FFF3E8] text-xl">
// //         {icon}
// //       </div>

// //       <div className="min-w-0">
// //         <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
// //           {title}
// //         </h3>

// //         {subtitle && (
// //           <p className="mt-1 text-xs leading-relaxed text-[#85817C]">
// //             {subtitle}
// //           </p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export function ReferralView({ service }: Props) {
// //   const router = useRouter();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [captainData, setCaptainData] = useState<any>(null);
// //   const [referralCode, setReferralCode] = useState("");
// //   const [codeLoading, setCodeLoading] = useState(true);
// //   const [codeError, setCodeError] = useState("");

// //   const [codeCopied, setCodeCopied] = useState(false);
// //   const [linkCopied, setLinkCopied] = useState(false);
// //   const [toastMessage, setToastMessage] = useState("");

// //   const [inputReferralCode, setInputReferralCode] = useState("");
// //   const [applyingCode, setApplyingCode] = useState(false);
// //   const [applyError, setApplyError] = useState("");
// //   const [applySuccess, setApplySuccess] = useState("");

// //   const [referredList, setReferredList] = useState<ReferredCaptainRel[]>([]);
// //   const [ledgerList, setLedgerList] = useState<ReferralLedgerItem[]>([]);

// //   const [activeTab, setActiveTab] = useState<
// //     "overview" | "partners" | "history"
// //   >("overview");

// //   useEffect(() => subscribeCaptainId(setCaptainId), []);

// //   // Fetch captain and generate/retrieve referral code
// //   useEffect(() => {
// //     if (!captainId) return;

// //     const unsub = onSnapshot(doc(db, "captains", captainId), async (snap) => {
// //       if (!snap.exists()) {
// //         setCodeLoading(false);
// //         return;
// //       }

// //       const data = snap.data();
// //       setCaptainData(data);

// //       if (data.referralCode) {
// //         setReferralCode(data.referralCode);
// //         setCodeError("");
// //         setCodeLoading(false);
// //       } else {
// //         try {
// //           const code = `JU${captainId.slice(0, 8).toUpperCase()}`;

// //           await setDoc(
// //             doc(db, "captains", captainId),
// //             { referralCode: code },
// //             { merge: true }
// //           );

// //           await setDoc(doc(db, "referral_codes", code), {
// //             ownerId: captainId,
// //             role: "CAPTAIN",
// //           });

// //           setReferralCode(code);
// //           setCodeError("");
// //         } catch (err: any) {
// //           console.error("Failed to generate referral code:", err);
// //           setCodeError(
// //             err?.message ||
// //               "Unable to load referral code. Please try again."
// //           );
// //         } finally {
// //           setCodeLoading(false);
// //         }
// //       }
// //     });

// //     return () => unsub();
// //   }, [captainId]);

// //   // Real-time referred captains
// //   useEffect(() => {
// //     if (!captainId) return;

// //     const q = query(
// //       collection(db, "referralRelationships"),
// //       where("referrerCaptainId", "==", captainId),
// //       orderBy("createdAt", "desc")
// //     );

// //     const unsub = onSnapshot(
// //       q,
// //       (snap) => {
// //         const list: ReferredCaptainRel[] = snap.docs.map((d) => ({
// //           id: d.id,
// //           ...(d.data() as any),
// //         }));

// //         setReferredList(list);
// //       },
// //       (err) => console.warn("Referral relations listener fallback:", err)
// //     );

// //     return () => unsub();
// //   }, [captainId]);

// //   // Real-time referral ledger earnings
// //   useEffect(() => {
// //     if (!captainId) return;

// //     const q = query(
// //       collection(db, "referralLedger"),
// //       where("referrerCaptainId", "==", captainId),
// //       orderBy("createdAt", "desc")
// //     );

// //     const unsub = onSnapshot(
// //       q,
// //       (snap) => {
// //         const list: ReferralLedgerItem[] = snap.docs.map((d) => ({
// //           id: d.id,
// //           ...(d.data() as any),
// //         }));

// //         setLedgerList(list);
// //       },
// //       (err) => console.warn("Referral ledger listener fallback:", err)
// //     );

// //     return () => unsub();
// //   }, [captainId]);

// //   const originUrl =
// //     typeof window !== "undefined" &&
// //     window.location.origin &&
// //     !window.location.origin.includes("localhost")
// //       ? window.location.origin
// //       : "https://ju-captain-app.vercel.app";

// //   const referralShareLink = `${originUrl}/register/captain?ref=${referralCode || ""}`;

// //   function showToast(msg: string) {
// //     setToastMessage(msg);
// //     setTimeout(() => setToastMessage(""), 3500);
// //   }

// //   async function handleCopyCode() {
// //     if (!referralCode) return;

// //     const ok = await copyTextToClipboard(referralCode);

// //     if (ok) {
// //       setCodeCopied(true);
// //       showToast("Referral code copied successfully!");
// //       setTimeout(() => setCodeCopied(false), 2500);
// //     } else {
// //       showToast("Unable to copy code to clipboard.");
// //     }
// //   }

// //   async function handleCopyLink() {
// //     if (!referralCode) return;

// //     const ok = await copyTextToClipboard(referralShareLink);

// //     if (ok) {
// //       setLinkCopied(true);
// //       showToast("Referral link copied successfully!");
// //       setTimeout(() => setLinkCopied(false), 2500);
// //     } else {
// //       showToast("Unable to copy link to clipboard.");
// //     }
// //   }

// //   async function handleShare() {
// //     if (!referralCode) return;

// //     const shareText = `Join JU Captain Partner network using my Referral Code: ${referralCode} and earn weekly bonuses! Register here: ${referralShareLink}`;

// //     if (navigator?.share) {
// //       try {
// //         await navigator.share({
// //           title: "Join JuCaptain with My Referral Code",
// //           text: shareText,
// //           url: referralShareLink,
// //         });

// //         showToast("Shared successfully!");
// //         return;
// //       } catch (err: any) {
// //         if (err?.name === "AbortError") return;
// //       }
// //     }

// //     await handleCopyLink();
// //   }

// //   // Apply referral code
// //   async function handleApplyCode(e: React.FormEvent) {
// //     e.preventDefault();

// //     if (!inputReferralCode.trim() || !captainId) return;

// //     setApplyingCode(true);
// //     setApplyError("");
// //     setApplySuccess("");

// //     try {
// //       const code = inputReferralCode.trim().toUpperCase();
// //       const snap = await getDoc(doc(db, "referral_codes", code));

// //       if (!snap.exists() || snap.data().ownerId === captainId) {
// //         throw new Error("That code is not valid");
// //       }

// //       await setDoc(
// //         doc(db, "captains", captainId),
// //         {
// //           referredByUid: snap.data().ownerId,
// //           referredByCode: code,
// //         },
// //         { merge: true }
// //       );

// //       setApplySuccess("Referral applied successfully!");
// //       setInputReferralCode("");
// //     } catch (err: any) {
// //       console.error(err);
// //       setApplyError(
// //         err?.message ||
// //           "Failed to apply referral code. Please check and retry."
// //       );
// //     } finally {
// //       setApplyingCode(false);
// //     }
// //   }

// //   const totalReferralEarningsPaise =
// //     captainData?.referralStats?.totalEarningsPaise ??
// //     referredList.reduce(
// //       (acc, r) => acc + (r.totalEarnedPaise || 0),
// //       0
// //     );

// //   const totalReferredCount =
// //     captainData?.referralStats?.totalReferred ?? referredList.length;

// //   const activeReferredCount = referredList.filter(
// //     (r) => r.status === "ACTIVE"
// //   ).length;

// //   const tabs = [
// //     { id: "overview", label: "How It Works" },
// //     { id: "partners", label: `Partners (${referredList.length})` },
// //     { id: "history", label: `Rewards (${ledgerList.length})` },
// //   ] as const;

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="profile"
// //       title="Referral Program"
// //       subtitle="Refer other captains and earn rewards"
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}/profile`)}
// //     >
// //       <div className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip px-3 pb-32 pt-4 sm:space-y-6 sm:px-5 sm:pt-6 lg:px-8">

// //         {/* Toast */}
// //         {toastMessage && (
// //           <div className="fixed left-1/2 top-16 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-white/10 bg-[#142B49] px-5 py-3 text-xs font-bold text-white shadow-xl">
// //             {toastMessage}
// //           </div>
// //         )}

// //         {/* Code error */}
// //         {codeError && (
// //           <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-semibold text-red-700">
// //             <span>⚠️</span>
// //             <span>{codeError}</span>
// //           </div>
// //         )}

// //         {/* Referral Hero */}
// //         <section className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-5 text-white shadow-[0_12px_32px_rgba(20,43,73,0.15)] sm:p-7 lg:p-8">
// //           <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-2xl" />
// //           <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/[0.06] blur-2xl" />

// //           <div className="relative">
// //             <div className="flex flex-wrap items-center justify-between gap-3">
// //               <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FFB477]">
// //                 🎁 Captain Invite & Earn
// //               </span>

// //               <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold text-emerald-100">
// //                 ● Referral Program
// //               </span>
// //             </div>

// //             <h2 className="mt-5 text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl">
// //               Refer other captains
// //             </h2>

// //             <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#D6DFEA]">
// //               Invite your friends to join JU Captain and earn rewards when
// //               they complete eligible orders.
// //             </p>

// //             {/* Referral Code Panel */}
// //             <div className="mt-6 max-w-3xl space-y-4 rounded-2xl border border-white/15 bg-white/[0.08] p-4 shadow-inner backdrop-blur-md sm:p-5">
// //               <div className="flex flex-wrap items-center justify-between gap-2">
// //                 <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#D6DFEA]">
// //                   Your Unique Referral Code
// //                 </p>

// //                 <span className="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold text-emerald-50">
// //                   ● Live & Active
// //                 </span>
// //               </div>

// //               <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
// //                 <div className="min-w-0">
// //                   {codeLoading ? (
// //                     <span className="animate-pulse text-sm font-bold text-white/70">
// //                       GENERATING CODE...
// //                     </span>
// //                   ) : (
// //                     <span className="break-all font-mono text-2xl font-black tracking-widest sm:text-3xl">
// //                       {referralCode}
// //                     </span>
// //                   )}
// //                 </div>

// //                 <div className="flex gap-2">
// //                   <button
// //                     type="button"
// //                     onClick={handleCopyCode}
// //                     disabled={codeLoading}
// //                     className="flex-1 rounded-xl bg-[#F47B20] px-3 py-3 text-xs font-extrabold text-white shadow-md transition-all duration-200 hover:bg-[#D96510] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-white/60 sm:flex-none"
// //                   >
// //                     {codeCopied ? "✓ Copied" : "📋 Copy Code"}
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleShare}
// //                     disabled={codeLoading}
// //                     className="flex-1 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-extrabold text-white shadow-md transition-all duration-200 hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-white/60 sm:flex-none"
// //                   >
// //                     🚀 Share
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Share Link */}
// //               <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/20 bg-black/15 p-2.5">
// //                 <span className="min-w-0 flex-1 truncate text-[10px] text-white/85">
// //                   {referralShareLink}
// //                 </span>

// //                 <button
// //                   type="button"
// //                   onClick={handleCopyLink}
// //                   disabled={codeLoading}
// //                   className="shrink-0 rounded-lg border border-white/20 bg-white/15 px-3 py-2 text-[10px] font-bold text-white transition hover:bg-white/25 disabled:opacity-50"
// //                 >
// //                   {linkCopied ? "✓ Copied" : "Copy Link"}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         {/* Statistics */}
// //         <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
// //           <div className={`${cardClass} border-t-[3px] border-t-[#F47B20]`}>
// //             <div className="flex items-center justify-between gap-2">
// //               <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#85817C]">
// //                 Total Referred
// //               </p>
// //               <span className="text-xl">👥</span>
// //             </div>

// //             <p className="mt-3 text-2xl font-black tabular-nums text-[#142B49] sm:text-3xl">
// //               {totalReferredCount}
// //             </p>

// //             <p className="mt-1 text-[11px] text-[#85817C]">
// //               {activeReferredCount} currently active
// //             </p>
// //           </div>

// //           <div className={`${cardClass} border-t-[3px] border-t-emerald-500`}>
// //             <div className="flex items-center justify-between gap-2">
// //               <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#85817C]">
// //                 Total Earned
// //               </p>
// //               <span className="text-xl">💰</span>
// //             </div>

// //             <p className="mt-3 text-2xl font-black tabular-nums text-emerald-600 sm:text-3xl">
// //               ₹{(totalReferralEarningsPaise / 100).toFixed(0)}
// //             </p>

// //             <p className="mt-1 text-[11px] font-medium text-emerald-700">
// //               Credited to Wallet
// //             </p>
// //           </div>

// //           <div className={`${cardClass} border-t-[3px] border-t-[#F47B20]`}>
// //             <div className="flex items-center justify-between gap-2">
// //               <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#85817C]">
// //                 Commission Rate
// //               </p>
// //               <span className="text-xl">📈</span>
// //             </div>

// //             <p className="mt-3 text-2xl font-black text-[#D96510] sm:text-3xl">
// //               10%
// //             </p>

// //             <p className="mt-1 text-[11px] text-[#85817C]">
// //               Of Weekly Earnings
// //             </p>
// //           </div>

// //           <div className={`${cardClass} border-t-[3px] border-t-[#193653]`}>
// //             <div className="flex items-center justify-between gap-2">
// //               <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#85817C]">
// //                 Maximum Limit
// //               </p>
// //               <span className="text-xl">🎯</span>
// //             </div>

// //             <p className="mt-3 text-2xl font-black text-[#142B49] sm:text-3xl">
// //               ₹4,000
// //             </p>

// //             <p className="mt-1 text-[11px] text-[#85817C]">
// //               Per Referred Partner
// //             </p>
// //           </div>
// //         </section>

// //         {/* Apply Referral Code */}
// //         <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_16px_rgba(20,43,73,0.04)] sm:p-5">
// //           <SectionTitle
// //             icon="🤝"
// //             title="Have a Friend's Referral Code?"
// //             subtitle="Connect your account with the referring captain"
// //           />

// //           {captainData?.referredBy || captainData?.referredByUid ? (
// //             <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-800">
// //               <span>✓</span>

// //               <span>
// //                 You are registered under referral code{" "}
// //                 <span className="font-mono">
// //                   {captainData.referredByCode ||
// //                     captainData.referredBy ||
// //                     captainData.referredByUid}
// //                 </span>
// //               </span>
// //             </div>
// //           ) : (
// //             <form onSubmit={handleApplyCode} className="space-y-3">
// //               {applyError && (
// //                 <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
// //                   {applyError}
// //                 </div>
// //               )}

// //               {applySuccess && (
// //                 <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
// //                   ✓ {applySuccess}
// //                 </div>
// //               )}

// //               <div className="flex flex-col gap-2 sm:flex-row">
// //                 <input
// //                   type="text"
// //                   maxLength={10}
// //                   placeholder="Enter referral code"
// //                   value={inputReferralCode}
// //                   onChange={(e) =>
// //                     setInputReferralCode(e.target.value.toUpperCase())
// //                   }
// //                   className="min-w-0 flex-1 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3.5 font-mono text-sm font-bold uppercase text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA19A] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10"
// //                 />

// //                 <button
// //                   type="submit"
// //                   disabled={applyingCode || !inputReferralCode.trim()}
// //                   className="rounded-xl bg-[#F47B20] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(217,101,16,0.18)] transition-all duration-200 hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
// //                 >
// //                   {applyingCode ? "Applying..." : "Apply Code"}
// //                 </button>
// //               </div>
// //             </form>
// //           )}
// //         </section>

// //         {/* Tabs */}
// //         <section>
// //           <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#E9E2DC] bg-[#F4F0EC] p-1.5">
// //             {tabs.map((tab) => (
// //               <button
// //                 key={tab.id}
// //                 type="button"
// //                 onClick={() => setActiveTab(tab.id)}
// //                 className={`rounded-lg px-2 py-3 text-[10px] font-extrabold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F47B20]/25 sm:text-xs ${
// //                   activeTab === tab.id
// //                     ? "bg-[#142B49] text-white shadow-md"
// //                     : "text-[#77716B] hover:bg-white hover:text-[#D96510]"
// //                 }`}
// //               >
// //                 {tab.label}
// //               </button>
// //             ))}
// //           </div>
// //         </section>

// //         {/* How It Works */}
// //         {activeTab === "overview" && (
// //           <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_16px_rgba(20,43,73,0.04)] sm:p-5">
// //             <SectionTitle
// //               icon="📖"
// //               title="How the Referral Program Works"
// //               subtitle="Referral Program Guidelines (ERP Configured)"
// //             />

// //             <div className="grid gap-5 sm:grid-cols-2">
// //               {[
// //                 {
// //                   number: "1",
// //                   title: "Share Your Code",
// //                   description:
// //                     "Share your unique referral code or link with friends who drive bikes, autos, cars, or commercial trucks.",
// //                 },
// //                 {
// //                   number: "2",
// //                   title: "Partner Drives & Earns",
// //                   description:
// //                     "Your referred partner completes rides, deliveries, rentals, packers, or logistics orders.",
// //                 },
// //                 {
// //                   number: "3",
// //                   title: "10% Credited to Wallet",
// //                   description:
// //                     "You receive 10% of their weekly order earnings directly credited to your wallet balance.",
// //                 },
// //                 {
// //                   number: "4",
// //                   title: "₹4,000 Cap per Partner",
// //                   description:
// //                     "Each partner has an independent ₹4,000 maximum reward cap. You can refer unlimited partners!",
// //                 },
// //               ].map((step) => (
// //                 <div
// //                   key={step.number}
// //                   className="flex gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4"
// //                 >
// //                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F47B20] text-sm font-black text-white shadow-sm">
// //                     {step.number}
// //                   </div>

// //                   <div className="min-w-0 flex-1">
// //                     <h4 className="text-sm font-extrabold text-[#142B49]">
// //                       {step.title}
// //                     </h4>

// //                     <p className="mt-1 text-xs leading-relaxed text-[#77716B]">
// //                       {step.description}
// //                     </p>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </section>
// //         )}

// //         {/* My Referred Partners */}
// //         {activeTab === "partners" && (
// //           <section className="space-y-3">
// //             {referredList.length === 0 ? (
// //               <div className="rounded-2xl border border-[#E9E2DC] bg-white px-5 py-10 text-center shadow-[0_4px_16px_rgba(20,43,73,0.04)]">
// //                 <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F9E1CF] bg-[#FFF3E8] text-3xl">
// //                   👥
// //                 </div>

// //                 <h3 className="text-sm font-extrabold text-[#142B49]">
// //                   No partners referred yet
// //                 </h3>

// //                 <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#77716B]">
// //                   Share your referral code {referralCode} with other drivers
// //                   to start earning rewards!
// //                 </p>

// //                 <button
// //                   type="button"
// //                   onClick={handleShare}
// //                   className="mt-5 rounded-xl bg-[#F47B20] px-5 py-3 text-xs font-extrabold text-white shadow-md transition-all duration-200 hover:bg-[#D96510] active:scale-95"
// //                 >
// //                   🚀 Invite Captains Now
// //                 </button>
// //               </div>
// //             ) : (
// //               referredList.map((rel) => {
// //                 const earned = (rel.totalEarnedPaise || 0) / 100;
// //                 const remaining = (rel.remainingLimitPaise || 0) / 100;
// //                 const pct = Math.min(
// //                   100,
// //                   Math.round((earned / 4000) * 100)
// //                 );

// //                 const maskedId = rel.referredCaptainId
// //                   ? `${rel.referredCaptainId.slice(0, 7)}…${rel.referredCaptainId.slice(-4)}`
// //                   : "Captain Partner";

// //                 const statusStyle =
// //                   rel.status === "CAP_REACHED"
// //                     ? "border border-purple-200 bg-purple-50 text-purple-700"
// //                     : rel.status === "PENDING"
// //                     ? "border border-amber-200 bg-amber-50 text-amber-700"
// //                     : "border border-emerald-200 bg-emerald-50 text-emerald-700";

// //                 const statusLabel =
// //                   rel.status === "CAP_REACHED"
// //                     ? "Reward paid"
// //                     : rel.status === "PENDING"
// //                     ? "Pending"
// //                     : "Active Partner";

// //                 return (
// //                   <div
// //                     key={rel.id}
// //                     className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_16px_rgba(20,43,73,0.04)] transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(20,43,73,0.07)] sm:p-5"
// //                   >
// //                     <div className="flex items-start justify-between gap-3">
// //                       <div className="flex min-w-0 items-center gap-3">
// //                         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F9E1CF] bg-[#FFF3E8] text-lg">
// //                           👤
// //                         </div>

// //                         <div className="min-w-0">
// //                           <p className="break-all font-mono text-xs font-extrabold text-[#142B49]">
// //                             {maskedId}
// //                           </p>

// //                           <p className="mt-1 text-[10px] font-medium text-[#99918A]">
// //                             Referred Partner
// //                           </p>
// //                         </div>
// //                       </div>

// //                       <span
// //                         className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${statusStyle}`}
// //                       >
// //                         {statusLabel}
// //                       </span>
// //                     </div>

// //                     {/* Reward Progress */}
// //                     <div className="mt-5 space-y-2">
// //                       <div className="flex flex-wrap justify-between gap-2 text-[11px] font-bold">
// //                         <span className="text-[#55504B]">
// //                           Earned: ₹{earned.toFixed(0)}
// //                         </span>

// //                         <span className="text-[#77716B]">
// //                           Cap Remaining: ₹{remaining.toFixed(0)}
// //                         </span>
// //                       </div>

// //                       <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3ECE6]">
// //                         <div
// //                           className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
// //                           style={{ width: `${pct}%` }}
// //                         />
// //                       </div>

// //                       <p className="text-right text-[10px] font-bold text-[#99918A]">
// //                         {pct}% of ₹4,000 reward limit
// //                       </p>
// //                     </div>
// //                   </div>
// //                 );
// //               })
// //             )}
// //           </section>
// //         )}

// //         {/* Rewards History */}
// //         {activeTab === "history" && (
// //           <section className="space-y-3">
// //             {ledgerList.length === 0 ? (
// //               <div className="rounded-2xl border border-[#E9E2DC] bg-white px-5 py-10 text-center shadow-[0_4px_16px_rgba(20,43,73,0.04)]">
// //                 <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F9E1CF] bg-[#FFF3E8] text-3xl">
// //                   📜
// //                 </div>

// //                 <h3 className="text-sm font-extrabold text-[#142B49]">
// //                   No referral transactions yet
// //                 </h3>

// //                 <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-[#77716B]">
// //                   When your referred captains complete eligible trips and
// //                   shipments, your 10% referral rewards will appear here.
// //                 </p>
// //               </div>
// //             ) : (
// //               ledgerList.map((item) => (
// //                 <div
// //                   key={item.id}
// //                   className="flex items-center justify-between gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_16px_rgba(20,43,73,0.04)] transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(20,43,73,0.07)] sm:p-5"
// //                 >
// //                   <div className="min-w-0 flex-1">
// //                     <div className="flex flex-wrap items-center gap-2">
// //                       <span className="rounded-full border border-[#F6D8C1] bg-[#FFF3E8] px-2.5 py-1 text-[10px] font-extrabold text-[#C65A12]">
// //                         {item.serviceType || "JUONE"}
// //                       </span>

// //                       <span className="text-xs font-extrabold text-[#142B49]">
// //                         10% Partner Weekly Reward
// //                       </span>
// //                     </div>

// //                     <p className="mt-2 break-words text-[11px] leading-relaxed text-[#77716B]">
// //                       Order: {item.orderId ? item.orderId.slice(0, 10) : "N/A"}
// //                       {" · "}Basis: ₹
// //                       {((item.basisPaise || 0) / 100).toFixed(0)}
// //                     </p>
// //                   </div>

// //                   <div className="shrink-0 text-right">
// //                     <p className="text-base font-black tabular-nums text-emerald-600">
// //                       +₹{((item.rewardPaise || 0) / 100).toFixed(0)}
// //                     </p>

// //                     <p className="mt-1 text-[10px] font-medium text-[#99918A]">
// //                       Credited to Wallet
// //                     </p>
// //                   </div>
// //                 </div>
// //               ))
// //             )}
// //           </section>
// //         )}
// //       </div>
// //     </CaptainShell>
// //   );
// // }

// // export default ReferralView;





// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   collection,
//   query,
//   where,
//   orderBy,
//   onSnapshot,
//   doc,
//   getDoc,
//   setDoc,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import type { CaptainService } from "@/components/common/BottomNav";

// interface Props {
//   service: CaptainService;
// }

// interface ReferredCaptainRel {
//   id: string;
//   referredCaptainId: string;
//   referralCode: string;
//   status: "ACTIVE" | "CAP_REACHED" | "PENDING";
//   rewardPercentage: number;
//   maxRewardPaise: number;
//   totalEarnedPaise: number;
//   remainingLimitPaise: number;
//   createdAt?: any;
// }

// interface ReferralLedgerItem {
//   id: string;
//   orderId: string;
//   serviceType: string;
//   basisPaise: number;
//   percentage: number;
//   rewardPaise: number;
//   capRemainingPaise: number;
//   createdAt?: any;
// }

// function copyTextToClipboard(text: string): Promise<boolean> {
//   return new Promise((resolve) => {
//     if (typeof window === "undefined") {
//       resolve(false);
//       return;
//     }

//     if (navigator?.clipboard?.writeText) {
//       navigator.clipboard
//         .writeText(text)
//         .then(() => resolve(true))
//         .catch(() => resolve(fallbackCopy(text)));
//       return;
//     }

//     resolve(fallbackCopy(text));
//   });
// }

// function fallbackCopy(text: string): boolean {
//   try {
//     const textArea = document.createElement("textarea");
//     textArea.value = text;
//     textArea.style.position = "fixed";
//     textArea.style.left = "-999999px";
//     textArea.style.top = "-999999px";
//     textArea.setAttribute("readonly", "");

//     document.body.appendChild(textArea);
//     textArea.focus();
//     textArea.select();

//     const successful = document.execCommand("copy");
//     document.body.removeChild(textArea);

//     return successful;
//   } catch (err) {
//     console.error("Fallback copy execution error:", err);
//     return false;
//   }
// }

// const cardClass =
//   "min-w-0 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-[0_3px_12px_rgba(20,43,73,0.04)] transition-shadow duration-200 hover:shadow-[0_6px_18px_rgba(20,43,73,0.06)] sm:rounded-2xl sm:p-4";

// function SectionTitle({
//   icon,
//   title,
//   subtitle,
// }: {
//   icon: string;
//   title: string;
//   subtitle?: string;
// }) {
//   return (
//     <div className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F6D8C1] bg-[#FFF3E8] text-lg sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
//         {icon}
//       </div>

//       <div className="min-w-0">
//         <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
//           {title}
//         </h3>

//         {subtitle && (
//           <p className="mt-1 text-xs leading-relaxed text-[#85817C]">
//             {subtitle}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export function ReferralView({ service }: Props) {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [captainData, setCaptainData] = useState<any>(null);
//   const [referralCode, setReferralCode] = useState("");
//   const [codeLoading, setCodeLoading] = useState(true);
//   const [codeError, setCodeError] = useState("");

//   const [codeCopied, setCodeCopied] = useState(false);
//   const [linkCopied, setLinkCopied] = useState(false);
//   const [toastMessage, setToastMessage] = useState("");

//   const [inputReferralCode, setInputReferralCode] = useState("");
//   const [applyingCode, setApplyingCode] = useState(false);
//   const [applyError, setApplyError] = useState("");
//   const [applySuccess, setApplySuccess] = useState("");

//   const [referredList, setReferredList] = useState<ReferredCaptainRel[]>([]);
//   const [ledgerList, setLedgerList] = useState<ReferralLedgerItem[]>([]);

//   const [activeTab, setActiveTab] = useState<
//     "overview" | "partners" | "history"
//   >("overview");

//   useEffect(() => subscribeCaptainId(setCaptainId), []);

//   // Captain details and referral code
//   useEffect(() => {
//     if (!captainId) return;

//     const unsub = onSnapshot(doc(db, "captains", captainId), async (snap) => {
//       if (!snap.exists()) {
//         setCodeLoading(false);
//         return;
//       }

//       const data = snap.data();
//       setCaptainData(data);

//       if (data.referralCode) {
//         setReferralCode(data.referralCode);
//         setCodeError("");
//         setCodeLoading(false);
//       } else {
//         try {
//           const code = `JU${captainId.slice(0, 8).toUpperCase()}`;

//           await setDoc(
//             doc(db, "captains", captainId),
//             { referralCode: code },
//             { merge: true }
//           );

//           await setDoc(doc(db, "referral_codes", code), {
//             ownerId: captainId,
//             role: "CAPTAIN",
//           });

//           setReferralCode(code);
//           setCodeError("");
//         } catch (err: any) {
//           console.error("Failed to generate referral code:", err);
//           setCodeError(
//             err?.message ||
//               "Unable to load referral code. Please try again."
//           );
//         } finally {
//           setCodeLoading(false);
//         }
//       }
//     });

//     return () => unsub();
//   }, [captainId]);

//   // Referred captains
//   useEffect(() => {
//     if (!captainId) return;

//     const q = query(
//       collection(db, "referralRelationships"),
//       where("referrerCaptainId", "==", captainId),
//       orderBy("createdAt", "desc")
//     );

//     const unsub = onSnapshot(
//       q,
//       (snap) => {
//         const list: ReferredCaptainRel[] = snap.docs.map((d) => ({
//           id: d.id,
//           ...(d.data() as any),
//         }));

//         setReferredList(list);
//       },
//       (err) => console.warn("Referral relations listener fallback:", err)
//     );

//     return () => unsub();
//   }, [captainId]);

//   // Referral rewards ledger
//   useEffect(() => {
//     if (!captainId) return;

//     const q = query(
//       collection(db, "referralLedger"),
//       where("referrerCaptainId", "==", captainId),
//       orderBy("createdAt", "desc")
//     );

//     const unsub = onSnapshot(
//       q,
//       (snap) => {
//         const list: ReferralLedgerItem[] = snap.docs.map((d) => ({
//           id: d.id,
//           ...(d.data() as any),
//         }));

//         setLedgerList(list);
//       },
//       (err) => console.warn("Referral ledger listener fallback:", err)
//     );

//     return () => unsub();
//   }, [captainId]);

//   const originUrl =
//     typeof window !== "undefined" &&
//     window.location.origin &&
//     !window.location.origin.includes("localhost")
//       ? window.location.origin
//       : "https://ju-captain-app.vercel.app";

//   const referralShareLink = `${originUrl}/register/captain?ref=${referralCode || ""}`;

//   function showToast(msg: string) {
//     setToastMessage(msg);
//     setTimeout(() => setToastMessage(""), 3500);
//   }

//   async function handleCopyCode() {
//     if (!referralCode) return;

//     const ok = await copyTextToClipboard(referralCode);

//     if (ok) {
//       setCodeCopied(true);
//       showToast("Referral code copied successfully!");
//       setTimeout(() => setCodeCopied(false), 2500);
//     } else {
//       showToast("Unable to copy code to clipboard.");
//     }
//   }

//   async function handleCopyLink() {
//     if (!referralCode) return;

//     const ok = await copyTextToClipboard(referralShareLink);

//     if (ok) {
//       setLinkCopied(true);
//       showToast("Referral link copied successfully!");
//       setTimeout(() => setLinkCopied(false), 2500);
//     } else {
//       showToast("Unable to copy link to clipboard.");
//     }
//   }

//   async function handleShare() {
//     if (!referralCode) return;

//     const shareText = `Join JU Captain Partner network using my Referral Code: ${referralCode} and earn weekly bonuses! Register here: ${referralShareLink}`;

//     if (navigator?.share) {
//       try {
//         await navigator.share({
//           title: "Join JuCaptain with My Referral Code",
//           text: shareText,
//           url: referralShareLink,
//         });

//         showToast("Shared successfully!");
//         return;
//       } catch (err: any) {
//         if (err?.name === "AbortError") return;
//       }
//     }

//     await handleCopyLink();
//   }

//   // Apply referral code
//   async function handleApplyCode(e: React.FormEvent) {
//     e.preventDefault();

//     if (!inputReferralCode.trim() || !captainId) return;

//     setApplyingCode(true);
//     setApplyError("");
//     setApplySuccess("");

//     try {
//       const code = inputReferralCode.trim().toUpperCase();
//       const snap = await getDoc(doc(db, "referral_codes", code));

//       if (!snap.exists() || snap.data().ownerId === captainId) {
//         throw new Error("That code is not valid");
//       }

//       await setDoc(
//         doc(db, "captains", captainId),
//         {
//           referredByUid: snap.data().ownerId,
//           referredByCode: code,
//         },
//         { merge: true }
//       );

//       setApplySuccess("Referral applied successfully!");
//       setInputReferralCode("");
//     } catch (err: any) {
//       console.error(err);
//       setApplyError(
//         err?.message ||
//           "Failed to apply referral code. Please check and retry."
//       );
//     } finally {
//       setApplyingCode(false);
//     }
//   }

//   const totalReferralEarningsPaise =
//     captainData?.referralStats?.totalEarningsPaise ??
//     referredList.reduce(
//       (acc, r) => acc + (r.totalEarnedPaise || 0),
//       0
//     );

//   const totalReferredCount =
//     captainData?.referralStats?.totalReferred ?? referredList.length;

//   const activeReferredCount = referredList.filter(
//     (r) => r.status === "ACTIVE"
//   ).length;

//   const tabs = [
//     { id: "overview", label: "How It Works" },
//     { id: "partners", label: `Partners (${referredList.length})` },
//     { id: "history", label: `Rewards (${ledgerList.length})` },
//   ] as const;

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="profile"
//       title="Referral Program"
//       subtitle="Refer other captains and earn rewards"
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}/profile`)}
//     >
//       <div className="mx-0 w-full min-w-0 max-w-none space-y-3 overflow-x-clip px-2.5 pb-28 pt-2.5 sm:space-y-4 sm:px-4 sm:pt-4 lg:px-6">

//         {/* Toast */}
//         {toastMessage && (
//           <div className="fixed left-1/2 top-16 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-white/10 bg-[#142B49] px-5 py-3 text-xs font-bold text-white shadow-xl">
//             {toastMessage}
//           </div>
//         )}

//         {/* Error */}
//         {codeError && (
//           <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
//             <span>⚠️</span>
//             <span>{codeError}</span>
//           </div>
//         )}

//         {/* EXTRA COMPACT REFERRAL HERO */}
//         <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-2.5 text-white shadow-sm sm:rounded-2xl sm:p-3 lg:p-3.5">
//           <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#F47B20]/15 blur-2xl" />

//           <div className="relative">
//             <div className="flex flex-wrap items-center justify-between gap-1.5">
//               <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[7px] font-extrabold uppercase tracking-wider text-[#FFB477] sm:text-[8px]">
//                 🎁 Captain Invite & Earn
//               </span>

//               <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-1 text-[7px] font-bold text-emerald-100 sm:text-[8px]">
//                 ● Referral Program
//               </span>
//             </div>

//             <h2 className="mt-2 text-base font-black tracking-tight sm:text-lg lg:text-xl">
//               Refer other captains
//             </h2>

//             <p className="mt-1 max-w-lg text-[9px] leading-4 text-[#D6DFEA] sm:text-[10px] sm:leading-4">
//               Invite your friends to join JU Captain and earn rewards when
//               they complete eligible orders.
//             </p>

//             {/* Referral Code Panel */}
//             <div className="mt-2.5 max-w-xl space-y-2 rounded-lg border border-white/15 bg-white/[0.08] p-2 sm:mt-3 sm:rounded-xl sm:p-2.5">
//               <div className="flex flex-wrap items-center justify-between gap-1.5">
//                 <p className="text-[8px] font-extrabold uppercase tracking-wider text-[#D6DFEA] sm:text-[9px]">
//                   Your Unique Referral Code
//                 </p>

//                 <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-0.5 text-[7px] font-bold text-emerald-50 sm:text-[8px]">
//                   ● Live & Active
//                 </span>
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2">
//                 <div className="min-w-0">
//                   {codeLoading ? (
//                     <span className="animate-pulse text-[10px] font-bold text-white/70">
//                       GENERATING CODE...
//                     </span>
//                   ) : (
//                     <span className="break-all font-mono text-base font-black tracking-wider sm:text-lg">
//                       {referralCode}
//                     </span>
//                   )}
//                 </div>

//                 <div className="flex shrink-0 gap-1.5">
//                   <button
//                     type="button"
//                     onClick={handleCopyCode}
//                     disabled={codeLoading}
//                     className="rounded-md bg-[#F47B20] px-2.5 py-1.5 text-[9px] font-extrabold text-white transition hover:bg-[#D96510] disabled:opacity-50 sm:px-3 sm:text-[10px]"
//                   >
//                     {codeCopied ? "✓ Copied" : "📋 Copy Code"}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleShare}
//                     disabled={codeLoading}
//                     className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[9px] font-extrabold text-white transition hover:bg-white/20 disabled:opacity-50 sm:px-3 sm:text-[10px]"
//                   >
//                     🚀 Share
//                   </button>
//                 </div>
//               </div>

//               {/* Share Link */}
//               <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-white/20 bg-black/15 p-1.5">
//                 <span className="min-w-0 flex-1 truncate text-[7px] text-white/85 sm:text-[8px]">
//                   {referralShareLink}
//                 </span>

//                 <button
//                   type="button"
//                   onClick={handleCopyLink}
//                   disabled={codeLoading}
//                   className="shrink-0 rounded-md border border-white/20 bg-white/15 px-2 py-1 text-[8px] font-bold text-white transition hover:bg-white/25 disabled:opacity-50 sm:text-[9px]"
//                 >
//                   {linkCopied ? "✓ Copied" : "Copy Link"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Statistics */}
//         <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
//           <div className={`${cardClass} border-t-[3px] border-t-[#F47B20]`}>
//             <div className="flex items-center justify-between gap-2">
//               <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
//                 Total Referred
//               </p>
//               <span className="text-lg">👥</span>
//             </div>

//             <p className="mt-2 text-xl font-black tabular-nums text-[#142B49] sm:text-2xl">
//               {totalReferredCount}
//             </p>

//             <p className="mt-1 text-[10px] text-[#85817C]">
//               {activeReferredCount} currently active
//             </p>
//           </div>

//           <div className={`${cardClass} border-t-[3px] border-t-emerald-500`}>
//             <div className="flex items-center justify-between gap-2">
//               <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
//                 Total Earned
//               </p>
//               <span className="text-lg">💰</span>
//             </div>

//             <p className="mt-2 text-xl font-black tabular-nums text-emerald-600 sm:text-2xl">
//               ₹{(totalReferralEarningsPaise / 100).toFixed(0)}
//             </p>

//             <p className="mt-1 text-[10px] font-medium text-emerald-700">
//               Credited to Wallet
//             </p>
//           </div>

//           <div className={`${cardClass} border-t-[3px] border-t-[#F47B20]`}>
//             <div className="flex items-center justify-between gap-2">
//               <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
//                 Commission Rate
//               </p>
//               <span className="text-lg">📈</span>
//             </div>

//             <p className="mt-2 text-xl font-black text-[#D96510] sm:text-2xl">
//               10%
//             </p>

//             <p className="mt-1 text-[10px] text-[#85817C]">
//               Of Weekly Earnings
//             </p>
//           </div>

//           <div className={`${cardClass} border-t-[3px] border-t-[#193653]`}>
//             <div className="flex items-center justify-between gap-2">
//               <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
//                 Maximum Limit
//               </p>
//               <span className="text-lg">🎯</span>
//             </div>

//             <p className="mt-2 text-xl font-black text-[#142B49] sm:text-2xl">
//               ₹4,000
//             </p>

//             <p className="mt-1 text-[10px] text-[#85817C]">
//               Per Referred Partner
//             </p>
//           </div>
//         </section>

//         {/* Apply Referral Code */}
//         <section className="rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4">
//           <SectionTitle
//             icon="🤝"
//             title="Have a Friend's Referral Code?"
//             subtitle="Connect your account with the referring captain"
//           />

//           {captainData?.referredBy || captainData?.referredByUid ? (
//             <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
//               <span>✓</span>
//               <span>
//                 You are registered under referral code{" "}
//                 <span className="font-mono">
//                   {captainData.referredByCode ||
//                     captainData.referredBy ||
//                     captainData.referredByUid}
//                 </span>
//               </span>
//             </div>
//           ) : (
//             <form onSubmit={handleApplyCode} className="space-y-3">
//               {applyError && (
//                 <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
//                   {applyError}
//                 </div>
//               )}

//               {applySuccess && (
//                 <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
//                   ✓ {applySuccess}
//                 </div>
//               )}

//               <div className="flex flex-col gap-2 sm:flex-row">
//                 <input
//                   type="text"
//                   maxLength={10}
//                   placeholder="Enter referral code"
//                   value={inputReferralCode}
//                   onChange={(e) =>
//                     setInputReferralCode(e.target.value.toUpperCase())
//                   }
//                   className="min-w-0 flex-1 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 text-sm font-bold uppercase text-[#142B49] outline-none placeholder:font-normal placeholder:text-[#AAA19A] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/10"
//                 />

//                 <button
//                   type="submit"
//                   disabled={applyingCode || !inputReferralCode.trim()}
//                   className="rounded-xl bg-[#F47B20] px-6 py-3 text-xs font-extrabold text-white transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {applyingCode ? "Applying..." : "Apply Code"}
//                 </button>
//               </div>
//             </form>
//           )}
//         </section>

//         {/* Tabs */}
//         <section>
//           <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#E9E2DC] bg-[#F4F0EC] p-1">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 type="button"
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`rounded-md px-1.5 py-2.5 text-[9px] font-extrabold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F47B20]/25 sm:text-xs ${
//                   activeTab === tab.id
//                     ? "bg-[#142B49] text-white shadow-sm"
//                     : "text-[#77716B] hover:bg-white hover:text-[#D96510]"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* How It Works */}
//         {activeTab === "overview" && (
//           <section className="rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4">
//             <SectionTitle
//               icon="📖"
//               title="How the Referral Program Works"
//               subtitle="Referral Program Guidelines (ERP Configured)"
//             />

//             <div className="grid gap-3 sm:grid-cols-2">
//               {[
//                 {
//                   number: "1",
//                   title: "Share Your Code",
//                   description:
//                     "Share your unique referral code or link with friends who drive bikes, autos, cars, or commercial trucks.",
//                 },
//                 {
//                   number: "2",
//                   title: "Partner Drives & Earns",
//                   description:
//                     "Your referred partner completes rides, deliveries, rentals, packers, or logistics orders.",
//                 },
//                 {
//                   number: "3",
//                   title: "10% Credited to Wallet",
//                   description:
//                     "You receive 10% of their weekly order earnings directly credited to your wallet balance.",
//                 },
//                 {
//                   number: "4",
//                   title: "₹4,000 Cap per Partner",
//                   description:
//                     "Each partner has an independent ₹4,000 maximum reward cap. You can refer unlimited partners!",
//                 },
//               ].map((step) => (
//                 <div
//                   key={step.number}
//                   className="flex gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3"
//                 >
//                   <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F47B20] text-xs font-black text-white">
//                     {step.number}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h4 className="text-xs font-extrabold text-[#142B49] sm:text-sm">
//                       {step.title}
//                     </h4>

//                     <p className="mt-1 text-[11px] leading-relaxed text-[#77716B]">
//                       {step.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* My Referred Partners */}
//         {activeTab === "partners" && (
//           <section className="space-y-3">
//             {referredList.length === 0 ? (
//               <div className="rounded-xl border border-[#E9E2DC] bg-white px-4 py-8 text-center shadow-sm">
//                 <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F9E1CF] bg-[#FFF3E8] text-2xl">
//                   👥
//                 </div>

//                 <h3 className="text-sm font-extrabold text-[#142B49]">
//                   No partners referred yet
//                 </h3>

//                 <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#77716B]">
//                   Share your referral code {referralCode} with other drivers
//                   to start earning rewards!
//                 </p>

//                 <button
//                   type="button"
//                   onClick={handleShare}
//                   className="mt-4 rounded-lg bg-[#F47B20] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#D96510]"
//                 >
//                   🚀 Invite Captains Now
//                 </button>
//               </div>
//             ) : (
//               referredList.map((rel) => {
//                 const earned = (rel.totalEarnedPaise || 0) / 100;
//                 const remaining = (rel.remainingLimitPaise || 0) / 100;
//                 const pct = Math.min(
//                   100,
//                   Math.round((earned / 4000) * 100)
//                 );

//                 const maskedId = rel.referredCaptainId
//                   ? `${rel.referredCaptainId.slice(0, 7)}…${rel.referredCaptainId.slice(-4)}`
//                   : "Captain Partner";

//                 const statusStyle =
//                   rel.status === "CAP_REACHED"
//                     ? "border border-purple-200 bg-purple-50 text-purple-700"
//                     : rel.status === "PENDING"
//                     ? "border border-amber-200 bg-amber-50 text-amber-700"
//                     : "border border-emerald-200 bg-emerald-50 text-emerald-700";

//                 const statusLabel =
//                   rel.status === "CAP_REACHED"
//                     ? "Reward paid"
//                     : rel.status === "PENDING"
//                     ? "Pending"
//                     : "Active Partner";

//                 return (
//                   <div
//                     key={rel.id}
//                     className="rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm transition-shadow hover:shadow-md sm:rounded-2xl sm:p-4"
//                   >
//                     <div className="flex items-start justify-between gap-3">
//                       <div className="flex min-w-0 items-center gap-2.5">
//                         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F9E1CF] bg-[#FFF3E8] text-base">
//                           👤
//                         </div>

//                         <div className="min-w-0">
//                           <p className="break-all font-mono text-xs font-extrabold text-[#142B49]">
//                             {maskedId}
//                           </p>

//                           <p className="mt-1 text-[10px] text-[#99918A]">
//                             Referred Partner
//                           </p>
//                         </div>
//                       </div>

//                       <span
//                         className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-extrabold ${statusStyle}`}
//                       >
//                         {statusLabel}
//                       </span>
//                     </div>

//                     <div className="mt-4 space-y-2">
//                       <div className="flex flex-wrap justify-between gap-2 text-[10px] font-bold">
//                         <span className="text-[#55504B]">
//                           Earned: ₹{earned.toFixed(0)}
//                         </span>

//                         <span className="text-[#77716B]">
//                           Cap Remaining: ₹{remaining.toFixed(0)}
//                         </span>
//                       </div>

//                       <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3ECE6]">
//                         <div
//                           className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>

//                       <p className="text-right text-[9px] font-bold text-[#99918A]">
//                         {pct}% of ₹4,000 reward limit
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </section>
//         )}

//         {/* Rewards History */}
//         {activeTab === "history" && (
//           <section className="space-y-3">
//             {ledgerList.length === 0 ? (
//               <div className="rounded-xl border border-[#E9E2DC] bg-white px-4 py-8 text-center shadow-sm">
//                 <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F9E1CF] bg-[#FFF3E8] text-2xl">
//                   📜
//                 </div>

//                 <h3 className="text-sm font-extrabold text-[#142B49]">
//                   No referral transactions yet
//                 </h3>

//                 <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-[#77716B]">
//                   When your referred captains complete eligible trips and
//                   shipments, your 10% referral rewards will appear here.
//                 </p>
//               </div>
//             ) : (
//               ledgerList.map((item) => (
//                 <div
//                   key={item.id}
//                   className="flex items-center justify-between gap-3 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4"
//                 >
//                   <div className="min-w-0 flex-1">
//                     <div className="flex flex-wrap items-center gap-2">
//                       <span className="rounded-full border border-[#F6D8C1] bg-[#FFF3E8] px-2 py-1 text-[9px] font-extrabold text-[#C65A12]">
//                         {item.serviceType || "JUONE"}
//                       </span>

//                       <span className="text-xs font-extrabold text-[#142B49]">
//                         10% Partner Weekly Reward
//                       </span>
//                     </div>

//                     <p className="mt-2 break-words text-[10px] leading-relaxed text-[#77716B]">
//                       Order: {item.orderId ? item.orderId.slice(0, 10) : "N/A"}
//                       {" · "}Basis: ₹
//                       {((item.basisPaise || 0) / 100).toFixed(0)}
//                     </p>
//                   </div>

//                   <div className="shrink-0 text-right">
//                     <p className="text-sm font-black tabular-nums text-emerald-600">
//                       +₹{((item.rewardPaise || 0) / 100).toFixed(0)}
//                     </p>

//                     <p className="mt-1 text-[9px] font-medium text-[#99918A]">
//                       Credited to Wallet
//                     </p>
//                   </div>
//                 </div>
//               ))
//             )}
//           </section>
//         )}
//       </div>
//     </CaptainShell>
//   );
// }

// export default ReferralView;

















































"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import type { CaptainService } from "@/components/common/BottomNav";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  service: CaptainService;
}

interface ReferredCaptainRel {
  id: string;
  referredCaptainId: string;
  referralCode: string;
  status: "ACTIVE" | "CAP_REACHED" | "PENDING";
  rewardPercentage: number;
  maxRewardPaise: number;
  totalEarnedPaise: number;
  remainingLimitPaise: number;
  createdAt?: any;
}

interface ReferralLedgerItem {
  id: string;
  orderId: string;
  serviceType: string;
  basisPaise: number;
  percentage: number;
  rewardPaise: number;
  capRemainingPaise: number;
  createdAt?: any;
}

function copyTextToClipboard(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => resolve(true))
        .catch(() => resolve(fallbackCopy(text)));
      return;
    }

    resolve(fallbackCopy(text));
  });
}

function fallbackCopy(text: string): boolean {
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    textArea.setAttribute("readonly", "");

    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);

    return successful;
  } catch (err) {
    console.error("Fallback copy execution error:", err);
    return false;
  }
}

const cardClass =
  "min-w-0 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-[0_3px_12px_rgba(20,43,73,0.04)] transition-shadow duration-200 hover:shadow-[0_6px_18px_rgba(20,43,73,0.06)] sm:rounded-2xl sm:p-4";

function SectionTitle({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F6D8C1] bg-[#FFF3E8] text-lg sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-xs leading-relaxed text-[#85817C]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function ReferralView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [captainData, setCaptainData] = useState<any>(null);
  const [referralCode, setReferralCode] = useState("");
  const [codeLoading, setCodeLoading] = useState(true);
  const [codeError, setCodeError] = useState("");

  const [codeCopied, setCodeCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [inputReferralCode, setInputReferralCode] = useState("");
  const [applyingCode, setApplyingCode] = useState(false);
  const [applyError, setApplyError] = useState("");
  const [applySuccess, setApplySuccess] = useState("");

  const [referredList, setReferredList] = useState<ReferredCaptainRel[]>([]);
  const [ledgerList, setLedgerList] = useState<ReferralLedgerItem[]>([]);

  const [activeTab, setActiveTab] = useState<
    "overview" | "partners" | "history"
  >("overview");

  useEffect(() => subscribeCaptainId(setCaptainId), []);

  // Captain details and referral code
  useEffect(() => {
    if (!captainId) return;

    const unsub = onSnapshot(doc(db, "captains", captainId), async (snap) => {
      if (!snap.exists()) {
        setCodeLoading(false);
        return;
      }

      const data = snap.data();
      setCaptainData(data);

      if (data.referralCode) {
        setReferralCode(data.referralCode);
        setCodeError("");
        setCodeLoading(false);
      } else {
        try {
          const code = `JU${captainId.slice(0, 8).toUpperCase()}`;

          await setDoc(
            doc(db, "captains", captainId),
            { referralCode: code },
            { merge: true }
          );

          await setDoc(doc(db, "referral_codes", code), {
            ownerId: captainId,
            role: "CAPTAIN",
          });

          setReferralCode(code);
          setCodeError("");
        } catch (err: any) {
          console.error("Failed to generate referral code:", err);
          setCodeError(
            err?.message || t("referralCodeLoadFailed")
          );
        } finally {
          setCodeLoading(false);
        }
      }
    });

    return () => unsub();
  }, [captainId, t]);

  // Referred captains
  useEffect(() => {
    if (!captainId) return;

    const q = query(
      collection(db, "referralRelationships"),
      where("referrerCaptainId", "==", captainId),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: ReferredCaptainRel[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as any),
        }));

        setReferredList(list);
      },
      (err) => console.warn("Referral relations listener fallback:", err)
    );

    return () => unsub();
  }, [captainId]);

  // Referral rewards ledger
  useEffect(() => {
    if (!captainId) return;

    const q = query(
      collection(db, "referralLedger"),
      where("referrerCaptainId", "==", captainId),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: ReferralLedgerItem[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as any),
        }));

        setLedgerList(list);
      },
      (err) => console.warn("Referral ledger listener fallback:", err)
    );

    return () => unsub();
  }, [captainId]);

  const originUrl =
    typeof window !== "undefined" &&
    window.location.origin &&
    !window.location.origin.includes("localhost")
      ? window.location.origin
      : "https://ju-captain-app.vercel.app";

  const referralShareLink = `${originUrl}/register/captain?ref=${referralCode || ""}`;

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  }

  async function handleCopyCode() {
    if (!referralCode) return;

    const ok = await copyTextToClipboard(referralCode);

    if (ok) {
      setCodeCopied(true);
      showToast(t("referralCodeCopied"));
      setTimeout(() => setCodeCopied(false), 2500);
    } else {
      showToast(t("referralCopyCodeFailed"));
    }
  }

  async function handleCopyLink() {
    if (!referralCode) return;

    const ok = await copyTextToClipboard(referralShareLink);

    if (ok) {
      setLinkCopied(true);
      showToast(t("referralLinkCopied"));
      setTimeout(() => setLinkCopied(false), 2500);
    } else {
      showToast(t("referralCopyLinkFailed"));
    }
  }

  async function handleShare() {
    if (!referralCode) return;

    const shareText = `Join JU Captain Partner network using my Referral Code: ${referralCode} and earn weekly bonuses! Register here: ${referralShareLink}`;

    if (navigator?.share) {
      try {
        await navigator.share({
          title: "Join JuCaptain with My Referral Code",
          text: shareText,
          url: referralShareLink,
        });

        showToast(t("referralSharedSuccessfully"));
        return;
      } catch (err: any) {
        if (err?.name === "AbortError") return;
      }
    }

    await handleCopyLink();
  }

  // Apply referral code
  async function handleApplyCode(e: React.FormEvent) {
    e.preventDefault();

    if (!inputReferralCode.trim() || !captainId) return;

    setApplyingCode(true);
    setApplyError("");
    setApplySuccess("");

    try {
      const code = inputReferralCode.trim().toUpperCase();
      const snap = await getDoc(doc(db, "referral_codes", code));

      if (!snap.exists() || snap.data().ownerId === captainId) {
        throw new Error(t("referralInvalidCode"));
      }

      await setDoc(
        doc(db, "captains", captainId),
        {
          referredByUid: snap.data().ownerId,
          referredByCode: code,
        },
        { merge: true }
      );

      setApplySuccess(t("referralAppliedSuccessfully"));
      setInputReferralCode("");
    } catch (err: any) {
      console.error(err);
      setApplyError(
        err?.message || t("referralApplyFailed")
      );
    } finally {
      setApplyingCode(false);
    }
  }

  const totalReferralEarningsPaise =
    captainData?.referralStats?.totalEarningsPaise ??
    referredList.reduce(
      (acc, r) => acc + (r.totalEarnedPaise || 0),
      0
    );

  const totalReferredCount =
    captainData?.referralStats?.totalReferred ?? referredList.length;

  const activeReferredCount = referredList.filter(
    (r) => r.status === "ACTIVE"
  ).length;

  const tabs = [
    { id: "overview", label: t("referralHowItWorks") },
    {
      id: "partners",
      label: `${t("referralPartners")} (${referredList.length})`,
    },
    {
      id: "history",
      label: `${t("referralRewards")} (${ledgerList.length})`,
    },
  ] as const;

  const steps = [
    {
      number: "1",
      title: t("referralStepShareTitle"),
      description: t("referralStepShareDescription"),
    },
    {
      number: "2",
      title: t("referralStepEarnTitle"),
      description: t("referralStepEarnDescription"),
    },
    {
      number: "3",
      title: t("referralStepWalletTitle"),
      description: t("referralStepWalletDescription"),
    },
    {
      number: "4",
      title: t("referralStepLimitTitle"),
      description: t("referralStepLimitDescription"),
    },
  ];

  return (
    <CaptainShell
      service={service}
      activeNav="profile"
      title={t("referralProgram")}
      subtitle={t("referralProgramSubtitle")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}/profile`)}
    >
      <div className="mx-0 w-full min-w-0 max-w-none space-y-3 overflow-x-clip px-2.5 pb-28 pt-2.5 sm:space-y-4 sm:px-4 sm:pt-4 lg:px-6">

        {/* Toast */}
        {toastMessage && (
          <div className="fixed left-1/2 top-16 z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-white/10 bg-[#142B49] px-5 py-3 text-xs font-bold text-white shadow-xl">
            {toastMessage}
          </div>
        )}

        {/* Error */}
        {codeError && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
            <span>⚠️</span>
            <span>{codeError}</span>
          </div>
        )}

        {/* REFERRAL HERO */}
        <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-2.5 text-white shadow-sm sm:rounded-2xl sm:p-3 lg:p-3.5">
          <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#F47B20]/15 blur-2xl" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-2 py-1 text-[7px] font-extrabold uppercase tracking-wider text-[#FFB477] sm:text-[8px]">
                🎁 {t("referralCaptainInviteEarn")}
              </span>

              <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-1 text-[7px] font-bold text-emerald-100 sm:text-[8px]">
                ● {t("referralProgram")}
              </span>
            </div>

            <h2 className="mt-2 text-base font-black tracking-tight sm:text-lg lg:text-xl">
              {t("referralReferCaptains")}
            </h2>

            <p className="mt-1 max-w-lg text-[9px] leading-4 text-[#D6DFEA] sm:text-[10px] sm:leading-4">
              {t("referralInviteDescription")}
            </p>

            {/* Referral Code Panel */}
            <div className="mt-2.5 max-w-xl space-y-2 rounded-lg border border-white/15 bg-white/[0.08] p-2 sm:mt-3 sm:rounded-xl sm:p-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="text-[8px] font-extrabold uppercase tracking-wider text-[#D6DFEA] sm:text-[9px]">
                  {t("referralUniqueCode")}
                </p>

                <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-0.5 text-[7px] font-bold text-emerald-50 sm:text-[8px]">
                  ● {t("referralLiveActive")}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  {codeLoading ? (
                    <span className="animate-pulse text-[10px] font-bold text-white/70">
                      {t("referralGeneratingCode")}
                    </span>
                  ) : (
                    <span className="break-all font-mono text-base font-black tracking-wider sm:text-lg">
                      {referralCode}
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    disabled={codeLoading}
                    className="rounded-md bg-[#F47B20] px-2.5 py-1.5 text-[9px] font-extrabold text-white transition hover:bg-[#D96510] disabled:opacity-50 sm:px-3 sm:text-[10px]"
                  >
                    {codeCopied
                      ? `✓ ${t("referralCopied")}`
                      : `📋 ${t("referralCopyCode")}`}
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    disabled={codeLoading}
                    className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[9px] font-extrabold text-white transition hover:bg-white/20 disabled:opacity-50 sm:px-3 sm:text-[10px]"
                  >
                    🚀 {t("referralShare")}
                  </button>
                </div>
              </div>

              {/* Share Link */}
              <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-white/20 bg-black/15 p-1.5">
                <span className="min-w-0 flex-1 truncate text-[7px] text-white/85 sm:text-[8px]">
                  {referralShareLink}
                </span>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  disabled={codeLoading}
                  className="shrink-0 rounded-md border border-white/20 bg-white/15 px-2 py-1 text-[8px] font-bold text-white transition hover:bg-white/25 disabled:opacity-50 sm:text-[9px]"
                >
                  {linkCopied
                    ? `✓ ${t("referralCopied")}`
                    : t("referralCopyLink")}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          <div className={`${cardClass} border-t-[3px] border-t-[#F47B20]`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
                {t("referralTotalReferred")}
              </p>
              <span className="text-lg">👥</span>
            </div>

            <p className="mt-2 text-xl font-black tabular-nums text-[#142B49] sm:text-2xl">
              {totalReferredCount}
            </p>

            <p className="mt-1 text-[10px] text-[#85817C]">
              {activeReferredCount} {t("referralCurrentlyActive")}
            </p>
          </div>

          <div className={`${cardClass} border-t-[3px] border-t-emerald-500`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
                {t("referralTotalEarned")}
              </p>
              <span className="text-lg">💰</span>
            </div>

            <p className="mt-2 text-xl font-black tabular-nums text-emerald-600 sm:text-2xl">
              ₹{(totalReferralEarningsPaise / 100).toFixed(0)}
            </p>

            <p className="mt-1 text-[10px] font-medium text-emerald-700">
              {t("referralCreditedToWallet")}
            </p>
          </div>

          <div className={`${cardClass} border-t-[3px] border-t-[#F47B20]`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
                {t("referralCommissionRate")}
              </p>
              <span className="text-lg">📈</span>
            </div>

            <p className="mt-2 text-xl font-black text-[#D96510] sm:text-2xl">
              10%
            </p>

            <p className="mt-1 text-[10px] text-[#85817C]">
              {t("referralOfWeeklyEarnings")}
            </p>
          </div>

          <div className={`${cardClass} border-t-[3px] border-t-[#193653]`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#85817C]">
                {t("referralMaximumLimit")}
              </p>
              <span className="text-lg">🎯</span>
            </div>

            <p className="mt-2 text-xl font-black text-[#142B49] sm:text-2xl">
              ₹4,000
            </p>

            <p className="mt-1 text-[10px] text-[#85817C]">
              {t("referralPerPartner")}
            </p>
          </div>
        </section>

        {/* Apply Referral Code */}
        <section className="rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4">
          <SectionTitle
            icon="🤝"
            title={t("referralHaveFriendsCode")}
            subtitle={t("referralConnectAccountDescription")}
          />

          {captainData?.referredBy || captainData?.referredByUid ? (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
              <span>✓</span>
              <span>
                {t("referralRegisteredUnderCode")}{" "}
                <span className="font-mono">
                  {captainData.referredByCode ||
                    captainData.referredBy ||
                    captainData.referredByUid}
                </span>
              </span>
            </div>
          ) : (
            <form onSubmit={handleApplyCode} className="space-y-3">
              {applyError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                  {applyError}
                </div>
              )}

              {applySuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                  ✓ {applySuccess}
                </div>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  maxLength={10}
                  placeholder={t("referralEnterCode")}
                  value={inputReferralCode}
                  onChange={(e) =>
                    setInputReferralCode(e.target.value.toUpperCase())
                  }
                  className="min-w-0 flex-1 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 text-sm font-bold uppercase text-[#142B49] outline-none placeholder:font-normal placeholder:text-[#AAA19A] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/10"
                />

                <button
                  type="submit"
                  disabled={applyingCode || !inputReferralCode.trim()}
                  className="rounded-xl bg-[#F47B20] px-6 py-3 text-xs font-extrabold text-white transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {applyingCode
                    ? t("referralApplying")
                    : t("referralApplyCode")}
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Tabs */}
        <section>
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#E9E2DC] bg-[#F4F0EC] p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-1.5 py-2.5 text-[9px] font-extrabold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F47B20]/25 sm:text-xs ${
                  activeTab === tab.id
                    ? "bg-[#142B49] text-white shadow-sm"
                    : "text-[#77716B] hover:bg-white hover:text-[#D96510]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* How It Works */}
        {activeTab === "overview" && (
          <section className="rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4">
            <SectionTitle
              icon="📖"
              title={t("referralHowProgramWorks")}
              subtitle={t("referralGuidelines")}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="flex gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F47B20] text-xs font-black text-white">
                    {step.number}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-extrabold text-[#142B49] sm:text-sm">
                      {step.title}
                    </h4>

                    <p className="mt-1 text-[11px] leading-relaxed text-[#77716B]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* My Referred Partners */}
        {activeTab === "partners" && (
          <section className="space-y-3">
            {referredList.length === 0 ? (
              <div className="rounded-xl border border-[#E9E2DC] bg-white px-4 py-8 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F9E1CF] bg-[#FFF3E8] text-2xl">
                  👥
                </div>

                <h3 className="text-sm font-extrabold text-[#142B49]">
                  {t("referralNoPartners")}
                </h3>

                <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#77716B]">
                  {t("referralShareCodeToEarn")} {referralCode}{" "}
                  {t("referralWithOtherDrivers")}
                </p>

                <button
                  type="button"
                  onClick={handleShare}
                  className="mt-4 rounded-lg bg-[#F47B20] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#D96510]"
                >
                  🚀 {t("referralInviteCaptains")}
                </button>
              </div>
            ) : (
              referredList.map((rel) => {
                const earned = (rel.totalEarnedPaise || 0) / 100;
                const remaining = (rel.remainingLimitPaise || 0) / 100;
                const pct = Math.min(
                  100,
                  Math.round((earned / 4000) * 100)
                );

                const maskedId = rel.referredCaptainId
                  ? `${rel.referredCaptainId.slice(0, 7)}…${rel.referredCaptainId.slice(-4)}`
                  : t("referralCaptainPartner");

                const statusStyle =
                  rel.status === "CAP_REACHED"
                    ? "border border-purple-200 bg-purple-50 text-purple-700"
                    : rel.status === "PENDING"
                      ? "border border-amber-200 bg-amber-50 text-amber-700"
                      : "border border-emerald-200 bg-emerald-50 text-emerald-700";

                const statusLabel =
                  rel.status === "CAP_REACHED"
                    ? t("referralRewardPaid")
                    : rel.status === "PENDING"
                      ? t("referralPending")
                      : t("referralActivePartner");

                return (
                  <div
                    key={rel.id}
                    className="rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm transition-shadow hover:shadow-md sm:rounded-2xl sm:p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F9E1CF] bg-[#FFF3E8] text-base">
                          👤
                        </div>

                        <div className="min-w-0">
                          <p className="break-all font-mono text-xs font-extrabold text-[#142B49]">
                            {maskedId}
                          </p>

                          <p className="mt-1 text-[10px] text-[#99918A]">
                            {t("referralReferredPartner")}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-extrabold ${statusStyle}`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex flex-wrap justify-between gap-2 text-[10px] font-bold">
                        <span className="text-[#55504B]">
                          {t("referralEarned")}: ₹{earned.toFixed(0)}
                        </span>

                        <span className="text-[#77716B]">
                          {t("referralCapRemaining")}: ₹{remaining.toFixed(0)}
                        </span>
                      </div>

                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3ECE6]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <p className="text-right text-[9px] font-bold text-[#99918A]">
                        {pct}% {t("referralOfRewardLimit")}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </section>
        )}

        {/* Rewards History */}
        {activeTab === "history" && (
          <section className="space-y-3">
            {ledgerList.length === 0 ? (
              <div className="rounded-xl border border-[#E9E2DC] bg-white px-4 py-8 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F9E1CF] bg-[#FFF3E8] text-2xl">
                  📜
                </div>

                <h3 className="text-sm font-extrabold text-[#142B49]">
                  {t("referralNoTransactions")}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-[#77716B]">
                  {t("referralRewardsWillAppear")}
                </p>
              </div>
            ) : (
              ledgerList.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-sm sm:rounded-2xl sm:p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#F6D8C1] bg-[#FFF3E8] px-2 py-1 text-[9px] font-extrabold text-[#C65A12]">
                        {item.serviceType || "JUONE"}
                      </span>

                      <span className="text-xs font-extrabold text-[#142B49]">
                        {t("referralWeeklyReward")}
                      </span>
                    </div>

                    <p className="mt-2 break-words text-[10px] leading-relaxed text-[#77716B]">
                      {t("referralOrder")}:{" "}
                      {item.orderId ? item.orderId.slice(0, 10) : "N/A"}
                      {" · "}
                      {t("referralBasis")}: ₹
                      {((item.basisPaise || 0) / 100).toFixed(0)}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-black tabular-nums text-emerald-600">
                      +₹{((item.rewardPaise || 0) / 100).toFixed(0)}
                    </p>

                    <p className="mt-1 text-[9px] font-medium text-[#99918A]">
                      {t("referralCreditedToWallet")}
                    </p>
                  </div>
                </div>
              ))
            )}
          </section>
        )}
      </div>
    </CaptainShell>
  );
}

export default ReferralView;
