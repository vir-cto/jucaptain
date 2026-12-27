// // import React from "react";

// // export interface CustomerContactCardProps {
// //   customerName: string;
// //   customerPhone?: string;
// //   customerImageUrl?: string;
// //   pickupAddress?: string;
// //   dropAddress?: string;
// //   onCall?: () => void;
// //   onMessage?: () => void;
// //   showMessageButton?: boolean;
// //   className?: string;
// // }

// // const CustomerContactCard: React.FC<CustomerContactCardProps> = ({
// //   customerName,
// //   customerPhone,
// //   customerImageUrl,
// //   pickupAddress,
// //   dropAddress,
// //   onCall,
// //   onMessage,
// //   showMessageButton = true,
// //   className = "",
// // }) => {
// //   const handleCall = () => {
// //     if (onCall) {
// //       onCall();
// //       return;
// //     }

// //     if (customerPhone) {
// //       window.location.href = `tel:${customerPhone}`;
// //     }
// //   };

// //   const handleMessage = () => {
// //     if (onMessage) {
// //       onMessage();
// //       return;
// //     }

// //     if (customerPhone) {
// //       window.location.href = `sms:${customerPhone}`;
// //     }
// //   };

// //   const initials = customerName
// //     .trim()
// //     .split(/\s+/)
// //     .map((name) => name.charAt(0))
// //     .join("")
// //     .slice(0, 2)
// //     .toUpperCase();

// //   return (
// //     <div
// //       className={`w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm ${className}`}
// //     >
// //       {/* Customer information */}
// //       <div className="flex items-center justify-between gap-3">
// //         <div className="flex min-w-0 items-center gap-3">
// //           {customerImageUrl ? (
// //             <img
// //               src={customerImageUrl}
// //               alt={customerName}
// //               className="h-12 w-12 rounded-full object-cover"
// //             />
// //           ) : (
// //             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-base font-semibold text-orange-600">
// //               {initials || "C"}
// //             </div>
// //           )}

// //           <div className="min-w-0">
// //             <p className="truncate text-base font-semibold text-gray-900">
// //               {customerName}
// //             </p>

// //             {customerPhone && (
// //               <p className="mt-0.5 text-sm text-gray-500">
// //                 {customerPhone}
// //               </p>
// //             )}
// //           </div>
// //         </div>

// //         {/* Contact buttons */}
// //         <div className="flex shrink-0 items-center gap-2">
// //           {showMessageButton && (
// //             <button
// //               type="button"
// //               onClick={handleMessage}
// //               disabled={!customerPhone && !onMessage}
// //               aria-label="Message customer"
// //               title="Message customer"
// //               className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
// //             >
// //               <svg
// //                 xmlns="http://www.w3.org/2000/svg"
// //                 viewBox="0 0 24 24"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="2"
// //                 className="h-5 w-5"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
// //                 />
// //               </svg>
// //             </button>
// //           )}

// //           <button
// //             type="button"
// //             onClick={handleCall}
// //             disabled={!customerPhone && !onCall}
// //             aria-label="Call customer"
// //             title="Call customer"
// //             className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
// //           >
// //             <svg
// //               xmlns="http://www.w3.org/2000/svg"
// //               viewBox="0 0 24 24"
// //               fill="none"
// //               stroke="currentColor"
// //               strokeWidth="2"
// //               className="h-5 w-5"
// //             >
// //               <path
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.33 1.78.62 2.63a2 2 0 01-.45 2.11L8 9.73a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0122 16.92z"
// //               />
// //             </svg>
// //           </button>
// //         </div>
// //       </div>

// //       {/* Pickup and drop information */}
// //       {(pickupAddress || dropAddress) && (
// //         <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
// //           {pickupAddress && (
// //             <div className="flex gap-3">
// //               <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
// //                 <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
// //               </div>

// //               <div className="min-w-0">
// //                 <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
// //                   Pickup
// //                 </p>

// //                 <p className="mt-0.5 text-sm leading-5 text-gray-700">
// //                   {pickupAddress}
// //                 </p>
// //               </div>
// //             </div>
// //           )}

// //           {dropAddress && (
// //             <div className="flex gap-3">
// //               <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
// //                 <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
// //               </div>

// //               <div className="min-w-0">
// //                 <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
// //                   Drop
// //                 </p>

// //                 <p className="mt-0.5 text-sm leading-5 text-gray-700">
// //                   {dropAddress}
// //                 </p>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default CustomerContactCard;















// "use client";
// import { useLanguage } from "@/i18n/LanguageContext";
// import { useEffect, useRef, useState } from "react";
// import {
//   collection,
//   limit,
//   onSnapshot,
//   orderBy,
//   query,
// } from "firebase/firestore";
// import { httpsCallable } from "firebase/functions";
// import { db, functions } from "@/lib/firebase";
// import { errMsg } from "@/hooks/useActiveTrip";

