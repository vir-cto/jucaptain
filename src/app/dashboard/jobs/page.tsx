
// "use client";

// import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   collection,
//   onSnapshot,
//   query,
//   where,
//   type Timestamp,
// } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";

// import BottomNavigation from "@/components/common/BottomNavigation";
// import { auth, db, functions } from "@/lib/firebase";

// type ServiceType =
//   | "DELIVERY"
//   | "RIDE"
//   | "RENTALS"
//   | "PACKERS_MOVERS"
//   | "LOGISTICS";

// type JobOffer = {
//   id: string;
//   source: "order_assignments" | "job_offers";
//   captainId: string;
//   status: string;
//   serviceType: ServiceType;
//   orderId?: string;
//   jobId?: string;
//   assignmentId: string;
//   title: string;
//   subtitle: string;
//   amountLabel?: string;
//   createdAt: Timestamp | null;
// };

// const SERVICE_LABEL: Record<ServiceType, string> = {
//   DELIVERY: "Delivery",
//   RIDE: "Ride",
//   RENTALS: "Rentals",
//   PACKERS_MOVERS: "Packers & Movers",
//   LOGISTICS: "Logistics",
// };

// const acceptOffer = httpsCallable<
//   { orderId: string },
//   { success?: boolean }
// >(functions, "acceptOffer");

// function formatTime(ts: Timestamp | null): string {
//   if (!ts) return "Just now";

//   return ts.toDate().toLocaleString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// }

// function ServiceIcon({ service }: { service: ServiceType }) {
//   const common = {
//     width: 25,
//     height: 25,
//     viewBox: "0 0 24 24",
//     fill: "none",
//     stroke: "currentColor",
//     strokeWidth: 1.8,
//     strokeLinecap: "round" as const,
//     strokeLinejoin: "round" as const,
//   };

//   switch (service) {
//     case "DELIVERY":
//       return (
//         <svg {...common}>
//           <path d="M3 7h11v11H3z" />
//           <path d="M14 11h4l3 3v4h-7z" />
//           <circle cx="7.5" cy="18" r="1.5" />
//           <circle cx="17.5" cy="18" r="1.5" />
//         </svg>
//       );

//     case "RIDE":
//       return (
//         <svg {...common}>
//           <path d="M5 16l1-5 2-3h8l2 3 1 5" />
//           <path d="M4 16h16v3H4z" />
//           <path d="M7 11h10" />
//           <circle cx="7.5" cy="17" r="1" />
//           <circle cx="16.5" cy="17" r="1" />
//         </svg>
//       );

//     case "RENTALS":
//       return (
//         <svg {...common}>
//           <path d="M3 21h18" />
//           <path d="M5 21V5l7-3 7 3v16" />
//           <path d="M9 9h1" />
//           <path d="M14 9h1" />
//           <path d="M9 13h1" />
//           <path d="M14 13h1" />
//           <path d="M10 21v-4h4v4" />
//         </svg>
//       );

//     case "PACKERS_MOVERS":
//       return (
//         <svg {...common}>
//           <path d="M3 7l9-4 9 4-9 4z" />
//           <path d="M3 7v10l9 4 9-4V7" />
//           <path d="M12 11v10" />
//           <path d="M7.5 5l9 4" />
//         </svg>
//       );

//     case "LOGISTICS":
//       return (
//         <svg {...common}>
//           <path d="M2 7h12v11H2z" />
//           <path d="M14 11h4l4 4v3h-8z" />
//           <circle cx="6" cy="18" r="1.5" />
//           <circle cx="18" cy="18" r="1.5" />
//           <path d="M5 10h6" />
//         </svg>
//       );

//     default:
//       return (
//         <svg {...common}>
//           <circle cx="12" cy="12" r="9" />
//           <path d="M12 8v8M8 12h8" />
//         </svg>
//       );
//   }
// }

// function JobsContent() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [offers, setOffers] = useState<JobOffer[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [acceptingId, setAcceptingId] = useState<string | null>(null);

