
// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { onAuthStateChanged } from "firebase/auth";
// // // import { doc, onSnapshot } from "firebase/firestore";
// // // import { httpsCallable } from "firebase/functions";
// // // import { useRouter } from "next/navigation";
// // // import { auth, db, functions } from "@/lib/firebase";
// // // import ProfileSubpage from "@/components/profile/ProfileSubpage";

// // // type WalletData = {
// // //   duePaise?: number;
// // //   balancePaise?: number;
// // //   lastSettledAt?: any;
// // // };

// // // const ERP_UPI_ID = "yourcompany@upi";
// // // const ERP_QR_IMAGE = "/images/erp-qr.png";

// // // function formatRupees(paise: number) {
// // //   return new Intl.NumberFormat("en-IN", {
// // //     style: "currency",
// // //     currency: "INR",
// // //     minimumFractionDigits: 0,
// // //   }).format(paise / 100);
// // // }

// // // export default function PaymentMethodsPage() {
// // //   const router = useRouter();
// // //   const [loading, setLoading] = useState(true);
// // //   const [wallet, setWallet] = useState<WalletData | null>(null);
// // //   const [captainId, setCaptainId] = useState("");
// // //   const [amountRupees, setAmountRupees] = useState("");
// // //   const [submitting, setSubmitting] = useState(false);
// // //   const [message, setMessage] = useState("");
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     let unsubWallet: (() => void) | undefined;
// // //     let active = true;

// // //     const unsubAuth = onAuthStateChanged(auth, (user) => {
// // //       unsubWallet?.();
// // //       if (!active) return;

// // //       if (!user) {
// // //         setLoading(false);
// // //         router.replace("/");
// // //         return;
// // //       }

// // //       const cid = user.uid;
// // //       setCaptainId(cid);
// // //       setLoading(true);

// // //       const walletRef = doc(db, "wallets", cid);
// // //       unsubWallet = onSnapshot(
// // //         walletRef,
// // //         (snap) => {
// // //           if (!active) return;
// // //           setWallet(
// // //             snap.exists()
// // //               ? (snap.data() as WalletData)
// // //               : { duePaise: 0, balancePaise: 0 }
// // //           );
// // //           setLoading(false);
// // //         },
// // //         () => {
// // //           if (!active) return;
// // //           setWallet({ duePaise: 0, balancePaise: 0 });
// // //           setLoading(false);
// // //         }
// // //       );
// // //     });

// // //     return () => {
// // //       active = false;
// // //       unsubAuth();
// // //       unsubWallet?.();
// // //     };
// // //   }, [router]);

// // //   const duePaise = wallet?.duePaise ?? 0;
// // //   const balancePaise = wallet?.balancePaise ?? 0;

// // //   async function handleMarkPaid() {
// // //     const rupees = Number(amountRupees);

// // //     if (!rupees || rupees <= 0) {
// // //       setError("Enter a valid amount in rupees");
// // //       return;
// // //     }

// // //     setSubmitting(true);
// // //     setError("");
// // //     setMessage("");

// // //     try {
// // //       const settleDue = httpsCallable(functions, "settleCaptainDue");
// // //       const result = await settleDue({
// // //         amountPaise: Math.round(rupees * 100),
// // //         method: "UPI_QR",
// // //         note: "Paid via ERP QR",
// // //       });

// // //       const data = result.data as { success: boolean; message?: string };

// // //       if (data.success) {
// // //         setMessage(data.message || "Payment recorded. Wallet updated.");
// // //         setAmountRupees("");
// // //       } else {
// // //         setError("Could not record payment. Try again.");
// // //       }
// // //     } catch (err: any) {
// // //       console.error(err);
// // //       setError(err?.message || "Failed to record payment");
// // //     } finally {
// // //       setSubmitting(false);
// // //     }
// // //   }

// // //   if (loading) {
// // //     return (
// // //       <ProfileSubpage
// // //         title="Payment & Dues"
// // //         description="Settle outstanding amount with the company."
// // //         backHref="/captain/ride/profile"
// // //       >
// // //         <div className="rounded-2xl border border-[#F0E5DC] bg-white p-6 text-center">
// // //           <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
// // //           <p className="mt-3 text-sm font-medium text-gray-500">
// // //             Loading wallet...
// // //           </p>
// // //         </div>
// // //       </ProfileSubpage>
// // //     );
// // //   }

// // //   return (
// // //     <ProfileSubpage
// // //       title="Payment & Dues"
// // //       description="Pay outstanding dues to the company (ERP). Your wallet is updated after confirmation."
// // //       backHref="/captain/ride/profile"
// // //     >
// // //       <div className="mx-auto w-full max-w-none space-y-6">

