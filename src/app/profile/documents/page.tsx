
// // "use client";

// // import { useEffect, useState } from "react";
// // import { onAuthStateChanged } from "firebase/auth";
// // import {
// //   collection,
// //   onSnapshot,
// //   query,
// //   where,
// // } from "firebase/firestore";
// // import { useRouter } from "next/navigation";
// // import { auth } from "@/services/firebase/auth";
// // import { db } from "@/lib/firebase";
// // import ProfileSubpage from "@/components/profile/ProfileSubpage";

// // type CaptainDocument = {
// //   id: string;
// //   documentType?: string;
// //   verificationStatus?: string;
// //   downloadUrl?: string;
// //   fileUrl?: string;
// //   documentNumber?: string;
// // };

// // const documentLabels: Record<string, string> = {
// //   GOVT_ID: "Aadhaar Card",
// //   DRIVING_LICENCE: "Driving Licence",
// //   PAN: "PAN Card",
// //   RC_BOOK: "Vehicle RC Book",
// //   SELFIE: "Captain Photo",
// // };

// // export default function DocumentsPage() {
// //   const router = useRouter();
// //   const [documents, setDocuments] = useState<CaptainDocument[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     let unsubscribeDocuments: (() => void) | undefined;
// //     let active = true;

// //     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
// //       unsubscribeDocuments?.();
// //       unsubscribeDocuments = undefined;

// //       if (!active) return;

// //       if (!user) {
// //         setLoading(false);
// //         router.replace("/");
// //         return;
// //       }

// //       setLoading(true);
// //       setError("");

// //       const captainId = user.uid;
// //       const documentsQuery = query(
// //         collection(db, "captain_documents"),
// //         where("captainId", "==", captainId),
// //       );

// //       unsubscribeDocuments = onSnapshot(
// //         documentsQuery,
// //         (snapshot) => {
// //           if (!active) return;

// //           setDocuments(
// //             snapshot.docs.map((item) => ({
// //               id: item.id,
// //               ...item.data(),
// //             })) as CaptainDocument[],
// //           );
// //           setLoading(false);
// //         },
// //         (listenerError) => {
// //           console.error("Documents query failed:", listenerError);

// //           if (!active) return;

// //           setError(
// //             "Unable to load submitted documents. Check your Firestore rules and connection.",
// //           );
// //           setLoading(false);
// //         },
// //       );
// //     });

// //     return () => {
// //       active = false;
// //       unsubscribeAuth();
// //       unsubscribeDocuments?.();
// //     };
// //   }, [router]);

// //   return (
// //     <ProfileSubpage
// //       title="Documents Submitted"
// //       description="Review the documents submitted for captain account verification."
// //     >
// //       {loading ? (
// //         <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
// //           Loading submitted documents...
// //         </p>
// //       ) : error ? (
// //         <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
// //           {error}
// //         </p>
// //       ) : documents.length === 0 ? (
// //         <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
// //           No submitted document records were found for this account.
// //         </p>
// //       ) : (
// //         <div className="space-y-3">
// //           {documents.map((item) => (
// //             <article
// //               key={item.id}
// //               className="rounded-xl border border-gray-100 bg-gray-50 p-4"
// //             >
// //               <div className="flex flex-wrap items-start justify-between gap-3">
// //                 <div>
// //                   <h2 className="font-semibold text-gray-900">
// //                     {documentLabels[item.documentType ?? ""] ??
// //                       item.documentType ??
// //                       "Document"}
// //                   </h2>
// //                   <p className="mt-1 text-sm text-gray-600">
// //                     Verification: {item.verificationStatus ?? "Unknown"}
// //                   </p>
// //                 </div>

// //                 <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
// //                   {item.verificationStatus ?? "Unknown"}
// //                 </span>
// //               </div>

// //               {(item.downloadUrl || item.fileUrl) && (
// //                 <a
// //                   href={item.downloadUrl || item.fileUrl}
// //                   target="_blank"
// //                   rel="noopener noreferrer"
// //                   className="mt-3 inline-flex text-sm font-semibold text-orange-700 underline"
// //                 >
// //                   View uploaded document
// //                 </a>
// //               )}

// //               <p className="mt-3 text-xs text-gray-500">
// //                 Document number is hidden for your privacy.
// //               </p>
// //             </article>
// //           ))}
// //         </div>
// //       )}
// //     </ProfileSubpage>
// //   );
// // }



// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   collection,
//   onSnapshot,
//   query,
//   where,
// } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import { auth } from "@/services/firebase/auth";
// import { db } from "@/lib/firebase";
// import ProfileSubpage from "@/components/profile/ProfileSubpage";

