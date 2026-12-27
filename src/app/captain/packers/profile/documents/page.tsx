
// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   collection,
//   doc,
//   onSnapshot,
//   query,
//   where,
// } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import { auth, db } from "@/lib/firebase";
// import ProfileSubpage from "@/components/profile/ProfileSubpage";

// type DocumentRecord = {
//   id: string;
//   documentType: string;
//   verificationStatus: string;
//   downloadUrl?: string;
//   fileUrl?: string;
// };

// const PACKERS_LABELS: Record<string, string> = {
//   AADHAAR: "Team Lead Aadhaar Card",
//   AADHAAR_CARD: "Team Lead Aadhaar Card",
//   GOVT_ID: "Govt Identity Proof",
//   DRIVING_LICENCE: "Heavy / Commercial Driving Licence",
//   DRIVING_LICENSE: "Commercial Driving Licence",
//   PAN: "PAN Card / Firm PAN",
//   PAN_CARD: "PAN Card",
//   RC_BOOK: "Truck / Commercial Vehicle RC",
//   VEHICLE_RC_BOOK: "Truck / Commercial Vehicle RC",
//   GOODS_PERMIT: "National / State Goods Carriage Permit",
//   COMMERCIAL_PERMIT: "Commercial Transport Permit",
//   FITNESS_CERTIFICATE: "Vehicle Fitness Certificate",
//   INSURANCE: "Transit & Commercial Vehicle Insurance",
//   GST_CERTIFICATE: "GST / Business Registration",
//   SELFIE: "Team Lead Photo",
// };

// function formatLabel(type: string): string {
//   const normalized = (type || "UNKNOWN")
//     .toUpperCase()
//     .replace(/[\s-]+/g, "_");

//   return PACKERS_LABELS[normalized] || normalized.replace(/_/g, " ");
// }

// function getDocumentIcon(type: string): string {
//   const normalized = (type || "").toUpperCase();

//   if (normalized.includes("AADHAAR") || normalized.includes("GOVT_ID")) return "🪪";
//   if (normalized.includes("DRIVING")) return "🚘";
//   if (normalized.includes("PAN")) return "📋";
//   if (normalized.includes("RC")) return "🚛";
//   if (normalized.includes("PERMIT")) return "📑";
//   if (normalized.includes("FITNESS")) return "🔧";
//   if (normalized.includes("INSURANCE")) return "🛡️";
//   if (normalized.includes("GST")) return "🏢";
//   if (normalized.includes("SELFIE")) return "👤";

//   return "📄";
// }

// function getStatusStyle(status: string) {
//   switch ((status || "PENDING").toUpperCase()) {
//     case "VERIFIED":
//       return {
//         label: "Verified",
//         style: "bg-green-50 text-green-700 border-green-200",
//         icon: "✓",
//       };

//     case "REJECTED":
//       return {
//         label: "Rejected",
//         style: "bg-red-50 text-red-700 border-red-200",
//         icon: "!",
//       };

//     default:
//       return {
//         label: status || "PENDING",
//         style: "bg-amber-50 text-amber-700 border-amber-200",
//         icon: "◷",
//       };
//   }
// }

// export default function PackersDocumentsPage() {
//   const router = useRouter();

//   const [documents, setDocuments] = useState<DocumentRecord[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let active = true;
//     let unsubDocs: (() => void) | undefined;
//     let unsubCaptain: (() => void) | undefined;

//     const unsubAuth = onAuthStateChanged(auth, (user) => {
//       unsubDocs?.();
//       unsubCaptain?.();

//       if (!active) return;

//       if (!user) {
//         setLoading(false);
//         router.replace("/login");
//         return;
//       }

//       const captainId = user.uid;
//       setLoading(true);

//       const q = query(
//         collection(db, "captain_documents"),
//         where("captainId", "==", captainId)
//       );

//       let fromCollection: DocumentRecord[] = [];
//       let fromDoc: DocumentRecord[] = [];

//       const sync = () => {
//         const map = new Map<string, DocumentRecord>();