//   const focusOrderId = searchParams.get("orderId");
//   const focusJobId = searchParams.get("jobId");

//   useEffect(() => {
//     let stopAssignments: (() => void) | undefined;
//     let stopJobOffers: (() => void) | undefined;

//     const stopAuth = onAuthStateChanged(auth, (user) => {
//       stopAssignments?.();
//       stopJobOffers?.();

//       stopAssignments = undefined;
//       stopJobOffers = undefined;

//       setOffers([]);
//       setError("");
//       setLoading(true);

//       if (!user) {
//         setCaptainId(null);
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       const id = user.uid;
//       setCaptainId(id);

//       const deliveryQuery = query(
//         collection(db, "order_assignments"),
//         where("captainId", "==", id),
//         where("status", "==", "OFFERED")
//       );

//       const jobsQuery = query(
//         collection(db, "offers"),
//         where("captainId", "==", id),
//         where("status", "==", "OFFERED")
//       );

//       const mergeOffers = (
//         deliveryDocs: JobOffer[],
//         jobDocs: JobOffer[]
//       ) => {
//         const merged = [...deliveryDocs, ...jobDocs].sort((a, b) => {
//           const ta = a.createdAt?.toMillis() ?? 0;
//           const tb = b.createdAt?.toMillis() ?? 0;
//           return tb - ta;
//         });

//         setOffers(merged);
//         setLoading(false);
//       };

//       let deliveryList: JobOffer[] = [];
//       let jobList: JobOffer[] = [];

//       stopAssignments = onSnapshot(
//         deliveryQuery,
//         (snap) => {
//           deliveryList = snap.docs.map((d) => {
//             const data = d.data();

//             return {
//               id: d.id,
//               source: "order_assignments" as const,
//               captainId: data.captainId,
//               status: data.status,
//               serviceType: "DELIVERY" as const,
//               orderId: data.orderId as string,
//               assignmentId: data.assignmentId ?? d.id,
//               title: "Delivery available",
//               subtitle: `Order #${data.orderId ?? d.id}`,
//               createdAt:
//                 data.createdAt &&
//                 typeof data.createdAt.toDate === "function"
//                   ? data.createdAt
//                   : null,
//             };
//           });

//           mergeOffers(deliveryList, jobList);
//         },
//         (err) => {
//           console.error(err);

//           setError(
//             err.code === "permission-denied"
//               ? "Permission denied reading delivery offers."
//               : "Unable to load delivery offers."
//           );

//           setLoading(false);
//         }
//       );

//       stopJobOffers = onSnapshot(
//         jobsQuery,
//         (snap) => {
//           jobList = snap.docs.map((d) => {
//             const data = d.data();

//             const serviceType = (
//               data.service ||
//               data.serviceType ||
//               "RIDE"
//             ) as ServiceType;

//             return {
//               id: d.id,
//               source: "job_offers" as const,
//               captainId: data.captainId,
//               status: data.status,
//               serviceType,
//               orderId: data.orderId as string,
//               jobId:
//                 (data.jobId as string) || (data.orderId as string),
//               assignmentId: data.assignmentId ?? d.id,
//               title:
//                 data.title ||
//                 `${SERVICE_LABEL[serviceType] ?? "Job"} available`,
//               subtitle:
//                 data.subtitle ||
//                 data.pickupAddress ||
//                 `Job #${data.jobId ?? d.id}`,
//               amountLabel: data.amountLabel,
//               createdAt:
//                 data.createdAt &&
//                 typeof data.createdAt.toDate === "function"
//                   ? data.createdAt
//                   : null,
//             };
//           });

//           mergeOffers(deliveryList, jobList);
//         },
//         (err) => {
//           if (err.code !== "permission-denied") {
//             console.warn("job_offers listener:", err);
//           }

//           jobList = [];
//           mergeOffers(deliveryList, jobList);
//         }
//       );
//     });