// type CaptainDocument = {
//   id: string;
//   captainId?: string;
//   documentType?: string;
//   verificationStatus?: string;
//   downloadUrl?: string;
//   fileUrl?: string;
//   documentNumber?: string;
//   createdAt?: unknown;
//   updatedAt?: unknown;
// };

// const documentLabels: Record<string, string> = {
//   GOVT_ID: "Aadhaar Card",
//   AADHAAR: "Aadhaar Card",
//   AADHAAR_CARD: "Aadhaar Card",
//   DRIVING_LICENCE: "Driving Licence",
//   DRIVING_LICENSE: "Driving Licence",
//   PAN: "PAN Card",
//   PAN_CARD: "PAN Card",
//   RC_BOOK: "Vehicle RC Book",
//   VEHICLE_RC_BOOK: "Vehicle RC Book",
//   SELFIE: "Captain Photo",
// };

// function normalizedType(type?: string): string {
//   return (type ?? "UNKNOWN")
//     .trim()
//     .toUpperCase()
//     .replace(/[\s-]+/g, "_");
// }

// function documentLabel(type?: string): string {
//   const normalized = normalizedType(type);
//   return documentLabels[normalized] ?? (
//     normalized === "UNKNOWN"
//       ? "Document"
//       : normalized.replaceAll("_", " ")
//   );
// }

// function timestamp(value: unknown): number {
//   if (
//     value &&
//     typeof value === "object" &&
//     "toDate" in value &&
//     typeof value.toDate === "function"
//   ) {
//     const date = value.toDate();
//     return date instanceof Date ? date.getTime() : 0;
//   }

//   if (value instanceof Date) return value.getTime();

//   if (typeof value === "string" || typeof value === "number") {
//     const parsed = new Date(value).getTime();
//     return Number.isNaN(parsed) ? 0 : parsed;
//   }

//   return 0;
// }

// function statusStyle(status?: string): string {
//   switch ((status ?? "").trim().toUpperCase()) {
//     case "ACTIVE":
//     case "VERIFIED":
//       return "bg-green-50 text-green-700";

//     case "REJECTED":
//       return "bg-red-50 text-red-700";

//     case "PENDING":
//     case "SUBMITTED":
//       return "bg-amber-50 text-amber-800";

//     default:
//       return "bg-gray-100 text-gray-700";
//   }
// }

// function visibleStatus(status?: string): string {
//   const value = status?.trim();

//   if (!value) return "Status unavailable";

//   return value.replaceAll("_", " ");
// }

// export default function DocumentsPage() {
//   const router = useRouter();

//   const [documents, setDocuments] = useState<CaptainDocument[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let unsubscribeDocuments: (() => void) | undefined;
//     let active = true;

//     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
//       unsubscribeDocuments?.();
//       unsubscribeDocuments = undefined;

//       if (!active) return;

//       setDocuments([]);
//       setError("");

//       if (!user) {
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       setLoading(true);

//       const captainId = user.uid;

//       const documentsQuery = query(
//         collection(db, "captain_documents"),
//         where("captainId", "==", captainId),
//       );

//       unsubscribeDocuments = onSnapshot(
//         documentsQuery,
//         (snapshot) => {
//           if (!active) return;

//           const records = snapshot.docs.map((item) => ({
//             id: item.id,
//             ...item.data(),
//           })) as CaptainDocument[];

//           // Group records by normalized type.
//           // Prefer the newest updated record, then newest created record.
//           // A stable ID tie-breaker keeps the result deterministic.
//           const latestByType = new Map<string, CaptainDocument>();

//           for (const record of records) {
//             const type = normalizedType(record.documentType);
//             const existing = latestByType.get(type);

//             const recordTime = Math.max(
//               timestamp(record.updatedAt),
//               timestamp(record.createdAt),
//             );

//             const existingTime = existing
//               ? Math.max(
//                   timestamp(existing.updatedAt),
//                   timestamp(existing.createdAt),
//                 )
//               : -1;

//             if (
//               !existing ||
//               recordTime > existingTime ||
//               (recordTime === existingTime && record.id > existing.id)
//             ) {
//               latestByType.set(type, record);
//             }
//           }

//           setDocuments(
//             Array.from(latestByType.values()).sort((a, b) =>
//               documentLabel(a.documentType).localeCompare(
//                 documentLabel(b.documentType),
//               ),
//             ),
//           );

//           setError("");
//           setLoading(false);
//         },
//         (listenerError) => {
//           console.error("Documents query failed:", listenerError);

//           if (!active) return;

