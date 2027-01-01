// // // "use client";

// // // import { useRouter } from "next/navigation";
// // // import { signOut } from "firebase/auth";
// // // import { auth } from "@/lib/firebase";

// // // export default function WaitingApprovalPage() {
// // //   const router = useRouter();

// // //   const handleLogout = async () => {
// // //     await signOut(auth);
// // //     router.replace("/login");
// // //   };

// // //   return (
// // //     <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center bg-slate-50 p-6 text-center">
// // //       <div className="mb-6 flex flex-col items-center">
// // //         <img
// // //           src="/logo.png"
// // //           alt="JUOne Captain"
// // //           className="h-20 w-20 rounded-2xl object-cover shadow-lg ring-1 ring-black/5 mb-4"
// // //         />
// // //         <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 shadow-xs">
// // //           <span className="text-2xl">⏳</span>
// // //         </div>
// // //       </div>

// // //       <h1 className="text-2xl font-bold">Account Under Review</h1>
// // //       <p className="mt-3 max-w-sm text-gray-600">
// // //         Your registration has been submitted. Our team (ERP) is verifying your
// // //         documents. You will be notified once your account is activated.
// // //       </p>

// // //       <div className="mt-10 w-full space-y-3">
// // //         <button
// // //           onClick={handleLogout}
// // //           className="w-full rounded-xl border border-gray-300 py-3.5 font-medium"
// // //         >
// // //           Logout / Go to Login
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }



















// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { doc, onSnapshot } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import { useCaptainUid } from "@/hooks/useActiveTrip";

// // const STEPS = ["SUBMITTED", "PENDING", "ACTIVE"] as const;

// // export default function WaitingApprovalPage() {
// //   const router = useRouter();
// //   const uid = useCaptainUid();
// //   const [status, setStatus] = useState<string | null>(null);

// //   useEffect(
// //     () =>
// //       uid
// //         ? onSnapshot(doc(db, "captains", uid), (s) =>
// //             setStatus(s.data()?.verificationStatus ?? "DRAFT")
// //           )
// //         : undefined,
// //     [uid]
// //   );

// //   useEffect(() => {
// //     if (status === "ACTIVE") router.replace("/gate");
// //     else if (status === "REJECTED") router.replace("/verification");
// //     else if (status === "DRAFT") router.replace("/onboarding/module");
// //   }, [status, router]);

// //   const at = STEPS.indexOf(status as (typeof STEPS)[number]);

// //   const stepDetails = [
// //     {
// //       title: "Documents Submitted",
// //       description: "Your registration documents have been submitted.",
// //       icon: "📄",
// //     },
// //     {
// //       title: "Under Review",
// //       description: "Our ERP team is checking your registration details.",
// //       icon: "🔍",
// //     },
// //     {
// //       title: "Application Approved",
// //       description: "Your Captain account is ready to get started.",
// //       icon: "🎉",
// //     },
// //   ];

// //   if (
// //     !uid ||
// //     status === null ||
// //     status === "ACTIVE" ||
// //     status === "REJECTED" ||
// //     status === "DRAFT"
// //   ) {
// //     return (
// //       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4">
// //         <div className="flex flex-col items-center rounded-3xl border border-[#F0E5DC] bg-white px-10 py-9 shadow-sm">
// //           <div className="h-11 w-11 animate-spin rounded-full border-[4px] border-[#F0E5DC] border-t-[#F47B20]" />
// //           <p className="mt-4 text-sm font-semibold text-[#77716B]">
// //             Checking your application...
// //           </p>
// //         </div>
// //       </main>
// //     );
// //   }

// //   return (
// //     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">

// //       {/* NAVY BLUE HERO */}
// //       <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-7 text-white shadow-lg sm:px-6 sm:py-9 lg:px-8 lg:py-10">
// //         <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //         <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

// //         <div className="relative w-full">

// //           {/* BRAND */}
// //           <div className="flex items-center justify-between gap-4">
// //             <div className="flex items-center gap-3">
// //               <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-lg sm:h-16 sm:w-16">
// //                 <img
// //                   src="/logo_wordmark_.png"
// //                   alt="JUOne"
// //                   className="max-h-full max-w-full object-contain"
// //                 />
// //               </div>

// //               <div>
// //                 <p className="text-sm font-black tracking-wide text-white sm:text-base">
// //                   JUONE CAPTAIN
// //                 </p>
// //                 <p className="mt-1 text-xs text-blue-100/75 sm:text-sm">
// //                   Captain Partner Portal
// //                 </p>
// //               </div>
// //             </div>

// //             <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white sm:inline-flex">
// //               <span className="h-2 w-2 animate-pulse rounded-full bg-[#F47B20]" />
// //               APPLICATION IN REVIEW
// //             </span>
// //           </div>

// //           {/* HERO CONTENT */}
// //           <div className="mt-9 flex flex-col justify-between gap-6 lg:mt-11 lg:flex-row lg:items-center">
// //             <div className="max-w-3xl">
// //               <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.17em] text-orange-100 sm:text-xs">
// //                 <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
// //                 PARTNER REGISTRATION
// //               </span>

// //               <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
// //                 Application{" "}
// //                 <span className="text-[#FF8A32]">Status</span>
// //               </h1>

// //               <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
// //                 Thank you for completing your Captain registration.
// //                 Our team is reviewing your details and documents.
// //               </p>

// //               <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
// //             </div>

// //             <div className="flex shrink-0 items-center gap-4 self-start rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm lg:self-center lg:p-5">
// //               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg sm:h-20 sm:w-20 sm:text-4xl">
// //                 ⏳
// //               </div>