//     return () => {
//       stopAssignments?.();
//       stopJobOffers?.();
//       stopAuth();
//     };
//   }, [router]);

//   const handleAccept = useCallback(
//     async (offer: JobOffer) => {
//       if (acceptingId) return;

//       setAcceptingId(offer.id);
//       setError("");

//       try {
//         if (!offer.orderId) {
//           throw new Error("This job has no order.");
//         }

//         await acceptOffer({ orderId: offer.orderId });
//         router.push("/dashboard");
//       } catch (err: unknown) {
//         const message =
//           err && typeof err === "object" && "message" in err
//             ? String((err as { message: string }).message)
//             : "Unable to accept this job.";

//         setError(message);
//       } finally {
//         setAcceptingId(null);
//       }
//     },
//     [acceptingId, router]
//   );

//   const highlighted = useMemo(() => {
//     if (!focusOrderId && !focusJobId) return null;

//     return offers.find(
//       (offer) =>
//         (focusOrderId && offer.orderId === focusOrderId) ||
//         (focusJobId && offer.jobId === focusJobId)
//     );
//   }, [offers, focusOrderId, focusJobId]);

//   return (
//     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6] pb-28">

//       {/* FULL-WIDTH HEADER */}
//       <header className="w-full border-b border-[#F0E5DC] bg-white px-4 py-5 shadow-sm sm:px-6 lg:px-8">
//         <div className="w-full">
//           <Link
//             href="/dashboard"
//             className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#C66A19] transition hover:text-[#D96510]"
//           >
//             <span className="text-lg">←</span>
//             Back to Home
//           </Link>

//           {/* HERO BANNER */}
//           <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 text-white shadow-[0_10px_30px_rgba(20,43,73,0.13)] sm:rounded-[26px] sm:p-7 lg:p-9">
//             <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
//             <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

//             <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
//               <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">
//                 <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-white shadow-md shadow-orange-900/20 sm:h-[72px] sm:w-[72px]">
//                   <svg
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.8"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="h-8 w-8 sm:h-10 sm:w-10"
//                     aria-hidden="true"
//                   >
//                     <rect x="3" y="7" width="18" height="14" rx="2" />
//                     <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
//                     <path d="M3 12h18M10 12v2h4v-2" />
//                   </svg>
//                 </div>

//                 <div className="min-w-0">
//                   <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-200 sm:text-sm">
//                     JUONE CAPTAIN
//                   </p>

//                   <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//                     Available Jobs
//                   </h1>

//                   <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-blue-100/85 sm:text-base sm:leading-7">
//                     Delivery, rides, rentals, packers & movers, and logistics offers.
//                     Accept quickly — first captain wins.
//                   </p>

//                   <div className="mt-4 h-1.5 w-16 rounded-full bg-[#F47B20]" />
//                 </div>
//               </div>

//               {offers.length > 0 && (
//                 <div className="flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-3">
//                   <span className="relative flex h-2.5 w-2.5">
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-300 opacity-50" />
//                     <span className="relative h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//                   </span>

//                   <span className="text-xs font-extrabold text-white sm:text-sm">
//                     {offers.length} Live Offers
//                   </span>
//                 </div>
//               )}
//             </div>

//             <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//           </section>
//         </div>
//       </header>

//       {/* FULL-WIDTH MAIN CONTENT */}
//       <section className="w-full space-y-5 px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">

//         {/* ERROR */}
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
//           <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white px-5 py-12 text-center shadow-sm">
//             <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

//             <p className="mt-4 text-sm font-semibold text-[#77716B]">
//               Loading offers...
//             </p>
//           </div>
//         ) : !captainId ? (
//           /* SIGN IN REQUIRED */
//           <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white p-6 text-center shadow-sm">
//             <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#D96510]">
//               <svg
//                 viewBox="0 0 24 24"
//                 width="30"
//                 height="30"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <rect x="4" y="10" width="16" height="11" rx="2" />
//                 <path d="M8 10V7a4 4 0 0 1 8 0v3" />
//                 <path d="M12 14v3" />
//               </svg>
//             </div>

