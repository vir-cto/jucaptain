
// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import {
//   addDoc,
//   collection,
//   doc,
//   onSnapshot,
//   orderBy,
//   query,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";

// interface Msg {
//   id: string;
//   message: string;
//   senderRole: string;
//   senderName?: string;
//   createdAtMs?: number;
// }

// interface Ticket {
//   ticketNumber?: string;
//   subject?: string;
//   status?: string;
//   category?: string;
//   routeTo?: string;
//   orderId?: string | null;
//   resolution?: string | null;
// }

// const STATUS: Record<string, string> = {
//   OPEN: "Open",
//   IN_PROGRESS: "In progress",
//   WAITING_FOR_SUPPORT: "Waiting for support",
//   WAITING_FOR_CAPTAIN: "Waiting for you",
//   RESOLVED: "Resolved",
//   CLOSED: "Closed",
// };

// function getStatusStyle(status?: string) {
//   switch (status) {
//     case "RESOLVED":
//     case "CLOSED":
//       return "border border-green-200 bg-green-50 text-green-700";

//     case "IN_PROGRESS":
//       return "border border-blue-200 bg-blue-50 text-blue-700";

//     case "WAITING_FOR_SUPPORT":
//     case "WAITING_FOR_CAPTAIN":
//       return "border border-amber-200 bg-amber-50 text-amber-700";

//     default:
//       return "border border-orange-200 bg-orange-50 text-[#D96510]";
//   }
// }

// function formatMessageTime(timestamp?: number) {
//   if (!timestamp) return "";

//   return new Date(timestamp).toLocaleString("en-IN", {
//     day: "numeric",
//     month: "short",
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// }

// export default function TicketPage() {
//   const { ticketId } = useParams<{ ticketId: string }>();

//   const [ticket, setTicket] = useState<Ticket | null>(null);
//   const [msgs, setMsgs] = useState<Msg[]>([]);
//   const [text, setText] = useState("");
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");

//   const end = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (!ticketId) return;

//     const offT = onSnapshot(
//       doc(db, "support_tickets", ticketId),
//       (s) => setTicket((s.data() as Ticket) ?? null),
//       (e) => setError(e.message)
//     );

//     const offM = onSnapshot(
//       query(
//         collection(db, "support_tickets", ticketId, "messages"),
//         orderBy("createdAtMs", "asc")
//       ),
//       (s) =>
//         setMsgs(
//           s.docs.map(
//             (d) => ({ id: d.id, ...d.data() }) as Msg
//           )
//         ),
//       (e) => setError(e.message)
//     );

//     return () => {
//       offT();
//       offM();
//     };
//   }, [ticketId]);

//   useEffect(() => {
//     end.current?.scrollIntoView({ behavior: "smooth" });
//   }, [msgs.length]);

//   const send = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (text.trim().length < 2 || !ticketId) return;

//     setBusy(true);
//     setError("");

//     try {
//       await addDoc(
//         collection(db, "support_tickets", ticketId, "messages"),
//         {
//           message: text.trim(),
//           senderRole: "CAPTAIN",
//           createdAtMs: Date.now(),
//         }
//       );

//       setText("");
//     } catch (err) {
//       setError(
//         (err as { message?: string })?.message ?? "Could not send"
//       );
//     } finally {
//       setBusy(false);
//     }
//   };

//   const closed = ticket?.status === "CLOSED";

//   return (
//     <main className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FFFAF6]">

//       {/* NAVY SUPPORT HEADER */}
//       <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-5 text-white shadow-lg sm:px-6 sm:py-6 lg:px-8 lg:py-7">
//         <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-[#F47B20]/15 blur-3xl" />

//         <div className="relative w-full">
//           <Link
//             href="/support"
//             aria-label="Back to support requests"
//             className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-orange-200 transition hover:text-white"
//           >
//             <span className="text-xl">←</span>
//             Back to Support
//           </Link>

//           <div className="flex flex-wrap items-center justify-between gap-5">
//             <div className="flex min-w-0 items-center gap-4">
//               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg sm:h-16 sm:w-16">
//                 🎧
//               </div>

