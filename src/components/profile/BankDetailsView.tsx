
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { doc, onSnapshot, setDoc } from "firebase/firestore";
// // import { auth, db } from "@/lib/firebase";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import type { CaptainService } from "@/components/common/BottomNav";

// // function errText(e: unknown): string {
// //   const m = (e as { message?: string })?.message ?? "Could not save";
// //   const i = m.indexOf(":");
// //   return m.startsWith("Firebase") && i > 0 ? m.slice(i + 1).trim() : m;
// // }

// // const inputClass =
// //   "min-h-12 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#142B49] outline-none transition-all duration-200 placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15";

// // const labelClass =
// //   "mb-2 block text-xs font-extrabold uppercase tracking-wide text-[#475569]";

// // export function BankDetailsView({
// //   service,
// // }: {
// //   service: CaptainService;
// // }) {
// //   const router = useRouter();

// //   const [uid, setUid] = useState<string | null>(null);
// //   const [masked, setMasked] = useState("");
// //   const [holder, setHolder] = useState("");
// //   const [editing, setEditing] = useState(false);
// //   const [type, setType] = useState<"BANK" | "UPI">("BANK");

// //   const [holderName, setHolderName] = useState("");
// //   const [accountNumber, setAccountNumber] = useState("");
// //   const [confirm, setConfirm] = useState("");
// //   const [ifsc, setIfsc] = useState("");
// //   const [upiId, setUpiId] = useState("");

// //   const [busy, setBusy] = useState(false);
// //   const [error, setError] = useState("");
// //   const [ok, setOk] = useState("");

// //   useEffect(
// //     () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null)),
// //     []
// //   );

// //   useEffect(() => {
// //     if (!uid) return;

// //     return onSnapshot(doc(db, "captains", uid), (s) => {
// //       const d = s.data() ?? {};

// //       setMasked(String(d.payoutAccountMasked ?? ""));
// //       setHolder(String(d.payoutAccountHolder ?? ""));

// //       if (!d.payoutAccountMasked) {
// //         setEditing(true);
// //       }
// //     });
// //   }, [uid]);

// //   const save = async (e: React.FormEvent) => {
// //     e.preventDefault();

// //     setError("");
// //     setOk("");

// //     if (holderName.trim().length < 3) {
// //       setError("Enter the account holder's name");
// //       return;
// //     }

// //     if (type === "BANK" && accountNumber !== confirm) {
// //       setError("Account numbers do not match");
// //       return;
// //     }

// //     setBusy(true);

// //     try {
// //       const payload =
// //         type === "UPI"
// //           ? {
// //               type: "UPI",
// //               holderName: holderName.trim(),
// //               upiId: upiId.trim(),
// //             }
// //           : {
// //               type: "BANK",
// //               holderName: holderName.trim(),
// //               accountNumber,
// //               ifsc: ifsc.trim(),
// //             };

// //       if (!uid) throw new Error("Sign in first");

// //       const maskedVal =
// //         type === "UPI"
// //           ? upiId.trim()
// //           : `••••${accountNumber.slice(-4)}`;

// //       await setDoc(
// //         doc(db, "captains", uid),
// //         {
// //           bank: payload,
// //           payoutAccountMasked: maskedVal,
// //           payoutAccountHolder: holderName.trim(),
// //           ifscCode:
// //             type === "BANK" ? ifsc.trim().toUpperCase() : "",
// //         },
// //         { merge: true }
// //       );

// //       await setDoc(doc(db, "payoutAccounts", uid), {
// //         captainId: uid,
// //         ...payload,
// //         holderName: holderName.trim(),
// //         updatedAtMs: Date.now(),
// //       });

// //       setMasked(maskedVal);
// //       setHolder(holderName.trim());
// //       setAccountNumber("");
// //       setConfirm("");
// //       setEditing(false);