//           setError(
//             "Unable to load submitted documents. Check your Firestore rules and connection.",
//           );
//           setLoading(false);
//         },
//       );
//     });

//     return () => {
//       active = false;
//       unsubscribeAuth();
//       unsubscribeDocuments?.();
//     };
//   }, [router]);

//   return (
//     <ProfileSubpage
//       title="Documents Submitted"
//       description="Review the latest document record for each document type submitted for Captain account verification."
//     >
//       {loading ? (
//         <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5">
//           <p className="text-sm text-[#77716B]">
//             Loading submitted documents...
//           </p>
//         </div>
//       ) : error ? (
//         <p
//           role="alert"
//           className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
//         >
//           {error}
//         </p>
//       ) : documents.length === 0 ? (
//         <div className="rounded-2xl border border-[#F0E5DC] bg-white p-6 text-center">
//           <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2E8] text-xl text-[#F47B20]">
//             <span>📄</span>
//           </div>

//           <h2 className="font-semibold text-[#242424]">
//             No documents found
//           </h2>

//           <p className="mt-2 text-sm leading-6 text-[#888078]">
//             No submitted document records were found for this account.
//           </p>
//         </div>
//       ) : (
//         <div className="space-y-3">
//           {documents.map((item) => {
//             const status = visibleStatus(item.verificationStatus);
//             const documentUrl = item.downloadUrl || item.fileUrl;

//             return (
//               <article
//                 key={item.id}
//                 className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
//               >
//                 <div className="flex flex-wrap items-start justify-between gap-3">
//                   <div className="flex min-w-0 items-start gap-3">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-lg text-[#F47B20]">
//                       <span>📄</span>
//                     </div>

//                     <div className="min-w-0">
//                       <h2 className="font-semibold text-[#242424]">
//                         {documentLabel(item.documentType)}
//                       </h2>

//                       <p className="mt-1 text-sm text-[#888078]">
//                         Verification: {status}
//                       </p>
//                     </div>
//                   </div>

//                   <span
//                     className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(item.verificationStatus)}`}
//                   >
//                     {status}
//                   </span>
//                 </div>

//                 {documentUrl && (
//                   <a
//                     href={documentUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FFF2E8] px-4 py-2.5 text-sm font-semibold text-[#D96510] transition hover:bg-[#FFE5D2]"
//                   >
//                     View uploaded document
//                     <span>↗</span>
//                   </a>
//                 )}

//                 <div className="mt-4 border-t border-[#F0E5DC] pt-3">
//                   <p className="text-xs leading-5 text-[#888078]">
//                     Document number is hidden for your privacy.
//                   </p>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       )}
//     </ProfileSubpage>
//   );
// }









































"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import { auth } from "@/services/firebase/auth";
import { db } from "@/lib/firebase";
import ProfileSubpage from "@/components/profile/ProfileSubpage";
import { useLanguage } from "@/i18n/LanguageContext";