//               <div className="min-w-0">
//                 <p className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-200 sm:text-xs">
//                   JUONE CAPTAIN SUPPORT
//                 </p>

//                 <h1 className="mt-1 truncate text-xl font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
//                   {ticket?.subject ?? "Support conversation"}
//                 </h1>

//                 <p className="mt-1 text-xs font-medium text-blue-100/75 sm:text-sm">
//                   {ticket?.ticketNumber || "Support request"}
//                 </p>
//               </div>
//             </div>

//             {ticket?.status && (
//               <span
//                 className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold ${getStatusStyle(
//                   ticket.status
//                 )}`}
//               >
//                 {STATUS[ticket.status] ?? ticket.status}
//               </span>
//             )}
//           </div>

//           <div className="mt-6 flex flex-wrap gap-2">
//             <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//               🎧 Support conversation
//             </span>

//             <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//               💬 {msgs.length} Messages
//             </span>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//       </header>

//       {/* MAIN PAGE CONTENT */}
//       <div className="flex w-full flex-1 flex-col gap-5 px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">

//         {/* TICKET INFORMATION */}
//         <section className="w-full rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5 lg:p-6">
//           <div className="flex flex-wrap items-start justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0E3] text-2xl">
//                 🎧
//               </div>

//               <div>
//                 <p className="font-extrabold text-[#142B49]">
//                   Support Team
//                 </p>
//                 <p className="mt-1 text-xs text-[#888078] sm:text-sm">
//                   We're here to help you.
//                 </p>
//               </div>
//             </div>

//             {ticket?.category && (
//               <span className="rounded-full border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-2 text-xs font-bold text-[#77716B]">
//                 {ticket.category}
//               </span>
//             )}
//           </div>

//           {ticket?.orderId && (
//             <div className="mt-5 border-t border-[#F5EEE8] pt-4">
//               <p className="text-xs font-semibold uppercase tracking-wide text-[#999]">
//                 Related Trip ID
//               </p>
//               <p className="mt-1 text-sm font-extrabold text-[#142B49]">
//                 {ticket.orderId}
//               </p>
//             </div>
//           )}

//           {ticket?.resolution && (
//             <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
//               <p className="mb-1 text-sm font-extrabold text-green-800">
//                 <span className="mr-2">✓</span>
//                 Resolution
//               </p>
//               <p className="text-sm leading-6 text-green-700">
//                 {ticket.resolution}
//               </p>
//             </div>
//           )}
//         </section>

//         {/* CONVERSATION AREA */}
//         <section className="flex min-h-[420px] w-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm lg:min-h-[500px]">

//           {/* CHAT HEADER */}
//           <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] bg-white px-4 py-4 sm:px-6">
//             <div>
//               <h2 className="font-extrabold text-[#142B49]">
//                 Conversation
//               </h2>
//               <p className="mt-1 text-xs text-[#99918A]">
//                 Messages between you and the support team
//               </p>
//             </div>

//             <span className="rounded-full bg-[#FFF1E6] px-3 py-1.5 text-xs font-bold text-[#C66A19]">
//               {msgs.length} Messages
//             </span>
//           </div>

//           {/* MESSAGES */}
//           <div className="flex-1 bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-8">
//             {msgs.length === 0 ? (
//               <div className="flex min-h-[300px] flex-col items-center justify-center py-12 text-center">
//                 <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white text-4xl shadow-sm">
//                   💬
//                 </div>

//                 <h3 className="mt-5 font-extrabold text-[#142B49]">
//                   No messages yet
//                 </h3>

//                 <p className="mt-2 max-w-sm text-sm leading-6 text-[#99918A]">
//                   Send a message to start your conversation with support.
//                 </p>
//               </div>
//             ) : (
//               <ul className="space-y-6">
//                 {msgs.map((m) => {
//                   const isCaptain = m.senderRole === "CAPTAIN";

//                   return (
//                     <li
//                       key={m.id}
//                       className={`flex w-full ${
//                         isCaptain ? "justify-end" : "justify-start"
//                       }`}
//                     >
//                       <div className="max-w-[90%] sm:max-w-[75%] lg:max-w-[65%]">
//                         <div
//                           className={`mb-2 flex items-center gap-2 text-[11px] font-bold ${
//                             isCaptain
//                               ? "justify-end text-[#D96510]"
//                               : "text-[#888078]"
//                           }`}
//                         >
//                           {!isCaptain && (
//                             <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0E3]">
//                               🎧
//                             </span>
//                           )}