// interface Msg {
//   id: string;
//   from: "CAPTAIN" | "CUSTOMER";
//   text: string;
//   atMs: number;
// }

// interface Props {
//   orderId: string;
//   customerName: string;
//   /** This call counts as the confirmation call (logistics and packers). */
//   confirmation?: boolean;
//   confirmedAtMs?: number;
// }

// /** Call and chat go through the backend. The customer's phone number never reaches this screen. */
// export default function CustomerContactCard({
//   orderId,
//   customerName,
//   confirmation = false,
//   confirmedAtMs,
// }: Props) {
//   const { t } = useLanguage();
//   const [msgs, setMsgs] = useState<Msg[]>([]);
//   const [text, setText] = useState("");
//   const [open, setOpen] = useState(false);
//   const [busy, setBusy] = useState<"call" | "send" | null>(null);
//   const [info, setInfo] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const end = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const q = query(
//       collection(db, "orders", orderId, "messages"),
//       orderBy("atMs", "asc"),
//       limit(50),
//     );

//     return onSnapshot(
//       q,
//       (s) =>
//         setMsgs(
//           s.docs.map((d) => ({
//             id: d.id,
//             ...(d.data() as Omit<Msg, "id">),
//           })),
//         ),
//       () => setMsgs([]),
//     );
//   }, [orderId]);

//   useEffect(() => {
//     if (open) end.current?.scrollIntoView({ block: "end" });
//   }, [msgs.length, open]);

//   const call = async () => {
//     setBusy("call");
//     setError(null);
//     setInfo(null);

//     try {
//       await httpsCallable(functions, "requestMaskedCall")({
//         orderId,
//         purpose: confirmation ? "CONFIRMATION" : "GENERAL",
//       });

//       setInfo(
//         "Your phone will ring first. Pick up and we'll connect the customer.",
//       );
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setBusy(null);
//     }
//   };

//   const send = async () => {
//     if (!text.trim()) return;

//     setBusy("send");
//     setError(null);

//     try {
//       await httpsCallable(functions, "sendTripMessage")({
//         orderId,
//         text,
//       });
//       setText("");
//     } catch (e) {
//       setError(errMsg(e));
//     } finally {
//       setBusy(null);
//     }
//   };

//   return (
//     <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
//       {/* Customer Header */}
//       <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#142B49] text-base font-black uppercase text-white shadow-sm">
//             {customerName.charAt(0).toUpperCase()}
//           </div>

//           <div className="min-w-0">
//             <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#F47B20]">
//               CUSTOMER DETAILS
//             </p>

//             <h3 className="mt-0.5 truncate text-sm font-black text-[#142B49]">
//               {customerName}
//             </h3>

//             <p className="mt-1 text-[10px] font-medium leading-relaxed text-[#777777]">
//               {confirmation
//                 ? confirmedAtMs
//                   ? "Confirmation call done ✓"
//                   : "Confirm the job with the customer before you start"
//                 : "Number hidden for privacy"}
//             </p>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="grid grid-cols-2 gap-2 sm:flex">
//           <button
//             type="button"
//             disabled={busy !== null}
//             onClick={call}
//             className="flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
//           >
//             <span>📞</span>
//             {busy === "call"
//               ? "Calling…"
//               : confirmation && !confirmedAtMs
//                 ? "Confirmation Call"
//                 : "Call"}
//           </button>

//           <button
//             type="button"
//             onClick={() => setOpen((o) => !o)}
//             className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-extrabold transition active:scale-[0.98] ${
//               open
//                 ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A]"
//                 : "border-[#E9E2DC] bg-white text-[#142B49] hover:border-[#F4B27F] hover:bg-[#FFFAF6]"
//             }`}
//           >
//             <span>💬</span>
//             {open ? "Close Chat" : "Chat"}
//             {msgs.length > 0 && (
//               <span className="rounded-full bg-[#142B49] px-1.5 py-0.5 text-[9px] text-white">
//                 {msgs.length}
//               </span>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Privacy Information */}
//       <div className="flex items-center gap-2 border-y border-[#F0E5DC] bg-[#FFFAF6] px-4 py-2.5">
//         <span className="text-sm">🔒</span>
//         <p className="text-[10px] font-medium text-[#777777]">
//           Customer contact is protected. Calls are connected through a masked
//           calling service.
//         </p>
//       </div>

//       {/* Call Information */}
//       {info && (
//         <div className="mx-4 mt-3 flex items-start gap-3 rounded-xl border border-[#BFE5CE] bg-[#F0FAF4] p-3">
//           <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DDF3E5] text-sm font-black text-[#23834D]">
//             ✓
//           </span>
//           <p className="pt-1 text-xs font-semibold leading-relaxed text-[#176B3A]">
//             {info}
//           </p>
//         </div>
//       )}