//         [...fromCollection, ...fromDoc].forEach((docItem) => {
//           if (!map.has(docItem.documentType)) {
//             map.set(docItem.documentType, docItem);
//           }
//         });

//         setDocuments(Array.from(map.values()));
//         setLoading(false);
//       };

//       unsubDocs = onSnapshot(
//         q,
//         (snap) => {
//           if (!active) return;

//           fromCollection = snap.docs.map((d) => ({
//             id: d.id,
//             documentType: d.data().documentType || d.data().type || "DOCUMENT",
//             verificationStatus: d.data().verificationStatus || "PENDING",
//             downloadUrl: d.data().downloadUrl || d.data().fileUrl,
//             fileUrl: d.data().fileUrl || d.data().downloadUrl,
//           }));

//           sync();
//         },
//         () => sync()
//       );

//       unsubCaptain = onSnapshot(
//         doc(db, "captains", captainId),
//         (snap) => {
//           if (!active) return;

//           if (snap.exists()) {
//             const data = snap.data();
//             const docsData = data.documents || data.documentUrls || {};
//             const keys = Object.keys(docsData);

//             fromDoc = keys.map((key) => ({
//               id: `cap_doc_${key}`,
//               documentType: key,
//               verificationStatus: data.verificationStatus || "PENDING",
//               downloadUrl:
//                 typeof docsData[key] === "string"
//                   ? docsData[key]
//                   : docsData[key]?.url,
//               fileUrl:
//                 typeof docsData[key] === "string"
//                   ? docsData[key]
//                   : docsData[key]?.url,
//             }));
//           }

//           sync();
//         },
//         () => sync()
//       );
//     });

//     return () => {
//       active = false;
//       unsubAuth();
//       unsubDocs?.();
//       unsubCaptain?.();
//     };
//   }, [router]);

//   const verifiedCount = documents.filter(
//     (item) => item.verificationStatus?.toUpperCase() === "VERIFIED"
//   ).length;

//   const pendingCount = documents.filter(
//     (item) =>
//       item.verificationStatus?.toUpperCase() !== "VERIFIED" &&
//       item.verificationStatus?.toUpperCase() !== "REJECTED"
//   ).length;

//   const rejectedCount = documents.filter(
//     (item) => item.verificationStatus?.toUpperCase() === "REJECTED"
//   ).length;

//   return (
//     <ProfileSubpage
//       title="Packers Documents"
//       description="Submitted business, truck, permit and crew KYC verification documents."
//       backHref="/captain/packers/profile"
//     >
//       <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 sm:px-4">

//         {/* Hero Banner */}
//         <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-8">
//           <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.04]" />
//           <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

//           <div className="relative flex items-center justify-between gap-5">
//             <div className="min-w-0">
//               <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
//                 JU CAPTAIN · PACKERS & MOVERS
//               </p>

//               <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
//                 My Documents
//               </h2>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
//                 Manage your submitted business, truck, permit and crew
//                 verification documents.
//               </p>
//             </div>

//             <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-4xl sm:flex">
//               📂
//             </div>
//           </div>
//         </section>

//         {/* Loading */}
//         {loading ? (
//           <div className="rounded-[24px] border border-[#EEE5DD] bg-white py-16 text-center shadow-sm">
//             <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8D8] border-t-[#F47B20]" />

//             <p className="mt-4 text-sm font-medium text-[#777777]">
//               Loading your documents...
//             </p>
//           </div>
//         ) : documents.length === 0 ? (

//           /* Empty State */
//           <div className="rounded-[24px] border border-[#EEE5DD] bg-white px-5 py-12 text-center shadow-sm sm:py-14">
//             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFF1E6] text-4xl">
//               📁
//             </div>

//             <h3 className="mt-5 text-xl font-extrabold text-[#142B49]">
//               No Documents Found
//             </h3>

//             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888888]">
//               No documents have been submitted for this account yet.
//             </p>

//             <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 text-left">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//                   📋
//                 </div>

//                 <div>
//                   <p className="text-sm font-extrabold text-[#142B49]">
//                     Required Documents
//                   </p>
//                   <p className="mt-0.5 text-xs text-[#888888]">
//                     For Packers & Movers verification
//                   </p>
//                 </div>
//               </div>