//             <h2 className="mt-4 text-lg font-extrabold text-[#142B49]">
//               Sign in required
//             </h2>

//             <p className="mt-2 max-w-sm text-sm leading-6 text-[#888078]">
//               Please sign in to view available jobs.
//             </p>
//           </div>
//         ) : offers.length === 0 ? (
//           /* EMPTY STATE */
//           <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-[#F0E5DC] bg-white px-5 py-14 text-center shadow-sm">
//             <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF1E6] text-[#D96510]">
//               <svg
//                 viewBox="0 0 24 24"
//                 width="38"
//                 height="38"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.6"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <path d="M4 8h16v12H4z" />
//                 <path d="M4 8l3-4h10l3 4" />
//                 <path d="M9 13h6" />
//                 <path d="M12 11v4" />
//               </svg>
//             </div>

//             <h2 className="mt-5 text-xl font-extrabold text-[#142B49]">
//               No open offers
//             </h2>

//             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888078]">
//               Stay online on the Home screen. New delivery, ride, rental,
//               packers & movers, and logistics jobs will appear here.
//             </p>

//             <Link
//               href="/dashboard"
//               className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105"
//             >
//               Go to Home
//             </Link>
//           </div>
//         ) : (
//           /* OFFER LIST */
//           <div className="w-full space-y-5">
//             <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
//               <div>
//                 <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#D96510]">
//                   JOB OPPORTUNITIES
//                 </p>

//                 <h2 className="mt-1 text-lg font-extrabold text-[#142B49] sm:text-xl">
//                   New opportunities
//                 </h2>

//                 <p className="mt-1 text-sm text-[#888078]">
//                   Review the details and accept a job.
//                 </p>
//               </div>

//               <span className="rounded-full border border-[#F5DCC7] bg-[#FFF2E8] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
//                 {offers.length} available
//               </span>
//             </div>

//             <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2 2xl:grid-cols-3">
//               {offers.map((offer) => {
//                 const isFocus =
//                   highlighted?.id === offer.id ||
//                   (focusOrderId && offer.orderId === focusOrderId) ||
//                   (focusJobId && offer.jobId === focusJobId);

//                 return (
//                   <article
//                     key={offer.id}
//                     className={`flex w-full min-w-0 flex-col overflow-hidden rounded-[24px] border shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
//                       isFocus
//                         ? "border-[#F47B20] bg-[#FFF8F1] ring-2 ring-orange-200"
//                         : "border-[#F0E5DC] bg-white"
//                     }`}
//                   >
//                     <div className="flex-1 p-5 sm:p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#D96510] sm:h-14 sm:w-14">
//                           <ServiceIcon service={offer.serviceType} />
//                         </div>

//                         <div className="min-w-0 flex-1">
//                           <div className="flex flex-wrap items-center gap-2">
//                             <h3 className="break-words text-base font-extrabold text-[#142B49] sm:text-lg">
//                               {offer.title}
//                             </h3>

//                             <span className="rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#C66A19]">
//                               {SERVICE_LABEL[offer.serviceType] ?? "Other"}
//                             </span>
//                           </div>

//                           <p className="mt-2 break-words text-sm leading-6 text-[#625C56]">
//                             {offer.subtitle}
//                           </p>

//                           {offer.amountLabel && (
//                             <p className="mt-3 text-sm font-extrabold text-emerald-700">
//                               {offer.amountLabel}
//                             </p>
//                           )}

