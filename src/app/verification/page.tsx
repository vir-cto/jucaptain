
// // // // // "use client";

// // // // // import { useEffect, useState } from "react";
// // // // // import { useRouter } from "next/navigation";
// // // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // // import { auth } from "@/lib/firebase";
// // // // // import {
// // // // //   getCaptainByUid,
// // // // //   subscribeToCaptain,
// // // // // } from "@/services/firebase/firestore";

// // // // // export default function VerificationPage() {
// // // // //   const router = useRouter();
// // // // //   const [status, setStatus] = useState("LOADING");

// // // // //   useEffect(() => {
// // // // //     let unsubscribeCaptain: (() => void) | undefined;
// // // // //     let cancelled = false;

// // // // //     const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
// // // // //       unsubscribeCaptain?.();

// // // // //       if (!user) {
// // // // //         router.replace("/");
// // // // //         return;
// // // // //       }

// // // // //       try {
// // // // //         const captain = await getCaptainByUid(user.uid);

// // // // //         if (cancelled) return;

// // // // //         if (!captain) {
// // // // //           setStatus("NOT_FOUND");
// // // // //           return;
// // // // //         }

// // // // //         unsubscribeCaptain = subscribeToCaptain(
// // // // //           captain.captainId,
// // // // //           (updated) => {
// // // // //             if (!updated) {
// // // // //               setStatus("NOT_FOUND");
// // // // //               return;
// // // // //             }

// // // // //             // const blocked =
// // // // //             //   updated.accountBlockStatus === "BLOCKED_DUE" ||
// // // // //             //   updated.accountBlockStatus === "BLOCKED" ||
// // // // //             //   updated.availabilityStatus === "BLOCKED";
// // // // //             const accountBlockStatus = updated.accountBlockStatus;

// // // // //             const blocked =
// // // // //               accountBlockStatus === "BLOCKED_DUE" ||
// // // // //               accountBlockStatus === "BLOCKED" ||
// // // // //               accountBlockStatus === "SUSPENDED" ||
// // // // //               accountBlockStatus === "PENDING_VERIFICATION";

// // // // //             if (
// // // // //               updated.verificationStatus === "ACTIVE" &&
// // // // //               !blocked
// // // // //             ) {
// // // // //               router.replace("/dashboard");
// // // // //               return;
// // // // //             }

// // // // //             if (updated.verificationStatus === "REJECTED") {
// // // // //               setStatus("REJECTED");
// // // // //             } else if (
// // // // //               updated.verificationStatus === "ACTIVE" &&
// // // // //               blocked
// // // // //             ) {
// // // // //               setStatus("BLOCKED");
// // // // //             } else {
// // // // //               setStatus("PENDING");
// // // // //             }
// // // // //           }
// // // // //         );
// // // // //       } catch (error) {
// // // // //         console.error(error);
// // // // //         setStatus("ERROR");
// // // // //       }
// // // // //     });

// // // // //     return () => {
// // // // //       cancelled = true;
// // // // //       unsubscribeAuth();
// // // // //       unsubscribeCaptain?.();
// // // // //     };
// // // // //   }, [router]);

// // // // //   const messages: Record<string, string> = {
// // // // //     LOADING: "Checking your verification status...",
// // // // //     PENDING: "Your documents are under ERP verification.",
// // // // //     REJECTED: "Your registration has been rejected. Please contact support.",
// // // // //     BLOCKED: "Your account is currently restricted.",
// // // // //     NOT_FOUND: "Captain registration record not found.",
// // // // //     ERROR: "Unable to load verification status.",
// // // // //   };

// // // // //   return (
// // // // //     <main className="min-h-screen flex flex-col items-center justify-center gap-5 bg-gray-50 p-6 text-center">
// // // // //       <h1 className="text-2xl font-bold">
// // // // //         Captain Verification
// // // // //       </h1>

// // // // //       <p className="text-gray-600">
// // // // //         {messages[status]}
// // // // //       </p>

// // // // //       <button
// // // // //         onClick={async () => {
// // // // //           await signOut(auth);
// // // // //           router.replace("/");
// // // // //         }}
// // // // //         className="rounded-xl bg-gray-900 px-6 py-3 text-white"
// // // // //       >
// // // // //         Log Out
// // // // //       </button>
// // // // //     </main>
// // // // //   );
// // // // // }


// // // // "use client";

// // // // import { useEffect, useState } from "react";
// // // // import { useRouter } from "next/navigation";
// // // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // // import { auth } from "@/lib/firebase";
// // // // import {
// // // //   getCaptainByUid,
// // // //   subscribeToCaptain,
// // // // } from "@/services/firebase/firestore";