//               <ul className="mt-5 grid gap-3 text-sm text-[#555555] sm:grid-cols-2">
//                 {[
//                   "Truck / Commercial Vehicle RC",
//                   "Goods Carriage Permit",
//                   "Heavy / Commercial Driving Licence",
//                   "Team Lead Aadhaar",
//                   "Transit Insurance",
//                 ].map((item) => (
//                   <li key={item} className="flex items-start gap-2">
//                     <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF0E3] text-xs font-bold text-[#D96510]">
//                       ✓
//                     </span>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//         ) : (
//           <>
//             {/* Document Summary */}
//             <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">

//               <div className="flex items-center justify-between rounded-[20px] border border-[#EEE5DD] bg-white p-5 shadow-sm">
//                 <div>
//                   <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
//                     Total
//                   </p>

//                   <p className="mt-2 text-3xl font-extrabold text-[#142B49]">
//                     {documents.length}
//                   </p>

//                   <p className="mt-1 text-xs text-[#999999]">
//                     Documents submitted
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
//                   📄
//                 </div>
//               </div>

//               <div className="flex items-center justify-between rounded-[20px] border border-green-100 bg-white p-5 shadow-sm">
//                 <div>
//                   <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
//                     Verified
//                   </p>

//                   <p className="mt-2 text-3xl font-extrabold text-green-600">
//                     {verifiedCount}
//                   </p>

//                   <p className="mt-1 text-xs text-[#999999]">
//                     Approved documents
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-600">
//                   ✓
//                 </div>
//               </div>

//               <div className="flex items-center justify-between rounded-[20px] border border-amber-100 bg-white p-5 shadow-sm">
//                 <div>
//                   <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
//                     Pending
//                   </p>

//                   <p className="mt-2 text-3xl font-extrabold text-amber-600">
//                     {pendingCount + rejectedCount}
//                   </p>

//                   <p className="mt-1 text-xs text-[#999999]">
//                     Needs attention
//                   </p>
//                 </div>

//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl text-amber-600">
//                   ◷
//                 </div>
//               </div>
//             </section>

//             {/* Submitted Documents */}
//             <section className="space-y-4">
//               <div className="flex flex-wrap items-end justify-between gap-3">
//                 <div>
//                   <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
//                     ACCOUNT VERIFICATION
//                   </p>

//                   <h3 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
//                     Submitted Documents
//                   </h3>

