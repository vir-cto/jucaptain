
// "use client";

// import { Suspense, useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   addDoc,
//   collection,
//   doc,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
//   where,
// } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";

// const CATEGORIES: Array<[string, string]> = [
//   ["REFUND", "Refund for a trip"],
//   ["FARE_DISPUTE", "Fare or earning is wrong"],
//   ["CANCEL_FEE", "Cancel fee dispute"],
//   ["PAYOUT", "Weekly payout"],
//   ["DUES", "Dues and blocked account"],
//   ["ACCIDENT", "Accident"],
//   ["SAFETY", "Safety problem"],
//   ["VEHICLE", "Vehicle problem"],
//   ["DOCUMENTS", "Documents and verification"],
//   ["ACCOUNT", "Account and profile"],
//   ["CUSTOMER_BEHAVIOUR", "Customer behaviour"],
//   ["VENDOR_ISSUE", "Store or restaurant problem"],
//   ["APP_BUG", "App problem"],
//   ["GPS_ISSUE", "Location or GPS problem"],
//   ["OTHER", "Other"],
// ];

// const NEEDS_ORDER = [
//   "REFUND",
//   "FARE_DISPUTE",
//   "CANCEL_FEE",
//   "VENDOR_ISSUE",
// ];

// const STATUS_LABEL: Record<string, string> = {
//   OPEN: "Open",
//   IN_PROGRESS: "In progress",
//   WAITING_FOR_SUPPORT: "Waiting for support",
//   WAITING_FOR_CAPTAIN: "Waiting for you",
//   RESOLVED: "Resolved",
//   CLOSED: "Closed",
// };

// interface Ticket {
//   id: string;
//   ticketNumber?: string;
//   subject?: string;
//   category?: string;
//   status?: string;
//   priority?: string;
//   lastMessage?: string;
//   updatedAtMs?: number;
// }

// const field =
//   "w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3.5 text-sm text-[#242424] outline-none transition placeholder:text-[#A5A0A0] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100";

// function SupportContent() {
//   const router = useRouter();
//   const params = useSearchParams();

//   const returnTo = params.get("returnTo") || "/captain/ride/profile";

//   const [uid, setUid] = useState<string | null>(null);
//   const [tickets, setTickets] = useState<Ticket[]>([]);
//   const [contact, setContact] = useState<{
//     phone?: string;
//     whatsapp?: string;
//   }>({});

//   const [showForm, setShowForm] = useState(
//     !!params.get("orderId") || !!params.get("category")
//   );

//   const [category, setCategory] = useState(
//     params.get("category") || "OTHER"
//   );
//   const [orderId, setOrderId] = useState(
//     params.get("orderId") || ""
//   );
//   const [subject, setSubject] = useState("");
//   const [description, setDescription] = useState("");
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     return onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null));
//   }, []);

//   useEffect(() => {
//     if (!uid) return;

//     const offTickets = onSnapshot(
//       query(
//         collection(db, "support_tickets"),
//         where("ownerUid", "==", uid),
//         orderBy("updatedAtMs", "desc"),
//         limit(50)
//       ),
//       (s) =>
//         setTickets(
//           s.docs.map((d) => ({ id: d.id, ...d.data() }) as Ticket)
//         ),
//       (e) => setError(e.message)
//     );

//     const offCfg = onSnapshot(
//       doc(db, "erp_config", "captain"),
//       (s) => {
//         const d = s.data() ?? {};
//         setContact({
//           phone: d.supportPhone,
//           whatsapp: d.supportWhatsapp,
//         });
//       },
//       () => undefined
//     );

//     return () => {
//       offTickets();
//       offCfg();
//     };
//   }, [uid]);

//   const submit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");

//     if (!uid) {
//       setError("Sign in first");
//       return;
//     }

//     if (NEEDS_ORDER.includes(category) && !orderId.trim()) {
//       setError("Enter the trip ID this request is about");
//       return;
//     }

//     setBusy(true);

//     try {
//       const now = Date.now();

//       const resolvedSubject =
//         subject.trim() ||
//         (CATEGORIES.find((c) => c[0] === category)?.[1] ??
//           "Support request");

//       const message = description.trim();