//                           <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#99918A]">
//                             <svg
//                               viewBox="0 0 24 24"
//                               width="15"
//                               height="15"
//                               fill="none"
//                               stroke="currentColor"
//                               strokeWidth="1.8"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                             >
//                               <circle cx="12" cy="12" r="9" />
//                               <path d="M12 7v5l3 2" />
//                             </svg>
//                             {formatTime(offer.createdAt)}
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="border-t border-[#F0E5DC] bg-[#FFFAF6] p-4 sm:px-5">
//                       <button
//                         type="button"
//                         disabled={acceptingId === offer.id}
//                         onClick={() => void handleAccept(offer)}
//                         className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-4 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
//                       >
//                         {acceptingId === offer.id ? (
//                           <>
//                             <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
//                             Accepting...
//                           </>
//                         ) : (
//                           <>
//                             Accept job
//                             <svg
//                               viewBox="0 0 24 24"
//                               width="17"
//                               height="17"
//                               fill="none"
//                               stroke="currentColor"
//                               strokeWidth="2"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                             >
//                               <path d="M5 12h14" />
//                               <path d="m13 6 6 6-6 6" />
//                             </svg>
//                           </>
//                         )}
//                       </button>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </section>

//       <BottomNavigation />
//     </main>
//   );
// }

// export default function JobsPage() {
//   return (
//     <Suspense
//       fallback={
//         <main className="min-h-screen w-full bg-[#FFFAF6] p-5">
//           <div className="w-full rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm">
//             <div className="flex items-center gap-3">
//               <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#F0E5DC] border-t-[#F47B20]" />
//               <p className="text-sm font-medium text-[#77716B]">
//                 Loading jobs...
//               </p>
//             </div>
//           </div>
//         </main>
//       }
//     >
//       <JobsContent />
//     </Suspense>
//   );
// }




























"use client";
import type { TranslationKey } from "@/i18n/translations/en";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  onSnapshot,
  query,
  where,
  type Timestamp,
} from "firebase/firestore";
import { httpsCallable } from "firebase/functions";

import BottomNavigation from "@/components/common/BottomNavigation";
import { auth, db, functions } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

type ServiceType =
  | "DELIVERY"
  | "RIDE"
  | "RENTALS"
  | "PACKERS_MOVERS"
  | "LOGISTICS";

type JobOffer = {
  id: string;
  source: "order_assignments" | "job_offers";
  captainId: string;
  status: string;
  serviceType: ServiceType;
  orderId?: string;
  jobId?: string;
  assignmentId: string;
  title: string;
  subtitle: string;
  amountLabel?: string;
  createdAt: Timestamp | null;
};

const acceptOffer = httpsCallable<
  { orderId: string },
  { success?: boolean }
>(functions, "acceptOffer");

function getServiceLabel(
  service: ServiceType,
  t: (key: any) => string
): string {
  const labels: Record<ServiceType, string> = {
    DELIVERY: t("jobsServiceDelivery"),
    RIDE: t("jobsServiceRide"),
    RENTALS: t("jobsServiceRentals"),
    PACKERS_MOVERS: t("jobsServicePackersMovers"),
    LOGISTICS: t("jobsServiceLogistics"),
  };

  return labels[service] ?? t("jobsOther");
}