// // // // type VerificationStatus =
// // // //   | "LOADING"
// // // //   | "PENDING"
// // // //   | "REJECTED"
// // // //   | "BLOCKED"
// // // //   | "NOT_FOUND"
// // // //   | "ERROR";

// // // // export default function VerificationPage() {
// // // //   const router = useRouter();
// // // //   const [status, setStatus] =
// // // //     useState<VerificationStatus>("LOADING");
// // // //   const [isLoggingOut, setIsLoggingOut] = useState(false);

// // // //   useEffect(() => {
// // // //     let cancelled = false;
// // // //     let unsubscribeCaptain: (() => void) | undefined;

// // // //     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
// // // //       unsubscribeCaptain?.();
// // // //       unsubscribeCaptain = undefined;

// // // //       if (!user) {
// // // //         router.replace("/");
// // // //         return;
// // // //       }

// // // //       setStatus("LOADING");

// // // //       const loadCaptain = async () => {
// // // //         try {
// // // //           const captain = await getCaptainByUid(user.uid);

// // // //           if (cancelled) return;

// // // //           if (!captain) {
// // // //             setStatus("NOT_FOUND");
// // // //             return;
// // // //           }

// // // //           unsubscribeCaptain = subscribeToCaptain(
// // // //             captain.captainId,
// // // //             (updated) => {
// // // //               if (cancelled) return;

// // // //               if (!updated) {
// // // //                 setStatus("NOT_FOUND");
// // // //                 return;
// // // //               }

// // // //               const blockStatus =
// // // //                 updated.accountBlockStatus;

// // // //               const accountBlocked = [
// // // //                 "BLOCKED",
// // // //                 "BLOCKED_DUE",
// // // //                 "SUSPENDED",
// // // //               ].includes(blockStatus ?? "");

// // // //               const pendingAccount =
// // // //                 blockStatus === "PENDING_VERIFICATION";

// // // //               if (updated.verificationStatus === "REJECTED") {
// // // //                 setStatus("REJECTED");
// // // //                 return;
// // // //               }

// // // //               if (accountBlocked) {
// // // //                 setStatus("BLOCKED");
// // // //                 return;
// // // //               }

// // // //               if (pendingAccount) {
// // // //                 setStatus("PENDING");
// // // //                 return;
// // // //               }

// // // //               if (updated.verificationStatus !== "ACTIVE") {
// // // //                 setStatus("PENDING");
// // // //                 return;
// // // //               }

// // // //               // Approval is active and no account block remains.
// // // //               // Availability is separate from account approval.
// // // //               router.replace("/dashboard");
// // // //             }
// // // //           );
// // // //         } catch (error) {
// // // //           console.error("Failed to load captain verification:", error);

// // // //           if (!cancelled) {
// // // //             setStatus("ERROR");
// // // //           }
// // // //         }
// // // //       };

// // // //       void loadCaptain();
// // // //     });

// // // //     return () => {
// // // //       cancelled = true;
// // // //       unsubscribeAuth();
// // // //       unsubscribeCaptain?.();
// // // //     };
// // // //   }, [router]);

// // // //   const messages: Record<VerificationStatus, string> = {
// // // //     LOADING: "Checking your verification status...",
// // // //     PENDING:
// // // //       "Your account is awaiting verification or approval. Please contact the ERP administrator if it has already been approved.",
// // // //     REJECTED:
// // // //       "Your registration has been rejected. Please contact support.",
// // // //     BLOCKED:
// // // //       "Your account is blocked or suspended. Please contact support.",
// // // //     NOT_FOUND:
// // // //       "Captain registration record not found.",
// // // //     ERROR:
// // // //       "Unable to load verification status. Please check your connection and try again.",
// // // //   };

// // // //   const handleLogout = async () => {
// // // //     if (isLoggingOut) return;

// // // //     setIsLoggingOut(true);

// // // //     try {
// // // //       await signOut(auth);
// // // //       router.replace("/");
// // // //     } catch (error) {
// // // //       console.error("Logout failed:", error);
// // // //       setIsLoggingOut(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gray-50 p-6 text-center">
// // // //       <h1 className="text-2xl font-bold text-gray-900">
// // // //         Captain Verification
// // // //       </h1>

// // // //       <p className="max-w-lg text-gray-600">
// // // //         {messages[status]}
// // // //       </p>

