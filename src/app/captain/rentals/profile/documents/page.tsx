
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

// const RENTALS_LABELS: Record<string, string> = {
//   AADHAAR: "Host Aadhaar Card",
//   AADHAAR_CARD: "Host Aadhaar Card",
//   GOVT_ID: "Govt Identity Proof",
//   DRIVING_LICENCE: "Owner Driving Licence",
//   DRIVING_LICENSE: "Owner Driving Licence",
//   PAN: "PAN Card",
//   PAN_CARD: "PAN Card",
//   RC_BOOK: "Commercial / Private Vehicle RC",
//   VEHICLE_RC_BOOK: "Vehicle RC Book",
//   RENT_A_CAB_PERMIT: "Rent-a-Cab / Commercial Permit",
//   COMMERCIAL_PERMIT: "Commercial Rental Permit",
//   INSURANCE: "Comprehensive Vehicle Insurance",
//   FITNESS_CERTIFICATE: "Fitness Certificate",
//   PUC_CERTIFICATE: "Pollution Under Control (PUC)",
//   SELFIE: "Host Photo",
// };

// function formatLabel(type: string): string {
//   const normalized = (type || "UNKNOWN")
//     .toUpperCase()
//     .replace(/[\s-]+/g, "_");

//   return RENTALS_LABELS[normalized] || normalized.replace(/_/g, " ");
// }

// function getDocumentIcon(type: string): string {
//   const normalized = type.toUpperCase();

//   if (
//     normalized.includes("AADHAAR") ||
//     normalized.includes("GOVT_ID")
//   )
//     return "🪪";

//   if (normalized.includes("DRIVING")) return "🚘";
//   if (normalized.includes("PAN")) return "📋";
//   if (normalized.includes("RC")) return "🚗";
//   if (normalized.includes("INSURANCE")) return "🛡️";
//   if (normalized.includes("FITNESS")) return "📑";
//   if (normalized.includes("PUC")) return "🌿";
//   if (normalized.includes("SELFIE")) return "👤";

//   return "📄";
// }

// function getStatusStyle(status: string) {
//   if (status === "VERIFIED") {
//     return "bg-green-50 text-green-700 border-green-200";
//   }

//   if (status === "REJECTED") {
//     return "bg-red-50 text-red-700 border-red-200";
//   }

//   return "bg-amber-50 text-amber-700 border-amber-200";
// }

// export default function RentalsDocumentsPage() {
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
//             documentType:
//               d.data().documentType || d.data().type || "DOCUMENT",
//             verificationStatus:
//               d.data().verificationStatus || "PENDING",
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
//               verificationStatus:
//                 data.verificationStatus || "PENDING",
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
//     (item) => item.verificationStatus === "VERIFIED"
//   ).length;

//   const rejectedCount = documents.filter(
//     (item) => item.verificationStatus === "REJECTED"
//   ).length;

//   const pendingCount = documents.length - verifiedCount - rejectedCount;

//   return (
//     <ProfileSubpage
//       title="Rental Vehicle Documents"
//       description="Submitted host identity, vehicle registration, comprehensive insurance and rental permits."
//       backHref="/captain/rentals/profile"
//     >
//       <div className="min-h-[calc(100vh-180px)] w-full bg-[#FFFAF6] px-1 pb-10 pt-5 sm:px-2 lg:px-3">
//   <div className="w-full space-y-6">
//           {/* Hero section */}
//           <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
//             <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />

//             <div className="relative flex flex-wrap items-center justify-between gap-4">
//               <div>
//                 <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
//                   <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                   <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
//                     JU Rentals
//                   </span>
//                 </div>

//                 <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
//                   Vehicle Documents
//                 </h2>

//                 <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
//                   Manage your submitted identity proofs, vehicle
//                   registration and rental compliance documents.
//                 </p>
//               </div>

//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
//                 📁
//               </div>
//             </div>
//           </section>