// //               <div>
// //                 <p className="font-extrabold text-white">
// //                   Verification in progress
// //                 </p>
// //                 <p className="mt-1 text-xs text-blue-100/75">
// //                   Your application is being processed.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
// //       </header>

// //       {/* MAIN CONTENT */}
// //       <div className="w-full space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">

// //         {/* CURRENT STATUS */}
// //         <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
// //           <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
// //             <div className="flex min-w-0 items-center gap-4">
// //               <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E3] text-3xl">
// //                 {status === "SUBMITTED" ? "📄" : "🔍"}
// //               </div>

// //               <div className="min-w-0">
// //                 <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
// //                   CURRENT STATUS
// //                 </p>

// //                 <h2 className="mt-2 text-xl font-black text-[#142B49] sm:text-2xl">
// //                   {status === "SUBMITTED"
// //                     ? "Documents Submitted"
// //                     : "Your Application Is Under Review"}
// //                 </h2>

// //                 <p className="mt-2 text-sm leading-6 text-[#888078]">
// //                   {status === "SUBMITTED"
// //                     ? "Your registration documents have been received successfully."
// //                     : "Our ERP team is checking your registration details."}
// //                 </p>
// //               </div>
// //             </div>

// //             <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-extrabold text-orange-700">
// //               <span className="h-2 w-2 animate-pulse rounded-full bg-[#F47B20]" />
// //               {status === "SUBMITTED" ? "SUBMITTED" : "UNDER REVIEW"}
// //             </span>
// //           </div>
// //         </section>

// //         {/* VERIFICATION PROGRESS */}
// //         <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

// //           {/* SECTION HEADER */}
// //           <div className="flex flex-col justify-between gap-3 border-b border-[#F0E5DC] p-5 sm:flex-row sm:items-center sm:p-6 lg:p-7">
// //             <div>
// //               <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
// //                 APPLICATION TRACKER
// //               </p>

// //               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
// //                 Verification Progress
// //               </h2>

// //               <p className="mt-1 text-sm text-[#888078]">
// //                 Follow each stage of your Captain registration.
// //               </p>
// //             </div>

// //             <span className="w-fit rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
// //               Step {at + 1} of 3
// //             </span>
// //           </div>

// //           {/* PROGRESS BAR */}
// //           <div className="px-5 pt-6 sm:px-7">
// //             <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3EEE9]">
// //               <div
// //                 className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
// //                 style={{
// //                   width: `${((at + 1) / STEPS.length) * 100}%`,
// //                 }}
// //               />
// //             </div>
// //           </div>

// //           {/* STEP CARDS */}
// //           <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3 lg:p-7">
// //             {STEPS.map((step, index) => {
// //               const completed = index < at;
// //               const current = index === at;

// //               return (
// //                 <div
// //                   key={step}
// //                   className={`relative flex min-h-[180px] flex-col rounded-2xl border p-5 transition ${
// //                     current
// //                       ? "border-[#F47B20] bg-gradient-to-br from-[#FFF2E7] to-white shadow-sm shadow-orange-100"
// //                       : completed
// //                         ? "border-emerald-200 bg-emerald-50/50"
// //                         : "border-[#F0E5DC] bg-[#FFFCFA]"
// //                   }`}
// //                 >
// //                   <div className="flex items-center justify-between gap-3">
// //                     <div
// //                       className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${
// //                         completed
// //                           ? "bg-emerald-100"
// //                           : current
// //                             ? "bg-orange-100"
// //                             : "bg-[#F3EEE9]"
// //                       }`}
// //                     >
// //                       {completed ? "✓" : stepDetails[index].icon}
// //                     </div>

// //                     <span
// //                       className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold tracking-wide ${
// //                         completed
// //                           ? "bg-emerald-100 text-emerald-700"
// //                           : current
// //                             ? "bg-orange-100 text-orange-700"
// //                             : "bg-[#F0EDE9] text-[#A8A29E]"
// //                       }`}
// //                     >
// //                       {completed
// //                         ? "COMPLETED"
// //                         : current
// //                           ? "IN PROGRESS"
// //                           : "UPCOMING"}
// //                     </span>
// //                   </div>

// //                   <h3 className="mt-5 text-base font-extrabold text-[#142B49]">
// //                     {stepDetails[index].title}
// //                   </h3>

// //                   <p className="mt-2 text-sm leading-6 text-[#888078]">
// //                     {stepDetails[index].description}
// //                   </p>

// //                   {current && (
// //                     <div className="mt-auto flex items-center gap-2 pt-4 text-xs font-bold text-[#D96510]">
// //                       <span className="h-2 w-2 animate-pulse rounded-full bg-[#F47B20]" />
// //                       Currently processing
// //                     </div>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </section>

// //         {/* NOTIFICATION INFORMATION */}
// //         <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
// //           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
// //             🔔
// //           </div>

// //           <div className="min-w-0 flex-1">
// //             <h3 className="font-extrabold text-[#142B49]">
// //               Stay Updated
// //             </h3>

// //             <p className="mt-1 text-sm leading-6 text-[#888078]">
// //               You can close this screen. We'll notify you when the review
// //               is done.
// //             </p>
// //           </div>

// //           <span className="w-fit rounded-full border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-2 text-xs font-bold text-[#77716B]">
// //             JUOne Captain
// //           </span>
// //         </section>

// //         {/* FOOTER */}
// //         <footer className="border-t border-[#F0E5DC] py-5 text-center">
// //           <p className="text-[10px] font-bold tracking-[0.15em] text-[#A49A91]">
// //             JUONE CAPTAIN · PARTNER REGISTRATION
// //           </p>
// //         </footer>
// //       </div>
// //     </main>
// //   );
// // }







// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { doc, onSnapshot } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { useCaptainUid } from "@/hooks/useActiveTrip";

// const STEPS = ["SUBMITTED", "PENDING", "ACTIVE"] as const;

// export default function WaitingApprovalPage() {
//   const router = useRouter();
//   const uid = useCaptainUid();
//   const [status, setStatus] = useState<string | null>(null);

//   useEffect(
//     () =>
//       uid
//         ? onSnapshot(doc(db, "captains", uid), (s) =>
//             setStatus(s.data()?.verificationStatus ?? "DRAFT")
//           )
//         : undefined,
//     [uid]
//   );

//   useEffect(() => {
//     if (status === "ACTIVE") router.replace("/gate");
//     else if (status === "REJECTED") router.replace("/verification");
//     else if (status === "DRAFT") router.replace("/onboarding/module");
//   }, [status, router]);

//   const at = STEPS.indexOf(status as (typeof STEPS)[number]);

//   const stepDetails = [
//     {
//       title: "Documents Submitted",
//       description: "Your registration documents have been submitted.",
//       icon: "📄",
//     },
//     {
//       title: "Under Review",
//       description: "Our ERP team is checking your registration details.",
//       icon: "🔍",
//     },
//     {
//       title: "Application Approved",
//       description: "Your Captain account is ready to get started.",
//       icon: "🎉",
//     },
//   ];

//   if (
//     !uid ||
//     status === null ||
//     status === "ACTIVE" ||
//     status === "REJECTED" ||
//     status === "DRAFT"
//   ) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-3">
//         <div className="flex flex-col items-center rounded-2xl border border-[#F0E5DC] bg-white px-6 py-6 shadow-sm">
//           <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
//           <p className="mt-3 text-xs font-semibold text-[#77716B]">
//             Checking your application...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">

//       {/* COMPACT NAVY HERO */}
//       <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-5 text-white shadow-md sm:px-6 sm:py-6 lg:px-8 lg:py-7">
//         <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

//         <div className="relative mx-auto w-full max-w-6xl">

//           {/* BRAND */}
//           <div className="flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2.5">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow sm:h-12 sm:w-12">
//                 <img
//                   src="/logo_wordmark_.png"
//                   alt="JUOne"
//                   className="max-h-full max-w-full object-contain"
//                 />
//               </div>

//               <div>
//                 <p className="text-xs font-black tracking-wide text-white sm:text-sm">
//                   JUONE CAPTAIN
//                 </p>
//                 <p className="mt-0.5 text-[10px] text-blue-100/75 sm:text-xs">
//                   Captain Partner Portal
//                 </p>
//               </div>
//             </div>

//             <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[9px] font-bold text-white sm:inline-flex">
//               <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F47B20]" />
//               APPLICATION IN REVIEW
//             </span>
//           </div>

//           {/* HERO CONTENT */}
//           <div className="mt-5 flex flex-col justify-between gap-4 lg:mt-6 lg:flex-row lg:items-center">
//             <div className="max-w-2xl">
//               <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wider text-orange-100">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                 PARTNER REGISTRATION
//               </span>

//               <h1 className="mt-2.5 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Application{" "}
//                 <span className="text-[#FF8A32]">Status</span>
//               </h1>

//               <p className="mt-2 max-w-xl text-xs leading-5 text-blue-100/85 sm:text-sm sm:leading-6">
//                 Thank you for completing your Captain registration.
//                 Our team is reviewing your details and documents.
//               </p>

//               <div className="mt-4 h-1 w-14 rounded-full bg-[#F47B20]" />
//             </div>

//             <div className="flex items-center gap-3 self-start rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm lg:self-center">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F47B20] text-2xl shadow sm:h-12 sm:w-12">
//                 ⏳
//               </div>

//               <div>
//                 <p className="text-xs font-extrabold text-white sm:text-sm">
//                   Verification in progress
//                 </p>
//                 <p className="mt-1 text-[10px] text-blue-100/75 sm:text-xs">
//                   Your application is being processed.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//       </header>

//       {/* MAIN CONTENT */}
//       <div className="mx-auto w-full max-w-6xl space-y-3 px-3 py-4 sm:space-y-4 sm:px-5 sm:py-5 lg:px-8">