function formatTime(
  ts: Timestamp | null,
  t: (key: any) => string
): string {
  if (!ts) return t("jobsJustNow");

  return ts.toDate().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ServiceIcon({ service }: { service: ServiceType }) {
  const common = {
    width: 25,
    height: 25,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (service) {
    case "DELIVERY":
      return (
        <svg {...common}>
          <path d="M3 7h11v11H3z" />
          <path d="M14 11h4l3 3v4h-7z" />
          <circle cx="7.5" cy="18" r="1.5" />
          <circle cx="17.5" cy="18" r="1.5" />
        </svg>
      );

    case "RIDE":
      return (
        <svg {...common}>
          <path d="M5 16l1-5 2-3h8l2 3 1 5" />
          <path d="M4 16h16v3H4z" />
          <path d="M7 11h10" />
          <circle cx="7.5" cy="17" r="1" />
          <circle cx="16.5" cy="17" r="1" />
        </svg>
      );

    case "RENTALS":
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M5 21V5l7-3 7 3v16" />
          <path d="M9 9h1" />
          <path d="M14 9h1" />
          <path d="M9 13h1" />
          <path d="M14 13h1" />
          <path d="M10 21v-4h4v4" />
        </svg>
      );

    case "PACKERS_MOVERS":
      return (
        <svg {...common}>
          <path d="M3 7l9-4 9 4-9 4z" />
          <path d="M3 7v10l9 4 9-4V7" />
          <path d="M12 11v10" />
          <path d="M7.5 5l9 4" />
        </svg>
      );

    case "LOGISTICS":
      return (
        <svg {...common}>
          <path d="M2 7h12v11H2z" />
          <path d="M14 11h4l4 4v3h-8z" />
          <circle cx="6" cy="18" r="1.5" />
          <circle cx="18" cy="18" r="1.5" />
          <path d="M5 10h6" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
  }
}

function JobsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [offers, setOffers] = useState<JobOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [acceptingId, setAcceptingId] = useState<string | null>(null);

  const focusOrderId = searchParams.get("orderId");
  const focusJobId = searchParams.get("jobId");

  useEffect(() => {
    let stopAssignments: (() => void) | undefined;
    let stopJobOffers: (() => void) | undefined;

    const stopAuth = onAuthStateChanged(auth, (user) => {
      stopAssignments?.();
      stopJobOffers?.();

      stopAssignments = undefined;
      stopJobOffers = undefined;

      setOffers([]);
      setError("");
      setLoading(true);

      if (!user) {
        setCaptainId(null);
        setLoading(false);
        router.replace("/");
        return;
      }

      const id = user.uid;
      setCaptainId(id);

      const deliveryQuery = query(
        collection(db, "order_assignments"),
        where("captainId", "==", id),
        where("status", "==", "OFFERED")
      );

      const jobsQuery = query(
        collection(db, "offers"),
        where("captainId", "==", id),
        where("status", "==", "OFFERED")
      );

      const mergeOffers = (
        deliveryDocs: JobOffer[],
        jobDocs: JobOffer[]
      ) => {
        const merged = [...deliveryDocs, ...jobDocs].sort((a, b) => {
          const ta = a.createdAt?.toMillis() ?? 0;
          const tb = b.createdAt?.toMillis() ?? 0;
          return tb - ta;
        });

        setOffers(merged);
        setLoading(false);
      };

      let deliveryList: JobOffer[] = [];
      let jobList: JobOffer[] = [];

      stopAssignments = onSnapshot(
        deliveryQuery,
        (snap) => {
          deliveryList = snap.docs.map((d) => {
            const data = d.data();

            return {
              id: d.id,
              source: "order_assignments" as const,
              captainId: data.captainId,
              status: data.status,
              serviceType: "DELIVERY" as const,
              orderId: data.orderId as string,
              assignmentId: data.assignmentId ?? d.id,
              title: t("jobsDeliveryAvailable"),
              subtitle: `${t("jobsOrderNumber")} #${data.orderId ?? d.id}`,
              createdAt:
                data.createdAt &&
                typeof data.createdAt.toDate === "function"
                  ? data.createdAt
                  : null,
            };
          });

          mergeOffers(deliveryList, jobList);
        },
        (err) => {
          console.error(err);

          setError(
            err.code === "permission-denied"
              ? t("jobsDeliveryPermissionDenied")
              : t("jobsDeliveryLoadFailed")
          );

          setLoading(false);
        }
      );

      stopJobOffers = onSnapshot(
        jobsQuery,
        (snap) => {
          jobList = snap.docs.map((d) => {
            const data = d.data();

            const serviceType = (
              data.service ||
              data.serviceType ||
              "RIDE"
            ) as ServiceType;

            const title =
              data.title ||
              `${getServiceLabel(serviceType, t)} ${t("jobsAvailable")}`;

            return {
              id: d.id,
              source: "job_offers" as const,
              captainId: data.captainId,
              status: data.status,
              serviceType,
              orderId: data.orderId as string,
              jobId:
                (data.jobId as string) || (data.orderId as string),
              assignmentId: data.assignmentId ?? d.id,
              title,
              subtitle:
                data.subtitle ||
                data.pickupAddress ||
                `${t("jobsJobNumber")} #${data.jobId ?? d.id}`,
              amountLabel: data.amountLabel,
              createdAt:
                data.createdAt &&
                typeof data.createdAt.toDate === "function"
                  ? data.createdAt
                  : null,
            };
          });

          mergeOffers(deliveryList, jobList);
        },
        (err) => {
          if (err.code !== "permission-denied") {
            console.warn("job_offers listener:", err);
          }

          jobList = [];
          mergeOffers(deliveryList, jobList);
        }
      );
    });

    return () => {
      stopAssignments?.();
      stopJobOffers?.();
      stopAuth();
    };
  }, [router, t]);

  const handleAccept = useCallback(
    async (offer: JobOffer) => {
      if (acceptingId) return;

      setAcceptingId(offer.id);
      setError("");

      try {
        if (!offer.orderId) {
          throw new Error(t("jobsNoOrder"));
        }

        await acceptOffer({ orderId: offer.orderId });
        router.push("/dashboard");
      } catch (err: unknown) {
        const message =
          err && typeof err === "object" && "message" in err
            ? String((err as { message: string }).message)
            : t("jobsAcceptFailed");

        setError(message);
      } finally {
        setAcceptingId(null);
      }
    },
    [acceptingId, router, t]
  );

  const highlighted = useMemo(() => {
    if (!focusOrderId && !focusJobId) return null;

    return offers.find(
      (offer) =>
        (focusOrderId && offer.orderId === focusOrderId) ||
        (focusJobId && offer.jobId === focusJobId)
    );
  }, [offers, focusOrderId, focusJobId]);

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6] pb-28">
      <header className="w-full border-b border-[#F0E5DC] bg-white px-4 py-5 shadow-sm sm:px-6 lg:px-8">
        <div className="w-full">
          <Link
            href="/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#C66A19] transition hover:text-[#D96510]"
          >
            <span className="text-lg">←</span>
            {t("jobsBackHome")}
          </Link>

          <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 text-white shadow-[0_10px_30px_rgba(20,43,73,0.13)] sm:rounded-[26px] sm:p-7 lg:p-9">
            <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex min-w-0 items-start gap-4 sm:items-center sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-white shadow-md shadow-orange-900/20 sm:h-[72px] sm:w-[72px]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 sm:h-10 sm:w-10"
                    aria-hidden="true"
                  >
                    <rect x="3" y="7" width="18" height="14" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M3 12h18M10 12v2h4v-2" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.16em] text-orange-200 sm:text-sm">
                    JUONE CAPTAIN
                  </p>

                  <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {t("jobsAvailableTitle")}
                  </h1>

                  <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-blue-100/85 sm:text-base sm:leading-7">
                    {t("jobsHeroDescription")}
                  </p>

                  <div className="mt-4 h-1.5 w-16 rounded-full bg-[#F47B20]" />
                </div>
              </div>

              {offers.length > 0 && (
                <div className="flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-300 opacity-50" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
                  </span>

                  <span className="text-xs font-extrabold text-white sm:text-sm">
                    {offers.length} {t("jobsLiveOffers")}
                  </span>
                </div>
              )}
            </div>

            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
          </section>
        </div>
      </header>

      <section className="w-full space-y-5 px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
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
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white px-5 py-12 text-center shadow-sm">
            <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

            <p className="mt-4 text-sm font-semibold text-[#77716B]">
              {t("jobsLoading")}
            </p>
          </div>
        ) : !captainId ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white p-6 text-center shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#D96510]">
              <svg
                viewBox="0 0 24 24"
                width="30"
                height="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                <path d="M12 14v3" />
              </svg>
            </div>

            <h2 className="mt-4 text-lg font-extrabold text-[#142B49]">
              {t("jobsSignInRequired")}
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#888078]">
              {t("jobsSignInDescription")}
            </p>
          </div>
        ) : offers.length === 0 ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-[#F0E5DC] bg-white px-5 py-14 text-center shadow-sm">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF1E6] text-[#D96510]">
              <svg
                viewBox="0 0 24 24"
                width="38"
                height="38"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 8h16v12H4z" />
                <path d="M4 8l3-4h10l3 4" />
                <path d="M9 13h6" />
                <path d="M12 11v4" />
              </svg>
            </div>

            <h2 className="mt-5 text-xl font-extrabold text-[#142B49]">
              {t("jobsNoOpenOffers")}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888078]">
              {t("jobsEmptyDescription")}
            </p>

            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105"
            >
              {t("jobsGoToHome")}
            </Link>
          </div>
        ) : (
          <div className="w-full space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#D96510]">
                  {t("jobsOpportunitiesLabel")}
                </p>

                <h2 className="mt-1 text-lg font-extrabold text-[#142B49] sm:text-xl">
                  {t("jobsNewOpportunities")}
                </h2>

                <p className="mt-1 text-sm text-[#888078]">
                  {t("jobsReviewAndAccept")}
                </p>
              </div>

              <span className="rounded-full border border-[#F5DCC7] bg-[#FFF2E8] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
                {offers.length} {t("jobsAvailableCount")}
              </span>
            </div>

            <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2 2xl:grid-cols-3">
              {offers.map((offer) => {
                const isFocus =
                  highlighted?.id === offer.id ||
                  (focusOrderId && offer.orderId === focusOrderId) ||
                  (focusJobId && offer.jobId === focusJobId);

                return (
                  <article
                    key={offer.id}
                    className={`flex w-full min-w-0 flex-col overflow-hidden rounded-[24px] border shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                      isFocus
                        ? "border-[#F47B20] bg-[#FFF8F1] ring-2 ring-orange-200"
                        : "border-[#F0E5DC] bg-white"
                    }`}
                  >
                    <div className="flex-1 p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-[#D96510] sm:h-14 sm:w-14">
                          <ServiceIcon service={offer.serviceType} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="break-words text-base font-extrabold text-[#142B49] sm:text-lg">
                              {offer.title}
                            </h3>

                            <span className="rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#C66A19]">
                              {getServiceLabel(offer.serviceType, t)}
                            </span>
                          </div>

                          <p className="mt-2 break-words text-sm leading-6 text-[#625C56]">
                            {offer.subtitle}
                          </p>

                          {offer.amountLabel && (
                            <p className="mt-3 text-sm font-extrabold text-emerald-700">
                              {offer.amountLabel}
                            </p>
                          )}

                          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#99918A]">
                            <svg
                              viewBox="0 0 24 24"
                              width="15"
                              height="15"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="12" cy="12" r="9" />
                              <path d="M12 7v5l3 2" />
                            </svg>
                            {formatTime(offer.createdAt, t)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#F0E5DC] bg-[#FFFAF6] p-4 sm:px-5">
                      <button
                        type="button"
                        disabled={acceptingId === offer.id}
                        onClick={() => void handleAccept(offer)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-4 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {acceptingId === offer.id ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                            {t("jobsAccepting")}
                          </>
                        ) : (
                          <>
                            {t("jobsAcceptJob")}
                            <svg
                              viewBox="0 0 24 24"
                              width="17"
                              height="17"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                              <path d="m13 6 6 6-6 6" />
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <BottomNavigation />
    </main>
  );
}

export default function JobsPage() {
  const { t } = useLanguage();

  return (
    <Suspense
      fallback={
        <main className="min-h-screen w-full bg-[#FFFAF6] p-5">
          <div className="w-full rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#F0E5DC] border-t-[#F47B20]" />
              <p className="text-sm font-medium text-[#77716B]">
                {t("jobsLoading")}
              </p>
            </div>
          </div>
        </main>
      }
    >
      <JobsContent />
    </Suspense>
  );
}