//       const ref = await addDoc(collection(db, "support_tickets"), {
//         captainId: uid,
//         ownerUid: uid,
//         category,
//         subject: resolvedSubject,
//         message,
//         lastMessage: message,
//         orderId: orderId.trim() || null,
//         status: "OPEN",
//         routeTo: "SUPPORT_ADMIN",
//         createdAtMs: now,
//         updatedAtMs: now,
//       });

//       router.push(`/support/${ref.id}`);
//     } catch (err) {
//       setError(
//         (err as { message?: string })?.message ??
//           "Could not send your request"
//       );
//     } finally {
//       setBusy(false);
//     }
//   };

//   const getStatusStyle = (status?: string) => {
//     switch (status) {
//       case "RESOLVED":
//       case "CLOSED":
//         return "border border-green-200 bg-green-50 text-green-700";

//       case "IN_PROGRESS":
//         return "border border-blue-200 bg-blue-50 text-blue-700";

//       case "WAITING_FOR_SUPPORT":
//       case "WAITING_FOR_CAPTAIN":
//         return "border border-amber-200 bg-amber-50 text-amber-700";

//       default:
//         return "border border-orange-200 bg-orange-50 text-[#D96510]";
//     }
//   };

//   return (
//     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">

//       {/* NAVY HERO */}
//       <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-6 text-white shadow-lg sm:px-6 sm:py-8 lg:px-8 lg:py-10">
//         <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F47B20]/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

//         <div className="relative w-full">
//           <Link
//             href={returnTo}
//             className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-orange-200 transition hover:text-white"
//           >
//             <span className="text-xl">←</span>
//             Back to Profile
//           </Link>

//           <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
//             <div className="max-w-3xl">
//               <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2">
//                 <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//                 <span className="text-[10px] font-black uppercase tracking-[0.17em] text-orange-100 sm:text-xs">
//                   JUONE CAPTAIN ASSISTANCE
//                 </span>
//               </div>

//               <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
//                 Help & Support
//               </h1>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
//                 Need help with your trips, payments or account? We're here
//                 to help you resolve your issues.
//               </p>

//               <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
//             </div>

//             <div className="flex items-center gap-4 self-start rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm lg:self-center">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg">
//                 🎧
//               </div>
//               <div>
//                 <p className="font-extrabold text-white">
//                   We're here for you
//                 </p>
//                 <p className="mt-1 text-xs text-blue-100/75">
//                   Your support matters.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//       </header>

//       {/* PAGE CONTENT */}
//       <div className="w-full space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">

//         {/* CONTACT OPTIONS */}
//         {(contact.phone || contact.whatsapp) && (
//           <section className="w-full">
//             <div className="mb-5">
//               <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
//                 DIRECT ASSISTANCE
//               </p>
//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 Contact Our Team
//               </h2>
//               <p className="mt-1 text-sm text-[#888078]">
//                 Reach out directly if you need assistance.
//               </p>
//             </div>

//             <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
//               {contact.phone && (
//                 <a
//                   href={`tel:${contact.phone}`}
//                   className="group flex min-h-[112px] items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//                 >
//                   <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-2xl">
//                     📞
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="font-extrabold text-[#142B49]">
//                       Call Support
//                     </p>
//                     <p className="mt-1 text-sm text-[#888078]">
//                       Speak with our support team
//                     </p>
//                   </div>
//                   <span className="text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
//                     →
//                   </span>
//                 </a>
//               )}

//               {contact.whatsapp && (
//                 <a
//                   href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="group flex min-h-[112px] items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//                 >
//                   <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-2xl">
//                     💬
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="font-extrabold text-[#142B49]">
//                       WhatsApp
//                     </p>
//                     <p className="mt-1 text-sm text-[#888078]">
//                       Chat with our support team
//                     </p>
//                   </div>
//                   <span className="text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
//                     →
//                   </span>
//                 </a>
//               )}
//             </div>
//           </section>
//         )}

//         {/* NEW SUPPORT REQUEST */}
//         <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//           <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:p-7">
//             <div className="flex items-center gap-4">
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
//                 📝
//               </div>
//               <div>
//                 <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#D96510]">
//                   NEED HELP?
//                 </p>
//                 <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
//                   Submit a Support Request
//                 </h2>
//                 <p className="mt-1 text-sm text-[#888078]">
//                   Tell us what happened and we'll look into it.
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowForm((v) => !v)}
//               className="shrink-0 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105 active:scale-[0.98]"
//             >
//               {showForm ? "Close Form" : "+ New Request"}
//             </button>
//           </div>