//         {/* CURRENT STATUS */}
//         <section className="w-full rounded-2xl border border-[#F0E5DC] bg-white p-3.5 shadow-sm sm:p-4">
//           <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//             <div className="flex min-w-0 items-center gap-3">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//                 {status === "SUBMITTED" ? "📄" : "🔍"}
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[9px] font-black uppercase tracking-wider text-[#D96510]">
//                   CURRENT STATUS
//                 </p>

//                 <h2 className="mt-1 text-sm font-black text-[#142B49] sm:text-base">
//                   {status === "SUBMITTED"
//                     ? "Documents Submitted"
//                     : "Your Application Is Under Review"}
//                 </h2>

//                 <p className="mt-1 text-[11px] leading-4 text-[#888078] sm:text-xs">
//                   {status === "SUBMITTED"
//                     ? "Your registration documents have been received successfully."
//                     : "Our ERP team is checking your registration details."}
//                 </p>
//               </div>
//             </div>

//             <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[9px] font-extrabold text-orange-700">
//               <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F47B20]" />
//               {status === "SUBMITTED" ? "SUBMITTED" : "UNDER REVIEW"}
//             </span>
//           </div>
//         </section>

//         {/* VERIFICATION PROGRESS */}
//         <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">

//           {/* SECTION HEADER */}
//           <div className="flex flex-col justify-between gap-2 border-b border-[#F0E5DC] p-3.5 sm:flex-row sm:items-center sm:p-4">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-wider text-[#D96510]">
//                 APPLICATION TRACKER
//               </p>

//               <h2 className="mt-1 text-base font-black text-[#142B49] sm:text-lg">
//                 Verification Progress
//               </h2>

//               <p className="mt-0.5 text-[11px] text-[#888078]">
//                 Follow each stage of your Captain registration.
//               </p>
//             </div>

//             <span className="w-fit rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-3 py-1.5 text-[10px] font-extrabold text-[#C66A19]">
//               Step {at + 1} of 3
//             </span>
//           </div>

//           {/* PROGRESS BAR */}
//           <div className="px-3.5 pt-4 sm:px-4">
//             <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3EEE9]">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
//                 style={{
//                   width: `${((at + 1) / STEPS.length) * 100}%`,
//                 }}
//               />
//             </div>
//           </div>

//           {/* STEP CARDS */}
//           <div className="grid grid-cols-1 gap-2.5 p-3.5 sm:grid-cols-2 sm:p-4 xl:grid-cols-3">
//             {STEPS.map((step, index) => {
//               const completed = index < at;
//               const current = index === at;

//               return (
//                 <div
//                   key={step}
//                   className={`relative flex min-h-0 flex-col rounded-xl border p-3 transition ${
//                     current
//                       ? "border-[#F47B20] bg-gradient-to-br from-[#FFF2E7] to-white shadow-sm shadow-orange-100"
//                       : completed
//                         ? "border-emerald-200 bg-emerald-50/50"
//                         : "border-[#F0E5DC] bg-[#FFFCFA]"
//                   }`}
//                 >
//                   <div className="flex items-center justify-between gap-2">
//                     <div
//                       className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg ${
//                         completed
//                           ? "bg-emerald-100"
//                           : current
//                             ? "bg-orange-100"
//                             : "bg-[#F3EEE9]"
//                       }`}
//                     >
//                       {completed ? "✓" : stepDetails[index].icon}
//                     </div>

//                     <span
//                       className={`rounded-full px-2 py-1 text-[8px] font-extrabold tracking-wide ${
//                         completed
//                           ? "bg-emerald-100 text-emerald-700"
//                           : current
//                             ? "bg-orange-100 text-orange-700"
//                             : "bg-[#F0EDE9] text-[#A8A29E]"
//                       }`}
//                     >
//                       {completed
//                         ? "COMPLETED"
//                         : current
//                           ? "IN PROGRESS"
//                           : "UPCOMING"}
//                     </span>
//                   </div>

//                   <h3 className="mt-3 text-xs font-extrabold text-[#142B49] sm:text-sm">
//                     {stepDetails[index].title}
//                   </h3>

//                   <p className="mt-1 text-[10px] leading-4 text-[#888078] sm:text-xs">
//                     {stepDetails[index].description}
//                   </p>

//                   {current && (
//                     <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-[#D96510]">
//                       <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F47B20]" />
//                       Currently processing
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* NOTIFICATION INFORMATION */}
//         <section className="flex w-full flex-col gap-2.5 rounded-xl border border-[#F0E5DC] bg-white p-3.5 shadow-sm sm:flex-row sm:items-center sm:p-4">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//             🔔
//           </div>

//           <div className="min-w-0 flex-1">
//             <h3 className="text-xs font-extrabold text-[#142B49]">
//               Stay Updated
//             </h3>

//             <p className="mt-1 text-[11px] leading-4 text-[#888078]">
//               You can close this screen. We'll notify you when the review
//               is done.
//             </p>
//           </div>

//           <span className="w-fit rounded-full border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-1.5 text-[9px] font-bold text-[#77716B]">
//             JUOne Captain
//           </span>
//         </section>

//         {/* FOOTER */}
//         <footer className="border-t border-[#F0E5DC] py-3 text-center">
//           <p className="text-[9px] font-bold tracking-wider text-[#A49A91]">
//             JUONE CAPTAIN · PARTNER REGISTRATION
//           </p>
//         </footer>
//       </div>
//     </main>
//   );
// }





































// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { doc, onSnapshot } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { useCaptainUid } from "@/hooks/useActiveTrip";
// import { useLanguage } from "@/i18n/LanguageContext";

// const STEPS = ["SUBMITTED", "PENDING", "ACTIVE"] as const;

// export default function WaitingApprovalPage() {
//   const router = useRouter();
//   const uid = useCaptainUid();
//   const { t } = useLanguage();
//   const [status, setStatus] = useState<string | null>(null);

//   useEffect(
//     () =>
//       uid
//         ? onSnapshot(doc(db, "captains", uid), (s) =>
//             setStatus(s.data()?.verificationStatus ?? "DRAFT")
//           )
//         : undefined,
//     [uid]
//   );

//   useEffect(() => {
//     if (status === "ACTIVE") router.replace("/gate");
//     else if (status === "REJECTED") router.replace("/verification");
//     else if (status === "DRAFT") router.replace("/onboarding/module");
//   }, [status, router]);

//   const at = STEPS.indexOf(status as (typeof STEPS)[number]);

//   const stepDetails = [
//     {
//       title: t("waitingStepSubmitted"),
//       description: t("waitingStepSubmittedDescription"),
//       icon: "📄",
//     },
//     {
//       title: t("waitingStepReview"),
//       description: t("waitingStepReviewDescription"),
//       icon: "🔍",
//     },
//     {
//       title: t("waitingStepApproved"),
//       description: t("waitingStepApprovedDescription"),
//       icon: "🎉",
//     },
//   ];