// //       setOk(
// //         "Saved. A payout started just after a change can be held for a day."
// //       );
// //     } catch (err) {
// //       setError(errText(err));
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="profile"
// //       title="Payout Account"
// //       subtitle="Where your weekly payouts are sent"
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}/profile`)}
// //     >
// //       <div className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip px-3 pb-16 pt-4 sm:space-y-6 sm:px-5 sm:pt-6 lg:px-8">

// //         {/* PAGE HEADER */}
// //         <section className="relative isolate overflow-hidden rounded-[24px] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-5 text-white shadow-[0_10px_28px_rgba(20,43,73,0.14)] sm:rounded-[28px] sm:p-7 lg:p-8">
// //           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-20 right-1/3 -z-10 h-48 w-48 rounded-full bg-white/[0.06] blur-3xl" />

// //           <div className="relative flex items-center gap-4">
// //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-16 sm:w-16">
// //               🏦
// //             </div>

// //             <div className="min-w-0">
// //               <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#FFB477] sm:text-xs">
// //                 JUONE CAPTAIN
// //               </p>

// //               <h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">
// //                 Payout Account
// //               </h2>

// //               <p className="mt-1 text-xs leading-relaxed text-[#D6DFEA] sm:text-sm">
// //                 Manage where you receive your earnings.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="relative mt-5 h-1 w-14 rounded-full bg-[#F47B20]" />
// //         </section>

// //         {/* PAYOUT INFORMATION */}
// //         <section className="flex items-start gap-3 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_3px_14px_rgba(20,43,73,0.04)] sm:p-5">
// //           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
// //             💡
// //           </div>

// //           <div className="min-w-0">
// //             <h3 className="text-sm font-extrabold text-[#142B49]">
// //               Weekly Payout Information
// //             </h3>

// //             <p className="mt-1 text-xs leading-relaxed text-[#77716B] sm:text-sm">
// //               Accounts pays this once a week, after dues are cleared.
// //               The full account number is not shown again.
// //             </p>
// //           </div>
// //         </section>

// //         {/* ERROR */}
// //         {error && (
// //           <div
// //             role="alert"
// //             className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-700"
// //           >
// //             <span className="shrink-0">⚠️</span>
// //             <span>{error}</span>
// //           </div>
// //         )}

// //         {/* SUCCESS */}
// //         {ok && (
// //           <div
// //             role="status"
// //             className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800"
// //           >
// //             <span className="shrink-0">✓</span>
// //             <span>{ok}</span>
// //           </div>
// //         )}

// //         {/* SAVED ACCOUNT VIEW */}
// //         {masked && !editing ? (
// //           <section className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.05)]">

// //             <div className="flex items-center justify-between gap-3 border-b border-[#EEE7E1] bg-[#FFFAF6] p-4 sm:p-5">
// //               <div>
// //                 <h3 className="text-base font-extrabold text-[#142B49]">
// //                   Account on File
// //                 </h3>

// //                 <p className="mt-1 text-xs text-[#888078]">
// //                   Your registered payout details
// //                 </p>
// //               </div>

// //               <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
// //                 ✓ Saved
// //               </span>
// //             </div>

// //             <div className="p-4 sm:p-6">

// //               {/* NAVY PAYOUT CARD */}
// //               <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-5 text-white shadow-[0_8px_22px_rgba(20,43,73,0.16)] sm:p-7">
// //                 <div className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-2xl" />
// //                 <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-28 w-28 rounded-full bg-white/[0.05] blur-2xl" />

// //                 <div className="relative">
// //                   <div className="flex items-center justify-between gap-3">
// //                     <span className="text-[10px] font-extrabold tracking-[0.17em] text-[#FFB477] sm:text-xs">
// //                       JUONE CAPTAIN PAYOUT
// //                     </span>

// //                     <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-xl">
// //                       🏦
// //                     </span>
// //                   </div>

// //                   <p className="mt-7 text-[10px] font-bold tracking-[0.15em] text-[#B9C6D6]">
// //                     ACCOUNT HOLDER
// //                   </p>

// //                   <p className="mt-1 break-words text-lg font-extrabold sm:text-xl">
// //                     {holder || "Account holder"}
// //                   </p>

// //                   <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/10 pt-4">
// //                     <div className="min-w-0">
// //                       <p className="text-[10px] font-bold tracking-[0.15em] text-[#B9C6D6]">
// //                         REGISTERED ACCOUNT
// //                       </p>

// //                       <p className="mt-2 break-all font-mono text-lg font-bold tracking-wider sm:text-xl">
// //                         {masked}
// //                       </p>
// //                     </div>

// //                     <span className="shrink-0 rounded-xl bg-[#F47B20] px-3 py-2 text-xs font-extrabold text-white">
// //                       SECURE
// //                     </span>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* SECURITY INFORMATION */}
// //               <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5">
// //                 <span className="shrink-0 text-lg">🔐</span>

// //                 <p className="text-xs leading-relaxed text-[#77716B]">
// //                   Your full bank account number is hidden for security.
// //                   Only the masked account information is displayed here.
// //                 </p>
// //               </div>

// //               {/* CHANGE ACCOUNT */}
// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   setEditing(true);
// //                   setOk("");
// //                   setError("");
// //                 }}
// //                 className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 active:scale-[0.99] sm:w-auto"
// //               >
// //                 <span>✏️</span>
// //                 Change Payout Account
// //               </button>
// //             </div>
// //           </section>
// //         ) : (
// //           /* ADD / EDIT FORM */
// //           <form
// //             onSubmit={save}
// //             className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:p-6 lg:p-7"
// //           >
// //             <div className="border-b border-[#EEE7E1] pb-4">
// //               <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
// //                 PAYMENT SETTINGS
// //               </p>

// //               <h3 className="mt-1 text-lg font-black text-[#142B49]">
// //                 {masked ? "Update Payout Details" : "Add Payout Account"}
// //               </h3>

// //               <p className="mt-1 text-xs leading-relaxed text-[#77716B] sm:text-sm">
// //                 Select how you want to receive your payouts.
// //               </p>
// //             </div>

// //             {/* PAYMENT TYPE */}
// //             <div>
// //               <label className={labelClass}>
// //                 Choose Payout Method
// //               </label>

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //                 {(["BANK", "UPI"] as const).map((t) => (
// //                   <button
// //                     key={t}
// //                     type="button"
// //                     onClick={() => setType(t)}
// //                     className={`flex min-h-16 items-center justify-between gap-3 rounded-xl border p-4 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F47B20]/20 ${
// //                       type === t
// //                         ? "border-[#F47B20] bg-[#FFF4EB] text-[#142B49] ring-1 ring-[#F47B20]"
// //                         : "border-[#E9E2DC] bg-white text-[#475569] hover:border-[#F5C49F] hover:bg-[#FFFAF6]"
// //                     }`}
// //                   >
// //                     <span className="flex items-center gap-3">
// //                       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
// //                         {t === "BANK" ? "🏦" : "📱"}
// //                       </span>

// //                       {t === "BANK" ? "Bank Account" : "UPI ID"}
// //                     </span>

// //                     {type === t && (
// //                       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F47B20] text-xs text-white">
// //                         ✓
// //                       </span>
// //                     )}
// //                   </button>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* ACCOUNT HOLDER */}
// //             <div>
// //               <label className={labelClass}>
// //                 Account Holder Name
// //               </label>

// //               <input
// //                 className={inputClass}
// //                 placeholder="Enter account holder name"
// //                 value={holderName}
// //                 onChange={(e) => setHolderName(e.target.value)}
// //               />
// //             </div>

// //             {/* UPI FORM */}
// //             {type === "UPI" ? (
// //               <div>
// //                 <label className={labelClass}>UPI ID</label>

// //                 <input
// //                   className={inputClass}
// //                   placeholder="name@upi"
// //                   value={upiId}
// //                   onChange={(e) => setUpiId(e.target.value)}
// //                 />

// //                 <p className="mt-2 text-xs text-[#888078]">
// //                   Enter your registered UPI ID.
// //                 </p>
// //               </div>
// //             ) : (
// //               <>
// //                 {/* ACCOUNT NUMBER */}
// //                 <div>
// //                   <label className={labelClass}>
// //                     Bank Account Number
// //                   </label>

// //                   <input
// //                     className={inputClass + " font-mono"}
// //                     placeholder="Enter account number"
// //                     inputMode="numeric"
// //                     value={accountNumber}
// //                     onChange={(e) =>
// //                       setAccountNumber(
// //                         e.target.value.replace(/\s/g, "")
// //                       )
// //                     }
// //                   />
// //                 </div>

// //                 {/* CONFIRM ACCOUNT NUMBER */}
// //                 <div>
// //                   <label className={labelClass}>
// //                     Confirm Account Number
// //                   </label>

// //                   <input
// //                     className={inputClass + " font-mono"}
// //                     placeholder="Re-enter account number"
// //                     inputMode="numeric"
// //                     value={confirm}
// //                     onChange={(e) =>
// //                       setConfirm(e.target.value.replace(/\s/g, ""))
// //                     }
// //                   />
// //                 </div>

// //                 {/* IFSC */}
// //                 <div>
// //                   <label className={labelClass}>IFSC Code</label>

// //                   <input
// //                     className={inputClass + " font-mono uppercase"}
// //                     placeholder="e.g. SBIN0001234"
// //                     value={ifsc}
// //                     onChange={(e) =>
// //                       setIfsc(e.target.value.toUpperCase())
// //                     }
// //                   />
// //                 </div>
// //               </>
// //             )}

// //             {/* SECURITY NOTE */}
// //             <div className="flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-4">
// //               <span className="shrink-0 text-lg">🔒</span>

// //               <p className="text-xs leading-relaxed text-[#77716B]">
// //                 Your payout details are saved securely in your account.
// //                 Your full bank account number will not be displayed again.
// //               </p>
// //             </div>

// //             {/* ACTION BUTTONS */}
// //             <div className="flex flex-col gap-3 border-t border-[#EEE7E1] pt-5 sm:flex-row sm:justify-end">
// //               {masked && (
// //                 <button
// //                   type="button"
// //                   disabled={busy}
// //                   className="min-h-12 rounded-xl border border-[#E9E2DC] bg-white px-7 py-3.5 text-sm font-bold text-[#475569] transition hover:border-[#CBD5E1] hover:bg-[#FFFAF6] disabled:opacity-50"
// //                   onClick={() => {
// //                     setEditing(false);
// //                     setError("");
// //                     setOk("");
// //                   }}
// //                 >
// //                   Cancel
// //                 </button>
// //               )}

// //               <button
// //                 type="submit"
// //                 disabled={busy}
// //                 className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-52"
// //               >
// //                 {busy ? (
// //                   <>
// //                     <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
// //                     Saving...
// //                   </>
// //                 ) : (
// //                   "Save Payout Account"
// //                 )}
// //               </button>
// //             </div>
// //           </form>
// //         )}
// //       </div>
// //     </CaptainShell>
// //   );
// // }







// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, onSnapshot, setDoc } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import type { CaptainService } from "@/components/common/BottomNav";

// function errText(e: unknown): string {
//   const m = (e as { message?: string })?.message ?? "Could not save";
//   const i = m.indexOf(":");
//   return m.startsWith("Firebase") && i > 0 ? m.slice(i + 1).trim() : m;
// }

// const inputClass =
//   "min-h-11 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-3.5 py-3 text-sm text-[#142B49] outline-none transition-all duration-200 placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15";

// const labelClass =
//   "mb-2 block text-xs font-extrabold uppercase tracking-wide text-[#475569]";

// export function BankDetailsView({
//   service,
// }: {
//   service: CaptainService;
// }) {
//   const router = useRouter();

//   const [uid, setUid] = useState<string | null>(null);
//   const [masked, setMasked] = useState("");
//   const [holder, setHolder] = useState("");
//   const [editing, setEditing] = useState(false);
//   const [type, setType] = useState<"BANK" | "UPI">("BANK");

//   const [holderName, setHolderName] = useState("");
//   const [accountNumber, setAccountNumber] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [ifsc, setIfsc] = useState("");
//   const [upiId, setUpiId] = useState("");

//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");
//   const [ok, setOk] = useState("");

//   useEffect(
//     () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null)),
//     []
//   );

//   useEffect(() => {
//     if (!uid) return;

//     return onSnapshot(doc(db, "captains", uid), (s) => {
//       const d = s.data() ?? {};

//       setMasked(String(d.payoutAccountMasked ?? ""));
//       setHolder(String(d.payoutAccountHolder ?? ""));

//       if (!d.payoutAccountMasked) {
//         setEditing(true);
//       }
//     });
//   }, [uid]);

//   const save = async (e: React.FormEvent) => {
//     e.preventDefault();

//     setError("");
//     setOk("");

//     if (holderName.trim().length < 3) {
//       setError("Enter the account holder's name");
//       return;
//     }

//     if (type === "BANK" && accountNumber !== confirm) {
//       setError("Account numbers do not match");
//       return;
//     }

//     setBusy(true);

//     try {
//       const payload =
//         type === "UPI"
//           ? {
//               type: "UPI",
//               holderName: holderName.trim(),
//               upiId: upiId.trim(),
//             }
//           : {
//               type: "BANK",
//               holderName: holderName.trim(),
//               accountNumber,
//               ifsc: ifsc.trim(),
//             };

//       if (!uid) throw new Error("Sign in first");

//       const maskedVal =
//         type === "UPI"
//           ? upiId.trim()
//           : `••••${accountNumber.slice(-4)}`;

//       await setDoc(
//         doc(db, "captains", uid),
//         {
//           bank: payload,
//           payoutAccountMasked: maskedVal,
//           payoutAccountHolder: holderName.trim(),
//           ifscCode:
//             type === "BANK" ? ifsc.trim().toUpperCase() : "",
//         },
//         { merge: true }
//       );

//       await setDoc(doc(db, "payoutAccounts", uid), {
//         captainId: uid,
//         ...payload,
//         holderName: holderName.trim(),
//         updatedAtMs: Date.now(),
//       });

//       setMasked(maskedVal);
//       setHolder(holderName.trim());
//       setAccountNumber("");
//       setConfirm("");
//       setEditing(false);

//       setOk(
//         "Saved. A payout started just after a change can be held for a day."
//       );
//     } catch (err) {
//       setError(errText(err));
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="profile"
//       title="Payout Account"
//       subtitle="Where your weekly payouts are sent"
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}/profile`)}
//     >
//       <div className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip px-3 pb-16 pt-3 sm:space-y-5 sm:px-5 sm:pt-4 lg:px-7">

//         {/* COMPACT PAGE HEADER */}
//         <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-3.5 text-white shadow-[0_6px_18px_rgba(20,43,73,0.12)] sm:rounded-[22px] sm:p-5 lg:p-5">
//           <div className="pointer-events-none absolute -right-12 -top-14 -z-10 h-44 w-44 rounded-full bg-[#F47B20]/15 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-14 right-1/3 -z-10 h-36 w-36 rounded-full bg-white/[0.05] blur-3xl" />

//           <div className="relative flex items-center gap-3">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl sm:h-12 sm:w-12 sm:text-[26px]">
//               🏦
//             </div>

//             <div className="min-w-0">
//               <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#FFB477] sm:text-[10px]">
//                 JUONE CAPTAIN
//               </p>

//               <h2 className="mt-0.5 text-lg font-black tracking-tight sm:text-xl">
//                 Payout Account
//               </h2>

//               <p className="mt-1 text-[11px] leading-relaxed text-[#D6DFEA] sm:text-xs">
//                 Manage where you receive your earnings.
//               </p>
//             </div>
//           </div>

//           <div className="relative mt-3 h-1 w-11 rounded-full bg-[#F47B20] sm:mt-3.5" />
//         </section>

//         {/* PAYOUT INFORMATION */}
//         <section className="flex items-start gap-2.5 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-[0_3px_12px_rgba(20,43,73,0.04)] sm:gap-3 sm:rounded-2xl sm:p-4">
//           <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E4] text-lg">
//             💡
//           </div>

//           <div className="min-w-0">
//             <h3 className="text-[13px] font-extrabold text-[#142B49] sm:text-sm">
//               Weekly Payout Information
//             </h3>

//             <p className="mt-1 text-[11px] leading-relaxed text-[#77716B] sm:text-xs">
//               Accounts pays this once a week, after dues are cleared.
//               The full account number is not shown again.
//             </p>
//           </div>
//         </section>

//         {/* ERROR */}
//         {error && (
//           <div
//             role="alert"
//             className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-700"
//           >
//             <span className="shrink-0">⚠️</span>
//             <span>{error}</span>
//           </div>
//         )}

//         {/* SUCCESS */}
//         {ok && (
//           <div
//             role="status"
//             className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800"
//           >
//             <span className="shrink-0">✓</span>
//             <span>{ok}</span>
//           </div>
//         )}

//         {/* SAVED ACCOUNT VIEW */}
//         {masked && !editing ? (
//           <section className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.05)]">
//             <div className="flex items-center justify-between gap-3 border-b border-[#EEE7E1] bg-[#FFFAF6] p-4 sm:p-5">
//               <div>
//                 <h3 className="text-base font-extrabold text-[#142B49]">
//                   Account on File
//                 </h3>

//                 <p className="mt-1 text-xs text-[#888078]">
//                   Your registered payout details
//                 </p>
//               </div>

//               <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
//                 ✓ Saved
//               </span>
//             </div>

//             <div className="p-4 sm:p-6">
//               {/* NAVY PAYOUT CARD */}
//               <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-5 text-white shadow-[0_8px_22px_rgba(20,43,73,0.16)] sm:p-7">
//                 <div className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-2xl" />
//                 <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-28 w-28 rounded-full bg-white/[0.05] blur-2xl" />

//                 <div className="relative">
//                   <div className="flex items-center justify-between gap-3">
//                     <span className="text-[10px] font-extrabold tracking-[0.17em] text-[#FFB477] sm:text-xs">
//                       JUONE CAPTAIN PAYOUT
//                     </span>

//                     <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-xl">
//                       🏦
//                     </span>
//                   </div>

//                   <p className="mt-7 text-[10px] font-bold tracking-[0.15em] text-[#B9C6D6]">
//                     ACCOUNT HOLDER
//                   </p>

//                   <p className="mt-1 break-words text-lg font-extrabold sm:text-xl">
//                     {holder || "Account holder"}
//                   </p>

//                   <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/10 pt-4">
//                     <div className="min-w-0">
//                       <p className="text-[10px] font-bold tracking-[0.15em] text-[#B9C6D6]">
//                         REGISTERED ACCOUNT
//                       </p>

//                       <p className="mt-2 break-all font-mono text-lg font-bold tracking-wider sm:text-xl">
//                         {masked}
//                       </p>
//                     </div>

//                     <span className="shrink-0 rounded-xl bg-[#F47B20] px-3 py-2 text-xs font-extrabold text-white">
//                       SECURE
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* SECURITY INFORMATION */}
//               <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5">
//                 <span className="shrink-0 text-lg">🔐</span>

//                 <p className="text-xs leading-relaxed text-[#77716B]">
//                   Your full bank account number is hidden for security.
//                   Only the masked account information is displayed here.
//                 </p>
//               </div>

//               {/* CHANGE ACCOUNT */}
//               <button
//                 type="button"
//                 onClick={() => {
//                   setEditing(true);
//                   setOk("");
//                   setError("");
//                 }}
//                 className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 active:scale-[0.99] sm:w-auto"
//               >
//                 <span>✏️</span>
//                 Change Payout Account
//               </button>
//             </div>
//           </section>
//         ) : (
//           /* ADD / EDIT FORM */
//           <form
//             onSubmit={save}
//             className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:p-6 lg:p-7"
//           >
//             <div className="border-b border-[#EEE7E1] pb-4">
//               <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
//                 PAYMENT SETTINGS
//               </p>

//               <h3 className="mt-1 text-lg font-black text-[#142B49]">
//                 {masked ? "Update Payout Details" : "Add Payout Account"}
//               </h3>

//               <p className="mt-1 text-[11px] leading-relaxed text-[#77716B] sm:text-xs">
//                 Select how you want to receive your payouts.
//               </p>
//             </div>

//             {/* PAYMENT TYPE */}
//             <div>
//               <label className={labelClass}>
//                 Choose Payout Method
//               </label>

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 {(["BANK", "UPI"] as const).map((t) => (
//                   <button
//                     key={t}
//                     type="button"
//                     onClick={() => setType(t)}
//                     className={`flex min-h-16 items-center justify-between gap-3 rounded-xl border p-4 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F47B20]/20 ${
//                       type === t
//                         ? "border-[#F47B20] bg-[#FFF4EB] text-[#142B49] ring-1 ring-[#F47B20]"
//                         : "border-[#E9E2DC] bg-white text-[#475569] hover:border-[#F5C49F] hover:bg-[#FFFAF6]"
//                     }`}
//                   >
//                     <span className="flex items-center gap-3">
//                       <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//                         {t === "BANK" ? "🏦" : "📱"}
//                       </span>

//                       {t === "BANK" ? "Bank Account" : "UPI ID"}
//                     </span>

//                     {type === t && (
//                       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F47B20] text-xs text-white">
//                         ✓
//                       </span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* ACCOUNT HOLDER */}
//             <div>
//               <label className={labelClass}>
//                 Account Holder Name
//               </label>

//               <input
//                 className={inputClass}
//                 placeholder="Enter account holder name"
//                 value={holderName}
//                 onChange={(e) => setHolderName(e.target.value)}
//               />
//             </div>

//             {/* UPI FORM */}
//             {type === "UPI" ? (
//               <div>
//                 <label className={labelClass}>UPI ID</label>

//                 <input
//                   className={inputClass}
//                   placeholder="name@upi"
//                   value={upiId}
//                   onChange={(e) => setUpiId(e.target.value)}
//                 />

//                 <p className="mt-2 text-xs text-[#888078]">
//                   Enter your registered UPI ID.
//                 </p>
//               </div>
//             ) : (
//               <>
//                 {/* ACCOUNT NUMBER */}
//                 <div>
//                   <label className={labelClass}>
//                     Bank Account Number
//                   </label>

//                   <input
//                     className={inputClass + " font-mono"}
//                     placeholder="Enter account number"
//                     inputMode="numeric"
//                     value={accountNumber}
//                     onChange={(e) =>
//                       setAccountNumber(
//                         e.target.value.replace(/\s/g, "")
//                       )
//                     }
//                   />
//                 </div>

//                 {/* CONFIRM ACCOUNT NUMBER */}
//                 <div>
//                   <label className={labelClass}>
//                     Confirm Account Number
//                   </label>

//                   <input
//                     className={inputClass + " font-mono"}
//                     placeholder="Re-enter account number"
//                     inputMode="numeric"
//                     value={confirm}
//                     onChange={(e) =>
//                       setConfirm(e.target.value.replace(/\s/g, ""))
//                     }
//                   />
//                 </div>

//                 {/* IFSC */}
//                 <div>
//                   <label className={labelClass}>IFSC Code</label>

//                   <input
//                     className={inputClass + " font-mono uppercase"}
//                     placeholder="e.g. SBIN0001234"
//                     value={ifsc}
//                     onChange={(e) =>
//                       setIfsc(e.target.value.toUpperCase())
//                     }
//                   />
//                 </div>
//               </>
//             )}

//             {/* SECURITY NOTE */}
//             <div className="flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-4">
//               <span className="shrink-0 text-lg">🔒</span>

//               <p className="text-xs leading-relaxed text-[#77716B]">
//                 Your payout details are saved securely in your account.
//                 Your full bank account number will not be displayed again.
//               </p>
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="flex flex-col gap-3 border-t border-[#EEE7E1] pt-5 sm:flex-row sm:justify-end">
//               {masked && (
//                 <button
//                   type="button"
//                   disabled={busy}
//                   className="min-h-12 rounded-xl border border-[#E9E2DC] bg-white px-7 py-3.5 text-sm font-bold text-[#475569] transition hover:border-[#CBD5E1] hover:bg-[#FFFAF6] disabled:opacity-50"
//                   onClick={() => {
//                     setEditing(false);
//                     setError("");
//                     setOk("");
//                   }}
//                 >
//                   Cancel
//                 </button>
//               )}

//               <button
//                 type="submit"
//                 disabled={busy}
//                 className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-52"
//               >
//                 {busy ? (
//                   <>
//                     <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
//                     Saving...
//                   </>
//                 ) : (
//                   "Save Payout Account"
//                 )}
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </CaptainShell>
//   );
// }

















"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { CaptainShell } from "@/components/captain/CaptainShell";
import type { CaptainService } from "@/components/common/BottomNav";
import { useLanguage } from "@/i18n/LanguageContext";

function errText(e: unknown): string {
  const m = (e as { message?: string })?.message ?? "Could not save";
  const i = m.indexOf(":");
  return m.startsWith("Firebase") && i > 0 ? m.slice(i + 1).trim() : m;
}

const inputClass =
  "min-h-11 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-3.5 py-3 text-sm text-[#142B49] outline-none transition-all duration-200 placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15";

const labelClass =
  "mb-2 block text-xs font-extrabold uppercase tracking-wide text-[#475569]";

export function BankDetailsView({
  service,
}: {
  service: CaptainService;
}) {
  const router = useRouter();
  const { t } = useLanguage();

  const [uid, setUid] = useState<string | null>(null);
  const [masked, setMasked] = useState("");
  const [holder, setHolder] = useState("");
  const [editing, setEditing] = useState(false);
  const [type, setType] = useState<"BANK" | "UPI">("BANK");

  const [holderName, setHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [confirm, setConfirm] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [upiId, setUpiId] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  useEffect(
    () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null)),
    []
  );

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(doc(db, "captains", uid), (s) => {
      const d = s.data() ?? {};

      setMasked(String(d.payoutAccountMasked ?? ""));
      setHolder(String(d.payoutAccountHolder ?? ""));

      if (!d.payoutAccountMasked) {
        setEditing(true);
      }
    });
  }, [uid]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setOk("");

    if (holderName.trim().length < 3) {
      setError(t("bankEnterHolderName"));
      return;
    }

    if (type === "BANK" && accountNumber !== confirm) {
      setError(t("bankAccountNumbersDoNotMatch"));
      return;
    }

    setBusy(true);

    try {
      const payload =
        type === "UPI"
          ? {
              type: "UPI",
              holderName: holderName.trim(),
              upiId: upiId.trim(),
            }
          : {
              type: "BANK",
              holderName: holderName.trim(),
              accountNumber,
              ifsc: ifsc.trim(),
            };

      if (!uid) throw new Error(t("bankSignInFirst"));

      const maskedVal =
        type === "UPI"
          ? upiId.trim()
          : `••••${accountNumber.slice(-4)}`;

      await setDoc(
        doc(db, "captains", uid),
        {
          bank: payload,
          payoutAccountMasked: maskedVal,
          payoutAccountHolder: holderName.trim(),
          ifscCode:
            type === "BANK" ? ifsc.trim().toUpperCase() : "",
        },
        { merge: true }
      );

      await setDoc(doc(db, "payoutAccounts", uid), {
        captainId: uid,
        ...payload,
        holderName: holderName.trim(),
        updatedAtMs: Date.now(),
      });

      setMasked(maskedVal);
      setHolder(holderName.trim());
      setAccountNumber("");
      setConfirm("");
      setEditing(false);

      setOk(t("bankSavedSuccess"));
    } catch (err) {
      setError(errText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <CaptainShell
      service={service}
      activeNav="profile"
      title={t("bankPayoutAccount")}
      subtitle={t("bankWeeklyPayoutDescription")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}/profile`)}
    >
      <div className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip px-3 pb-16 pt-3 sm:space-y-5 sm:px-5 sm:pt-4 lg:px-7">

        {/* COMPACT PAGE HEADER */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-3.5 text-white shadow-[0_6px_18px_rgba(20,43,73,0.12)] sm:rounded-[22px] sm:p-5 lg:p-5">
          <div className="pointer-events-none absolute -right-12 -top-14 -z-10 h-44 w-44 rounded-full bg-[#F47B20]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-14 right-1/3 -z-10 h-36 w-36 rounded-full bg-white/[0.05] blur-3xl" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl sm:h-12 sm:w-12 sm:text-[26px]">
              🏦
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#FFB477] sm:text-[10px]">
                JUONE CAPTAIN
              </p>

              <h2 className="mt-0.5 text-lg font-black tracking-tight sm:text-xl">
                {t("bankPayoutAccount")}
              </h2>

              <p className="mt-1 text-[11px] leading-relaxed text-[#D6DFEA] sm:text-xs">
                {t("bankManageEarnings")}
              </p>
            </div>
          </div>

          <div className="relative mt-3 h-1 w-11 rounded-full bg-[#F47B20] sm:mt-3.5" />
        </section>

        {/* PAYOUT INFORMATION */}
        <section className="flex items-start gap-2.5 rounded-xl border border-[#E9E2DC] bg-white p-3 shadow-[0_3px_12px_rgba(20,43,73,0.04)] sm:gap-3 sm:rounded-2xl sm:p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E4] text-lg">
            💡
          </div>

          <div className="min-w-0">
            <h3 className="text-[13px] font-extrabold text-[#142B49] sm:text-sm">
              {t("bankWeeklyPayoutInformation")}
            </h3>

            <p className="mt-1 text-[11px] leading-relaxed text-[#77716B] sm:text-xs">
              {t("bankWeeklyPayoutDetails")}
            </p>
          </div>
        </section>

        {/* ERROR */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-700"
          >
            <span className="shrink-0">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* SUCCESS */}
        {ok && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800"
          >
            <span className="shrink-0">✓</span>
            <span>{ok}</span>
          </div>
        )}

        {/* SAVED ACCOUNT VIEW */}
        {masked && !editing ? (
          <section className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.05)]">
            <div className="flex items-center justify-between gap-3 border-b border-[#EEE7E1] bg-[#FFFAF6] p-4 sm:p-5">
              <div>
                <h3 className="text-base font-extrabold text-[#142B49]">
                  {t("bankAccountOnFile")}
                </h3>

                <p className="mt-1 text-xs text-[#888078]">
                  {t("bankRegisteredPayoutDetails")}
                </p>
              </div>

              <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                ✓ {t("bankSaved")}
              </span>
            </div>

            <div className="p-4 sm:p-6">
              {/* NAVY PAYOUT CARD */}
              <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-5 text-white shadow-[0_8px_22px_rgba(20,43,73,0.16)] sm:p-7">
                <div className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-40 rounded-full bg-[#F47B20]/20 blur-2xl" />
                <div className="pointer-events-none absolute bottom-0 right-1/3 -z-10 h-28 w-28 rounded-full bg-white/[0.05] blur-2xl" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-extrabold tracking-[0.17em] text-[#FFB477] sm:text-xs">
                      JUONE CAPTAIN {t("bankPayout")}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-xl">
                      🏦
                    </span>
                  </div>

                  <p className="mt-7 text-[10px] font-bold tracking-[0.15em] text-[#B9C6D6]">
                    {t("bankAccountHolder")}
                  </p>

                  <p className="mt-1 break-words text-lg font-extrabold sm:text-xl">
                    {holder || t("bankAccountHolder")}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-[0.15em] text-[#B9C6D6]">
                        {t("bankRegisteredAccount")}
                      </p>

                      <p className="mt-2 break-all font-mono text-lg font-bold tracking-wider sm:text-xl">
                        {masked}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-xl bg-[#F47B20] px-3 py-2 text-xs font-extrabold text-white">
                      {t("bankSecure")}
                    </span>
                  </div>
                </div>
              </div>

              {/* SECURITY INFORMATION */}
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5">
                <span className="shrink-0 text-lg">🔐</span>

                <p className="text-xs leading-relaxed text-[#77716B]">
                  {t("bankMaskedAccountSecurity")}
                </p>
              </div>

              {/* CHANGE ACCOUNT */}
              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setOk("");
                  setError("");
                }}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 active:scale-[0.99] sm:w-auto"
              >
                <span>✏️</span>
                {t("bankChangePayoutAccount")}
              </button>
            </div>
          </section>
        ) : (
          /* ADD / EDIT FORM */
          <form
            onSubmit={save}
            className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:p-6 lg:p-7"
          >
            <div className="border-b border-[#EEE7E1] pb-4">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                {t("bankPaymentSettings")}
              </p>

              <h3 className="mt-1 text-lg font-black text-[#142B49]">
                {masked
                  ? t("bankUpdatePayoutDetails")
                  : t("bankAddPayoutAccount")}
              </h3>

              <p className="mt-1 text-[11px] leading-relaxed text-[#77716B] sm:text-xs">
                {t("bankSelectPayoutMethodDescription")}
              </p>
            </div>

            {/* PAYMENT TYPE */}
            <div>
              <label className={labelClass}>
                {t("bankChoosePayoutMethod")}
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(["BANK", "UPI"] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setType(method)}
                    className={`flex min-h-16 items-center justify-between gap-3 rounded-xl border p-4 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F47B20]/20 ${
                      type === method
                        ? "border-[#F47B20] bg-[#FFF4EB] text-[#142B49] ring-1 ring-[#F47B20]"
                        : "border-[#E9E2DC] bg-white text-[#475569] hover:border-[#F5C49F] hover:bg-[#FFFAF6]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
                        {method === "BANK" ? "🏦" : "📱"}
                      </span>

                      {method === "BANK"
                        ? t("bankAccount")
                        : t("bankUpiId")}
                    </span>

                    {type === method && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F47B20] text-xs text-white">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* ACCOUNT HOLDER */}
            <div>
              <label className={labelClass}>
                {t("bankAccountHolderName")}
              </label>

              <input
                className={inputClass}
                placeholder={t("bankEnterAccountHolderName")}
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
              />
            </div>

            {/* UPI FORM */}
            {type === "UPI" ? (
              <div>
                <label className={labelClass}>{t("bankUpiId")}</label>

                <input
                  className={inputClass}
                  placeholder="name@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />

                <p className="mt-2 text-xs text-[#888078]">
                  {t("bankEnterRegisteredUpiId")}
                </p>
              </div>
            ) : (
              <>
                {/* ACCOUNT NUMBER */}
                <div>
                  <label className={labelClass}>
                    {t("bankAccountNumber")}
                  </label>

                  <input
                    className={inputClass + " font-mono"}
                    placeholder={t("bankEnterAccountNumber")}
                    inputMode="numeric"
                    value={accountNumber}
                    onChange={(e) =>
                      setAccountNumber(
                        e.target.value.replace(/\s/g, "")
                      )
                    }
                  />
                </div>

                {/* CONFIRM ACCOUNT NUMBER */}
                <div>
                  <label className={labelClass}>
                    {t("bankConfirmAccountNumber")}
                  </label>

                  <input
                    className={inputClass + " font-mono"}
                    placeholder={t("bankReenterAccountNumber")}
                    inputMode="numeric"
                    value={confirm}
                    onChange={(e) =>
                      setConfirm(e.target.value.replace(/\s/g, ""))
                    }
                  />
                </div>

                {/* IFSC */}
                <div>
                  <label className={labelClass}>{t("bankIfscCode")}</label>

                  <input
                    className={inputClass + " font-mono uppercase"}
                    placeholder="e.g. SBIN0001234"
                    value={ifsc}
                    onChange={(e) =>
                      setIfsc(e.target.value.toUpperCase())
                    }
                  />
                </div>
              </>
            )}

            {/* SECURITY NOTE */}
            <div className="flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-4">
              <span className="shrink-0 text-lg">🔒</span>

              <p className="text-xs leading-relaxed text-[#77716B]">
                {t("bankPayoutDetailsSecurity")}
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-3 border-t border-[#EEE7E1] pt-5 sm:flex-row sm:justify-end">
              {masked && (
                <button
                  type="button"
                  disabled={busy}
                  className="min-h-12 rounded-xl border border-[#E9E2DC] bg-white px-7 py-3.5 text-sm font-bold text-[#475569] transition hover:border-[#CBD5E1] hover:bg-[#FFFAF6] disabled:opacity-50"
                  onClick={() => {
                    setEditing(false);
                    setError("");
                    setOk("");
                  }}
                >
                  {t("cancel")}
                </button>
              )}

              <button
                type="submit"
                disabled={busy}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-52"
              >
                {busy ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {t("bankSaving")}
                  </>
                ) : (
                  t("bankSavePayoutAccount")
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </CaptainShell>
  );
}