// // // //       {status === "ERROR" && (
// // // //         <button
// // // //           type="button"
// // // //           onClick={() => window.location.reload()}
// // // //           className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-800"
// // // //         >
// // // //           Try Again
// // // //         </button>
// // // //       )}

// // // //       <button
// // // //         type="button"
// // // //         onClick={handleLogout}
// // // //         disabled={isLoggingOut}
// // // //         className="rounded-xl bg-gray-900 px-6 py-3 text-white disabled:opacity-60"
// // // //       >
// // // //         {isLoggingOut ? "Logging out..." : "Log Out"}
// // // //       </button>
// // // //     </main>
// // // //   );
// // // // }


// // // "use client";

// // // import { useEffect, useState } from "react";
// // // import { onAuthStateChanged, signOut } from "firebase/auth";
// // // import { useRouter } from "next/navigation";
// // // import { auth } from "@/services/firebase/auth";
// // // import { subscribeToCaptain } from "@/services/firebase/firestore";

// // // export default function VerificationPage() {
// // //   const router = useRouter();
// // //   const [status, setStatus] = useState("LOADING");
// // //   const [message, setMessage] = useState(
// // //     "Checking your application status...",
// // //   );

// // //   useEffect(() => {
// // //     let unsubscribeCaptain: (() => void) | undefined;

// // //     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
// // //       unsubscribeCaptain?.();
// // //       unsubscribeCaptain = undefined;

// // //       if (!user) {
// // //         router.replace("/");
// // //         return;
// // //       }

// // //       const captainId = getCaptainByUid(user.uid);

// // //       unsubscribeCaptain = subscribeToCaptain(
// // //         captainId,
// // //         (captain) => {
// // //           if (!captain) {
// // //             setStatus("NOT_FOUND");
// // //             setMessage(
// // //               "Your Captain registration could not be found. Please contact support.",
// // //             );
// // //             return;
// // //           }
// // //           const verificationStatus = String(
// // //   captain.verificationStatus ?? "PENDING",
// // // ).toUpperCase();

// // // const blockStatus = String(
// // //   captain.accountBlockStatus ?? "PENDING_VERIFICATION",
// // // ).toUpperCase();

// // // const blockedStatuses = [
// // //   "PENDING_VERIFICATION",
// // //   "BLOCKED",
// // //   "BLOCKED_DUE",
// // //   "SUSPENDED",
// // // ];

// // // if (
// // //   verificationStatus === "ACTIVE" &&
// // //   !blockedStatuses.includes(blockStatus)
// // // ) {
// // //   router.replace("/dashboard");
// // //   return;
// // // }

// // // setStatus(verificationStatus);

// // // if (verificationStatus === "REJECTED") {
// // //   setMessage(
// // //     "Your application was rejected. Please contact the JuOne team for the next steps.",
// // //   );
// // // } else if (blockedStatuses.includes(blockStatus)) {
// // //   setMessage(
// // //     "Your account is blocked or awaiting verification. Please contact the JuOne team if you need assistance.",
// // //   );
// // // } else {
// // //   setMessage(
// // //     "Your application is awaiting ERP verification. Please check again later.",
// // //   );
// // // }

// // // //           const verificationStatus = String(
// // // //             captain.verificationStatus ?? "PENDING",
// // // //           ).toUpperCase();

// // // //           const blockStatus = String(
// // // //             captain.accountBlockStatus ?? "PENDING_VERIFICATION",
// // // //           ).toUpperCase();

// // // //           if (
// // // //             verificationStatus === "ACTIVE" &&
// // // //             !["PENDING_VERIFICATION", "BLOCKED", "SUSPENDED"].includes(
// // // //               blockStatus,
// // // //             )
// // // //           ) {
// // // //             router.replace("/dashboard");
// // // //             return;
// // // //           }

// // // //           setStatus(verificationStatus);

// // // //           // if (verificationStatus === "REJECTED") {
// // // //           //   setMessage(
// // // //           //     String(
// // // //           //       captain.rejectionReason ??
// // // //           //         "Your application was rejected. Please contact the JuOne team for the next steps.",
// // // //           //     ),
// // // //           //   );
// // // //           // } else {
// // // //           //   setMessage(
// // // //           //     "Your application is awaiting ERP verification. Please check again later.",
// // // //           //   );
// // // //           // }
// // // //           if (verificationStatus === "REJECTED") {
// // // //   setMessage(
// // // //     "Your application was rejected. Please contact the JuOne team for the next steps.",
// // // //   );
// // // // } else {
// // // //   setMessage(
// // // //     "Your application is awaiting ERP verification. Please check again later.",
// // // //   );
// // // // }
// // //         },
// // //       );
// // //     });