//   if (
//     !uid ||
//     status === null ||
//     status === "ACTIVE" ||
//     status === "REJECTED" ||
//     status === "DRAFT"
//   ) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-3">
//         <div className="flex flex-col items-center rounded-2xl border border-[#F0E5DC] bg-white px-6 py-6 shadow-sm">
//           <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />
//           <p className="mt-3 text-xs font-semibold text-[#77716B]">
//             {t("waitingCheckingApplication")}
//           </p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">
//       {/* COMPACT NAVY HERO */}
//       <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-5 text-white shadow-md sm:px-6 sm:py-6 lg:px-8 lg:py-7">
//         <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

//         <div className="relative mx-auto w-full max-w-6xl">
//           {/* BRAND */}
//           <div className="flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2.5">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow sm:h-12 sm:w-12">
//                 <img
//                   src="/logo_wordmark_.png"
//                   alt="JUOne"
//                   className="max-h-full max-w-full object-contain"
//                 />
//               </div>

//               <div>
//                 <p className="text-xs font-black tracking-wide text-white sm:text-sm">
//                   JUONE CAPTAIN
//                 </p>
//                 <p className="mt-0.5 text-[10px] text-blue-100/75 sm:text-xs">
//                   {t("waitingCaptainPortal")}
//                 </p>
//               </div>
//             </div>

//             <span className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[9px] font-bold text-white sm:inline-flex">
//               <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F47B20]" />
//               {t("waitingApplicationInReview")}
//             </span>
//           </div>

//           {/* HERO CONTENT */}
//           <div className="mt-5 flex flex-col justify-between gap-4 lg:mt-6 lg:flex-row lg:items-center">
//             <div className="max-w-2xl">
//               <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wider text-orange-100">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                 {t("waitingPartnerRegistration")}
//               </span>

//               <h1 className="mt-2.5 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 {t("waitingApplication")}{" "}
//                 <span className="text-[#FF8A32]">
//                   {t("waitingStatus")}
//                 </span>
//               </h1>

//               <p className="mt-2 max-w-xl text-xs leading-5 text-blue-100/85 sm:text-sm sm:leading-6">
//                 {t("waitingHeroDescription")}
//               </p>

//               <div className="mt-4 h-1 w-14 rounded-full bg-[#F47B20]" />
//             </div>

//             <div className="flex items-center gap-3 self-start rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm lg:self-center">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F47B20] text-2xl shadow sm:h-12 sm:w-12">
//                 ⏳
//               </div>

//               <div>
//                 <p className="text-xs font-extrabold text-white sm:text-sm">
//                   {t("waitingVerificationInProgress")}
//                 </p>
//                 <p className="mt-1 text-[10px] text-blue-100/75 sm:text-xs">
//                   {t("waitingApplicationBeingProcessed")}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//       </header>

//       {/* MAIN CONTENT */}
//       <div className="mx-auto w-full max-w-6xl space-y-3 px-3 py-4 sm:space-y-4 sm:px-5 sm:py-5 lg:px-8">
//         {/* CURRENT STATUS */}
//         <section className="w-full rounded-2xl border border-[#F0E5DC] bg-white p-3.5 shadow-sm sm:p-4">
//           <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//             <div className="flex min-w-0 items-center gap-3">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//                 {status === "SUBMITTED" ? "📄" : "🔍"}
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[9px] font-black uppercase tracking-wider text-[#D96510]">
//                   {t("waitingCurrentStatus")}
//                 </p>

//                 <h2 className="mt-1 text-sm font-black text-[#142B49] sm:text-base">
//                   {status === "SUBMITTED"
//                     ? t("waitingDocumentsSubmitted")
//                     : t("waitingApplicationUnderReview")}
//                 </h2>

//                 <p className="mt-1 text-[11px] leading-4 text-[#888078] sm:text-xs">
//                   {status === "SUBMITTED"
//                     ? t("waitingDocumentsReceived")
//                     : t("waitingErpCheckingDetails")}
//                 </p>
//               </div>
//             </div>

//             <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[9px] font-extrabold text-orange-700">
//               <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F47B20]" />
//               {status === "SUBMITTED"
//                 ? t("waitingSubmitted")
//                 : t("waitingUnderReview")}
//             </span>
//           </div>
//         </section>

//         {/* VERIFICATION PROGRESS */}
//         <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">
//           {/* SECTION HEADER */}
//           <div className="flex flex-col justify-between gap-2 border-b border-[#F0E5DC] p-3.5 sm:flex-row sm:items-center sm:p-4">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-wider text-[#D96510]">
//                 {t("waitingApplicationTracker")}
//               </p>

//               <h2 className="mt-1 text-base font-black text-[#142B49] sm:text-lg">
//                 {t("waitingVerificationProgress")}
//               </h2>

//               <p className="mt-0.5 text-[11px] text-[#888078]">
//                 {t("waitingFollowStages")}
//               </p>
//             </div>

//             <span className="w-fit rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-3 py-1.5 text-[10px] font-extrabold text-[#C66A19]">
//               {t("waitingStep")} {at + 1} {t("waitingOf")} 3
//             </span>
//           </div>

//           {/* PROGRESS BAR */}
//           <div className="px-3.5 pt-4 sm:px-4">
//             <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3EEE9]">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
//                 style={{
//                   width: `${((at + 1) / STEPS.length) * 100}%`,
//                 }}
//               />
//             </div>
//           </div>

//           {/* STEP CARDS */}
//           <div className="grid grid-cols-1 gap-2.5 p-3.5 sm:grid-cols-2 sm:p-4 xl:grid-cols-3">
//             {STEPS.map((step, index) => {
//               const completed = index < at;
//               const current = index === at;

//               return (
//                 <div
//                   key={step}
//                   className={`relative flex min-h-0 flex-col rounded-xl border p-3 transition ${
//                     current
//                       ? "border-[#F47B20] bg-gradient-to-br from-[#FFF2E7] to-white shadow-sm shadow-orange-100"
//                       : completed
//                         ? "border-emerald-200 bg-emerald-50/50"
//                         : "border-[#F0E5DC] bg-[#FFFCFA]"
//                   }`}
//                 >
//                   <div className="flex items-center justify-between gap-2">
//                     <div
//                       className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg ${
//                         completed
//                           ? "bg-emerald-100"
//                           : current
//                             ? "bg-orange-100"
//                             : "bg-[#F3EEE9]"
//                       }`}
//                     >
//                       {completed ? "✓" : stepDetails[index].icon}
//                     </div>

//                     <span
//                       className={`rounded-full px-2 py-1 text-[8px] font-extrabold tracking-wide ${
//                         completed
//                           ? "bg-emerald-100 text-emerald-700"
//                           : current
//                             ? "bg-orange-100 text-orange-700"
//                             : "bg-[#F0EDE9] text-[#A8A29E]"
//                       }`}
//                     >
//                       {completed
//                         ? t("waitingCompleted")
//                         : current
//                           ? t("waitingInProgress")
//                           : t("waitingUpcoming")}
//                     </span>
//                   </div>

//                   <h3 className="mt-3 text-xs font-extrabold text-[#142B49] sm:text-sm">
//                     {stepDetails[index].title}
//                   </h3>

//                   <p className="mt-1 text-[10px] leading-4 text-[#888078] sm:text-xs">
//                     {stepDetails[index].description}
//                   </p>

//                   {current && (
//                     <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-[#D96510]">
//                       <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F47B20]" />
//                       {t("waitingCurrentlyProcessing")}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         {/* NOTIFICATION INFORMATION */}
//         <section className="flex w-full flex-col gap-2.5 rounded-xl border border-[#F0E5DC] bg-white p-3.5 shadow-sm sm:flex-row sm:items-center sm:p-4">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//             🔔
//           </div>

//           <div className="min-w-0 flex-1">
//             <h3 className="text-xs font-extrabold text-[#142B49]">
//               {t("waitingStayUpdated")}
//             </h3>

//             <p className="mt-1 text-[11px] leading-4 text-[#888078]">
//               {t("waitingNotificationDescription")}
//             </p>
//           </div>

//           <span className="w-fit rounded-full border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-1.5 text-[9px] font-bold text-[#77716B]">
//             JUOne Captain
//           </span>
//         </section>

//         {/* FOOTER */}
//         <footer className="border-t border-[#F0E5DC] py-3 text-center">
//           <p className="text-[9px] font-bold tracking-wider text-[#A49A91]">
//             JUONE CAPTAIN · {t("waitingPartnerRegistration")}
//           </p>
//         </footer>
//       </div>
//     </main>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  doc,
  onSnapshot,
} from "firebase/firestore";