type CaptainDocument = {
  id: string;
  captainId?: string;
  documentType?: string;
  verificationStatus?: string;
  downloadUrl?: string;
  fileUrl?: string;
  documentNumber?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

const documentLabels: Record<string, string> = {
  GOVT_ID: "documentsGovtId",
  AADHAAR: "documentsAadhaar",
  AADHAAR_CARD: "documentsAadhaar",
  DRIVING_LICENCE: "documentsDrivingLicence",
  DRIVING_LICENSE: "documentsDrivingLicence",
  PAN: "documentsPanCard",
  PAN_CARD: "documentsPanCard",
  RC_BOOK: "documentsVehicleRcBook",
  VEHICLE_RC_BOOK: "documentsVehicleRcBook",
  SELFIE: "documentsCaptainPhoto",
};

function normalizedType(type?: string): string {
  return (type ?? "UNKNOWN")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

function documentLabel(type: string | undefined, t: (key: any) => string): string {
  const normalized = normalizedType(type);
  const translationKey = documentLabels[normalized];

  if (translationKey) return t(translationKey);

  return normalized === "UNKNOWN"
    ? t("documentsGenericDocument")
    : normalized.replaceAll("_", " ");
}

function timestamp(value: unknown): number {
  if (
    value &&
    typeof value === "object" &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    const date = value.toDate();
    return date instanceof Date ? date.getTime() : 0;
  }

  if (value instanceof Date) return value.getTime();

  if (typeof value === "string" || typeof value === "number") {
    const parsed = new Date(value).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  return 0;
}

function statusStyle(status?: string): string {
  switch ((status ?? "").trim().toUpperCase()) {
    case "ACTIVE":
    case "VERIFIED":
      return "bg-green-50 text-green-700";

    case "REJECTED":
      return "bg-red-50 text-red-700";

    case "PENDING":
    case "SUBMITTED":
      return "bg-amber-50 text-amber-800";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

function visibleStatus(status: string | undefined, t: (key: any) => string): string {
  const value = status?.trim();

  if (!value) return t("documentsStatusUnavailable");

  const normalized = value.toUpperCase().replaceAll(" ", "_");

  const statusKeys: Record<string, string> = {
    ACTIVE: "statusActive",
    VERIFIED: "documentsStatusVerified",
    REJECTED: "statusRejected",
    PENDING: "statusPending",
    SUBMITTED: "documentsStatusSubmitted",
    IN_PROGRESS: "statusInProgress",
  };

  return statusKeys[normalized]
    ? t(statusKeys[normalized])
    : value.replaceAll("_", " ");
}

export default function DocumentsPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [documents, setDocuments] = useState<CaptainDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubscribeDocuments: (() => void) | undefined;
    let active = true;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      unsubscribeDocuments?.();
      unsubscribeDocuments = undefined;

      if (!active) return;

      setDocuments([]);
      setError("");

      if (!user) {
        setLoading(false);
        router.replace("/");
        return;
      }

      setLoading(true);

      const captainId = user.uid;

      const documentsQuery = query(
        collection(db, "captain_documents"),
        where("captainId", "==", captainId),
      );

      unsubscribeDocuments = onSnapshot(
        documentsQuery,
        (snapshot) => {
          if (!active) return;

          const records = snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          })) as CaptainDocument[];

          // Group records by normalized type.
          // Prefer the newest updated record, then newest created record.
          // A stable ID tie-breaker keeps the result deterministic.
          const latestByType = new Map<string, CaptainDocument>();

          for (const record of records) {
            const type = normalizedType(record.documentType);
            const existing = latestByType.get(type);

            const recordTime = Math.max(
              timestamp(record.updatedAt),
              timestamp(record.createdAt),
            );

            const existingTime = existing
              ? Math.max(
                  timestamp(existing.updatedAt),
                  timestamp(existing.createdAt),
                )
              : -1;

            if (
              !existing ||
              recordTime > existingTime ||
              (recordTime === existingTime && record.id > existing.id)
            ) {
              latestByType.set(type, record);
            }
          }

          setDocuments(
            Array.from(latestByType.values()).sort((a, b) =>
              documentLabel(a.documentType, t).localeCompare(
                documentLabel(b.documentType, t),
              ),
            ),
          );

          setError("");
          setLoading(false);
        },
        (listenerError) => {
          console.error("Documents query failed:", listenerError);

          if (!active) return;

          setError(t("documentsLoadError"));
          setLoading(false);
        },
      );
    });

    return () => {
      active = false;
      unsubscribeAuth();
      unsubscribeDocuments?.();
    };
  }, [router, t]);

  return (
    <ProfileSubpage
      title={t("documentsSubmittedTitle")}
      description={t("documentsSubmittedDescription")}
    >
      {loading ? (
        <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5">
          <p className="text-sm text-[#77716B]">
            {t("documentsLoading")}
          </p>
        </div>
      ) : error ? (
        <p
          role="alert"
          className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      ) : documents.length === 0 ? (
        <div className="rounded-2xl border border-[#F0E5DC] bg-white p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2E8] text-xl text-[#F47B20]">
            <span>📄</span>
          </div>

          <h2 className="font-semibold text-[#242424]">
            {t("documentsNoDocumentsFound")}
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#888078]">
            {t("documentsNoRecordsDescription")}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map((item) => {
            const status = visibleStatus(item.verificationStatus, t);
            const documentUrl = item.downloadUrl || item.fileUrl;

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-lg text-[#F47B20]">
                      <span>📄</span>
                    </div>

                    <div className="min-w-0">
                      <h2 className="font-semibold text-[#242424]">
                        {documentLabel(item.documentType, t)}
                      </h2>

                      <p className="mt-1 text-sm text-[#888078]">
                        {t("documentsVerification")}: {status}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(item.verificationStatus)}`}
                  >
                    {status}
                  </span>
                </div>

                {documentUrl && (
                  <a
                    href={documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FFF2E8] px-4 py-2.5 text-sm font-semibold text-[#D96510] transition hover:bg-[#FFE5D2]"
                  >
                    {t("documentsViewUploaded")}
                    <span>↗</span>
                  </a>
                )}

                <div className="mt-4 border-t border-[#F0E5DC] pt-3">
                  <p className="text-xs leading-5 text-[#888078]">
                    {t("documentsPrivacyMessage")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </ProfileSubpage>
  );
}