// // //         {/* PAYMENT OVERVIEW */}
// // //         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] p-5 shadow-sm sm:p-7">
// // //           <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#F47B20]/15 blur-3xl" />

// // //           <div className="relative">
// // //             <div className="flex items-center gap-3">
// // //               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl">
// // //                 💳
// // //               </div>
// // //               <div>
// // //                 <p className="text-xs font-bold uppercase tracking-wider text-[#FDBA74]">
// // //                   JU CAPTAIN
// // //                 </p>
// // //                 <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
// // //                   Payment Overview
// // //                 </h2>
// // //               </div>
// // //             </div>

// // //             <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
// // //               Track your outstanding company dues and available wallet balance.
// // //             </p>

// // //             <div className="mt-6 grid gap-3 sm:grid-cols-2">
// // //               <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
// // //                 <div className="flex items-center gap-2">
// // //                   <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F47B20]/20 text-lg">
// // //                     📋
// // //                   </span>
// // //                   <p className="text-sm font-semibold text-blue-100">
// // //                     Outstanding Due
// // //                   </p>
// // //                 </div>

// // //                 <p className="mt-3 text-2xl font-black text-white sm:text-3xl">
// // //                   {formatRupees(duePaise)}
// // //                 </p>
// // //               </div>

// // //               <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
// // //                 <div className="flex items-center gap-2">
// // //                   <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-lg">
// // //                     💰
// // //                   </span>
// // //                   <p className="text-sm font-semibold text-blue-100">
// // //                     Wallet Balance
// // //                   </p>
// // //                 </div>

// // //                 <p className="mt-3 text-2xl font-black text-white sm:text-3xl">
// // //                   {formatRupees(balancePaise)}
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div className="absolute bottom-0 left-0 h-1.5 w-32 rounded-r-full bg-[#F47B20]" />
// // //         </section>

// // //         {/* PAYMENT INSTRUCTIONS */}
// // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
// // //           <div className="flex items-center gap-3">
// // //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E7] text-xl">
// // //               📱
// // //             </div>
// // //             <div>
// // //               <h3 className="text-base font-extrabold text-[#142B49]">
// // //                 Pay via UPI QR
// // //               </h3>
// // //               <p className="mt-1 text-xs text-gray-500">
// // //                 Company ERP payment
// // //               </p>
// // //             </div>
// // //           </div>

// // //           <p className="mt-4 text-sm leading-6 text-gray-600">
// // //             Scan the QR code using any UPI application and pay your outstanding
// // //             amount. After completing the payment, enter the amount below and
// // //             confirm.
// // //           </p>

// // //           {/* QR IMAGE - CENTERED BELOW INSTRUCTIONS */}
// // //           <div className="mt-6 flex flex-col items-center rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-6">
// // //             <div className="flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-[#E9DDD2] bg-white p-3 shadow-sm sm:h-64 sm:w-64">
// // //               <img
// // //                 src={ERP_QR_IMAGE}
// // //                 alt="ERP UPI QR"
// // //                 className="h-full w-full object-contain"
// // //                 onError={(e) => {
// // //                   (e.target as HTMLImageElement).style.display = "none";
// // //                 }}
// // //               />
// // //             </div>

// // //             <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400">
// // //               Company UPI ID
// // //             </p>

// // //             <p className="mt-1 break-all text-base font-extrabold text-[#142B49]">
// // //               {ERP_UPI_ID}
// // //             </p>

// // //             <p className="mt-2 text-center text-xs text-gray-500">
// // //               Scan using your preferred UPI app.
// // //             </p>
// // //           </div>
// // //         </section>

// // //         {/* CONFIRM PAYMENT */}
// // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
// // //           <div className="flex items-center gap-3">
// // //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E7] text-xl">
// // //               ✅
// // //             </div>

// // //             <div>
// // //               <h3 className="text-base font-extrabold text-[#142B49]">
// // //                 Confirm Payment
// // //               </h3>
// // //               <p className="mt-1 text-xs text-gray-500">
// // //                 Enter the amount you have paid.
// // //               </p>
// // //             </div>
// // //           </div>

// // //           <div className="mt-5">
// // //             <label className="mb-2 block text-sm font-semibold text-gray-700">
// // //               Amount Paid (₹)
// // //             </label>

// // //             <input
// // //               type="number"
// // //               min="1"
// // //               step="1"
// // //               value={amountRupees}
// // //               onChange={(e) => setAmountRupees(e.target.value)}
// // //               placeholder="Enter amount, e.g. 500"
// // //               className="w-full rounded-xl border border-[#E7D9CC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#142B49] outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/20"
// // //             />
// // //           </div>

