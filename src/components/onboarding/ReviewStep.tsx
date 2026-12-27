// "use client";

// export type ReviewSection = {
//   title: string;
//   /** step key to jump to when the user taps Edit */
//   editStep?: string;
//   rows: [string, string][];
// };

// export default function ReviewStep({
//   sections,
//   confirmed,
//   onConfirm,
//   onEdit,
//   notes,
//   confirmText,
// }: {
//   sections: ReviewSection[];
//   confirmed: boolean;
//   onConfirm: (v: boolean) => void;
//   onEdit?: (step: string) => void;
//   notes?: string[];
//   confirmText?: string;
// }) {
//   return (
//     <div className="space-y-5">
//       {/* Review Sections */}
//       {sections.map((sec, index) => (
//         <div
//           key={sec.title}
//           className="group overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_3px_14px_rgba(20,43,73,0.04)] transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_7px_20px_rgba(20,43,73,0.07)]"
//         >
//           {/* Section Header */}
//           <div className="flex items-center justify-between gap-3 border-b border-[#EEE7E1] bg-[#FFFAF6] px-4 py-4 sm:px-5">
//             <div className="flex min-w-0 items-center gap-3">
//               <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xs font-extrabold text-[#D96510]">
//                 {index + 1}
//               </div>

//               <h2 className="truncate text-sm font-extrabold text-[#142B49] sm:text-base">
//                 {sec.title}
//               </h2>
//             </div>

//             {sec.editStep && onEdit && (
//               <button
//                 type="button"
//                 onClick={() => onEdit(sec.editStep!)}
//                 className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#F5D2B8] bg-white px-3.5 py-2 text-xs font-bold text-[#D96510] transition-all duration-200 hover:border-[#F47B20] hover:bg-[#FFF1E7] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
//               >
//                 <svg
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   className="h-3.5 w-3.5"
//                   aria-hidden="true"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="m16 4 4 4M4 20l4-.8L19 8a2.12 2.12 0 0 0-3-3L5 16l-1 4Z"
//                   />
//                 </svg>
//                 Edit
//               </button>
//             )}
//           </div>

//           {/* Details */}
//           <dl className="divide-y divide-[#F3EAE3]">
//             {sec.rows.map(([label, value]) => (
//               <div
//                 key={label}
//                 className="grid gap-1.5 px-4 py-3.5 text-sm sm:grid-cols-[180px_1fr] sm:gap-5 sm:px-5"
//               >
//                 <dt className="text-xs font-medium text-[#888078] sm:text-sm">
//                   {label}
//                 </dt>

//                 <dd
//                   className={`wrap-break-word font-semibold leading-relaxed ${
//                     /^(Not provided|Missing)$/.test(value)
//                       ? "text-red-600"
//                       : "text-[#142B49]"
//                   }`}
//                 >
//                   {value}
//                 </dd>
//               </div>
//             ))}
//           </dl>
//         </div>
//       ))}

//       {/* Notes */}
//       {notes?.map((n) => (
//         <div
//           key={n}
//           className="flex items-start gap-3 rounded-xl border border-[#F5DCC8] bg-[#FFF7F0] p-4"
//         >
//           <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-sm text-[#D96510]">
//             !
//           </span>

//           <p className="text-xs leading-relaxed text-[#805F48]">
//             {n}
//           </p>
//         </div>
//       ))}

//       {/* Confirmation */}
//       <label
//         className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm transition-all duration-200 sm:p-5 ${
//           confirmed
//             ? "border-[#F5C49F] bg-[#FFF9F4]"
//             : "border-[#E9E2DC] bg-white hover:border-[#F5C49F]"
//         }`}
//       >
//         <input
//           type="checkbox"
//           className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#F47B20]"
//           checked={confirmed}
//           onChange={(e) => onConfirm(e.target.checked)}
//         />

//         <span className="font-medium leading-relaxed text-[#39485A]">
//           {confirmText ??
//             "I confirm the details above are accurate and that JUOne may review my application and uploaded documents."}
//         </span>
//       </label>