//       {/* Error */}
//       {error && (
//         <div
//           role="alert"
//           className="mx-4 mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold leading-relaxed text-red-700"
//         >
//           {error}
//         </div>
//       )}

//       {/* Chat Panel */}
//       {open && (
//         <div className="border-t border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-5">
//           {/* Chat Heading */}
//           <div className="mb-4 flex items-center justify-between gap-3">
//             <div className="flex min-w-0 items-center gap-3">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#142B49] text-lg text-white">
//                 💬
//               </div>

//               <div>
//                 <h4 className="text-sm font-black text-[#142B49]">
//                   Customer Chat
//                 </h4>
//                 <p className="mt-0.5 text-[10px] font-medium text-[#888078]">
//                   Messages are linked to this order
//                 </p>
//               </div>
//             </div>

//             <span className="rounded-full border border-[#F0E5DC] bg-white px-2.5 py-1 text-[9px] font-bold text-[#777777]">
//               {msgs.length} Messages
//             </span>
//           </div>

//           {/* Messages */}
//           <div className="max-h-64 space-y-3 overflow-y-auto rounded-2xl border border-[#E9E2DC] bg-white p-3 sm:p-4">
//             {msgs.length === 0 && (
//               <div className="flex flex-col items-center justify-center py-8 text-center">
//                 <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2E8] text-xl">
//                   💬
//                 </div>
//                 <p className="text-xs font-bold text-[#142B49]">
//                   No messages yet
//                 </p>
//                 <p className="mt-1 text-[10px] text-[#99918A]">
//                   Start a conversation with the customer.
//                 </p>
//               </div>
//             )}

//             {msgs.map((m) => (
//               <div
//                 key={m.id}
//                 className={`flex ${
//                   m.from === "CAPTAIN" ? "justify-end" : "justify-start"
//                 }`}
//               >
//                 <div
//                   className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs font-medium leading-relaxed ${
//                     m.from === "CAPTAIN"
//                       ? "rounded-br-sm bg-[#142B49] text-white shadow-sm"
//                       : "rounded-bl-sm border border-[#E9E2DC] bg-[#FFFAF6] text-[#333333]"
//                   }`}
//                 >
//                   <p className="mb-1 text-[9px] font-extrabold uppercase tracking-wide opacity-65">
//                     {m.from === "CAPTAIN" ? "You" : "Customer"}
//                   </p>
//                   {m.text}
//                 </div>
//               </div>
//             ))}

//             <div ref={end} />
//           </div>

//           {/* Message Input */}
//           <div className="mt-3 flex items-center gap-2">
//             <input
//               className="min-w-0 flex-1 rounded-xl border border-[#E9E2DC] bg-white px-4 py-3.5 text-xs font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/15"
//               placeholder="Message the customer"
//               value={text}
//               maxLength={500}
//               onChange={(e) => setText(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter") void send();
//               }}
//             />

//             <button
//               type="button"
//               disabled={busy !== null || !text.trim()}
//               onClick={send}
//               className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               {busy === "send" ? "Sending…" : "Send"}
//               {busy !== "send" && <span>➤</span>}
//             </button>
//           </div>

//           <div className="mt-3 flex items-center justify-center gap-2">
//             <span className="text-[10px]">🔒</span>
//             <p className="text-center text-[9px] font-medium text-[#99918A]">
//               Keep communication professional and order-related.
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }







"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { useEffect, useRef, useState } from "react";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { db, functions } from "@/lib/firebase";
import { errMsg } from "@/hooks/useActiveTrip";

interface Msg {
  id: string;
  from: "CAPTAIN" | "CUSTOMER";
  text: string;
  atMs: number;
}

interface Props {
  orderId: string;
  customerName: string;
  /** This call counts as the confirmation call (logistics and packers). */
  confirmation?: boolean;
  confirmedAtMs?: number;
}