// // //           <button
// // //             type="button"
// // //             onClick={handleMarkPaid}
// // //             disabled={submitting || !amountRupees}
// // //             className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
// // //           >
// // //             {submitting ? "Recording..." : "I have paid – Update wallet"}
// // //             {!submitting && <span>→</span>}
// // //           </button>

// // //           {message && (
// // //             <p className="mt-4 rounded-xl border border-green-100 bg-green-50 p-4 text-sm font-medium text-green-800">
// // //               {message}
// // //             </p>
// // //           )}

// // //           {error && (
// // //             <p className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">
// // //               {error}
// // //             </p>
// // //           )}
// // //         </section>

// // //         {/* INFORMATION NOTE */}
// // //         <div className="flex items-start gap-3 rounded-2xl border border-[#F2D7C1] bg-[#FFF5EC] p-4">
// // //           <span className="text-xl">ℹ️</span>
// // //           <p className="text-xs leading-6 text-[#78583F]">
// // //             For production, the ERP team can also mark the payment as received
// // //             from their admin panel. The wallet will update automatically.
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </ProfileSubpage>
// // //   );
// // // }





// // "use client";

// // import { useEffect, useState } from "react";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { doc, onSnapshot } from "firebase/firestore";
// // import { httpsCallable } from "firebase/functions";
// // import { useRouter } from "next/navigation";
// // import { auth, db, functions } from "@/lib/firebase";
// // import ProfileSubpage from "@/components/profile/ProfileSubpage";

// // type WalletData = {
// //   duePaise?: number;
// //   balancePaise?: number;
// //   lastSettledAt?: any;
// // };

// // const ERP_UPI_ID = "yourcompany@upi";
// // const ERP_QR_IMAGE = "/images/erp-qr.png";

// // function formatRupees(paise: number) {
// //   return new Intl.NumberFormat("en-IN", {
// //     style: "currency",
// //     currency: "INR",
// //     minimumFractionDigits: 0,
// //   }).format(paise / 100);
// // }

// // export default function PaymentMethodsPage() {
// //   const router = useRouter();
// //   const [loading, setLoading] = useState(true);
// //   const [wallet, setWallet] = useState<WalletData | null>(null);
// //   const [captainId, setCaptainId] = useState("");
// //   const [amountRupees, setAmountRupees] = useState("");
// //   const [submitting, setSubmitting] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     let unsubWallet: (() => void) | undefined;
// //     let active = true;

// //     const unsubAuth = onAuthStateChanged(auth, (user) => {
// //       unsubWallet?.();

// //       if (!active) return;

// //       if (!user) {
// //         setLoading(false);
// //         router.replace("/");
// //         return;
// //       }

// //       const cid = user.uid;
// //       setCaptainId(cid);
// //       setLoading(true);

// //       const walletRef = doc(db, "wallets", cid);

// //       unsubWallet = onSnapshot(
// //         walletRef,
// //         (snap) => {
// //           if (!active) return;

// //           setWallet(
// //             snap.exists()
// //               ? (snap.data() as WalletData)
// //               : { duePaise: 0, balancePaise: 0 }
// //           );

// //           setLoading(false);
// //         },
// //         () => {
// //           if (!active) return;

// //           setWallet({ duePaise: 0, balancePaise: 0 });
// //           setLoading(false);
// //         }
// //       );
// //     });

// //     return () => {
// //       active = false;
// //       unsubAuth();
// //       unsubWallet?.();
// //     };
// //   }, [router]);

// //   const duePaise = wallet?.duePaise ?? 0;
// //   const balancePaise = wallet?.balancePaise ?? 0;

// //   async function handleMarkPaid() {
// //     const rupees = Number(amountRupees);

// //     if (!rupees || rupees <= 0) {
// //       setError("Enter a valid amount in rupees");
// //       return;
// //     }

// //     setSubmitting(true);
// //     setError("");
// //     setMessage("");

// //     try {
// //       const settleDue = httpsCallable(functions, "settleCaptainDue");

// //       const result = await settleDue({
// //         amountPaise: Math.round(rupees * 100),
// //         method: "UPI_QR",
// //         note: "Paid via ERP QR",
// //       });

// //       const data = result.data as {
// //         success: boolean;
// //         message?: string;
// //       };