//           {showForm && (
//             <form
//               onSubmit={submit}
//               className="space-y-5 border-t border-[#F0E5DC] bg-[#FFFCF9] p-5 sm:p-6 lg:p-8"
//             >
//               <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
//                 <div>
//                   <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                     Request Category
//                   </label>
//                   <select
//                     className={field}
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                   >
//                     {CATEGORIES.map(([v, l]) => (
//                       <option key={v} value={v}>
//                         {l}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                     Trip ID{" "}
//                     {NEEDS_ORDER.includes(category) ? (
//                       <span className="text-red-500">*</span>
//                     ) : (
//                       <span className="font-normal text-[#999]">
//                         (Optional)
//                       </span>
//                     )}
//                   </label>
//                   <input
//                     className={field}
//                     placeholder={
//                       NEEDS_ORDER.includes(category)
//                         ? "Enter trip ID (required)"
//                         : "Enter trip ID if applicable"
//                     }
//                     value={orderId}
//                     onChange={(e) => setOrderId(e.target.value)}
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Subject
//                 </label>
//                 <input
//                   className={field}
//                   placeholder="Briefly describe your issue"
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Describe Your Problem
//                 </label>
//                 <textarea
//                   className={field}
//                   rows={5}
//                   placeholder="Please explain your issue in at least 15 characters..."
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                 />
//                 <p className="mt-2 text-right text-xs text-[#999]">
//                   {description.trim().length} / 15 minimum characters
//                 </p>
//               </div>

//               <div className="rounded-xl border border-orange-100 bg-[#FFF2E7] p-4 text-sm leading-6 text-[#9A5726]">
//                 <span className="mr-2">ℹ️</span>
//                 Your request goes to the JuERP team for your area. App
//                 problems go to the technical team.
//               </div>

//               {error && (
//                 <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
//                   {error}
//                 </p>
//               )}

//               <button
//                 type="submit"
//                 disabled={busy || description.trim().length < 15}
//                 className="w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 {busy ? "Sending Request..." : "Send Support Request →"}
//               </button>
//             </form>
//           )}
//         </section>

//         {/* ERROR MESSAGE */}
//         {error && !showForm && (
//           <p className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
//             {error}
//           </p>
//         )}

//         {/* TICKET HISTORY */}
//         <section className="w-full">
//           <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
//             <div>
//               <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
//                 TRACK YOUR REQUESTS
//               </p>
//               <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                 My Support Requests
//               </h2>
//               <p className="mt-1 text-sm text-[#888078]">
//                 Track the status of your previous requests.
//               </p>
//             </div>

//             <span className="rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
//               {tickets.length} Requests
//             </span>
//           </div>

//           {tickets.length === 0 ? (
//             <div className="rounded-3xl border border-dashed border-[#E8D8CB] bg-white px-5 py-12 text-center shadow-sm sm:py-16">
//               <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF2E7] text-3xl">
//                 📩
//               </div>

//               <h3 className="font-extrabold text-[#142B49]">
//                 No Support Requests Yet
//               </h3>

//               <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#999]">
//                 If you need assistance, create a new request and it will
//                 appear here.
//               </p>

//               {!showForm && (
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(true)}
//                   className="mt-5 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3 text-sm font-bold text-white transition hover:brightness-105"
//                 >
//                   Create Your First Request
//                 </button>
//               )}
//             </div>
//           ) : (
//             <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2">
//               {tickets.map((ticket) => (
//                 <Link
//                   key={ticket.id}
//                   href={`/support/${ticket.id}`}
//                   className="group block min-w-0 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
//                 >
//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     <span className="text-xs font-bold tracking-wide text-[#999]">
//                       {ticket.ticketNumber || "Support request"}
//                     </span>

//                     <span
//                       className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${getStatusStyle(
//                         ticket.status
//                       )}`}
//                     >
//                       {STATUS_LABEL[String(ticket.status)] ?? ticket.status}
//                     </span>
//                   </div>

//                   <h3 className="mt-4 break-words text-base font-extrabold text-[#142B49] transition group-hover:text-[#D96510]">
//                     {ticket.subject || "Support request"}
//                   </h3>

//                   <p className="mt-2 truncate text-sm text-[#888]">
//                     {ticket.lastMessage}
//                   </p>