//                           {isCaptain
//                             ? "You"
//                             : m.senderName ?? "Support Team"}

//                           {isCaptain && (
//                             <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0E3]">
//                               👤
//                             </span>
//                           )}
//                         </div>

//                         <div
//                           className={`rounded-2xl px-4 py-3.5 text-sm leading-6 shadow-sm sm:px-5 ${
//                             isCaptain
//                               ? "rounded-tr-sm bg-gradient-to-br from-[#F47B20] to-[#D96510] text-white"
//                               : "rounded-tl-sm border border-[#F0E5DC] bg-white text-[#333]"
//                           }`}
//                         >
//                           {m.message}
//                         </div>

//                         {m.createdAtMs && (
//                           <p
//                             className={`mt-2 text-[10px] font-medium text-[#AAA] ${
//                               isCaptain ? "text-right" : "text-left"
//                             }`}
//                           >
//                             {formatMessageTime(m.createdAtMs)}
//                           </p>
//                         )}
//                       </div>
//                     </li>
//                   );
//                 })}
//               </ul>
//             )}

//             <div ref={end} />
//           </div>

//           {/* ERROR */}
//           {error && (
//             <div className="mx-4 my-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700 sm:mx-6">
//               {error}
//             </div>
//           )}

//           {/* REPLY BAR / CLOSED NOTICE */}
//           {closed ? (
//             <div className="border-t border-[#F0E5DC] bg-white p-5 text-center sm:p-6">
//               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-xl">
//                 ✓
//               </div>

//               <p className="mt-3 font-extrabold text-[#142B49]">
//                 This ticket is closed.
//               </p>

//               <p className="mt-1 text-sm text-[#888078]">
//                 You can open a new request if you need further assistance.
//               </p>

//               <Link
//                 href="/support"
//                 className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105"
//               >
//                 Open a new request
//               </Link>
//             </div>
//           ) : (
//             <form
//               onSubmit={send}
//               className="sticky bottom-0 z-20 border-t border-[#F0E5DC] bg-white p-3 sm:p-4 lg:px-6"
//             >
//               <div className="flex w-full items-center gap-2">
//                 <input
//                   className="min-w-0 flex-1 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
//                   placeholder="Write a reply..."
//                   value={text}
//                   onChange={(e) => setText(e.target.value)}
//                 />

//                 <button
//                   type="submit"
//                   disabled={busy || text.trim().length < 2}
//                   className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 sm:px-6"
//                 >
//                   {busy ? "Sending..." : "Send"}
//                   <span>➤</span>
//                 </button>
//               </div>
//             </form>
//           )}
//         </section>

//         {/* FOOTER */}
//         <footer className="w-full py-2 text-center text-xs font-medium text-[#A49A91]">
//           JUOne Captain · We're here to help you
//         </footer>
//       </div>
//     </main>
//   );
// }





















"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";

interface Msg {
  id: string;
  message: string;
  senderRole: string;
  senderName?: string;
  createdAtMs?: number;
}

interface Ticket {
  ticketNumber?: string;
  subject?: string;
  status?: string;
  category?: string;
  routeTo?: string;
  orderId?: string | null;
  resolution?: string | null;
}

const STATUS_KEYS: Record<string, TranslationKey> = {
  OPEN: "ticketStatusOpen",
  IN_PROGRESS: "ticketStatusInProgress",
  WAITING_FOR_SUPPORT: "ticketStatusWaitingSupport",
  WAITING_FOR_CAPTAIN: "ticketStatusWaitingCaptain",
  RESOLVED: "ticketStatusResolved",
  CLOSED: "ticketStatusClosed",
};

function getStatusStyle(status?: string) {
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
}

const LANGUAGE_LOCALES: Record<string, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  kn: "kn-IN",
  ml: "ml-IN",
};