// //       if (data.success) {
// //         setMessage(data.message || "Payment recorded. Wallet updated.");
// //         setAmountRupees("");
// //       } else {
// //         setError("Could not record payment. Try again.");
// //       }
// //     } catch (err: any) {
// //       console.error(err);
// //       setError(err?.message || "Failed to record payment");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   }

// //   if (loading) {
// //     return (
// //       <ProfileSubpage
// //         title="Payment & Dues"
// //         description="Settle outstanding amount with the company."
// //         backHref="/captain/ride/profile"
// //       >
// //         <div className="rounded-xl border border-[#F0E5DC] bg-white p-4 text-center">
// //           <div className="mx-auto h-7 w-7 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
// //           <p className="mt-2 text-xs font-medium text-gray-500">
// //             Loading wallet...
// //           </p>
// //         </div>
// //       </ProfileSubpage>
// //     );
// //   }

// //   return (
// //     <ProfileSubpage
// //       title="Payment & Dues"
// //       description="Pay outstanding dues to the company (ERP). Your wallet is updated after confirmation."
// //       backHref="/captain/ride/profile"
// //     >
// //       <div className="mx-auto w-full max-w-5xl space-y-3">

// //         {/* PAYMENT OVERVIEW */}
// //         <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] px-3 py-3 shadow-sm sm:px-4 sm:py-3">
// //           <div className="relative">
// //             <div className="flex items-center gap-2">
// //               <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-base">
// //                 💳
// //               </div>

// //               <div>
// //                 <p className="text-[9px] font-bold uppercase tracking-wider text-[#FDBA74]">
// //                   JU CAPTAIN
// //                 </p>
// //                 <h2 className="text-base font-extrabold leading-tight text-white sm:text-lg">
// //                   Payment Overview
// //                 </h2>
// //               </div>
// //             </div>

// //             <p className="mt-2 text-[11px] leading-4 text-blue-100 sm:text-xs">
// //               Track your outstanding company dues and available wallet balance.
// //             </p>

// //             <div className="mt-3 grid grid-cols-2 gap-2">
// //               <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2.5">
// //                 <div className="flex items-center gap-1.5">
// //                   <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F47B20]/20 text-xs">
// //                     📋
// //                   </span>
// //                   <p className="text-[10px] font-semibold leading-tight text-blue-100 sm:text-xs">
// //                     Outstanding Due
// //                   </p>
// //                 </div>

// //                 <p className="mt-1.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
// //                   {formatRupees(duePaise)}
// //                 </p>
// //               </div>

// //               <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2.5">
// //                 <div className="flex items-center gap-1.5">
// //                   <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-400/15 text-xs">
// //                     💰
// //                   </span>
// //                   <p className="text-[10px] font-semibold leading-tight text-blue-100 sm:text-xs">
// //                     Wallet Balance
// //                   </p>
// //                 </div>

// //                 <p className="mt-1.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
// //                   {formatRupees(balancePaise)}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="absolute bottom-0 left-0 h-1 w-20 rounded-r-full bg-[#F47B20]" />
// //         </section>

// //         {/* PAYMENT INSTRUCTIONS */}
// //         <section className="rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
// //           <div className="flex items-center gap-2.5">
// //             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E7] text-lg">
// //               📱
// //             </div>

// //             <div>
// //               <h3 className="text-sm font-bold text-[#142B49]">
// //                 Pay via UPI QR
// //               </h3>
// //               <p className="text-[11px] text-gray-500">
// //                 Company ERP payment
// //               </p>
// //             </div>
// //           </div>

// //           <p className="mt-3 text-xs leading-5 text-gray-600">
// //             Scan the QR code using any UPI application and pay your outstanding
// //             amount. After completing the payment, enter the amount below and
// //             confirm.
// //           </p>

// //           {/* QR IMAGE */}
// //           <div className="mt-4 flex flex-col items-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-4">
// //             <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl border border-[#E9DDD2] bg-white p-2 shadow-sm sm:h-48 sm:w-48">
// //               <img
// //                 src={ERP_QR_IMAGE}
// //                 alt="ERP UPI QR"
// //                 className="h-full w-full object-contain"
// //                 onError={(e) => {
// //                   (e.target as HTMLImageElement).style.display = "none";
// //                 }}
// //               />
// //             </div>

// //             <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
// //               Company UPI ID
// //             </p>

// //             <p className="mt-1 break-all text-sm font-extrabold text-[#142B49]">
// //               {ERP_UPI_ID}
// //             </p>

// //             <p className="mt-1 text-center text-[11px] text-gray-500">
// //               Scan using your preferred UPI app.
// //             </p>
// //           </div>
// //         </section>