// // //     return () => {
// // //       unsubscribeAuth();
// // //       unsubscribeCaptain?.();
// // //     };
// // //   }, [router]);

// // //   async function handleLogout() {
// // //     await signOut(auth);
// // //     router.replace("/");
// // //   }

// // //   return (
// // //     <main className="min-h-screen bg-slate-50 p-6">
// // //       <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
// // //         <h1 className="text-2xl font-bold">
// // //           Captain Verification
// // //         </h1>

// // //         <p className="mt-4 font-semibold">
// // //           Status: {status}
// // //         </p>

// // //         <p className="mt-2 text-slate-600">{message}</p>

// // //         <button
// // //           type="button"
// // //           onClick={handleLogout}
// // //           className="mt-6 rounded-xl bg-black px-5 py-3 text-white"
// // //         >
// // //           Logout
// // //         </button>
// // //       </div>
// // //     </main>
// // //   );
// // // }




// // "use client";

// // import { useEffect, useState } from "react";
// // import { onAuthStateChanged, signOut } from "firebase/auth";
// // import { useRouter } from "next/navigation";
// // import { auth } from "@/services/firebase/auth";
// // import {
// //   getCaptainByUid,
// //   subscribeToCaptain,
// //   type CaptainRecord,
// // } from "@/services/firebase/firestore";

// // export default function VerificationPage() {
// //   const router = useRouter();

// //   const [status, setStatus] = useState("LOADING");
// //   const [message, setMessage] = useState(
// //     "Checking your application status...",
// //   );

// //   useEffect(() => {
// //     let unsubscribeCaptain: (() => void) | undefined;
// //     let active = true;
// //     let lookupVersion = 0;

// //     const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
// //       const currentVersion = ++lookupVersion;

// //       unsubscribeCaptain?.();
// //       unsubscribeCaptain = undefined;

// //       if (!user) {
// //         router.replace("/");
// //         return;
// //       }

// //       setStatus("LOADING");
// //       setMessage("Checking your application status...");

// //       try {
// //         // Find the Captain using the Firebase Authentication UID.
// //         const captain = await getCaptainByUid(user.uid);

// //         if (!active || currentVersion !== lookupVersion) {
// //           return;
// //         }

// //         if (!captain) {
// //           setStatus("NOT_FOUND");
// //           setMessage(
// //             "Your Captain registration could not be found. Please contact support.",
// //           );
// //           return;
// //         }

// //         // queryFirestoreCollection returns the actual Firestore document ID
// //         // as `id`, even when the stored captainId field is incorrect.
// //         const captainDocumentId = (
// //           captain as CaptainRecord & { id?: string }
// //         ).id;

// //         if (!captainDocumentId) {
// //           setStatus("ERROR");
// //           setMessage(
// //             "We found your Captain record but could not identify its document ID. Please contact support.",
// //           );
// //           return;
// //         }

// //         unsubscribeCaptain = subscribeToCaptain(
// //           captainDocumentId,
// //           (latestCaptain) => {
// //             if (!active || currentVersion !== lookupVersion) {
// //               return;
// //             }

// //             if (!latestCaptain) {
// //               setStatus("NOT_FOUND");
// //               setMessage(
// //                 "Your Captain registration could not be found. Please contact support.",
// //               );
// //               return;
// //             }

// //             const verificationStatus = String(
// //               latestCaptain.verificationStatus ?? "PENDING",
// //             ).toUpperCase();

// //             const blockStatus = String(
// //               latestCaptain.accountBlockStatus ?? "PENDING_VERIFICATION",
// //             ).toUpperCase();

// //             const blockedStatuses = [
// //               "PENDING_VERIFICATION",
// //               "BLOCKED",
// //               "BLOCKED_DUE",
// //               "SUSPENDED",
// //             ];

// //             if (
// //               verificationStatus === "ACTIVE" &&
// //               !blockedStatuses.includes(blockStatus)
// //             ) {
// //               router.replace("/dashboard");
// //               return;
// //             }

// //             setStatus(verificationStatus);

// //             if (verificationStatus === "REJECTED") {
// //               setMessage(
// //                 "Your application was rejected. Please contact the JuOne team for the next steps.",
// //               );
// //             } else if (blockedStatuses.includes(blockStatus)) {
// //               setMessage(
// //                 "Your account is blocked or awaiting verification. Please contact the JuOne team if you need assistance.",
// //               );
// //             } else {
// //               setMessage(
// //                 "Your application is awaiting ERP verification. Please check again later.",
// //               );
// //             }
// //           },
// //         );
// //       } catch (error) {
// //         console.error("Unable to load Captain verification:", error);