//                   <div className="mt-4 flex items-center justify-between border-t border-[#F5EEE8] pt-4">
//                     <span className="text-xs font-semibold text-[#999]">
//                       View Conversation
//                     </span>
//                     <span className="font-bold text-[#F47B20] transition group-hover:translate-x-1">
//                       →
//                     </span>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* FOOTER */}
//         <footer className="border-t border-[#F0E5DC] py-5 text-center text-xs font-medium text-[#A49A91]">
//           JUOne Captain · We're here to help you
//         </footer>
//       </div>
//     </main>
//   );
// }

// export default function SupportPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-[#777]">
//           Loading support...
//         </div>
//       }
//     >
//       <SupportContent />
//     </Suspense>
//   );
// }









































"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";

const CATEGORIES: Array<[string, TranslationKey]> = [
  ["REFUND", "supportCategoryRefund"],
  ["FARE_DISPUTE", "supportCategoryFareDispute"],
  ["CANCEL_FEE", "supportCategoryCancelFee"],
  ["PAYOUT", "supportCategoryPayout"],
  ["DUES", "supportCategoryDues"],
  ["ACCIDENT", "supportCategoryAccident"],
  ["SAFETY", "supportCategorySafety"],
  ["VEHICLE", "supportCategoryVehicle"],
  ["DOCUMENTS", "supportCategoryDocuments"],
  ["ACCOUNT", "supportCategoryAccount"],
  ["CUSTOMER_BEHAVIOUR", "supportCategoryCustomerBehaviour"],
  ["VENDOR_ISSUE", "supportCategoryVendorIssue"],
  ["APP_BUG", "supportCategoryAppBug"],
  ["GPS_ISSUE", "supportCategoryGpsIssue"],
  ["OTHER", "supportCategoryOther"],
];

const NEEDS_ORDER = [
  "REFUND",
  "FARE_DISPUTE",
  "CANCEL_FEE",
  "VENDOR_ISSUE",
];

const STATUS_LABEL: Record<string, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In progress",
  WAITING_FOR_SUPPORT: "Waiting for support",
  WAITING_FOR_CAPTAIN: "Waiting for you",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

const STATUS_KEYS: Record<string, TranslationKey> = {
  OPEN: "supportStatusOpen",
  IN_PROGRESS: "supportStatusInProgress",
  WAITING_FOR_SUPPORT: "supportStatusWaitingSupport",
  WAITING_FOR_CAPTAIN: "supportStatusWaitingCaptain",
  RESOLVED: "supportStatusResolved",
  CLOSED: "supportStatusClosed",
};

interface Ticket {
  id: string;
  ticketNumber?: string;
  subject?: string;
  category?: string;
  status?: string;
  priority?: string;
  lastMessage?: string;
  updatedAtMs?: number;
}

const field =
  "w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3.5 text-sm text-[#242424] outline-none transition placeholder:text-[#A5A0A0] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100";

function SupportContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { t } = useLanguage();

  const returnTo = params.get("returnTo") || "/captain/ride/profile";

  const [uid, setUid] = useState<string | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [contact, setContact] = useState<{
    phone?: string;
    whatsapp?: string;
  }>({});

  const [showForm, setShowForm] = useState(
    !!params.get("orderId") || !!params.get("category")
  );

  const [category, setCategory] = useState(
    params.get("category") || "OTHER"
  );
  const [orderId, setOrderId] = useState(params.get("orderId") || "");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null));
  }, []);

  useEffect(() => {
    if (!uid) return;

    const offTickets = onSnapshot(
      query(
        collection(db, "support_tickets"),
        where("ownerUid", "==", uid),
        orderBy("updatedAtMs", "desc"),
        limit(50)
      ),
      (s) =>
        setTickets(
          s.docs.map((d) => ({ id: d.id, ...d.data() }) as Ticket)
        ),
      (e) => setError(e.message)
    );

    const offCfg = onSnapshot(
      doc(db, "erp_config", "captain"),
      (s) => {
        const d = s.data() ?? {};
        setContact({
          phone: d.supportPhone,
          whatsapp: d.supportWhatsapp,
        });
      },
      () => undefined
    );

    return () => {
      offTickets();
      offCfg();
    };
  }, [uid]);

  const getCategoryLabel = (value: string) => {
    const item = CATEGORIES.find((c) => c[0] === value);
    return item ? t(item[1]) : t("supportCategoryOther");
  };

  const getStatusLabel = (status?: string) => {
    if (!status) return "";
    const key = STATUS_KEYS[status];
    return key ? t(key) : status;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!uid) {
      setError(t("supportSignInFirst"));
      return;
    }

    if (NEEDS_ORDER.includes(category) && !orderId.trim()) {
      setError(t("supportTripIdRequired"));
      return;
    }

    setBusy(true);

    try {
      const now = Date.now();

      const resolvedSubject =
        subject.trim() || getCategoryLabel(category);

      const message = description.trim();

      const ref = await addDoc(collection(db, "support_tickets"), {
        captainId: uid,
        ownerUid: uid,
        ownerRole: "CAPTAIN",
        category,
        subject: resolvedSubject,
        message,
        lastMessage: message,
        orderId: orderId.trim() || null,
        status: "OPEN",
        routeTo: "SUPPORT_ADMIN",
        createdAtMs: now,
        updatedAtMs: now,
      });
      await addDoc(collection(db, "support_tickets", ref.id, "messages"), {
        message,
        senderRole: "CAPTAIN",
        createdAtMs: now,
      });
      router.push(`/support/${ref.id}`);
    } catch (err) {
      setError(
        (err as { message?: string })?.message ??
          t("supportSubmitFailed")
      );
    } finally {
      setBusy(false);
    }
  };

  const getStatusStyle = (status?: string) => {
    switch (status) {
      case "RESOLVED":
      case "CLOSED":
        return "border border-green-200 bg-green-50 text-green-700";

      case "IN_PROGRESS":
        return "border border-blue-200 bg-blue-50 text-blue-700";

      case "WAITING_FOR_SUPPORT":
      case "WAITING_FOR_CAPTAIN":
        return "border border-amber-200 bg-amber-50 text-amber-700";

      default:
        return "border border-orange-200 bg-orange-50 text-[#D96510]";
    }
  };

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">
      {/* NAVY HERO */}
      <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-6 text-white shadow-lg sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-[#F47B20]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

        <div className="relative w-full">
          <Link
            href={returnTo}
            className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-orange-200 transition hover:text-white"
          >
            <span className="text-xl">←</span>
            {t("supportBackToProfile")}
          </Link>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
                <span className="text-[10px] font-black uppercase tracking-[0.17em] text-orange-100 sm:text-xs">
                  {t("supportBrand")}
                </span>
              </div>

              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t("supportHelpTitle")}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
                {t("supportHeroDescription")}
              </p>

              <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
            </div>

            <div className="flex items-center gap-4 self-start rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm lg:self-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg">
                🎧
              </div>
              <div>
                <p className="font-extrabold text-white">
                  {t("supportHereForYou")}
                </p>
                <p className="mt-1 text-xs text-blue-100/75">
                  {t("supportYourSupportMatters")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
      </header>

      {/* PAGE CONTENT */}
      <div className="w-full space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9">
        {/* CONTACT OPTIONS */}
        {(contact.phone || contact.whatsapp) && (
          <section className="w-full">
            <div className="mb-5">
              <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
                {t("supportDirectAssistance")}
              </p>
              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("supportContactTeam")}
              </h2>
              <p className="mt-1 text-sm text-[#888078]">
                {t("supportContactDescription")}
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="group flex min-h-[112px] items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-2xl">
                    📞
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-[#142B49]">
                      {t("supportCall")}
                    </p>
                    <p className="mt-1 text-sm text-[#888078]">
                      {t("supportCallDescription")}
                    </p>
                  </div>
                  <span className="text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
                    →
                  </span>
                </a>
              )}

              {contact.whatsapp && (
                <a
                  href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[112px] items-center gap-4 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-2xl">
                    💬
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-[#142B49]">
                      WhatsApp
                    </p>
                    <p className="mt-1 text-sm text-[#888078]">
                      {t("supportWhatsAppDescription")}
                    </p>
                  </div>
                  <span className="text-xl font-bold text-[#F47B20] transition group-hover:translate-x-1">
                    →
                  </span>
                </a>
              )}
            </div>
          </section>
        )}

        {/* NEW SUPPORT REQUEST */}
        <section className="w-full overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:p-7">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
                📝
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#D96510]">
                  {t("supportNeedHelp")}
                </p>
                <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
                  {t("supportSubmitRequest")}
                </h2>
                <p className="mt-1 text-sm text-[#888078]">
                  {t("supportRequestDescription")}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105 active:scale-[0.98]"
            >
              {showForm
                ? t("supportCloseForm")
                : `+ ${t("supportNewRequest")}`}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={submit}
              className="space-y-5 border-t border-[#F0E5DC] bg-[#FFFCF9] p-5 sm:p-6 lg:p-8"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#142B49]">
                    {t("supportRequestCategory")}
                  </label>
                  <select
                    className={field}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CATEGORIES.map(([value, key]) => (
                      <option key={value} value={value}>
                        {t(key)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-[#142B49]">
                    {t("supportTripId")}{" "}
                    {NEEDS_ORDER.includes(category) ? (
                      <span className="text-red-500">*</span>
                    ) : (
                      <span className="font-normal text-[#999]">
                        ({t("supportOptional")})
                      </span>
                    )}
                  </label>
                  <input
                    className={field}
                    placeholder={
                      NEEDS_ORDER.includes(category)
                        ? t("supportTripIdRequiredPlaceholder")
                        : t("supportTripIdOptionalPlaceholder")
                    }
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("supportSubject")}
                </label>
                <input
                  className={field}
                  placeholder={t("supportSubjectPlaceholder")}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("supportDescribeProblem")}
                </label>
                <textarea
                  className={field}
                  rows={5}
                  placeholder={t("supportProblemPlaceholder")}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <p className="mt-2 text-right text-xs text-[#999]">
                  {description.trim().length} / {t("supportMinimumCharacters")}
                </p>
              </div>

              <div className="rounded-xl border border-orange-100 bg-[#FFF2E7] p-4 text-sm leading-6 text-[#9A5726]">
                <span className="mr-2">ℹ️</span>
                {t("supportRoutingInformation")}
              </div>

              {error && (
                <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy || description.trim().length < 15}
                className="w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {busy
                  ? t("supportSendingRequest")
                  : `${t("supportSendRequest")} →`}
              </button>
            </form>
          )}
        </section>

        {/* ERROR MESSAGE */}
        {error && !showForm && (
          <p className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {/* TICKET HISTORY */}
        <section className="w-full">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#D96510]">
                {t("supportTrackRequests")}
              </p>
              <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                {t("supportMyRequests")}
              </h2>
              <p className="mt-1 text-sm text-[#888078]">
                {t("supportTrackDescription")}
              </p>
            </div>

            <span className="rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
              {tickets.length} {t("supportRequestsCount")}
            </span>
          </div>

          {tickets.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#E8D8CB] bg-white px-5 py-12 text-center shadow-sm sm:py-16">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF2E7] text-3xl">
                📩
              </div>

              <h3 className="font-extrabold text-[#142B49]">
                {t("supportNoRequests")}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#999]">
                {t("supportNoRequestsDescription")}
              </p>

              {!showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-5 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3 text-sm font-bold text-white transition hover:brightness-105"
                >
                  {t("supportCreateFirstRequest")}
                </button>
              )}
            </div>
          ) : (
            <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2">
              {tickets.map((ticket) => (
                <Link
                  key={ticket.id}
                  href={`/support/${ticket.id}`}
                  className="group block min-w-0 rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-wide text-[#999]">
                      {ticket.ticketNumber || t("supportRequestLabel")}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${getStatusStyle(
                        ticket.status
                      )}`}
                    >
                      {getStatusLabel(ticket.status)}
                    </span>
                  </div>

                  <h3 className="mt-4 break-words text-base font-extrabold text-[#142B49] transition group-hover:text-[#D96510]">
                    {ticket.subject || t("supportRequestLabel")}
                  </h3>

                  <p className="mt-2 truncate text-sm text-[#888]">
                    {ticket.lastMessage}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F5EEE8] pt-4">
                    <span className="text-xs font-semibold text-[#999]">
                      {t("supportViewConversation")}
                    </span>
                    <span className="font-bold text-[#F47B20] transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#F0E5DC] py-5 text-center text-xs font-medium text-[#A49A91]">
          JUOne Captain · {t("supportFooter")}
        </footer>
      </div>
    </main>
  );
}

export default function SupportPage() {
  

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-[#777]">
          Loading support...
        </div>
      }
    >
      <SupportContent />
    </Suspense>
  );
}