// //         {/* CONFIRM PAYMENT */}
// //         <section className="rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
// //           <div className="flex items-center gap-2.5">
// //             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E7] text-lg">
// //               ✅
// //             </div>

// //             <div>
// //               <h3 className="text-sm font-bold text-[#142B49]">
// //                 Confirm Payment
// //               </h3>
// //               <p className="text-[11px] text-gray-500">
// //                 Enter the amount you have paid.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="mt-4">
// //             <label className="mb-1.5 block text-xs font-semibold text-gray-700">
// //               Amount Paid (₹)
// //             </label>

// //             <input
// //               type="number"
// //               min="1"
// //               step="1"
// //               value={amountRupees}
// //               onChange={(e) => setAmountRupees(e.target.value)}
// //               placeholder="Enter amount, e.g. 500"
// //               className="w-full rounded-lg border border-[#E7D9CC] bg-[#FFFAF6] px-3 py-2.5 text-sm text-[#142B49] outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/20"
// //             />
// //           </div>

// //           <button
// //             type="button"
// //             onClick={handleMarkPaid}
// //             disabled={submitting || !amountRupees}
// //             className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F47B20] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
// //           >
// //             {submitting ? "Recording..." : "I have paid – Update wallet"}
// //             {!submitting && <span>→</span>}
// //           </button>

// //           {message && (
// //             <p className="mt-3 rounded-lg border border-green-100 bg-green-50 p-3 text-xs font-medium text-green-800">
// //               {message}
// //             </p>
// //           )}

// //           {error && (
// //             <p className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3 text-xs font-medium text-red-700">
// //               {error}
// //             </p>
// //           )}
// //         </section>

// //         {/* INFORMATION NOTE */}
// //         <div className="flex items-start gap-2.5 rounded-xl border border-[#F2D7C1] bg-[#FFF5EC] p-3">
// //           <span className="text-base">ℹ️</span>
// //           <p className="text-[11px] leading-5 text-[#78583F]">
// //             For production, the ERP team can also mark the payment as received
// //             from their admin panel. The wallet will update automatically.
// //           </p>
// //         </div>
// //       </div>
// //     </ProfileSubpage>
// //   );
// // }










// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, onSnapshot } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";
// import { useRouter } from "next/navigation";
// import { auth, db, functions } from "@/lib/firebase";
// import ProfileSubpage from "@/components/profile/ProfileSubpage";

// type WalletData = {
//   duePaise?: number;
//   balancePaise?: number;
//   lastSettledAt?: any;
// };

// const ERP_UPI_ID = "yourcompany@upi";
// const ERP_QR_IMAGE = "/images/erp-qr.png";

// function formatRupees(paise: number) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     minimumFractionDigits: 0,
//   }).format(paise / 100);
// }

// export default function PaymentMethodsPage() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);
//   const [wallet, setWallet] = useState<WalletData | null>(null);
//   const [captainId, setCaptainId] = useState("");
//   const [amountRupees, setAmountRupees] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let unsubWallet: (() => void) | undefined;
//     let active = true;

//     const unsubAuth = onAuthStateChanged(auth, (user) => {
//       unsubWallet?.();

//       if (!active) return;

//       if (!user) {
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       const cid = user.uid;
//       setCaptainId(cid);
//       setLoading(true);

//       const walletRef = doc(db, "wallets", cid);

//       unsubWallet = onSnapshot(
//         walletRef,
//         (snap) => {
//           if (!active) return;

//           setWallet(
//             snap.exists()
//               ? (snap.data() as WalletData)
//               : { duePaise: 0, balancePaise: 0 }
//           );

//           setLoading(false);
//         },
//         () => {
//           if (!active) return;

//           setWallet({ duePaise: 0, balancePaise: 0 });
//           setLoading(false);
//         }
//       );
//     });

//     return () => {
//       active = false;
//       unsubAuth();
//       unsubWallet?.();
//     };
//   }, [router]);

//   const duePaise = wallet?.duePaise ?? 0;
//   const balancePaise = wallet?.balancePaise ?? 0;

//   async function handleMarkPaid() {
//     const rupees = Number(amountRupees);

//     if (!rupees || rupees <= 0) {
//       setError("Enter a valid amount in rupees");
//       return;
//     }

//     setSubmitting(true);
//     setError("");
//     setMessage("");

//     try {
//       const settleDue = httpsCallable(functions, "settleCaptainDue");

//       const result = await settleDue({
//         amountPaise: Math.round(rupees * 100),
//         method: "UPI_QR",
//         note: "Paid via ERP QR",
//       });

//       const data = result.data as {
//         success: boolean;
//         message?: string;
//       };