//           {/* Document overview */}
//           <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
//                   📋
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-bold text-[#142B49]">
//                     Document Verification
//                   </h3>
//                   <p className="mt-1 text-xs text-gray-500">
//                     Overview of your submitted documents
//                   </p>
//                 </div>
//               </div>

//               <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#D96510]">
//                 {loading ? "Loading..." : `${documents.length} documents`}
//               </span>
//             </div>

//             <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:p-5">
//               <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-xl">
//                   ✓
//                 </div>
//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Verified
//                   </p>
//                   <p className="mt-1 text-xl font-bold text-green-700">
//                     {loading ? "—" : verifiedCount}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-xl">
//                   ◷
//                 </div>
//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Pending
//                   </p>
//                   <p className="mt-1 text-xl font-bold text-amber-700">
//                     {loading ? "—" : pendingCount}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-xl">
//                   !
//                 </div>
//                 <div>
//                   <p className="text-xs font-medium text-gray-500">
//                     Rejected
//                   </p>
//                   <p className="mt-1 text-xl font-bold text-red-700">
//                     {loading ? "—" : rejectedCount}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* Loading state */}
//           {loading ? (
//             <div className="rounded-3xl border border-[#F0E5DC] bg-white p-12 text-center shadow-sm">
//               <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
//                 📄
//               </div>
//               <p className="text-sm font-semibold text-[#142B49]">
//                 Loading documents...
//               </p>
//               <p className="mt-1 text-xs text-gray-500">
//                 Please wait while your documents are retrieved.
//               </p>
//             </div>
//           ) : documents.length === 0 ? (
//             /* Empty state */
//             <div className="rounded-3xl border border-dashed border-orange-200 bg-white px-5 py-12 text-center shadow-sm sm:py-16">
//               <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E3] text-3xl">
//                 📄
//               </div>

//               <h3 className="text-lg font-bold text-[#142B49]">
//                 No documents found
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
//                 No documents have been found for this account.
//                 Your submitted documents will appear here.
//               </p>

//               <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-orange-100 bg-[#FFFAF6] p-5 text-left">
//                 <div className="flex items-center gap-2">
//                   <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100">
//                     ℹ️
//                   </span>
//                   <p className="text-sm font-bold text-[#D96510]">
//                     Required for Rentals
//                   </p>
//                 </div>

//                 <p className="mt-3 text-sm leading-6 text-gray-600">
//                   Vehicle RC, Comprehensive Insurance, Fitness Certificate,
//                   PUC and Owner Aadhaar.
//                 </p>
//               </div>
//             </div>
//           ) : (
//             /* Submitted document list */
//             <section className="space-y-4">
//               <div className="flex flex-wrap items-center justify-between gap-3 px-1">
//                 <div>
//                   <h3 className="text-base font-bold text-[#142B49]">
//                     Submitted Documents
//                   </h3>
//                   <p className="mt-1 text-xs text-gray-500">
//                     View your uploaded documents and verification status.
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-bold text-[#D96510]">
//                   {documents.length} documents
//                 </span>
//               </div>

//               <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
//                 {documents.map((item) => (
//                   <article
//                     key={item.id}
//                     className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
//                   >
//                     <div className="flex items-start gap-3 p-5">
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-2xl">
//                         {getDocumentIcon(item.documentType)}
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <h4 className="break-words text-sm font-bold leading-5 text-[#142B49]">
//                           {formatLabel(item.documentType)}
//                         </h4>

//                         <p className="mt-1 text-xs text-gray-500">
//                           Document verification status
//                         </p>

//                         <div className="mt-3">
//                           <span
//                             className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusStyle(
//                               item.verificationStatus
//                             )}`}
//                           >
//                             <span>
//                               {item.verificationStatus === "VERIFIED"
//                                 ? "✓"
//                                 : item.verificationStatus === "REJECTED"
//                                   ? "!"
//                                   : "◷"}
//                             </span>
//                             {item.verificationStatus}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {(item.downloadUrl || item.fileUrl) && (
//                       <div className="border-t border-[#F0E5DC] bg-[#FFFAF6] px-5 py-3">
//                         <a
//                           href={item.downloadUrl || item.fileUrl}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="inline-flex items-center gap-2 text-sm font-bold text-[#D96510] transition hover:text-[#F47B20]"
//                         >
//                           <span>View Uploaded Document</span>
//                           <span>↗</span>
//                         </a>
//                       </div>
//                     )}
//                   </article>
//                 ))}
//               </div>
//             </section>
//           )}
//         </div>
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

const RENTALS_LABEL_KEYS: Record<string, string> = {
  AADHAAR: "rentalsDocsHostAadhaar",
  AADHAAR_CARD: "rentalsDocsHostAadhaar",
  GOVT_ID: "rentalsDocsGovtIdentity",
  DRIVING_LICENCE: "rentalsDocsOwnerDrivingLicence",
  DRIVING_LICENSE: "rentalsDocsOwnerDrivingLicence",
  PAN: "rentalsDocsPanCard",
  PAN_CARD: "rentalsDocsPanCard",
  RC_BOOK: "rentalsDocsCommercialPrivateRc",
  VEHICLE_RC_BOOK: "rentalsDocsVehicleRcBook",
  RENT_A_CAB_PERMIT: "rentalsDocsRentACabPermit",
  COMMERCIAL_PERMIT: "rentalsDocsCommercialPermit",
  INSURANCE: "rentalsDocsVehicleInsurance",
  FITNESS_CERTIFICATE: "rentalsDocsFitnessCertificate",
  PUC_CERTIFICATE: "rentalsDocsPucCertificate",
  SELFIE: "rentalsDocsHostPhoto",
};

function formatLabel(type: string, t: (key: any) => string): string {
  const normalized = (type || "UNKNOWN")
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  const translationKey = RENTALS_LABEL_KEYS[normalized];

  return translationKey
    ? t(translationKey)
    : normalized.replace(/_/g, " ");
}

function getDocumentIcon(type: string): string {
  const normalized = type.toUpperCase();

  if (
    normalized.includes("AADHAAR") ||
    normalized.includes("GOVT_ID")
  )
    return "🪪";

  if (normalized.includes("DRIVING")) return "🚘";
  if (normalized.includes("PAN")) return "📋";
  if (normalized.includes("RC")) return "🚗";
  if (normalized.includes("INSURANCE")) return "🛡️";
  if (normalized.includes("FITNESS")) return "📑";
  if (normalized.includes("PUC")) return "🌿";
  if (normalized.includes("SELFIE")) return "👤";

  return "📄";
}

function getStatusStyle(status: string) {
  if (status === "VERIFIED") {
    return "bg-green-50 text-green-700 border-green-200";
  }

  if (status === "REJECTED") {
    return "bg-red-50 text-red-700 border-red-200";
  }

  return "bg-amber-50 text-amber-700 border-amber-200";
}

function getStatusLabel(status: string, t: (key: any) => string) {
  if (status === "VERIFIED") return t("rentalsDocsVerified");
  if (status === "REJECTED") return t("rentalsDocsRejected");
  return t("rentalsDocsPending");
}

export default function RentalsDocumentsPage() {
  const { t } = useLanguage();
  const router = useRouter();

  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);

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

  const verifiedCount = documents.filter(
    (item) => item.verificationStatus === "VERIFIED"
  ).length;

  const rejectedCount = documents.filter(
    (item) => item.verificationStatus === "REJECTED"
  ).length;

  const pendingCount = documents.length - verifiedCount - rejectedCount;

  return (
    <ProfileSubpage
      title={t("rentalsDocsPageTitle")}
      description={t("rentalsDocsPageDescription")}
      backHref="/captain/rentals/profile"
    >
      <div className="min-h-[calc(100vh-180px)] w-full bg-[#FFFAF6] px-1 pb-10 pt-5 sm:px-2 lg:px-3">
        <div className="w-full space-y-6">
          {/* Hero section */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-5 text-white shadow-sm sm:p-7">
            <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />

            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                    JU Rentals
                  </span>
                </div>

                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  {t("rentalsDocsHeroTitle")}
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
                  {t("rentalsDocsHeroDescription")}
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
                📁
              </div>
            </div>
          </section>

          {/* Document overview */}
          <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                  📋
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#142B49]">
                    {t("rentalsDocsVerification")}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {t("rentalsDocsOverview")}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#D96510]">
                {loading
                  ? t("rentalsDocsLoading")
                  : t("rentalsDocsCount").replace(
                      "{count}",
                      String(documents.length)
                    )}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:p-5">
              <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-xl">
                  ✓
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {t("rentalsDocsVerified")}
                  </p>
                  <p className="mt-1 text-xl font-bold text-green-700">
                    {loading ? "—" : verifiedCount}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-xl">
                  ◷
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {t("rentalsDocsPending")}
                  </p>
                  <p className="mt-1 text-xl font-bold text-amber-700">
                    {loading ? "—" : pendingCount}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-xl">
                  !
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {t("rentalsDocsRejected")}
                  </p>
                  <p className="mt-1 text-xl font-bold text-red-700">
                    {loading ? "—" : rejectedCount}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Loading state */}
          {loading ? (
            <div className="rounded-3xl border border-[#F0E5DC] bg-white p-12 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
                📄
              </div>
              <p className="text-sm font-semibold text-[#142B49]">
                {t("rentalsDocsLoadingDetails")}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {t("rentalsDocsPleaseWait")}
              </p>
            </div>
          ) : documents.length === 0 ? (
            /* Empty state */
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white px-5 py-12 text-center shadow-sm sm:py-16">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E3] text-3xl">
                📄
              </div>

              <h3 className="text-lg font-bold text-[#142B49]">
                {t("rentalsDocsNoDocuments")}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                {t("rentalsDocsNoDocumentsDescription")}
              </p>

              <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-orange-100 bg-[#FFFAF6] p-5 text-left">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100">
                    ℹ️
                  </span>
                  <p className="text-sm font-bold text-[#D96510]">
                    {t("rentalsDocsRequired")}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {t("rentalsDocsRequiredList")}
                </p>
              </div>
            </div>
          ) : (
            /* Submitted document list */
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="text-base font-bold text-[#142B49]">
                    {t("rentalsDocsSubmitted")}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {t("rentalsDocsSubmittedDescription")}
                  </p>
                </div>

                <span className="rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-bold text-[#D96510]">
                  {t("rentalsDocsCount").replace(
                    "{count}",
                    String(documents.length)
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                {documents.map((item) => (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
                  >
                    <div className="flex items-start gap-3 p-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-2xl">
                        {getDocumentIcon(item.documentType)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="break-words text-sm font-bold leading-5 text-[#142B49]">
                          {formatLabel(item.documentType, t)}
                        </h4>

                        <p className="mt-1 text-xs text-gray-500">
                          {t("rentalsDocsVerificationStatus")}
                        </p>

                        <div className="mt-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                              item.verificationStatus
                            )}`}
                          >
                            <span>
                              {item.verificationStatus === "VERIFIED"
                                ? "✓"
                                : item.verificationStatus === "REJECTED"
                                  ? "!"
                                  : "◷"}
                            </span>
                            {getStatusLabel(item.verificationStatus, t)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {(item.downloadUrl || item.fileUrl) && (
                      <div className="border-t border-[#F0E5DC] bg-[#FFFAF6] px-5 py-3">
                        <a
                          href={item.downloadUrl || item.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#D96510] transition hover:text-[#F47B20]"
                        >
                          <span>{t("rentalsDocsViewUploaded")}</span>
                          <span>↗</span>
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </ProfileSubpage>
  );
}