// //         if (!active || currentVersion !== lookupVersion) {
// //           return;
// //         }

// //         setStatus("ERROR");
// //         setMessage(
// //           "We could not load your application status. Please check your connection and try again.",
// //         );
// //       }
// //     });

// //     return () => {
// //       active = false;
// //       lookupVersion++;
// //       unsubscribeAuth();
// //       unsubscribeCaptain?.();
// //     };
// //   }, [router]);

// //   async function handleLogout() {
// //     try {
// //       await signOut(auth);
// //       router.replace("/");
// //     } catch (error) {
// //       console.error("Logout failed:", error);
// //       setMessage("Unable to log out. Please try again.");
// //     }
// //   }

// //   return (
// //     <main className="min-h-screen bg-slate-50 p-6">
// //       <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
// //         <h1 className="text-2xl font-bold">
// //           Captain Verification
// //         </h1>

// //         <p className="mt-4 font-semibold">
// //           Status: {status}
// //         </p>

// //         <p className="mt-2 text-slate-600">{message}</p>

// //         <button
// //           type="button"
// //           onClick={handleLogout}
// //           className="mt-6 rounded-xl bg-black px-5 py-3 text-white"
// //         >
// //           Logout
// //         </button>
// //       </div>
// //     </main>
// //   );
// // }















// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { doc, onSnapshot } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { useCaptainUid } from "@/hooks/useActiveTrip";
// import type { VerificationStatus } from "@/types/captain-registration";

// const COPY: Record<VerificationStatus, { title: string; body: string }> = {
//   DRAFT: {
//     title: "Application not submitted",
//     body: "Finish your details and submit them for review.",
//   },
//   SUBMITTED: {
//     title: "Submitted",
//     body: "We have your documents. They are queued for review.",
//   },
//   PENDING: {
//     title: "Under review",
//     body: "The ERP team is checking your documents.",
//   },
//   ACTIVE: {
//     title: "Approved",
//     body: "You're verified. Choose a service to start.",
//   },
//   REJECTED: {
//     title: "Needs changes",
//     body: "One or more documents were rejected.",
//   },
// };

// export default function VerificationPage() {
//   const router = useRouter();
//   const uid = useCaptainUid();

//   const [c, setC] = useState<Record<string, any> | null | undefined>(
//     undefined
//   );

//   useEffect(
//     () =>
//       uid
//         ? onSnapshot(doc(db, "captains", uid), (s) =>
//             setC(s.data() ?? null)
//           )
//         : undefined,
//     [uid]
//   );

//   useEffect(() => {
//     if (c === undefined) return;

//     if (!c || c.verificationStatus === "DRAFT") {
//       router.replace("/register/captain");
//     }

//     if (c?.verificationStatus === "ACTIVE") {
//       router.replace("/select-service");
//     }
//   }, [c, router]);

//   if (c === undefined || c === null) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4">
//         <div className="flex flex-col items-center rounded-3xl border border-[#F0E5DC] bg-white px-10 py-9 shadow-sm">
//           <div className="h-11 w-11 animate-spin rounded-full border-[4px] border-[#F0E5DC] border-t-[#F47B20]" />
//           <p className="mt-4 text-sm font-semibold text-[#77716B]">
//             Checking your verification status...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   const status = c.verificationStatus as VerificationStatus;
//   const info = COPY[status];

//   const sla =
//     c.onboardingMode === "PACKERS_MOVERS"
//       ? "within 2 hours"
//       : "within 24 hours";

//   const rej = c.rejection as
//     | { reason?: string; documentId?: string; step?: string }
//     | undefined;

//   const docKey = rej?.documentId?.split("_").pop();

//   const isRejected = status === "REJECTED";
//   const isPending = status === "SUBMITTED" || status === "PENDING";

//   const statusStyle = isRejected
//     ? "border-red-200 bg-red-50 text-red-700"
//     : status === "ACTIVE"
//       ? "border-green-200 bg-green-50 text-green-700"
//       : "border-orange-200 bg-orange-50 text-orange-700";

//   return (
//     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">

//       {/* NAVY BLUE HERO */}
//       <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-7 text-white shadow-lg sm:px-6 sm:py-9 lg:px-8 lg:py-10">
//         <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F47B20]/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

//         <div className="relative w-full">
//           <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
//             <div className="flex items-center gap-4">
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-lg sm:h-16 sm:w-16">
//                 <img
//                   src="/logo_wordmark_.png"
//                   alt="JUOne"
//                   className="max-h-full max-w-full object-contain"
//                 />
//               </div>