//       if (data.success) {
//         setMessage(data.message || "Payment recorded. Wallet updated.");
//         setAmountRupees("");
//       } else {
//         setError("Could not record payment. Try again.");
//       }
//     } catch (err: any) {
//       console.error(err);
//       setError(err?.message || "Failed to record payment");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   if (loading) {
//     return (
//       <ProfileSubpage
//         title="Payment & Dues"
//         description="Settle outstanding amount with the company."
//         backHref="/captain/ride/profile"
//       >
//         <div className="rounded-xl border border-[#F0E5DC] bg-white p-4 text-center">
//           <div className="mx-auto h-7 w-7 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
//           <p className="mt-2 text-xs font-medium text-gray-500">
//             Loading wallet...
//           </p>
//         </div>
//       </ProfileSubpage>
//     );
//   }

//   return (
//     <ProfileSubpage
//       title="Payment & Dues"
//       description="Pay outstanding dues to the company (ERP). Your wallet is updated after confirmation."
//       backHref="/captain/ride/profile"
//     >
//       <div className="mx-auto w-full max-w-5xl space-y-3">

//         {/* PAYMENT OVERVIEW */}
//         <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] px-3 py-3 shadow-sm sm:px-4 sm:py-3">
//           <div className="relative">
//             <div className="flex items-center gap-2">
//               <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-base">
//                 💳
//               </div>

//               <div>
//                 <p className="text-[9px] font-bold uppercase tracking-wider text-[#FDBA74]">
//                   JU CAPTAIN
//                 </p>
//                 <h2 className="text-base font-extrabold leading-tight text-white sm:text-lg">
//                   Payment Overview
//                 </h2>
//               </div>
//             </div>

//             <p className="mt-2 text-[11px] leading-4 text-blue-100 sm:text-xs">
//               Track your outstanding company dues and available wallet balance.
//             </p>

//             <div className="mt-3 grid grid-cols-2 gap-2">
//               <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2.5">
//                 <div className="flex items-center gap-1.5">
//                   <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F47B20]/20 text-xs">
//                     📋
//                   </span>
//                   <p className="text-[10px] font-semibold leading-tight text-blue-100 sm:text-xs">
//                     Outstanding Due
//                   </p>
//                 </div>

//                 <p className="mt-1.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
//                   {formatRupees(duePaise)}
//                 </p>
//               </div>

//               <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2.5">
//                 <div className="flex items-center gap-1.5">
//                   <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-400/15 text-xs">
//                     💰
//                   </span>
//                   <p className="text-[10px] font-semibold leading-tight text-blue-100 sm:text-xs">
//                     Wallet Balance
//                   </p>
//                 </div>

//                 <p className="mt-1.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
//                   {formatRupees(balancePaise)}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1 w-20 rounded-r-full bg-[#F47B20]" />
//         </section>

//         {/* PAYMENT INSTRUCTIONS */}
//         <section className="rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
//           <div className="flex items-center gap-2.5">
//             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E7] text-lg">
//               📱
//             </div>

//             <div>
//               <h3 className="text-sm font-bold text-[#142B49]">
//                 Pay via UPI QR
//               </h3>
//               <p className="text-[11px] text-gray-500">
//                 Company ERP payment
//               </p>
//             </div>
//           </div>

//           <p className="mt-3 text-xs leading-5 text-gray-600">
//             Scan the QR code using any UPI application and pay your outstanding
//             amount. After completing the payment, enter the amount below and
//             confirm.
//           </p>

//           {/* QR IMAGE */}
//           <div className="mt-4 flex flex-col items-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-4">
//             <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl border border-[#E9DDD2] bg-white p-2 shadow-sm sm:h-48 sm:w-48">
//               <img
//                 src={ERP_QR_IMAGE}
//                 alt="ERP UPI QR"
//                 className="h-full w-full object-contain"
//                 onError={(e) => {
//                   (e.target as HTMLImageElement).style.display = "none";
//                 }}
//               />
//             </div>

//             <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
//               Company UPI ID
//             </p>

//             <p className="mt-1 break-all text-sm font-extrabold text-[#142B49]">
//               {ERP_UPI_ID}
//             </p>

//             <p className="mt-1 text-center text-[11px] text-gray-500">
//               Scan using your preferred UPI app.
//             </p>
//           </div>
//         </section>

//         {/* CONFIRM PAYMENT */}
//         <section className="rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
//           <div className="flex items-center gap-2.5">
//             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E7] text-lg">
//               ✅
//             </div>