import { signOut } from "firebase/auth";

import { auth, db } from "@/lib/firebase";
import { useCaptainUid } from "@/hooks/useActiveTrip";
import { useLanguage } from "@/i18n/LanguageContext";

type ApplicationData = Record<string, unknown>;

const STEPS = ["SUBMITTED", "PENDING", "ACTIVE"] as const;

// Read the first available Firebase field
function getField(
  data: ApplicationData,
  fields: string[]
): string {
  for (const field of fields) {
    const value = data[field];

    if (
      typeof value === "string" ||
      typeof value === "number"
    ) {
      if (String(value).trim()) return String(value);
    }
  }

  return "Not available";
}

// Format Firebase date values
function formatDate(value: unknown): string {
  if (!value) return "Not available";

  let date: Date | null = null;

  if (typeof value === "string" || typeof value === "number") {
    date = new Date(value);
  } else if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    date = value.toDate();
  }

  if (!date || Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WaitingApprovalPage() {
  const router = useRouter();
  const uid = useCaptainUid();
  const { t } = useLanguage();

  const [status, setStatus] = useState<string | null>(null);
  const [applicationData, setApplicationData] =
    useState<ApplicationData>({});

  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // FIREBASE REAL-TIME APPLICATION DATA
  // ==========================================

  useEffect(() => {
    if (!uid) return;

    const unsubscribe = onSnapshot(
      doc(db, "captains", uid),
      (snapshot) => {
        if (!snapshot.exists()) {
          setStatus("DRAFT");
          return;
        }

        const data = snapshot.data() as ApplicationData;

        setApplicationData(data);

        const verificationStatus =
          String(data.verificationStatus || "DRAFT")
            .toUpperCase()
            .replace(/[\s-]+/g, "_");

        setStatus(verificationStatus);
      },
      (err) => {
        console.error("Application status error:", err);
        setError("Unable to load application details.");
      }
    );

    return () => unsubscribe();
  }, [uid]);

  // ==========================================
  // AUTOMATIC NAVIGATION
  // ==========================================

  useEffect(() => {
    if (status === "REJECTED") {
      router.replace("/verification");
    }

    if (status === "DRAFT") {
      router.replace("/onboarding/module");
    }
  }, [status, router]);

  // ==========================================
  // SIGN OUT
  // ==========================================

  const handleSignOut = async () => {
    if (signingOut) return;

    setSigningOut(true);
    setError("");

    try {
      await signOut(auth);
      router.replace("/login");
    } catch (err) {
      console.error("Sign out failed:", err);
      setError("Unable to sign out. Please try again.");
      setSigningOut(false);
    }
  };

  // ==========================================
  // STATUS MAPPING
  // ==========================================

  const normalizedStatus = status || "";

  const isSubmitted = normalizedStatus === "SUBMITTED";

  const isApproved =
    normalizedStatus === "ACTIVE" ||
    normalizedStatus === "APPROVED";

  const isUnderReview =
    !isSubmitted &&
    !isApproved &&
    status !== null &&
    status !== "DRAFT" &&
    status !== "REJECTED";

  const currentStep = isSubmitted
    ? 0
    : isUnderReview
      ? 1
      : 2;

  const statusTitle = isSubmitted
    ? "Application submitted"
    : isApproved
      ? "Application approved"
      : "Application under review";

  const statusDescription = isSubmitted
    ? "Your registration documents have been submitted successfully and are awaiting administrative review."
    : isApproved
      ? "Congratulations! Your Captain application has been approved. Your account is verified and ready to get started."
      : "Your registration has been submitted successfully. Our JUERP team is reviewing your details and documents.";

  const statusLabel = isSubmitted
    ? "SUBMITTED"
    : isApproved
      ? "APPROVED"
      : "UNDER REVIEW";

  // ==========================================
  // APPLICATION DETAILS FROM FIREBASE
  // ==========================================

  const captainName = getField(applicationData, [
    "name",
    "fullName",
    "captainName",
    "displayName",
  ]);

  const mobileNumber = getField(applicationData, [
    "phone",
    "phoneNumber",
    "mobile",
    "mobileNumber",
    "contactNumber",
  ]);

  const selectedService = getField(applicationData, [
    "selectedModule",
    "selectedService",
    "module",
    "service",
    "serviceType",
  ]);

  const applicationReference = getField(applicationData, [
    "applicationReference",
    "applicationId",
    "referenceId",
    "registrationId",
    "captainId",
  ]);

  const updatedAt = formatDate(
    applicationData.updatedAt ??
    applicationData.lastUpdated ??
    applicationData.createdAt ??
    applicationData.submittedAt
  );

  const stepDetails = [
    {
      title: "Documents Submitted",
      description:
        "Your registration documents have been received successfully.",
      icon: "📄",
    },
    {
      title: "Under Review",
      description:
        "Our JUERP team is checking your registration details and submitted documents.",
      icon: "🔍",
    },
    {
      title: "Application Approved",
      description:
        "Your Captain account is verified and ready to get started.",
      icon: "🎉",
    },
  ];

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (
    !uid ||
    status === null ||
    status === "DRAFT" ||
    status === "REJECTED"
  ) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07152D] px-4">

        <div className="pointer-events-none absolute -bottom-20 left-[-10%] h-40 w-[120%] rounded-[50%_50%_0_0] bg-gradient-to-r from-[#F47B20] to-[#FF981F]" />

        <div className="relative z-10 rounded-2xl bg-white px-8 py-7 shadow-xl">

          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

          <p className="mt-3 text-xs font-semibold text-[#77716B]">
            {t("waitingCheckingApplication")}
          </p>

        </div>
      </main>
    );
  }

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden overflow-y-auto bg-[#07152D] px-4 py-8 sm:px-6">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F47719]/20 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />

      {/* Orange bottom wave */}
      <div className="pointer-events-none fixed -bottom-20 left-[-10%] z-0 h-40 w-[120%] rounded-[50%_50%_0_0] bg-gradient-to-r from-[#F47B20] to-[#FF981F]" />

      {/* Centered card */}
      <div className="relative z-10 mx-auto w-full max-w-[520px]">

        <div className="overflow-hidden rounded-2xl border border-white/20 bg-white px-5 py-6 shadow-2xl shadow-black/30 sm:px-7 sm:py-7">

          {/* ==================================
              BRANDING
          ================================== */}

          <header className="mb-5 flex flex-col items-center text-center">

            <div className="flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-2xl bg-white p-1 shadow-lg ring-1 ring-[#F0E5DC]">

              <img
                src="/logo.png"
                alt="JUONE Captain"
                className="h-full w-full rounded-xl object-contain"
              />

            </div>

            <h2 className="mt-2 text-sm font-extrabold tracking-tight text-[#07152D]">
              JUONE CAPTAIN
            </h2>

            <p className="mt-0.5 text-[10px] font-medium text-[#777]">
              {t("waitingCaptainPortal")}
            </p>

          </header>

          {/* ==================================
              APPLICATION STATUS
          ================================== */}

          <div className="mb-3 flex justify-center">

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-3 py-1.5 text-[9px] font-extrabold tracking-wider text-[#C66A19]">

              <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />

              {statusLabel}

            </span>

          </div>

          {/* Status banner */}
          <section className="mb-5 rounded-xl border border-[#F3D5BE] bg-gradient-to-br from-[#FFF9F3] to-[#FFF2E7] p-4">

            <div className="flex items-start gap-3">

              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                isApproved
                  ? "bg-emerald-100"
                  : "bg-[#FFE2C8]"
              }`}>
                {isApproved ? "✓" : isSubmitted ? "📄" : "🔍"}
              </div>

              <div className="min-w-0">

                <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
                  {statusLabel}
                </p>

                <h1 className="mt-1 text-lg font-extrabold leading-tight text-[#07152D] sm:text-xl">
                  {statusTitle}
                </h1>

                <p className="mt-1.5 text-[11px] leading-5 text-[#64748B]">
                  {statusDescription}
                </p>

              </div>

            </div>

          </section>

          {/* ==================================
              VERIFICATION PROGRESS
          ================================== */}

          <section className="mb-5">

            <div className="mb-4 flex items-center justify-between gap-2">

              <div>

                <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
                  APPLICATION TRACKER
                </p>

                <h2 className="mt-1 text-sm font-extrabold text-[#07152D]">
                  Verification Progress
                </h2>

                <p className="mt-1 text-[10px] text-[#888078]">
                  Follow each stage of your Captain registration.
                </p>

              </div>

              <span className="shrink-0 rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-2.5 py-1.5 text-[9px] font-extrabold text-[#C66A19]">
                Step {currentStep + 1} of 3
              </span>

            </div>

            {/* Progress bar */}
            <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F0EDE9]">

              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F47B20] to-[#D96510] transition-all duration-500"
                style={{
                  width: `${((currentStep + 1) / 3) * 100}%`,
                }}
              />

            </div>

            {/* Three stages */}
            <div className="grid grid-cols-3 gap-2">

              {STEPS.map((step, index) => {

                const completed = index < currentStep;
                const current = index === currentStep;

                return (
                  <div
                    key={step}
                    className={`flex min-w-0 flex-col items-center rounded-xl border px-1.5 py-3 text-center ${
                      completed
                        ? "border-emerald-200 bg-emerald-50"
                        : current
                          ? "border-[#F47B20] bg-[#FFF4EA]"
                          : "border-[#F0E5DC] bg-[#FFFCFA]"
                    }`}
                  >

                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm ${
                      completed
                        ? "bg-emerald-100 text-emerald-700"
                        : current
                          ? "bg-orange-100"
                          : "bg-[#F3EEE9]"
                    }`}>

                      {completed
                        ? "✓"
                        : stepDetails[index].icon}

                    </div>

                    <h3 className="mt-2 text-[10px] font-extrabold leading-4 text-[#142B49]">
                      {stepDetails[index].title}
                    </h3>

                    <span className={`mt-1 rounded-full px-1.5 py-1 text-[8px] font-extrabold ${
                      completed
                        ? "bg-emerald-100 text-emerald-700"
                        : current
                          ? "bg-orange-100 text-orange-700"
                          : "bg-[#F0EDE9] text-[#A8A29E]"
                    }`}>

                      {completed
                        ? "COMPLETED"
                        : current
                          ? "IN PROGRESS"
                          : "UPCOMING"}

                    </span>

                  </div>
                );
              })}

            </div>

            {/* Current stage information */}
            <div className="mt-3 rounded-lg border border-[#F0E5DC] bg-[#FFFCFA] p-3">

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 animate-pulse rounded-full bg-[#F47B20]" />

                <p className="text-[10px] font-extrabold text-[#D96510]">
                  {isApproved
                    ? "Application completed"
                    : isSubmitted
                      ? "Documents submitted"
                      : "Currently under review"}
                </p>

              </div>

              <p className="mt-1 text-[10px] leading-4 text-[#888078]">
                {stepDetails[currentStep].description}
              </p>

            </div>

          </section>

          {/* ==================================
              APPLICATION DETAILS
          ================================== */}

          <section className="mb-4">

            <div className="mb-2">

              <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
                REGISTRATION INFORMATION
              </p>

              <h2 className="mt-1 text-sm font-extrabold text-[#07152D]">
                Application Details
              </h2>

            </div>

            <div className="overflow-hidden rounded-xl border border-[#F0E5DC] bg-white">

              {[
                {
                  label: "Captain name",
                  value: captainName,
                },
                {
                  label: "Mobile number",
                  value: mobileNumber,
                },
                {
                  label: "Selected service",
                  value: selectedService,
                },
                {
                  label: "Application reference",
                  value: applicationReference,
                },
                {
                  label: "Last updated",
                  value: updatedAt,
                },
              ].map((item, index) => (

                <div
                  key={item.label}
                  className={`flex items-start justify-between gap-3 px-3 py-3 ${
                    index !== 4
                      ? "border-b border-[#F0E5DC]"
                      : ""
                  }`}
                >

                  <span className="text-[10px] font-medium text-[#777]">
                    {item.label}
                  </span>

                  <span className="max-w-[58%] break-words text-right text-[10px] font-bold text-[#142B49]">
                    {item.value}
                  </span>

                </div>

              ))}

            </div>

          </section>

          {/* ==================================
              STAY UPDATED
          ================================== */}

          <section className="mb-4 flex items-start gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E3] text-lg">
              🔔
            </div>

            <div className="min-w-0">

              <h3 className="text-[11px] font-extrabold text-[#142B49]">
                Stay Updated
              </h3>

              <p className="mt-1 text-[10px] leading-4 text-[#888078]">
                {isApproved
                  ? "Your application has been approved. You can now proceed to your Captain dashboard."
                  : "You can close this screen. We'll notify you when the review is complete."}
              </p>

            </div>

          </section>

          {/* ==================================
              APPROVED DASHBOARD BUTTON
          ================================== */}

          {isApproved && (
            <button
              type="button"
              onClick={() => router.push("/gate")}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#E96B13] py-3 text-xs font-bold text-white transition hover:from-[#E96B13] hover:to-[#D96510]"
            >
              Go to Captain Dashboard →
            </button>
          )}

          {/* ==================================
              SIGN OUT
          ================================== */}

          <div className="mt-3">

            {error && (
              <p className="mb-2 text-center text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F0E5DC] bg-[#FFF9F3] py-3 text-xs font-bold text-[#142B49] transition hover:border-[#F4B27F] hover:bg-[#FFF0E3] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >

              <span>↪</span>

              {signingOut ? "Signing out..." : "Sign out"}

            </button>

          </div>

          {/* Footer */}
          <footer className="mt-4 border-t border-[#F0E5DC] pt-3 text-center">

            <p className="text-[9px] font-bold tracking-wider text-[#A49A91]">
              JUONE CAPTAIN · PARTNER REGISTRATION
            </p>

          </footer>

        </div>
      </div>

    </main>
  );
}