//                   <p className="mt-1 text-sm text-[#888888]">
//                     Check the verification status of each document.
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-[#EEE5DD] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
//                   {documents.length} files
//                 </span>
//               </div>

//               <div className="grid gap-4 sm:grid-cols-2">
//                 {documents.map((item) => {
//                   const status = getStatusStyle(item.verificationStatus);

//                   return (
//                     <article
//                       key={item.id}
//                       className="rounded-[22px] border border-[#EEE5DD] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4C7A5] hover:shadow-md"
//                     >
//                       <div className="flex items-start gap-4">
//                         <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-2xl">
//                           {getDocumentIcon(item.documentType)}
//                         </div>

//                         <div className="min-w-0 flex-1">
//                           <h4 className="break-words text-base font-extrabold leading-6 text-[#142B49]">
//                             {formatLabel(item.documentType)}
//                           </h4>

//                           <p className="mt-1 text-xs text-[#999999]">
//                             Document verification
//                           </p>
//                         </div>
//                       </div>

//                       <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EAE5] pt-4">
//                         <span
//                           className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${status.style}`}
//                         >
//                           <span>{status.icon}</span>
//                           {status.label}
//                         </span>

//                         {(item.downloadUrl || item.fileUrl) && (
//                           <a
//                             href={item.downloadUrl || item.fileUrl}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-2 rounded-xl bg-[#FFF1E6] px-4 py-2.5 text-xs font-bold text-[#D96510] transition hover:bg-[#FFE4D0]"
//                           >
//                             View Document
//                             <span>↗</span>
//                           </a>
//                         )}
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             </section>
//           </>
//         )}
//       </div>
//     </ProfileSubpage>
//   );
// }






















"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { useRouter } from "next/navigation";

import { auth, db } from "@/lib/firebase";
import ProfileSubpage from "@/components/profile/ProfileSubpage";
import { useLanguage } from "@/i18n/LanguageContext";

type DocumentRecord = {
  id: string;
  documentType: string;
  verificationStatus: string;
  downloadUrl?: string;
  fileUrl?: string;
};

// Derive the translation function type from LanguageContext.
// No separate TranslationKey import is required.
type Translate = ReturnType<typeof useLanguage>["t"];

const PACKERS_LABELS = {
  AADHAAR: "packersDocsTeamLeadAadhaar",
  AADHAAR_CARD: "packersDocsTeamLeadAadhaar",
  GOVT_ID: "packersDocsGovtIdentityProof",
  DRIVING_LICENCE: "packersDocsHeavyDrivingLicence",
  DRIVING_LICENSE: "packersDocsCommercialDrivingLicence",
  PAN: "packersDocsPanFirm",
  PAN_CARD: "packersDocsPanCard",
  RC_BOOK: "packersDocsTruckRc",
  VEHICLE_RC_BOOK: "packersDocsTruckRc",
  GOODS_PERMIT: "packersDocsGoodsPermit",
  COMMERCIAL_PERMIT: "packersDocsCommercialPermit",
  FITNESS_CERTIFICATE: "packersDocsFitnessCertificate",
  INSURANCE: "packersDocsTransitInsurance",
  GST_CERTIFICATE: "packersDocsGstRegistration",
  SELFIE: "packersDocsTeamLeadPhoto",
} as const;

function formatLabel(type: string, t: Translate): string {
  const normalized = (type || "UNKNOWN")
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  const translationKey =
    PACKERS_LABELS[normalized as keyof typeof PACKERS_LABELS];

  return translationKey
    ? t(translationKey)
    : normalized.replace(/_/g, " ");
}

function getDocumentIcon(type: string): string {
  const normalized = (type || "").toUpperCase();

  if (
    normalized.includes("AADHAAR") ||
    normalized.includes("GOVT_ID")
  ) {
    return "🪪";
  }

  if (normalized.includes("DRIVING")) return "🚘";
  if (normalized.includes("PAN")) return "📋";
  if (normalized.includes("RC")) return "🚛";
  if (normalized.includes("PERMIT")) return "📑";
  if (normalized.includes("FITNESS")) return "🔧";
  if (normalized.includes("INSURANCE")) return "🛡️";
  if (normalized.includes("GST")) return "🏢";
  if (normalized.includes("SELFIE")) return "👤";

  return "📄";
}

function getStatusStyle(status: string, t: Translate) {
  switch ((status || "PENDING").toUpperCase()) {
    case "VERIFIED":
      return {
        label: t("packersDocsStatusVerified"),
        style: "bg-green-50 text-green-700 border-green-200",
        icon: "✓",
      };

    case "REJECTED":
      return {
        label: t("packersDocsStatusRejected"),
        style: "bg-red-50 text-red-700 border-red-200",
        icon: "!",
      };

    default:
      return {
        label:
          status?.toUpperCase() === "PENDING"
            ? t("packersDocsStatusPending")
            : status || t("packersDocsStatusPending"),
        style: "bg-amber-50 text-amber-700 border-amber-200",
        icon: "◷",
      };
  }
}

export default function PackersDocumentsPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // Required documents
  const requiredDocuments = [
    "packersDocsTruckRc",
    "packersDocsGoodsPermit",
    "packersDocsHeavyDrivingLicence",
    "packersDocsTeamLeadAadhaar",
    "packersDocsTransitInsurance",
  ] as const;

  // Firebase authentication and document listeners
  useEffect(() => {
    let active = true;
    let unsubDocs: (() => void) | undefined;
    let unsubCaptain: (() => void) | undefined;

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      unsubDocs?.();
      unsubCaptain?.();

      if (!active) return;

      if (!user) {
        setLoading(false);
        router.replace("/login");
        return;
      }

      const captainId = user.uid;
      setLoading(true);

      const q = query(
        collection(db, "captain_documents"),
        where("captainId", "==", captainId)
      );

      let fromCollection: DocumentRecord[] = [];
      let fromDoc: DocumentRecord[] = [];

      const sync = () => {
        const map = new Map<string, DocumentRecord>();

        [...fromCollection, ...fromDoc].forEach((docItem) => {
          if (!map.has(docItem.documentType)) {
            map.set(docItem.documentType, docItem);
          }
        });

        setDocuments(Array.from(map.values()));
        setLoading(false);
      };

      // Listen to captain_documents collection
      unsubDocs = onSnapshot(
        q,
        (snap) => {
          if (!active) return;

          fromCollection = snap.docs.map((d) => ({
            id: d.id,
            documentType:
              d.data().documentType || d.data().type || "DOCUMENT",
            verificationStatus:
              d.data().verificationStatus || "PENDING",
            downloadUrl: d.data().downloadUrl || d.data().fileUrl,
            fileUrl: d.data().fileUrl || d.data().downloadUrl,
          }));

          sync();
        },
        () => sync()
      );

      // Listen to captain document URLs
      unsubCaptain = onSnapshot(
        doc(db, "captains", captainId),
        (snap) => {
          if (!active) return;

          if (snap.exists()) {
            const data = snap.data();
            const docsData = data.documents || data.documentUrls || {};
            const keys = Object.keys(docsData);

            fromDoc = keys.map((key) => ({
              id: `cap_doc_${key}`,
              documentType: key,
              verificationStatus:
                data.verificationStatus || "PENDING",
              downloadUrl:
                typeof docsData[key] === "string"
                  ? docsData[key]
                  : docsData[key]?.url,
              fileUrl:
                typeof docsData[key] === "string"
                  ? docsData[key]
                  : docsData[key]?.url,
            }));
          }

          sync();
        },
        () => sync()
      );
    });

    return () => {
      active = false;
      unsubAuth();
      unsubDocs?.();
      unsubCaptain?.();
    };
  }, [router]);

  // Document counts
  const verifiedCount = documents.filter(
    (item) =>
      item.verificationStatus?.toUpperCase() === "VERIFIED"
  ).length;

  const pendingCount = documents.filter(
    (item) =>
      item.verificationStatus?.toUpperCase() !== "VERIFIED" &&
      item.verificationStatus?.toUpperCase() !== "REJECTED"
  ).length;

  const rejectedCount = documents.filter(
    (item) =>
      item.verificationStatus?.toUpperCase() === "REJECTED"
  ).length;

  return (
    <ProfileSubpage
      title={t("packersDocsPageTitle")}
      description={t("packersDocsPageDescription")}
      backHref="/captain/packers/profile"
    >
      <div className="mx-auto w-full max-w-[1580px] space-y-6 px-3 pb-8 sm:px-4">

        {/* HERO BANNER */}
        <section className="relative isolate overflow-hidden rounded-[24px] border-b-[5px] border-[#F47B20] bg-[#142B49] px-6 py-7 shadow-sm sm:px-9 sm:py-8">
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-28 right-[32%] h-64 w-64 rounded-full bg-[#F47B20]/10" />

          <div className="relative flex items-center justify-between gap-5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F5A66D]">
                JU CAPTAIN · {t("packersCatalogServiceName")}
              </p>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {t("packersDocsMyDocuments")}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
                {t("packersDocsHeroDescription")}
              </p>
            </div>

            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-4xl sm:flex">
              📂
            </div>
          </div>
        </section>

        {/* LOADING */}
        {loading ? (
          <div className="rounded-[24px] border border-[#EEE5DD] bg-white py-16 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FCE8D8] border-t-[#F47B20]" />

            <p className="mt-4 text-sm font-medium text-[#777777]">
              {t("packersDocsLoading")}
            </p>
          </div>
        ) : documents.length === 0 ? (

          /* EMPTY STATE */
          <div className="rounded-[24px] border border-[#EEE5DD] bg-white px-5 py-12 text-center shadow-sm sm:py-14">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFF1E6] text-4xl">
              📁
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-[#142B49]">
              {t("packersDocsNoDocuments")}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888888]">
              {t("packersDocsNoDocumentsDescription")}
            </p>

            <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
                  📋
                </div>

                <div>
                  <p className="text-sm font-extrabold text-[#142B49]">
                    {t("packersDocsRequiredDocuments")}
                  </p>

                  <p className="mt-0.5 text-xs text-[#888888]">
                    {t("packersDocsRequiredDescription")}
                  </p>
                </div>
              </div>

              <ul className="mt-5 grid gap-3 text-sm text-[#555555] sm:grid-cols-2">
                {requiredDocuments.map((key) => (
                  <li key={key} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF0E3] text-xs font-bold text-[#D96510]">
                      ✓
                    </span>

                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        ) : (
          <>
            {/* DOCUMENT SUMMARY */}
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">

              {/* TOTAL */}
              <div className="flex items-center justify-between rounded-[20px] border border-[#EEE5DD] bg-white p-5 shadow-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                    {t("packersDocsTotal")}
                  </p>

                  <p className="mt-2 text-3xl font-extrabold text-[#142B49]">
                    {documents.length}
                  </p>

                  <p className="mt-1 text-xs text-[#999999]">
                    {t("packersDocsSubmittedCount")}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E6] text-2xl">
                  📄
                </div>
              </div>

              {/* VERIFIED */}
              <div className="flex items-center justify-between rounded-[20px] border border-green-100 bg-white p-5 shadow-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                    {t("packersDocsVerified")}
                  </p>

                  <p className="mt-2 text-3xl font-extrabold text-green-600">
                    {verifiedCount}
                  </p>

                  <p className="mt-1 text-xs text-[#999999]">
                    {t("packersDocsApprovedCount")}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-600">
                  ✓
                </div>
              </div>

              {/* PENDING */}
              <div className="flex items-center justify-between rounded-[20px] border border-amber-100 bg-white p-5 shadow-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#888888]">
                    {t("packersDocsPending")}
                  </p>

                  <p className="mt-2 text-3xl font-extrabold text-amber-600">
                    {pendingCount + rejectedCount}
                  </p>

                  <p className="mt-1 text-xs text-[#999999]">
                    {t("packersDocsNeedsAttention")}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl text-amber-600">
                  ◷
                </div>
              </div>
            </section>

            {/* SUBMITTED DOCUMENTS */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#D96510]">
                    {t("packersDocsAccountVerification")}
                  </p>

                  <h3 className="mt-2 text-xl font-extrabold text-[#142B49] sm:text-2xl">
                    {t("packersDocsSubmittedDocuments")}
                  </h3>

                  <p className="mt-1 text-sm text-[#888888]">
                    {t("packersDocsCheckStatus")}
                  </p>
                </div>

                <span className="rounded-full border border-[#EEE5DD] bg-white px-4 py-2 text-xs font-bold text-[#777777]">
                  {documents.length} {t("packersDocsFiles")}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {documents.map((item) => {
                  const status = getStatusStyle(
                    item.verificationStatus,
                    t
                  );

                  return (
                    <article
                      key={item.id}
                      className="rounded-[22px] border border-[#EEE5DD] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4C7A5] hover:shadow-md"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E6] text-2xl">
                          {getDocumentIcon(item.documentType)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="break-words text-base font-extrabold leading-6 text-[#142B49]">
                            {formatLabel(item.documentType, t)}
                          </h4>

                          <p className="mt-1 text-xs text-[#999999]">
                            {t("packersDocsDocumentVerification")}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EAE5] pt-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${status.style}`}
                        >
                          <span>{status.icon}</span>
                          {status.label}
                        </span>

                        {(item.downloadUrl || item.fileUrl) && (
                          <a
                            href={item.downloadUrl || item.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#FFF1E6] px-4 py-2.5 text-xs font-bold text-[#D96510] transition hover:bg-[#FFE4D0]"
                          >
                            {t("packersDocsViewDocument")}
                            <span>↗</span>
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </ProfileSubpage>
  );
}