/** Call and chat go through the backend. The customer's phone number never reaches this screen. */
export default function CustomerContactCard({
  orderId,
  customerName,
  confirmation = false,
  confirmedAtMs,
}: Props) {
  const { t } = useLanguage();

  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<"call" | "send" | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(
      collection(db, "orders", orderId, "messages"),
      orderBy("atMs", "asc"),
      limit(50),
    );

    return onSnapshot(
      q,
      (s) =>
        setMsgs(
          s.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<Msg, "id">),
          })),
        ),
      () => setMsgs([]),
    );
  }, [orderId]);

  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "end" });
  }, [msgs.length, open]);

  const call = async () => {
    setBusy("call");
    setError(null);
    setInfo(null);

    try {
      await httpsCallable(functions, "requestMaskedCall")({
        orderId,
        purpose: confirmation ? "CONFIRMATION" : "GENERAL",
      });

      setInfo("success");
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(null);
    }
  };

  const send = async () => {
    if (!text.trim()) return;

    setBusy("send");
    setError(null);

    try {
      await httpsCallable(functions, "sendTripMessage")({
        orderId,
        text,
      });

      setText("");
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
      {/* Customer Header */}
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#142B49] text-base font-black uppercase text-white shadow-sm">
            {customerName.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#F47B20]">
              {t("customerDetails")}
            </p>

            <h3 className="mt-0.5 truncate text-sm font-black text-[#142B49]">
              {customerName}
            </h3>

            <p className="mt-1 text-[10px] font-medium leading-relaxed text-[#777777]">
              {confirmation
                ? confirmedAtMs
                  ? t("confirmationCallDone")
                  : t("confirmJobBeforeStart")
                : t("numberHiddenPrivacy")}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            disabled={busy !== null}
            onClick={call}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>📞</span>
            {busy === "call"
              ? t("calling")
              : confirmation && !confirmedAtMs
                ? t("confirmationCall")
                : t("call")}
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-extrabold transition active:scale-[0.98] ${
              open
                ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A]"
                : "border-[#E9E2DC] bg-white text-[#142B49] hover:border-[#F4B27F] hover:bg-[#FFFAF6]"
            }`}
          >
            <span>💬</span>
            {open ? t("closeChat") : t("chat")}
            {msgs.length > 0 && (
              <span className="rounded-full bg-[#142B49] px-1.5 py-0.5 text-[9px] text-white">
                {msgs.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Privacy Information */}
      <div className="flex items-center gap-2 border-y border-[#F0E5DC] bg-[#FFFAF6] px-4 py-2.5">
        <span className="text-sm">🔒</span>
        <p className="text-[10px] font-medium text-[#777777]">
          {t("customerContactProtected")}
        </p>
      </div>

      {/* Call Information */}
      {info && (
        <div className="mx-4 mt-3 flex items-start gap-3 rounded-xl border border-[#BFE5CE] bg-[#F0FAF4] p-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DDF3E5] text-sm font-black text-[#23834D]">
            ✓
          </span>
          <p className="pt-1 text-xs font-semibold leading-relaxed text-[#176B3A]">
            {t("maskedCallConnected")}
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="mx-4 mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold leading-relaxed text-red-700"
        >
          {error}
        </div>
      )}

      {/* Chat Panel */}
      {open && (
        <div className="border-t border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-5">
          {/* Chat Heading */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#142B49] text-lg text-white">
                💬
              </div>

              <div>
                <h4 className="text-sm font-black text-[#142B49]">
                  {t("customerChat")}
                </h4>
                <p className="mt-0.5 text-[10px] font-medium text-[#888078]">
                  {t("messagesLinkedToOrder")}
                </p>
              </div>
            </div>

            <span className="rounded-full border border-[#F0E5DC] bg-white px-2.5 py-1 text-[9px] font-bold text-[#777777]">
              {t("messageCount", { count: msgs.length })}
            </span>
          </div>

          {/* Messages */}
          <div className="max-h-64 space-y-3 overflow-y-auto rounded-2xl border border-[#E9E2DC] bg-white p-3 sm:p-4">
            {msgs.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2E8] text-xl">
                  💬
                </div>
                <p className="text-xs font-bold text-[#142B49]">
                  {t("noMessagesYet")}
                </p>
                <p className="mt-1 text-[10px] text-[#99918A]">
                  {t("startConversation")}
                </p>
              </div>
            )}

            {msgs.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.from === "CAPTAIN" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs font-medium leading-relaxed ${
                    m.from === "CAPTAIN"
                      ? "rounded-br-sm bg-[#142B49] text-white shadow-sm"
                      : "rounded-bl-sm border border-[#E9E2DC] bg-[#FFFAF6] text-[#333333]"
                  }`}
                >
                  <p className="mb-1 text-[9px] font-extrabold uppercase tracking-wide opacity-65">
                    {m.from === "CAPTAIN" ? t("you") : t("customer")}
                  </p>
                  {m.text}
                </div>
              </div>
            ))}

            <div ref={end} />
          </div>

          {/* Message Input */}
          <div className="mt-3 flex items-center gap-2">
            <input
              className="min-w-0 flex-1 rounded-xl border border-[#E9E2DC] bg-white px-4 py-3.5 text-xs font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/15"
              placeholder={t("messageCustomer")}
              value={text}
              maxLength={500}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void send();
              }}
            />

            <button
              type="button"
              disabled={busy !== null || !text.trim()}
              onClick={send}
              className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy === "send" ? t("sending") : t("send")}
              {busy !== "send" && <span>➤</span>}
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-[10px]">🔒</span>
            <p className="text-center text-[9px] font-medium text-[#99918A]">
              {t("professionalCommunication")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