function formatMessageTime(timestamp: number | undefined, language: string) {
  if (!timestamp) return "";

  const locale = LANGUAGE_LOCALES[language] ?? "en-IN";

  return new Date(timestamp).toLocaleString(locale, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TicketPage() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const { t, language } = useLanguage();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ticketId) return;

    const offT = onSnapshot(
      doc(db, "support_tickets", ticketId),
      (s) => setTicket((s.data() as Ticket) ?? null),
      (e) => setError(e.message)
    );

    const offM = onSnapshot(
      query(
        collection(db, "support_tickets", ticketId, "messages"),
        orderBy("createdAtMs", "asc")
      ),
      (s) =>
        setMsgs(
          s.docs.map(
            (d) => ({ id: d.id, ...d.data() }) as Msg
          )
        ),
      (e) => setError(e.message)
    );

    return () => {
      offT();
      offM();
    };
  }, [ticketId]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();

    if (text.trim().length < 2 || !ticketId) return;

    setBusy(true);
    setError("");

    try {
      await addDoc(
        collection(db, "support_tickets", ticketId, "messages"),
        {
          message: text.trim(),
          senderRole: "CAPTAIN",
          createdAtMs: Date.now(),
        }
      );

      setText("");
    } catch (err) {
      setError(
        (err as { message?: string })?.message ??
          t("ticketCouldNotSend")
      );
    } finally {
      setBusy(false);
    }
  };

  const closed = ticket?.status === "CLOSED";

  const statusLabel = ticket?.status
    ? STATUS_KEYS[ticket.status]
      ? t(STATUS_KEYS[ticket.status])
      : ticket.status
    : "";

  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#FFFAF6]">
      {/* NAVY SUPPORT HEADER */}
      <header className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] px-4 py-5 text-white shadow-lg sm:px-6 sm:py-6 lg:px-8 lg:py-7">
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-[#F47B20]/15 blur-3xl" />

        <div className="relative w-full">
          <Link
            href="/support"
            aria-label={t("ticketBackToSupport")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-orange-200 transition hover:text-white"
          >
            <span className="text-xl">←</span>
            {t("ticketBackToSupport")}
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg sm:h-16 sm:w-16">
                🎧
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-200 sm:text-xs">
                  {t("ticketBrand")}
                </p>

                <h1 className="mt-1 truncate text-xl font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
                  {ticket?.subject ?? t("ticketConversationTitle")}
                </h1>

                <p className="mt-1 text-xs font-medium text-blue-100/75 sm:text-sm">
                  {ticket?.ticketNumber || t("ticketRequestLabel")}
                </p>
              </div>
            </div>

            {ticket?.status && (
              <span
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold ${getStatusStyle(
                  ticket.status
                )}`}
              >
                {statusLabel}
              </span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
              🎧 {t("ticketSupportConversation")}
            </span>

            <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
              💬 {msgs.length} {t("ticketMessages")}
            </span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
      </header>

      {/* MAIN PAGE CONTENT */}
      <div className="flex w-full flex-1 flex-col gap-5 px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
        {/* TICKET INFORMATION */}
        <section className="w-full rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5 lg:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0E3] text-2xl">
                🎧
              </div>

              <div>
                <p className="font-extrabold text-[#142B49]">
                  {t("ticketSupportTeam")}
                </p>
                <p className="mt-1 text-xs text-[#888078] sm:text-sm">
                  {t("ticketHereToHelp")}
                </p>
              </div>
            </div>

            {ticket?.category && (
              <span className="rounded-full border border-[#F0E5DC] bg-[#FFFAF6] px-3 py-2 text-xs font-bold text-[#77716B]">
                {ticket.category}
              </span>
            )}
          </div>

          {ticket?.orderId && (
            <div className="mt-5 border-t border-[#F5EEE8] pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#999]">
                {t("ticketRelatedTripId")}
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#142B49]">
                {ticket.orderId}
              </p>
            </div>
          )}

          {ticket?.resolution && (
            <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="mb-1 text-sm font-extrabold text-green-800">
                <span className="mr-2">✓</span>
                {t("ticketResolution")}
              </p>
              <p className="text-sm leading-6 text-green-700">
                {ticket.resolution}
              </p>
            </div>
          )}
        </section>

        {/* CONVERSATION AREA */}
        <section className="flex min-h-[420px] w-full flex-1 flex-col overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm lg:min-h-[500px]">
          {/* CHAT HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] bg-white px-4 py-4 sm:px-6">
            <div>
              <h2 className="font-extrabold text-[#142B49]">
                {t("ticketConversation")}
              </h2>
              <p className="mt-1 text-xs text-[#99918A]">
                {t("ticketConversationDescription")}
              </p>
            </div>

            <span className="rounded-full bg-[#FFF1E6] px-3 py-1.5 text-xs font-bold text-[#C66A19]">
              {msgs.length} {t("ticketMessages")}
            </span>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 bg-[#FFFAF6] px-4 py-6 sm:px-6 lg:px-8">
            {msgs.length === 0 ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center py-12 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white text-4xl shadow-sm">
                  💬
                </div>

                <h3 className="mt-5 font-extrabold text-[#142B49]">
                  {t("ticketNoMessages")}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#99918A]">
                  {t("ticketStartConversation")}
                </p>
              </div>
            ) : (
              <ul className="space-y-6">
                {msgs.map((m) => {
                  const isCaptain = m.senderRole === "CAPTAIN";

                  return (
                    <li
                      key={m.id}
                      className={`flex w-full ${
                        isCaptain ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div className="max-w-[90%] sm:max-w-[75%] lg:max-w-[65%]">
                        <div
                          className={`mb-2 flex items-center gap-2 text-[11px] font-bold ${
                            isCaptain
                              ? "justify-end text-[#D96510]"
                              : "text-[#888078]"
                          }`}
                        >
                          {!isCaptain && (
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0E3]">
                              🎧
                            </span>
                          )}

                          {isCaptain
                            ? t("ticketYou")
                            : m.senderName ?? t("ticketSupportTeam")}

                          {isCaptain && (
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0E3]">
                              👤
                            </span>
                          )}
                        </div>

                        <div
                          className={`rounded-2xl px-4 py-3.5 text-sm leading-6 shadow-sm sm:px-5 ${
                            isCaptain
                              ? "rounded-tr-sm bg-gradient-to-br from-[#F47B20] to-[#D96510] text-white"
                              : "rounded-tl-sm border border-[#F0E5DC] bg-white text-[#333]"
                          }`}
                        >
                          {m.message}
                        </div>

                        {m.createdAtMs && (
                          <p
                            className={`mt-2 text-[10px] font-medium text-[#AAA] ${
                              isCaptain ? "text-right" : "text-left"
                            }`}
                          >
                            {formatMessageTime(m.createdAtMs, language)}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div ref={end} />
          </div>

          {/* ERROR */}
          {error && (
            <div className="mx-4 my-3 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700 sm:mx-6">
              {error}
            </div>
          )}

          {/* REPLY BAR / CLOSED NOTICE */}
          {closed ? (
            <div className="border-t border-[#F0E5DC] bg-white p-5 text-center sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-xl">
                ✓
              </div>

              <p className="mt-3 font-extrabold text-[#142B49]">
                {t("ticketClosed")}
              </p>

              <p className="mt-1 text-sm text-[#888078]">
                {t("ticketClosedDescription")}
              </p>

              <Link
                href="/support"
                className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105"
              >
                {t("ticketOpenNewRequest")}
              </Link>
            </div>
          ) : (
            <form
              onSubmit={send}
              className="sticky bottom-0 z-20 border-t border-[#F0E5DC] bg-white p-3 sm:p-4 lg:px-6"
            >
              <div className="flex w-full items-center gap-2">
                <input
                  className="min-w-0 flex-1 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3.5 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
                  placeholder={t("ticketReplyPlaceholder")}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />

                <button
                  type="submit"
                  disabled={busy || text.trim().length < 2}
                  className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 sm:px-6"
                >
                  {busy ? t("ticketSending") : t("ticketSend")}
                  <span>➤</span>
                </button>
              </div>
            </form>
          )}
        </section>

        {/* FOOTER */}
        <footer className="w-full py-2 text-center text-xs font-medium text-[#A49A91]">
          JUOne Captain · {t("ticketFooter")}
        </footer>
      </div>
    </main>
  );
}