//               <div>
//                 <p className="text-sm font-black tracking-wide text-white sm:text-base">
//                   JUONE CAPTAIN
//                 </p>
//                 <p className="mt-1 text-xs text-blue-100/75 sm:text-sm">
//                   Captain Partner Portal
//                 </p>
//               </div>
//             </div>

//             <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
//               <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//               <span className="text-xs font-bold text-white">
//                 APPLICATION STATUS
//               </span>
//             </div>
//           </div>

//           <div className="mt-9 max-w-3xl sm:mt-10">
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.17em] text-orange-100 sm:text-xs">
//               <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//               ACCOUNT VERIFICATION
//             </span>

//             <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
//               Verification{" "}
//               <span className="text-[#FF8A32]">Status</span>
//             </h1>

//             <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
//               Track your Captain application, document review and
//               verification updates in one place.
//             </p>

//             <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//       </header>

//       {/* MAIN CONTENT */}
//       <div className="w-full space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">

//         {/* STATUS OVERVIEW */}
//         <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
//           <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
//             <div className="flex min-w-0 items-start gap-4">
//               <div
//                 className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${
//                   isRejected
//                     ? "bg-red-50"
//                     : "bg-[#FFF0E3]"
//                 }`}
//               >
//                 {isRejected
//                   ? "⚠️"
//                   : status === "SUBMITTED"
//                     ? "📄"
//                     : status === "ACTIVE"
//                       ? "✓"
//                       : "🔍"}
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
//                   CURRENT APPLICATION STATUS
//                 </p>

//                 <h2 className="mt-2 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl lg:text-3xl">
//                   {info?.title ?? "Application Status"}
//                 </h2>

//                 <p className="mt-2 max-w-2xl text-sm leading-6 text-[#888078] sm:text-base">
//                   {info?.body ?? "Please check your application status."}
//                 </p>
//               </div>
//             </div>

//             <span
//               className={`inline-flex w-fit shrink-0 rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wider ${statusStyle}`}
//             >
//               {status}
//             </span>
//           </div>
//         </section>

//         {/* PENDING REVIEW TIMELINE */}
//         {isPending && (
//           <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="flex items-center gap-4 border-b border-[#F0E5DC] p-5 sm:p-6">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-2xl">
//                 ⏱️
//               </div>

//               <div>
//                 <h3 className="text-lg font-black text-[#142B49]">
//                   Review Timeline
//                 </h3>
//                 <p className="mt-1 text-sm text-[#888078]">
//                   Expected verification time
//                 </p>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:gap-8 lg:p-7">
//               <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-[#FFF2E7] to-white p-5 sm:p-6">
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#C66A19]">
//                   Expected completion
//                 </p>

//                 <p className="mt-3 text-3xl font-black text-[#D96510] sm:text-4xl">
//                   {sla}
//                 </p>

//                 <p className="mt-2 text-sm leading-6 text-[#888078]">
//                   Our ERP team is reviewing your submitted documents.
//                 </p>
//               </div>

//               <div className="flex items-start gap-4 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 sm:p-6">
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                   🔔
//                 </div>

//                 <div>
//                   <h4 className="font-extrabold text-[#142B49]">
//                     Stay Updated
//                   </h4>
//                   <p className="mt-2 text-sm leading-6 text-[#888078]">
//                     Please check back later for updates to your
//                     application.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* REJECTION DETAILS */}
//         {isRejected && (
//           <section className="w-full overflow-hidden rounded-3xl border border-red-200 bg-white shadow-sm">
//             <div className="flex items-center gap-4 border-b border-red-100 bg-red-50/70 p-5 sm:p-6">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-2xl">
//                 ⚠️
//               </div>

//               <div>
//                 <h3 className="text-lg font-black text-red-800">
//                   Action Required
//                 </h3>
//                 <p className="mt-1 text-sm text-red-600">
//                   Please review the feedback and update your documents.
//                 </p>
//               </div>
//             </div>

//             <div className="space-y-5 p-5 sm:p-6 lg:p-7">
//               <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
//                 <p className="text-[10px] font-black uppercase tracking-wider text-red-500">
//                   Rejection Reason
//                 </p>

//                 <p className="mt-3 text-sm leading-7 text-[#44403C] sm:text-base">
//                   {rej?.reason ?? "Please re-upload the document."}
//                 </p>
//               </div>