//       {/* Important Notice */}
//       <div className="flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-4">
//         <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E4] text-sm font-bold text-[#D96510]">
//           i
//         </span>

//         <p className="text-xs leading-relaxed text-[#77716B]">
//           Submitting does not activate your account. You can start taking work
//           only after the ERP team approves it.
//         </p>
//       </div>
//     </div>
//   );
// }





















"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export type ReviewSection = {
  title: string;
  /** step key to jump to when the user taps Edit */
  editStep?: string;
  rows: [string, string][];
};

export default function ReviewStep({
  sections,
  confirmed,
  onConfirm,
  onEdit,
  notes,
  confirmText,
}: {
  sections: ReviewSection[];
  confirmed: boolean;
  onConfirm: (v: boolean) => void;
  onEdit?: (step: string) => void;
  notes?: string[];
  confirmText?: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-5">
      {/* Review Sections */}
      {sections.map((sec, index) => (
        <div
          key={sec.title}
          className="group overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_3px_14px_rgba(20,43,73,0.04)] transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_7px_20px_rgba(20,43,73,0.07)]"
        >
          {/* Section Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#EEE7E1] bg-[#FFFAF6] px-4 py-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xs font-extrabold text-[#D96510]">
                {index + 1}
              </div>

              <h2 className="truncate text-sm font-extrabold text-[#142B49] sm:text-base">
                {sec.title}
              </h2>
            </div>

            {sec.editStep && onEdit && (
              <button
                type="button"
                onClick={() => onEdit(sec.editStep!)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#F5D2B8] bg-white px-3.5 py-2 text-xs font-bold text-[#D96510] transition-all duration-200 hover:border-[#F47B20] hover:bg-[#FFF1E7] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16 4 4 4M4 20l4-.8L19 8a2.12 2.12 0 0 0-3-3L5 16l-1 4Z"
                  />
                </svg>
                {t("reviewEdit")}
              </button>
            )}
          </div>

          {/* Details */}
          <dl className="divide-y divide-[#F3EAE3]">
            {sec.rows.map(([label, value]) => {
              const isMissing =
                value === "Not provided" ||
                value === "Missing" ||
                value === t("reviewNotProvided") ||
                value === t("reviewMissing");

              return (
                <div
                  key={label}
                  className="grid gap-1.5 px-4 py-3.5 text-sm sm:grid-cols-[180px_1fr] sm:gap-5 sm:px-5"
                >
                  <dt className="text-xs font-medium text-[#888078] sm:text-sm">
                    {label}
                  </dt>

                  <dd
                    className={`wrap-break-word font-semibold leading-relaxed ${
                      isMissing ? "text-red-600" : "text-[#142B49]"
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ))}

      {/* Notes */}
      {notes?.map((n, index) => (
        <div
          key={`${index}-${n}`}
          className="flex items-start gap-3 rounded-xl border border-[#F5DCC8] bg-[#FFF7F0] p-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-sm text-[#D96510]">
            !
          </span>

          <p className="text-xs leading-relaxed text-[#805F48]">
            {n}
          </p>
        </div>
      ))}

      {/* Confirmation */}
      <label
        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm transition-all duration-200 sm:p-5 ${
          confirmed
            ? "border-[#F5C49F] bg-[#FFF9F4]"
            : "border-[#E9E2DC] bg-white hover:border-[#F5C49F]"
        }`}
      >
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#F47B20]"
          checked={confirmed}
          onChange={(e) => onConfirm(e.target.checked)}
        />

        <span className="font-medium leading-relaxed text-[#39485A]">
          {confirmText ?? t("reviewDefaultConfirm")}
        </span>
      </label>

      {/* Important Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E4] text-sm font-bold text-[#D96510]">
          i
        </span>

        <p className="text-xs leading-relaxed text-[#77716B]">
          {t("reviewImportantNotice")}
        </p>
      </div>
    </div>
  );
}