//             <div>
//               <h3 className="text-sm font-bold text-[#142B49]">
//                 Confirm Payment
//               </h3>
//               <p className="text-[11px] text-gray-500">
//                 Enter the amount you have paid.
//               </p>
//             </div>
//           </div>

//           <div className="mt-4">
//             <label className="mb-1.5 block text-xs font-semibold text-gray-700">
//               Amount Paid (₹)
//             </label>

//             <input
//               type="number"
//               min="1"
//               step="1"
//               value={amountRupees}
//               onChange={(e) => setAmountRupees(e.target.value)}
//               placeholder="Enter amount, e.g. 500"
//               className="w-full rounded-lg border border-[#E7D9CC] bg-[#FFFAF6] px-3 py-2.5 text-sm text-[#142B49] outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/20"
//             />
//           </div>

//           <button
//             type="button"
//             onClick={handleMarkPaid}
//             disabled={submitting || !amountRupees}
//             className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F47B20] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {submitting ? "Recording..." : "I have paid – Update wallet"}
//             {!submitting && <span>→</span>}
//           </button>

//           {message && (
//             <p className="mt-3 rounded-lg border border-green-100 bg-green-50 p-3 text-xs font-medium text-green-800">
//               {message}
//             </p>
//           )}

//           {error && (
//             <p className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3 text-xs font-medium text-red-700">
//               {error}
//             </p>
//           )}
//         </section>

//         {/* INFORMATION NOTE */}
//         <div className="flex items-start gap-2.5 rounded-xl border border-[#F2D7C1] bg-[#FFF5EC] p-3">
//           <span className="text-base">ℹ️</span>
//           <p className="text-[11px] leading-5 text-[#78583F]">
//             For production, the ERP team can also mark the payment as received
//             from their admin panel. The wallet will update automatically.
//           </p>
//         </div>
//       </div>
//     </ProfileSubpage>
//   );
// }






















"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { useRouter } from "next/navigation";

import { auth, db, functions } from "@/lib/firebase";
import ProfileSubpage from "@/components/profile/ProfileSubpage";
import { useLanguage } from "@/i18n/LanguageContext";

type WalletData = {
  duePaise?: number;
  balancePaise?: number;
  lastSettledAt?: any;
};

const ERP_UPI_ID = "yourcompany@upi";
const ERP_QR_IMAGE = "/images/erp-qr.png";

function formatRupees(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(paise / 100);
}