//               <Link
//                 className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-200/40 transition hover:brightness-105 sm:w-auto sm:min-w-[240px]"
//                 href={`/register/captain?step=${rej?.step ?? "documents"}${
//                   docKey ? `&doc=${docKey}` : ""
//                 }`}
//               >
//                 Fix and Resubmit
//                 <span className="text-lg">→</span>
//               </Link>
//             </div>
//           </section>
//         )}

//         {/* SECURITY INFORMATION */}
//         <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//             🔐
//           </div>

//           <div>
//             <h3 className="text-sm font-extrabold text-[#142B49]">
//               Your Information is Secure
//             </h3>

//             <p className="mt-1 text-sm leading-6 text-[#888078]">
//               Your registration and verification information is maintained
//               securely for your JUOne Captain account.
//             </p>
//           </div>
//         </section>

//         {/* FOOTER */}
//         <footer className="border-t border-[#F0E5DC] py-5 text-center">
//           <p className="text-[10px] font-bold tracking-[0.15em] text-[#A49A91]">
//             JUONE CAPTAIN · PARTNER REGISTRATION
//           </p>
//         </footer>

//       </div>
//     </main>
//   );
// }


























"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useCaptainUid } from "@/hooks/useActiveTrip";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";
import type { VerificationStatus } from "@/types/captain-registration";

const COPY: Record<
  VerificationStatus,
  { title: TranslationKey; body: TranslationKey }
> = {
  DRAFT: {
    title: "verificationDraftTitle",
    body: "verificationDraftBody",
  },
  SUBMITTED: {
    title: "verificationSubmittedTitle",
    body: "verificationSubmittedBody",
  },
  PENDING: {
    title: "verificationPendingTitle",
    body: "verificationPendingBody",
  },
  ACTIVE: {
    title: "verificationActiveTitle",
    body: "verificationActiveBody",
  },
  REJECTED: {
    title: "verificationRejectedTitle",
    body: "verificationRejectedBody",
  },
};

const STATUS_KEYS: Record<VerificationStatus, TranslationKey> = {
  DRAFT: "verificationStatusDraft",
  SUBMITTED: "verificationStatusSubmitted",
  PENDING: "verificationStatusPending",
  ACTIVE: "verificationStatusActive",
  REJECTED: "verificationStatusRejected",
};