export default function PaymentMethodsPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [captainId, setCaptainId] = useState("");
  const [amountRupees, setAmountRupees] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubWallet: (() => void) | undefined;
    let active = true;

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      unsubWallet?.();

      if (!active) return;

      if (!user) {
        setLoading(false);
        router.replace("/");
        return;
      }

      const cid = user.uid;
      setCaptainId(cid);
      setLoading(true);

      const walletRef = doc(db, "wallets", cid);

      unsubWallet = onSnapshot(
        walletRef,
        (snap) => {
          if (!active) return;

          setWallet(
            snap.exists()
              ? (snap.data() as WalletData)
              : { duePaise: 0, balancePaise: 0 }
          );

          setLoading(false);
        },
        () => {
          if (!active) return;

          setWallet({ duePaise: 0, balancePaise: 0 });
          setLoading(false);
        }
      );
    });

    return () => {
      active = false;
      unsubAuth();
      unsubWallet?.();
    };
  }, [router]);

  const duePaise = wallet?.duePaise ?? 0;
  const balancePaise = wallet?.balancePaise ?? 0;

  async function handleMarkPaid() {
    const rupees = Number(amountRupees);

    if (!rupees || rupees <= 0) {
      setError(t("ridePaymentInvalidAmount"));
      return;
    }

    setSubmitting(true);
    setError("");
    setMessage("");

    try {
      const settleDue = httpsCallable(functions, "settleCaptainDue");

      const result = await settleDue({
        amountPaise: Math.round(rupees * 100),
        method: "UPI_QR",
        note: "Paid via ERP QR",
      });

      const data = result.data as {
        success: boolean;
        message?: string;
      };

      if (data.success) {
        setMessage(
          data.message || t("ridePaymentRecordedSuccess")
        );
        setAmountRupees("");
      } else {
        setError(t("ridePaymentRecordFailed"));
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t("ridePaymentFailed"));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <ProfileSubpage
        title={t("ridePaymentPageTitle")}
        description={t("ridePaymentLoadingDescription")}
        backHref="/captain/ride/profile"
      >
        <div className="rounded-xl border border-[#F0E5DC] bg-white p-4 text-center">
          <div className="mx-auto h-7 w-7 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
          <p className="mt-2 text-xs font-medium text-gray-500">
            {t("ridePaymentLoadingWallet")}
          </p>
        </div>
      </ProfileSubpage>
    );
  }

  return (
    <ProfileSubpage
      title={t("ridePaymentPageTitle")}
      description={t("ridePaymentPageDescription")}
      backHref="/captain/ride/profile"
    >
      <div className="mx-auto w-full max-w-5xl space-y-3">

        {/* PAYMENT OVERVIEW */}
        <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] px-3 py-3 shadow-sm sm:px-4 sm:py-3">
          <div className="relative">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-base">
                💳
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#FDBA74]">
                  JU CAPTAIN
                </p>
                <h2 className="text-base font-extrabold leading-tight text-white sm:text-lg">
                  {t("ridePaymentOverview")}
                </h2>
              </div>
            </div>

            <p className="mt-2 text-[11px] leading-4 text-blue-100 sm:text-xs">
              {t("ridePaymentOverviewDescription")}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F47B20]/20 text-xs">
                    📋
                  </span>
                  <p className="text-[10px] font-semibold leading-tight text-blue-100 sm:text-xs">
                    {t("ridePaymentOutstandingDue")}
                  </p>
                </div>

                <p className="mt-1.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
                  {formatRupees(duePaise)}
                </p>
              </div>

              <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-400/15 text-xs">
                    💰
                  </span>
                  <p className="text-[10px] font-semibold leading-tight text-blue-100 sm:text-xs">
                    {t("ridePaymentWalletBalance")}
                  </p>
                </div>

                <p className="mt-1.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
                  {formatRupees(balancePaise)}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-20 rounded-r-full bg-[#F47B20]" />
        </section>

        {/* PAYMENT INSTRUCTIONS */}
        <section className="rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E7] text-lg">
              📱
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#142B49]">
                {t("ridePaymentUPITitle")}
              </h3>
              <p className="text-[11px] text-gray-500">
                {t("ridePaymentCompanyERP")}
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs leading-5 text-gray-600">
            {t("ridePaymentScanInstructions")}
          </p>

          {/* QR IMAGE */}
          <div className="mt-4 flex flex-col items-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-4">
            <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl border border-[#E9DDD2] bg-white p-2 shadow-sm sm:h-48 sm:w-48">
              <img
                src={ERP_QR_IMAGE}
                alt={t("ridePaymentQRAlt")}
                className="h-full w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              {t("ridePaymentCompanyUPI")}
            </p>

            <p className="mt-1 break-all text-sm font-extrabold text-[#142B49]">
              {ERP_UPI_ID}
            </p>

            <p className="mt-1 text-center text-[11px] text-gray-500">
              {t("ridePaymentScanWithUPI")}
            </p>
          </div>
        </section>

        {/* CONFIRM PAYMENT */}
        <section className="rounded-xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1E7] text-lg">
              ✅
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#142B49]">
                {t("ridePaymentConfirmTitle")}
              </h3>
              <p className="text-[11px] text-gray-500">
                {t("ridePaymentConfirmDescription")}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="amountPaid"
              className="mb-1.5 block text-xs font-semibold text-gray-700"
            >
              {t("ridePaymentAmountPaid")}
            </label>

            <input
              id="amountPaid"
              type="number"
              min="1"
              step="1"
              value={amountRupees}
              onChange={(e) => setAmountRupees(e.target.value)}
              placeholder={t("ridePaymentAmountPlaceholder")}
              className="w-full rounded-lg border border-[#E7D9CC] bg-[#FFFAF6] px-3 py-2.5 text-sm text-[#142B49] outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/20"
            />
          </div>

          <button
            type="button"
            onClick={handleMarkPaid}
            disabled={submitting || !amountRupees}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F47B20] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting
              ? t("ridePaymentRecording")
              : t("ridePaymentPaidButton")}
            {!submitting && <span>→</span>}
          </button>

          {message && (
            <p className="mt-3 rounded-lg border border-green-100 bg-green-50 p-3 text-xs font-medium text-green-800">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-3 rounded-lg border border-red-100 bg-red-50 p-3 text-xs font-medium text-red-700">
              {error}
            </p>
          )}
        </section>

        {/* INFORMATION NOTE */}
        <div className="flex items-start gap-2.5 rounded-xl border border-[#F2D7C1] bg-[#FFF5EC] p-3">
          <span className="text-base">ℹ️</span>
          <p className="text-[11px] leading-5 text-[#78583F]">
            {t("ridePaymentERPNote")}
          </p>
        </div>
      </div>
    </ProfileSubpage>
  );
}