export default function VerificationPage() {
  const router = useRouter();
  const uid = useCaptainUid();
  const { t } = useLanguage();

  const [c, setC] = useState<Record<string, any> | null | undefined>(
    undefined
  );

  useEffect(
    () =>
      uid
        ? onSnapshot(doc(db, "captains", uid), (s) =>
            setC(s.data() ?? null)
          )
        : undefined,
    [uid]
  );

  useEffect(() => {
    if (c === undefined) return;

    if (!c || c.verificationStatus === "DRAFT") {
      router.replace("/register/captain");
    }

    if (c?.verificationStatus === "ACTIVE") {
      router.replace("/select-service");
    }
  }, [c, router]);

  if (c === undefined || c === null) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4">
        <div className="flex flex-col items-center rounded-3xl border border-[#F0E5DC] bg-white px-10 py-9 shadow-sm">
          <div className="h-11 w-11 animate-spin rounded-full border-[4px] border-[#F0E5DC] border-t-[#F47B20]" />
          <p className="mt-4 text-sm font-semibold text-[#77716B]">
            {t("verificationChecking")}
          </p>
        </div>
      </main>
    );
  }

  const status = c.verificationStatus as VerificationStatus;
  const info = COPY[status];

  const sla =
    c.onboardingMode === "PACKERS_MOVERS"
      ? t("verificationWithin2Hours")
      : t("verificationWithin24Hours");

  const rej = c.rejection as
    | { reason?: string; documentId?: string; step?: string }
    | undefined;

  const docKey = rej?.documentId?.split("_").pop();

  const isRejected = status === "REJECTED";
  const isPending = status === "SUBMITTED" || status === "PENDING";

  const statusStyle = isRejected
    ? "border-red-200 bg-red-50 text-red-700"
    : status === "ACTIVE"
      ? "border-green-200 bg-green-50 text-green-700"
      : "border-orange-200 bg-orange-50 text-orange-700";

  const statusTitle = COPY[status]
    ? t(COPY[status].title)
    : t("verificationApplicationStatus");

  const statusBody = COPY[status]
    ? t(COPY[status].body)
    : t("verificationDefaultBody");

  const localizedStatus = STATUS_KEYS[status]
    ? t(STATUS_KEYS[status])
    : status;

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">
      {/* NAVY BLUE HERO */}
      <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-7 text-white shadow-lg sm:px-6 sm:py-9 lg:px-8 lg:py-10">
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F47B20]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

        <div className="relative w-full">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-lg sm:h-16 sm:w-16">
                <img
                  src="/logo_wordmark_.png"
                  alt="JUOne"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div>
                <p className="text-sm font-black tracking-wide text-white sm:text-base">
                  JUONE CAPTAIN
                </p>
                <p className="mt-1 text-xs text-blue-100/75 sm:text-sm">
                  {t("verificationPortalName")}
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
              <span className="text-xs font-bold text-white">
                {t("verificationApplicationStatus")}
              </span>
            </div>
          </div>

          <div className="mt-9 max-w-3xl sm:mt-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.17em] text-orange-100 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
              {t("verificationAccountVerification")}
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t("verificationTitle")}{" "}
              <span className="text-[#FF8A32]">
                {t("verificationStatus")}
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
              {t("verificationHeroDescription")}
            </p>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
      </header>

      {/* MAIN CONTENT */}
      <div className="w-full space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">
        {/* STATUS OVERVIEW */}
        <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div className="flex min-w-0 items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl ${
                  isRejected ? "bg-red-50" : "bg-[#FFF0E3]"
                }`}
              >
                {isRejected
                  ? "⚠️"
                  : status === "SUBMITTED"
                    ? "📄"
                    : status === "ACTIVE"
                      ? "✓"
                      : "🔍"}
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
                  {t("verificationCurrentStatus")}
                </p>

                <h2 className="mt-2 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl lg:text-3xl">
                  {statusTitle}
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#888078] sm:text-base">
                  {statusBody}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex w-fit shrink-0 rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wider ${statusStyle}`}
            >
              {localizedStatus}
            </span>
          </div>
        </section>

        {/* PENDING REVIEW TIMELINE */}
        {isPending && (
          <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="flex items-center gap-4 border-b border-[#F0E5DC] p-5 sm:p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-2xl">
                ⏱️
              </div>

              <div>
                <h3 className="text-lg font-black text-[#142B49]">
                  {t("verificationReviewTimeline")}
                </h3>
                <p className="mt-1 text-sm text-[#888078]">
                  {t("verificationExpectedTime")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:gap-8 lg:p-7">
              <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-[#FFF2E7] to-white p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C66A19]">
                  {t("verificationExpectedCompletion")}
                </p>

                <p className="mt-3 text-3xl font-black text-[#D96510] sm:text-4xl">
                  {sla}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#888078]">
                  {t("verificationTeamReviewing")}
                </p>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 sm:p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  🔔
                </div>

                <div>
                  <h4 className="font-extrabold text-[#142B49]">
                    {t("verificationStayUpdated")}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-[#888078]">
                    {t("verificationCheckLater")}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* REJECTION DETAILS */}
        {isRejected && (
          <section className="w-full overflow-hidden rounded-3xl border border-red-200 bg-white shadow-sm">
            <div className="flex items-center gap-4 border-b border-red-100 bg-red-50/70 p-5 sm:p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-2xl">
                ⚠️
              </div>

              <div>
                <h3 className="text-lg font-black text-red-800">
                  {t("verificationActionRequired")}
                </h3>
                <p className="mt-1 text-sm text-red-600">
                  {t("verificationUpdateDocuments")}
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6 lg:p-7">
              <div className="rounded-2xl border border-red-100 bg-red-50/50 p-5">
                <p className="text-[10px] font-black uppercase tracking-wider text-red-500">
                  {t("verificationRejectionReason")}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#44403C] sm:text-base">
                  {rej?.reason ?? t("verificationDefaultRejectionReason")}
                </p>
              </div>

              <Link
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-200/40 transition hover:brightness-105 sm:w-auto sm:min-w-[240px]"
                href={`/register/captain?step=${rej?.step ?? "documents"}${
                  docKey ? `&doc=${docKey}` : ""
                }`}
              >
                {t("verificationFixResubmit")}
                <span className="text-lg">→</span>
              </Link>
            </div>
          </section>
        )}

        {/* SECURITY INFORMATION */}
        <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
            🔐
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-[#142B49]">
              {t("verificationInformationSecure")}
            </h3>

            <p className="mt-1 text-sm leading-6 text-[#888078]">
              {t("verificationSecurityDescription")}
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#F0E5DC] py-5 text-center">
          <p className="text-[10px] font-bold tracking-[0.15em] text-[#A49A91]">
            JUONE CAPTAIN · {t("verificationFooter")}
          </p>
        </footer>
      </div>
    </main>
  );
}