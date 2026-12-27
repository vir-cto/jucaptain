
// // "use client";

// // import { useEffect, useState } from "react";
// // import { onAuthStateChanged } from "firebase/auth";
// // import {
// //   collection,
// //   doc,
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
// //   captainId?: string;
// //   documentType?: string;
// //   verificationStatus?: string;
// //   downloadUrl?: string;
// //   fileUrl?: string;
// //   documentNumber?: string;
// //   createdAt?: unknown;
// //   updatedAt?: unknown;
// //   source?: "captain_documents" | "captain_doc" | "legacy";
// // };

// // const documentLabels: Record<string, string> = {
// //   GOVT_ID: "Aadhaar Card",
// //   AADHAAR: "Aadhaar Card",
// //   AADHAAR_CARD: "Aadhaar Card",
// //   DRIVING_LICENCE: "Driving Licence",
// //   DRIVING_LICENSE: "Driving Licence",
// //   PAN: "PAN Card",
// //   PAN_CARD: "PAN Card",
// //   RC_BOOK: "Vehicle RC Book",
// //   VEHICLE_RC_BOOK: "Vehicle RC Book",
// //   SELFIE: "Captain Photo",
// //   CAPTAIN_PHOTO: "Captain Photo",
// // };

// // const EMBEDDED_URL_FIELDS: Record<string, string> = {
// //   aadhaarUrl: "AADHAAR",
// //   drivingLicenseUrl: "DRIVING_LICENCE",
// //   panUrl: "PAN",
// //   rcBookUrl: "RC_BOOK",
// //   captainPhotoUrl: "SELFIE",
// //   aadhaar: "AADHAAR",
// //   drivingLicence: "DRIVING_LICENCE",
// //   drivingLicense: "DRIVING_LICENCE",
// //   pan: "PAN",
// //   rcBook: "RC_BOOK",
// //   selfie: "SELFIE",
// //   photoUrl: "SELFIE",
// // };

// // function normalizedType(type?: string): string {
// //   return (type ?? "UNKNOWN")
// //     .trim()
// //     .toUpperCase()
// //     .replace(/[\s-]+/g, "_");
// // }

// // function documentLabel(type?: string): string {
// //   const normalized = normalizedType(type);

// //   return (
// //     documentLabels[normalized] ??
// //     (normalized === "UNKNOWN"
// //       ? "Document"
// //       : normalized.replaceAll("_", " "))
// //   );
// // }

// // function timestamp(value: unknown): number {
// //   if (
// //     value &&
// //     typeof value === "object" &&
// //     "toDate" in value &&
// //     typeof (value as { toDate: () => Date }).toDate === "function"
// //   ) {
// //     const date = (value as { toDate: () => Date }).toDate();
// //     return date instanceof Date ? date.getTime() : 0;
// //   }

// //   if (value instanceof Date) return value.getTime();

// //   if (typeof value === "string" || typeof value === "number") {
// //     const parsed = new Date(value).getTime();
// //     return Number.isNaN(parsed) ? 0 : parsed;
// //   }

// //   return 0;
// // }

// // function statusStyle(status?: string): string {
// //   switch ((status ?? "").trim().toUpperCase()) {
// //     case "ACTIVE":
// //     case "VERIFIED":
// //       return "border-emerald-200 bg-emerald-50 text-emerald-700";

// //     case "REJECTED":
// //       return "border-red-200 bg-red-50 text-red-700";

// //     case "PENDING":
// //     case "SUBMITTED":
// //       return "border-amber-200 bg-amber-50 text-amber-800";

// //     default:
// //       return "border-slate-200 bg-slate-50 text-slate-700";
// //   }
// // }

// // function visibleStatus(status?: string): string {
// //   const value = status?.trim();
// //   if (!value) return "Status unavailable";
// //   return value.replaceAll("_", " ");
// // }

// // function documentIcon(type?: string): string {
// //   const normalized = normalizedType(type);

// //   if (normalized.includes("AADHAAR") || normalized === "GOVT_ID") return "🪪";
// //   if (normalized.includes("DRIVING")) return "🚗";
// //   if (normalized.includes("PAN")) return "📄";
// //   if (normalized.includes("RC")) return "🚘";
// //   if (normalized.includes("SELFIE") || normalized.includes("PHOTO")) return "📸";

// //   return "📁";
// // }

// // function preferRecord(
// //   existing: CaptainDocument | undefined,
// //   candidate: CaptainDocument
// // ): CaptainDocument {
// //   if (!existing) return candidate;

// //   const candidateTime = Math.max(
// //     timestamp(candidate.updatedAt),
// //     timestamp(candidate.createdAt)
// //   );

// //   const existingTime = Math.max(
// //     timestamp(existing.updatedAt),
// //     timestamp(existing.createdAt)
// //   );

// //   if (candidateTime > existingTime) return candidate;

// //   if (candidateTime === existingTime && candidate.id > existing.id) {
// //     return candidate;
// //   }

// //   return existing;
// // }

// // export default function DocumentsPage() {
// //   const router = useRouter();

// //   const [documents, setDocuments] = useState<CaptainDocument[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     let unsubscribeDocuments: (() => void) | undefined;
// //     let unsubscribeCaptain: (() => void) | undefined;
// //     let active = true;

// //     let fromCollection: CaptainDocument[] = [];
// //     let fromCaptainDoc: CaptainDocument[] = [];

// //     const mergeAndSet = () => {
// //       if (!active) return;

// //       const byType = new Map<string, CaptainDocument>();

// //       for (const record of [...fromCollection, ...fromCaptainDoc]) {
// //         const type = normalizedType(record.documentType);
// //         byType.set(type, preferRecord(byType.get(type), record));
// //       }

// //       setDocuments(
// //         Array.from(byType.values()).sort((a, b) =>
// //           documentLabel(a.documentType).localeCompare(
// //             documentLabel(b.documentType)
// //           )
// //         )
// //       );

// //       setError("");
// //       setLoading(false);
// //     };

// //     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
// //       unsubscribeDocuments?.();
// //       unsubscribeCaptain?.();

// //       unsubscribeDocuments = undefined;
// //       unsubscribeCaptain = undefined;

// //       if (!active) return;

// //       fromCollection = [];
// //       fromCaptainDoc = [];

// //       setDocuments([]);
// //       setError("");

// //       if (!user) {
// //         setLoading(false);
// //         router.replace("/");
// //         return;
// //       }

// //       setLoading(true);

// //       const captainId = user.uid;

// //       // Source 1: captain_documents collection
// //       const documentsQuery = query(
// //         collection(db, "captain_documents"),
// //         where("captainId", "==", captainId)
// //       );

// //       unsubscribeDocuments = onSnapshot(
// //         documentsQuery,
// //         (snapshot) => {
// //           if (!active) return;

// //           fromCollection = snapshot.docs.map((item) => ({
// //             id: item.id,
// //             ...item.data(),
// //             source: "captain_documents" as const,
// //           })) as CaptainDocument[];

// //           mergeAndSet();
// //         },
// //         (listenerError) => {
// //           console.error("Documents collection query failed:", listenerError);

// //           if (!active) return;

// //           fromCollection = [];
// //           mergeAndSet();
// //         }
// //       );

// //       // Source 2 and 3: captain document and legacy fields
// //       const captainRef = doc(db, "captains", captainId);

// //       unsubscribeCaptain = onSnapshot(
// //         captainRef,
// //         (snap) => {
// //           if (!active) return;

// //           if (!snap.exists()) {
// //             fromCaptainDoc = [];
// //             mergeAndSet();
// //             return;
// //           }

// //           const data = snap.data() ?? {};

// //           const verificationStatus =
// //             (data.verificationStatus as string) || "PENDING";

// //           const updatedAt = data.updatedAt;
// //           const createdAt = data.createdAt ?? data.registeredAt;

// //           const records: CaptainDocument[] = [];

// //           // Nested documents map
// //           const docsMap = data.documents as
// //             | Record<string, string>
// //             | undefined;

// //           if (docsMap && typeof docsMap === "object") {
// //             for (const [key, url] of Object.entries(docsMap)) {
// //               if (!url || typeof url !== "string") continue;

// //               const type =
// //                 EMBEDDED_URL_FIELDS[key] ??
// //                 normalizedType(key.replace(/Url$/i, ""));

// //               records.push({
// //                 id: `embedded_${type}`,
// //                 captainId,
// //                 documentType: type,
// //                 verificationStatus,
// //                 downloadUrl: url,
// //                 fileUrl: url,
// //                 createdAt,
// //                 updatedAt,
// //                 source: "captain_doc",
// //               });
// //             }
// //           }

// //           // Legacy top-level URL fields
// //           for (const [field, type] of Object.entries(EMBEDDED_URL_FIELDS)) {
// //             const url = data[field];

// //             if (typeof url === "string" && url.trim()) {
// //               const already = records.some(
// //                 (r) => normalizedType(r.documentType) === type
// //               );

// //               if (!already) {
// //                 records.push({
// //                   id: `legacy_${type}`,
// //                   captainId,
// //                   documentType: type,
// //                   verificationStatus,
// //                   downloadUrl: url,
// //                   fileUrl: url,
// //                   createdAt,
// //                   updatedAt,
// //                   source: "legacy",
// //                 });
// //               }
// //             }
// //           }

// //           fromCaptainDoc = records;
// //           mergeAndSet();
// //         },
// //         (listenerError) => {
// //           console.error("Captain document listener failed:", listenerError);

// //           if (!active) return;

// //           fromCaptainDoc = [];
// //           mergeAndSet();

// //           setError(
// //             "Unable to load some document sources. Check Firestore rules and connection."
// //           );
// //         }
// //       );
// //     });

// //     return () => {
// //       active = false;
// //       unsubscribeAuth();
// //       unsubscribeDocuments?.();
// //       unsubscribeCaptain?.();
// //     };
// //   }, [router]);

// //   const verifiedCount = documents.filter((item) =>
// //     ["ACTIVE", "VERIFIED"].includes(
// //       (item.verificationStatus ?? "").trim().toUpperCase()
// //     )
// //   ).length;

// //   const pendingCount = documents.filter((item) =>
// //     ["PENDING", "SUBMITTED"].includes(
// //       (item.verificationStatus ?? "").trim().toUpperCase()
// //     )
// //   ).length;

// //   const rejectedCount = documents.filter(
// //     (item) =>
// //       (item.verificationStatus ?? "").trim().toUpperCase() === "REJECTED"
// //   ).length;

// //   return (
// //     <ProfileSubpage
// //       title="Documents Submitted"
// //       description="Review your submitted documents and their verification status."
// //       backHref="/captain/ride/profile"
// //     >
// //       <main className="mx-0 w-full min-w-0 max-w-none space-y-6 overflow-x-clip pb-8 sm:space-y-7">

// //         {/* PAGE INTRODUCTION */}
// //         <section className="relative isolate w-full overflow-hidden rounded-3xl border border-[#243F5E] bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] p-5 shadow-[0_8px_24px_rgba(20,43,73,0.10)] sm:p-7 lg:p-8">

// //           <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/15 blur-3xl" />

// //           <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
// //             <div className="flex min-w-0 items-center gap-4">
// //               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl shadow-sm">
// //                 📁
// //               </div>

// //               <div className="min-w-0">
// //                 <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-extrabold tracking-wider text-white sm:text-xs">
// //                   <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
// //                   JU CAPTAIN
// //                 </span>

// //                 <h2 className="mt-2 text-xl font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
// //                   My Documents
// //                 </h2>

// //                 <p className="mt-1 text-xs leading-5 text-blue-100 sm:text-sm">
// //                   Manage your submitted identity and verification records.
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white">
// //               Document Verification
// //             </div>
// //           </div>

// //           <div className="absolute bottom-0 left-0 h-1.5 w-32 rounded-r-full bg-[#F47B20] sm:w-44" />
// //         </section>

// //         {/* DOCUMENT SUMMARY */}
// //         {!loading && (
// //           <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">
// //             <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E5DC] px-5 py-4 sm:px-6">
// //               <div className="flex items-center gap-3">
// //                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E7] text-xl">
// //                   📋
// //                 </div>
// //                 <div>
// //                   <h3 className="text-sm font-extrabold text-[#142B49]">
// //                     Verification Overview
// //                   </h3>
// //                   <p className="mt-0.5 text-xs text-[#888078]">
// //                     Your document submission summary
// //                   </p>
// //                 </div>
// //               </div>

// //               <span className="rounded-full bg-[#FFF1E7] px-3 py-1.5 text-xs font-bold text-[#D96510]">
// //                 {documents.length} documents
// //               </span>
// //             </div>

// //             <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 sm:p-5">
// //               <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
// //                 <p className="text-xs font-medium text-[#888078]">
// //                   Total Documents
// //                 </p>
// //                 <p className="mt-2 text-2xl font-black text-[#142B49] sm:text-3xl">
// //                   {documents.length}
// //                 </p>
// //               </div>

// //               <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
// //                 <p className="text-xs font-medium text-emerald-800">
// //                   Verified
// //                 </p>
// //                 <p className="mt-2 text-2xl font-black text-emerald-700 sm:text-3xl">
// //                   {verifiedCount}
// //                 </p>
// //               </div>

// //               <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-4">
// //                 <p className="text-xs font-medium text-amber-800">
// //                   Pending
// //                 </p>
// //                 <p className="mt-2 text-2xl font-black text-amber-700 sm:text-3xl">
// //                   {pendingCount}
// //                 </p>
// //               </div>

// //               <div className="col-span-2 rounded-xl border border-red-100 bg-red-50/60 p-4 sm:col-span-1">
// //                 <p className="text-xs font-medium text-red-800">
// //                   Rejected
// //                 </p>
// //                 <p className="mt-2 text-2xl font-black text-red-700 sm:text-3xl">
// //                   {rejectedCount}
// //                 </p>
// //               </div>
// //             </div>
// //           </section>
// //         )}

// //         {/* LOADING */}
// //         {loading && (
// //           <div className="rounded-2xl border border-[#F0E5DC] bg-white py-14 text-center shadow-sm">
// //             <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
// //             <p className="mt-4 text-sm font-medium text-[#77716B]">
// //               Loading submitted documents...
// //             </p>
// //           </div>
// //         )}

// //         {/* ERROR */}
// //         {!loading && error && documents.length === 0 && (
// //           <div
// //             role="alert"
// //             className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
// //           >
// //             <p className="font-bold">Unable to load documents</p>
// //             <p className="mt-1 break-words">{error}</p>
// //           </div>
// //         )}

// //         {/* EMPTY STATE */}
// //         {!loading && !error && documents.length === 0 && (
// //           <div className="rounded-2xl border border-dashed border-[#E7D9CC] bg-white px-5 py-12 text-center shadow-sm">
// //             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1E7] text-3xl">
// //               📂
// //             </div>

// //             <h3 className="mt-4 font-extrabold text-[#142B49]">
// //               No documents submitted yet
// //             </h3>

// //             <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888078]">
// //               No submitted document records were found for this account.
// //               If you recently registered, confirm that registration saved
// //               your document URLs in the captain document or
// //               captain_documents collection.
// //             </p>
// //           </div>
// //         )}

// //         {/* DOCUMENT LIST */}
// //         {!loading && documents.length > 0 && (
// //           <section className="w-full space-y-4">
// //             <div className="flex flex-wrap items-end justify-between gap-3">
// //               <div>
// //                 <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
// //                   DOCUMENT RECORDS
// //                 </p>
// //                 <h2 className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
// //                   Your Documents
// //                 </h2>
// //                 <p className="mt-1 text-sm text-[#888078]">
// //                   Latest record for each submitted document type.
// //                 </p>
// //               </div>

// //               <span className="rounded-full border border-[#F2D7C1] bg-white px-3 py-2 text-xs font-bold text-[#C66A1C]">
// //                 {documents.length} records
// //               </span>
// //             </div>

// //             <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
// //               {documents.map((item) => {
// //                 const status = visibleStatus(item.verificationStatus);
// //                 const documentUrl = item.downloadUrl || item.fileUrl;

// //                 return (
// //                   <article
// //                     key={item.id}
// //                     className="flex min-w-0 flex-col rounded-2xl border border-[#F0E5DC] bg-white p-5 shadow-[0_3px_14px_rgba(60,35,15,0.035)] transition duration-200 hover:-translate-y-0.5 hover:border-[#F47B20] hover:shadow-md"
// //                   >
// //                     {/* DOCUMENT TITLE AND STATUS */}
// //                     <div className="flex items-start justify-between gap-3">
// //                       <div className="flex min-w-0 items-center gap-3">
// //                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-2xl">
// //                           {documentIcon(item.documentType)}
// //                         </div>

// //                         <div className="min-w-0">
// //                           <h3 className="break-words text-sm font-extrabold text-[#142B49] sm:text-base">
// //                             {documentLabel(item.documentType)}
// //                           </h3>

// //                           {item.source &&
// //                             item.source !== "captain_documents" && (
// //                               <p className="mt-1 text-xs text-[#999087]">
// //                                 Source: registration data
// //                               </p>
// //                             )}
// //                         </div>
// //                       </div>

// //                       <span
// //                         className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold sm:text-xs ${statusStyle(
// //                           item.verificationStatus
// //                         )}`}
// //                       >
// //                         {status}
// //                       </span>
// //                     </div>

// //                     {/* VERIFICATION INFORMATION */}
// //                     <div className="mt-5 flex-1 border-t border-[#F0E5DC] pt-4">
// //                       <p className="text-xs font-medium text-[#888078]">
// //                         Verification Status
// //                       </p>

// //                       <p className="mt-1 text-sm font-bold text-[#142B49]">
// //                         {status}
// //                       </p>

// //                       {documentUrl ? (
// //                         <a
// //                           href={documentUrl}
// //                           target="_blank"
// //                           rel="noopener noreferrer"
// //                           className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FFF1E7] px-4 py-3 text-sm font-bold text-[#D96510] transition hover:bg-[#FFE5D0] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
// //                         >
// //                           <span>↗</span>
// //                           View Uploaded Document
// //                         </a>
// //                       ) : (
// //                         <p className="mt-4 rounded-xl bg-[#FFFAF6] p-3 text-xs leading-5 text-[#888078]">
// //                           No document viewing link is available.
// //                         </p>
// //                       )}
// //                     </div>

// //                     <p className="mt-3 border-t border-[#F0E5DC] pt-3 text-[11px] text-[#999087]">
// //                       Document number is hidden for your privacy.
// //                     </p>
// //                   </article>
// //                 );
// //               })}
// //             </div>
// //           </section>
// //         )}
// //       </main>
// //     </ProfileSubpage>
// //   );
// // }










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
//   source?: "captain_documents" | "captain_doc" | "legacy";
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
//   CAPTAIN_PHOTO: "Captain Photo",
// };

// const EMBEDDED_URL_FIELDS: Record<string, string> = {
//   aadhaarUrl: "AADHAAR",
//   drivingLicenseUrl: "DRIVING_LICENCE",
//   panUrl: "PAN",
//   rcBookUrl: "RC_BOOK",
//   captainPhotoUrl: "SELFIE",
//   aadhaar: "AADHAAR",
//   drivingLicence: "DRIVING_LICENCE",
//   drivingLicense: "DRIVING_LICENCE",
//   pan: "PAN",
//   rcBook: "RC_BOOK",
//   selfie: "SELFIE",
//   photoUrl: "SELFIE",
// };

// function normalizedType(type?: string): string {
//   return (type ?? "UNKNOWN")
//     .trim()
//     .toUpperCase()
//     .replace(/[\s-]+/g, "_");
// }

// function documentLabel(type?: string): string {
//   const normalized = normalizedType(type);

//   return (
//     documentLabels[normalized] ??
//     (normalized === "UNKNOWN"
//       ? "Document"
//       : normalized.replaceAll("_", " "))
//   );
// }

// function timestamp(value: unknown): number {
//   if (
//     value &&
//     typeof value === "object" &&
//     "toDate" in value &&
//     typeof (value as { toDate: () => Date }).toDate === "function"
//   ) {
//     const date = (value as { toDate: () => Date }).toDate();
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
//       return "border-emerald-200 bg-emerald-50 text-emerald-700";

//     case "REJECTED":
//       return "border-red-200 bg-red-50 text-red-700";

//     case "PENDING":
//     case "SUBMITTED":
//       return "border-amber-200 bg-amber-50 text-amber-800";

//     default:
//       return "border-slate-200 bg-slate-50 text-slate-700";
//   }
// }

// function visibleStatus(status?: string): string {
//   const value = status?.trim();
//   if (!value) return "Status unavailable";
//   return value.replaceAll("_", " ");
// }

// function documentIcon(type?: string): string {
//   const normalized = normalizedType(type);

//   if (normalized.includes("AADHAAR") || normalized === "GOVT_ID") return "🪪";
//   if (normalized.includes("DRIVING")) return "🚗";
//   if (normalized.includes("PAN")) return "📄";
//   if (normalized.includes("RC")) return "🚘";
//   if (normalized.includes("SELFIE") || normalized.includes("PHOTO")) return "📸";

//   return "📁";
// }

// function preferRecord(
//   existing: CaptainDocument | undefined,
//   candidate: CaptainDocument
// ): CaptainDocument {
//   if (!existing) return candidate;

//   const candidateTime = Math.max(
//     timestamp(candidate.updatedAt),
//     timestamp(candidate.createdAt)
//   );

//   const existingTime = Math.max(
//     timestamp(existing.updatedAt),
//     timestamp(existing.createdAt)
//   );

//   if (candidateTime > existingTime) return candidate;

//   if (candidateTime === existingTime && candidate.id > existing.id) {
//     return candidate;
//   }

//   return existing;
// }

// export default function DocumentsPage() {
//   const router = useRouter();

//   const [documents, setDocuments] = useState<CaptainDocument[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let unsubscribeDocuments: (() => void) | undefined;
//     let unsubscribeCaptain: (() => void) | undefined;
//     let active = true;

//     let fromCollection: CaptainDocument[] = [];
//     let fromCaptainDoc: CaptainDocument[] = [];

//     const mergeAndSet = () => {
//       if (!active) return;

//       const byType = new Map<string, CaptainDocument>();

//       for (const record of [...fromCollection, ...fromCaptainDoc]) {
//         const type = normalizedType(record.documentType);
//         byType.set(type, preferRecord(byType.get(type), record));
//       }

//       setDocuments(
//         Array.from(byType.values()).sort((a, b) =>
//           documentLabel(a.documentType).localeCompare(
//             documentLabel(b.documentType)
//           )
//         )
//       );

//       setError("");
//       setLoading(false);
//     };

//     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
//       unsubscribeDocuments?.();
//       unsubscribeCaptain?.();

//       unsubscribeDocuments = undefined;
//       unsubscribeCaptain = undefined;

//       if (!active) return;

//       fromCollection = [];
//       fromCaptainDoc = [];

//       setDocuments([]);
//       setError("");

//       if (!user) {
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       setLoading(true);

//       const captainId = user.uid;

//       // Source 1: captain_documents collection
//       const documentsQuery = query(
//         collection(db, "captain_documents"),
//         where("captainId", "==", captainId)
//       );

//       unsubscribeDocuments = onSnapshot(
//         documentsQuery,
//         (snapshot) => {
//           if (!active) return;

//           fromCollection = snapshot.docs.map((item) => ({
//             id: item.id,
//             ...item.data(),
//             source: "captain_documents" as const,
//           })) as CaptainDocument[];

//           mergeAndSet();
//         },
//         (listenerError) => {
//           console.error("Documents collection query failed:", listenerError);

//           if (!active) return;

//           fromCollection = [];
//           mergeAndSet();
//         }
//       );

//       // Source 2 and 3: captain document and legacy fields
//       const captainRef = doc(db, "captains", captainId);

//       unsubscribeCaptain = onSnapshot(
//         captainRef,
//         (snap) => {
//           if (!active) return;

//           if (!snap.exists()) {
//             fromCaptainDoc = [];
//             mergeAndSet();
//             return;
//           }

//           const data = snap.data() ?? {};

//           const verificationStatus =
//             (data.verificationStatus as string) || "PENDING";

//           const updatedAt = data.updatedAt;
//           const createdAt = data.createdAt ?? data.registeredAt;

//           const records: CaptainDocument[] = [];

//           // Nested documents map
//           const docsMap = data.documents as
//             | Record<string, string>
//             | undefined;

//           if (docsMap && typeof docsMap === "object") {
//             for (const [key, url] of Object.entries(docsMap)) {
//               if (!url || typeof url !== "string") continue;

//               const type =
//                 EMBEDDED_URL_FIELDS[key] ??
//                 normalizedType(key.replace(/Url$/i, ""));

//               records.push({
//                 id: `embedded_${type}`,
//                 captainId,
//                 documentType: type,
//                 verificationStatus,
//                 downloadUrl: url,
//                 fileUrl: url,
//                 createdAt,
//                 updatedAt,
//                 source: "captain_doc",
//               });
//             }
//           }

//           // Legacy top-level URL fields
//           for (const [field, type] of Object.entries(EMBEDDED_URL_FIELDS)) {
//             const url = data[field];

//             if (typeof url === "string" && url.trim()) {
//               const already = records.some(
//                 (r) => normalizedType(r.documentType) === type
//               );

//               if (!already) {
//                 records.push({
//                   id: `legacy_${type}`,
//                   captainId,
//                   documentType: type,
//                   verificationStatus,
//                   downloadUrl: url,
//                   fileUrl: url,
//                   createdAt,
//                   updatedAt,
//                   source: "legacy",
//                 });
//               }
//             }
//           }

//           fromCaptainDoc = records;
//           mergeAndSet();
//         },
//         (listenerError) => {
//           console.error("Captain document listener failed:", listenerError);

//           if (!active) return;

//           fromCaptainDoc = [];
//           mergeAndSet();

//           setError(
//             "Unable to load some document sources. Check Firestore rules and connection."
//           );
//         }
//       );
//     });

//     return () => {
//       active = false;
//       unsubscribeAuth();
//       unsubscribeDocuments?.();
//       unsubscribeCaptain?.();
//     };
//   }, [router]);

//   const verifiedCount = documents.filter((item) =>
//     ["ACTIVE", "VERIFIED"].includes(
//       (item.verificationStatus ?? "").trim().toUpperCase()
//     )
//   ).length;

//   const pendingCount = documents.filter((item) =>
//     ["PENDING", "SUBMITTED"].includes(
//       (item.verificationStatus ?? "").trim().toUpperCase()
//     )
//   ).length;

//   const rejectedCount = documents.filter(
//     (item) =>
//       (item.verificationStatus ?? "").trim().toUpperCase() === "REJECTED"
//   ).length;

//   return (
//     <ProfileSubpage
//       title="Documents Submitted"
//       description="Review your submitted documents and their verification status."
//       backHref="/captain/ride/profile"
//     >
//       <main className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip pb-6 sm:space-y-5">

//         {/* EXTRA COMPACT MY DOCUMENTS HEADER */}
//         <section className="relative isolate w-full overflow-hidden rounded-xl border border-[#243F5E] bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] px-2.5 py-2.5 shadow-sm sm:px-4 sm:py-3">
//           <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-28 w-28 rounded-full bg-[#F47B20]/10 blur-2xl" />

//           <div className="relative flex items-center gap-2.5">
//             <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-base sm:h-10 sm:w-10 sm:text-xl">
//               📁
//             </div>

//             <div className="min-w-0 flex-1">
//               <div className="mb-1 inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[7px] font-extrabold tracking-wider text-white sm:text-[9px]">
//                 <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//                 JU CAPTAIN
//               </div>

//               <h2 className="text-sm font-black leading-tight tracking-tight text-white sm:text-lg">
//                 My Documents
//               </h2>

//               <p className="mt-0.5 text-[9px] leading-[14px] text-blue-100 sm:text-[11px] sm:leading-4">
//                 Manage your submitted identity and verification records.
//               </p>
//             </div>

//             <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[7px] font-bold text-white sm:px-3 sm:py-1.5 sm:text-[9px]">
//               Verification
//             </span>
//           </div>

//           <div className="absolute bottom-0 left-0 h-0.5 w-16 rounded-r-full bg-[#F47B20] sm:w-24" />
//         </section>

//         {/* DOCUMENT SUMMARY */}
//         {!loading && (
//           <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0E5DC] px-3 py-3 sm:px-5 sm:py-3.5">
//               <div className="flex items-center gap-2.5">
//                 <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF1E7] text-base sm:h-9 sm:w-9">
//                   📋
//                 </div>
//                 <div>
//                   <h3 className="text-xs font-extrabold text-[#142B49] sm:text-sm">
//                     Verification Overview
//                   </h3>
//                   <p className="mt-0.5 text-[10px] text-[#888078] sm:text-xs">
//                     Your document submission summary
//                   </p>
//                 </div>
//               </div>

//               <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[10px] font-bold text-[#D96510] sm:text-xs">
//                 {documents.length} documents
//               </span>
//             </div>

//             <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:gap-3 sm:p-4">
//               <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
//                 <p className="text-[10px] font-medium text-[#888078] sm:text-xs">
//                   Total Documents
//                 </p>
//                 <p className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
//                   {documents.length}
//                 </p>
//               </div>

//               <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
//                 <p className="text-[10px] font-medium text-emerald-800 sm:text-xs">
//                   Verified
//                 </p>
//                 <p className="mt-1 text-xl font-black text-emerald-700 sm:text-2xl">
//                   {verifiedCount}
//                 </p>
//               </div>

//               <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-3">
//                 <p className="text-[10px] font-medium text-amber-800 sm:text-xs">
//                   Pending
//                 </p>
//                 <p className="mt-1 text-xl font-black text-amber-700 sm:text-2xl">
//                   {pendingCount}
//                 </p>
//               </div>

//               <div className="rounded-xl border border-red-100 bg-red-50/60 p-3">
//                 <p className="text-[10px] font-medium text-red-800 sm:text-xs">
//                   Rejected
//                 </p>
//                 <p className="mt-1 text-xl font-black text-red-700 sm:text-2xl">
//                   {rejectedCount}
//                 </p>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* LOADING */}
//         {loading && (
//           <div className="rounded-2xl border border-[#F0E5DC] bg-white py-10 text-center shadow-sm">
//             <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
//             <p className="mt-3 text-xs font-medium text-[#77716B]">
//               Loading submitted documents...
//             </p>
//           </div>
//         )}

//         {/* ERROR */}
//         {!loading && error && documents.length === 0 && (
//           <div
//             role="alert"
//             className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
//           >
//             <p className="font-bold">Unable to load documents</p>
//             <p className="mt-1 break-words">{error}</p>
//           </div>
//         )}

//         {/* EMPTY STATE */}
//         {!loading && !error && documents.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-[#E7D9CC] bg-white px-4 py-9 text-center shadow-sm">
//             <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E7] text-2xl">
//               📂
//             </div>

//             <h3 className="mt-3 text-sm font-extrabold text-[#142B49]">
//               No documents submitted yet
//             </h3>

//             <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-[#888078]">
//               No submitted document records were found for this account.
//               If you recently registered, confirm that registration saved
//               your document URLs in the captain document or
//               captain_documents collection.
//             </p>
//           </div>
//         )}

//         {/* DOCUMENT LIST */}
//         {!loading && documents.length > 0 && (
//           <section className="w-full space-y-3">
//             <div className="flex flex-wrap items-end justify-between gap-2">
//               <div>
//                 <p className="text-[9px] font-black tracking-[0.16em] text-[#D96510]">
//                   DOCUMENT RECORDS
//                 </p>
//                 <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
//                   Your Documents
//                 </h2>
//                 <p className="mt-1 text-xs text-[#888078]">
//                   Latest record for each submitted document type.
//                 </p>
//               </div>

//               <span className="rounded-full border border-[#F2D7C1] bg-white px-2.5 py-1.5 text-[10px] font-bold text-[#C66A1C] sm:text-xs">
//                 {documents.length} records
//               </span>
//             </div>

//             <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
//               {documents.map((item) => {
//                 const status = visibleStatus(item.verificationStatus);
//                 const documentUrl = item.downloadUrl || item.fileUrl;

//                 return (
//                   <article
//                     key={item.id}
//                     className="flex min-w-0 flex-col rounded-xl border border-[#F0E5DC] bg-white p-3.5 shadow-[0_3px_12px_rgba(60,35,15,0.035)] transition duration-200 hover:border-[#F47B20] hover:shadow-md sm:p-4"
//                   >
//                     {/* DOCUMENT TITLE AND STATUS */}
//                     <div className="flex items-start justify-between gap-2">
//                       <div className="flex min-w-0 items-center gap-2.5">
//                         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E7] text-xl">
//                           {documentIcon(item.documentType)}
//                         </div>

//                         <div className="min-w-0">
//                           <h3 className="break-words text-xs font-extrabold text-[#142B49] sm:text-sm">
//                             {documentLabel(item.documentType)}
//                           </h3>

//                           {item.source &&
//                             item.source !== "captain_documents" && (
//                               <p className="mt-1 text-[10px] text-[#999087]">
//                                 Source: registration data
//                               </p>
//                             )}
//                         </div>
//                       </div>

//                       <span
//                         className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold sm:text-[10px] ${statusStyle(
//                           item.verificationStatus
//                         )}`}
//                       >
//                         {status}
//                       </span>
//                     </div>

//                     {/* VERIFICATION INFORMATION */}
//                     <div className="mt-3 flex-1 border-t border-[#F0E5DC] pt-3">
//                       <p className="text-[10px] font-medium text-[#888078] sm:text-xs">
//                         Verification Status
//                       </p>

//                       <p className="mt-1 text-xs font-bold text-[#142B49]">
//                         {status}
//                       </p>

//                       {documentUrl ? (
//                         <a
//                           href={documentUrl}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#FFF1E7] px-3 py-2.5 text-xs font-bold text-[#D96510] transition hover:bg-[#FFE5D0] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
//                         >
//                           <span>↗</span>
//                           View Uploaded Document
//                         </a>
//                       ) : (
//                         <p className="mt-3 rounded-lg bg-[#FFFAF6] p-2.5 text-[10px] leading-4 text-[#888078]">
//                           No document viewing link is available.
//                         </p>
//                       )}
//                     </div>

//                     <p className="mt-2 border-t border-[#F0E5DC] pt-2 text-[10px] text-[#999087]">
//                       Document number is hidden for your privacy.
//                     </p>
//                   </article>
//                 );
//               })}
//             </div>
//           </section>
//         )}
//       </main>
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
  source?: "captain_documents" | "captain_doc" | "legacy";
};

const EMBEDDED_URL_FIELDS: Record<string, string> = {
  aadhaarUrl: "AADHAAR",
  drivingLicenseUrl: "DRIVING_LICENCE",
  panUrl: "PAN",
  rcBookUrl: "RC_BOOK",
  captainPhotoUrl: "SELFIE",
  aadhaar: "AADHAAR",
  drivingLicence: "DRIVING_LICENCE",
  drivingLicense: "DRIVING_LICENCE",
  pan: "PAN",
  rcBook: "RC_BOOK",
  selfie: "SELFIE",
  photoUrl: "SELFIE",
};

function normalizedType(type?: string): string {
  return (type ?? "UNKNOWN")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

function documentLabelKey(type?: string) {
  const normalized = normalizedType(type);

  switch (normalized) {
    case "GOVT_ID":
    case "AADHAAR":
    case "AADHAAR_CARD":
      return "documentsAadhaarCard";

    case "DRIVING_LICENCE":
    case "DRIVING_LICENSE":
      return "documentsDrivingLicence";

    case "PAN":
    case "PAN_CARD":
      return "documentsPanCard";

    case "RC_BOOK":
    case "VEHICLE_RC_BOOK":
      return "documentsVehicleRcBook";

    case "SELFIE":
    case "CAPTAIN_PHOTO":
      return "documentsCaptainPhoto";

    case "UNKNOWN":
      return "documentsDocument";

    default:
      return null;
  }
}

function timestamp(value: unknown): number {
  if (
    value &&
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as { toDate: () => Date }).toDate === "function"
  ) {
    const date = (value as { toDate: () => Date }).toDate();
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
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "REJECTED":
      return "border-red-200 bg-red-50 text-red-700";

    case "PENDING":
    case "SUBMITTED":
      return "border-amber-200 bg-amber-50 text-amber-800";

    default:
      return "border-slate-200 bg-slate-50 text-slate-700";
  }
}

function visibleStatusKey(status?: string) {
  switch ((status ?? "").trim().toUpperCase()) {
    case "ACTIVE":
      return "documentsStatusActive";
    case "VERIFIED":
      return "documentsStatusVerified";
    case "REJECTED":
      return "documentsStatusRejected";
    case "PENDING":
      return "documentsStatusPending";
    case "SUBMITTED":
      return "documentsStatusSubmitted";
    default:
      return null;
  }
}

function documentIcon(type?: string): string {
  const normalized = normalizedType(type);

  if (normalized.includes("AADHAAR") || normalized === "GOVT_ID") return "🪪";
  if (normalized.includes("DRIVING")) return "🚗";
  if (normalized.includes("PAN")) return "📄";
  if (normalized.includes("RC")) return "🚘";
  if (normalized.includes("SELFIE") || normalized.includes("PHOTO")) return "📸";

  return "📁";
}

function preferRecord(
  existing: CaptainDocument | undefined,
  candidate: CaptainDocument
): CaptainDocument {
  if (!existing) return candidate;

  const candidateTime = Math.max(
    timestamp(candidate.updatedAt),
    timestamp(candidate.createdAt)
  );

  const existingTime = Math.max(
    timestamp(existing.updatedAt),
    timestamp(existing.createdAt)
  );

  if (candidateTime > existingTime) return candidate;

  if (candidateTime === existingTime && candidate.id > existing.id) {
    return candidate;
  }

  return existing;
}

export default function DocumentsPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [documents, setDocuments] = useState<CaptainDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubscribeDocuments: (() => void) | undefined;
    let unsubscribeCaptain: (() => void) | undefined;
    let active = true;

    let fromCollection: CaptainDocument[] = [];
    let fromCaptainDoc: CaptainDocument[] = [];

    const mergeAndSet = () => {
      if (!active) return;

      const byType = new Map<string, CaptainDocument>();

      for (const record of [...fromCollection, ...fromCaptainDoc]) {
        const type = normalizedType(record.documentType);
        byType.set(type, preferRecord(byType.get(type), record));
      }

      setDocuments(
        Array.from(byType.values()).sort((a, b) =>
          (documentLabelKey(a.documentType) ?? normalizedType(a.documentType)).localeCompare(
            documentLabelKey(b.documentType) ?? normalizedType(b.documentType)
          )
        )
      );

      setError("");
      setLoading(false);
    };

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      unsubscribeDocuments?.();
      unsubscribeCaptain?.();

      unsubscribeDocuments = undefined;
      unsubscribeCaptain = undefined;

      if (!active) return;

      fromCollection = [];
      fromCaptainDoc = [];

      setDocuments([]);
      setError("");

      if (!user) {
        setLoading(false);
        router.replace("/");
        return;
      }

      setLoading(true);

      const captainId = user.uid;

      // Source 1: captain_documents collection
      const documentsQuery = query(
        collection(db, "captain_documents"),
        where("captainId", "==", captainId)
      );

      unsubscribeDocuments = onSnapshot(
        documentsQuery,
        (snapshot) => {
          if (!active) return;

          fromCollection = snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
            source: "captain_documents" as const,
          })) as CaptainDocument[];

          mergeAndSet();
        },
        (listenerError) => {
          console.error("Documents collection query failed:", listenerError);

          if (!active) return;

          fromCollection = [];
          mergeAndSet();
        }
      );

      // Source 2 and 3: captain document and legacy fields
      const captainRef = doc(db, "captains", captainId);

      unsubscribeCaptain = onSnapshot(
        captainRef,
        (snap) => {
          if (!active) return;

          if (!snap.exists()) {
            fromCaptainDoc = [];
            mergeAndSet();
            return;
          }

          const data = snap.data() ?? {};

          const verificationStatus =
            (data.verificationStatus as string) || "PENDING";

          const updatedAt = data.updatedAt;
          const createdAt = data.createdAt ?? data.registeredAt;

          const records: CaptainDocument[] = [];

          // Nested documents map
          const docsMap = data.documents as
            | Record<string, string>
            | undefined;

          if (docsMap && typeof docsMap === "object") {
            for (const [key, url] of Object.entries(docsMap)) {
              if (!url || typeof url !== "string") continue;

              const type =
                EMBEDDED_URL_FIELDS[key] ??
                normalizedType(key.replace(/Url$/i, ""));

              records.push({
                id: `embedded_${type}`,
                captainId,
                documentType: type,
                verificationStatus,
                downloadUrl: url,
                fileUrl: url,
                createdAt,
                updatedAt,
                source: "captain_doc",
              });
            }
          }

          // Legacy top-level URL fields
          for (const [field, type] of Object.entries(EMBEDDED_URL_FIELDS)) {
            const url = data[field];

            if (typeof url === "string" && url.trim()) {
              const already = records.some(
                (r) => normalizedType(r.documentType) === type
              );

              if (!already) {
                records.push({
                  id: `legacy_${type}`,
                  captainId,
                  documentType: type,
                  verificationStatus,
                  downloadUrl: url,
                  fileUrl: url,
                  createdAt,
                  updatedAt,
                  source: "legacy",
                });
              }
            }
          }

          fromCaptainDoc = records;
          mergeAndSet();
        },
        (listenerError) => {
          console.error("Captain document listener failed:", listenerError);

          if (!active) return;

          fromCaptainDoc = [];
          mergeAndSet();

          setError(t("documentsSomeSourcesFailed"));
        }
      );
    });

    return () => {
      active = false;
      unsubscribeAuth();
      unsubscribeDocuments?.();
      unsubscribeCaptain?.();
    };
  }, [router, t]);

  const verifiedCount = documents.filter((item) =>
    ["ACTIVE", "VERIFIED"].includes(
      (item.verificationStatus ?? "").trim().toUpperCase()
    )
  ).length;

  const pendingCount = documents.filter((item) =>
    ["PENDING", "SUBMITTED"].includes(
      (item.verificationStatus ?? "").trim().toUpperCase()
    )
  ).length;

  const rejectedCount = documents.filter(
    (item) =>
      (item.verificationStatus ?? "").trim().toUpperCase() === "REJECTED"
  ).length;

  return (
    <ProfileSubpage
      title={t("documentsSubmittedTitle")}
      description={t("documentsSubmittedDescription")}
      backHref="/captain/ride/profile"
    >
      <main className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip pb-6 sm:space-y-5">

        {/* MY DOCUMENTS HEADER */}
        <section className="relative isolate w-full overflow-hidden rounded-xl border border-[#243F5E] bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244A68] px-2.5 py-2.5 shadow-sm sm:px-4 sm:py-3">
          <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-28 w-28 rounded-full bg-[#F47B20]/10 blur-2xl" />

          <div className="relative flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-base sm:h-10 sm:w-10 sm:text-xl">
              📁
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1 inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[7px] font-extrabold tracking-wider text-white sm:text-[9px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                JU CAPTAIN
              </div>

              <h2 className="text-sm font-black leading-tight tracking-tight text-white sm:text-lg">
                {t("documentsMyDocuments")}
              </h2>

              <p className="mt-0.5 text-[9px] leading-[14px] text-blue-100 sm:text-[11px] sm:leading-4">
                {t("documentsHeaderDescription")}
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[7px] font-bold text-white sm:px-3 sm:py-1.5 sm:text-[9px]">
              {t("documentsVerification")}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 h-0.5 w-16 rounded-r-full bg-[#F47B20] sm:w-24" />
        </section>

        {/* DOCUMENT SUMMARY */}
        {!loading && (
          <section className="w-full overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0E5DC] px-3 py-3 sm:px-5 sm:py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF1E7] text-base sm:h-9 sm:w-9">
                  📋
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-[#142B49] sm:text-sm">
                    {t("documentsVerificationOverview")}
                  </h3>
                  <p className="mt-0.5 text-[10px] text-[#888078] sm:text-xs">
                    {t("documentsSubmissionSummary")}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-[#FFF1E7] px-2.5 py-1 text-[10px] font-bold text-[#D96510] sm:text-xs">
                {documents.length} {t("documentsCountLabel")}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-4 sm:gap-3 sm:p-4">
              <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3">
                <p className="text-[10px] font-medium text-[#888078] sm:text-xs">
                  {t("documentsTotal")}
                </p>
                <p className="mt-1 text-xl font-black text-[#142B49] sm:text-2xl">
                  {documents.length}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
                <p className="text-[10px] font-medium text-emerald-800 sm:text-xs">
                  {t("documentsVerified")}
                </p>
                <p className="mt-1 text-xl font-black text-emerald-700 sm:text-2xl">
                  {verifiedCount}
                </p>
              </div>

              <div className="rounded-xl border border-amber-100 bg-amber-50/60 p-3">
                <p className="text-[10px] font-medium text-amber-800 sm:text-xs">
                  {t("documentsPending")}
                </p>
                <p className="mt-1 text-xl font-black text-amber-700 sm:text-2xl">
                  {pendingCount}
                </p>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50/60 p-3">
                <p className="text-[10px] font-medium text-red-800 sm:text-xs">
                  {t("documentsRejected")}
                </p>
                <p className="mt-1 text-xl font-black text-red-700 sm:text-2xl">
                  {rejectedCount}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* LOADING */}
        {loading && (
          <div className="rounded-2xl border border-[#F0E5DC] bg-white py-10 text-center shadow-sm">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />
            <p className="mt-3 text-xs font-medium text-[#77716B]">
              {t("documentsLoading")}
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && documents.length === 0 && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <p className="font-bold">
              {t("documentsUnableToLoad")}
            </p>
            <p className="mt-1 break-words">{error}</p>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && documents.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E7D9CC] bg-white px-4 py-9 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E7] text-2xl">
              📂
            </div>

            <h3 className="mt-3 text-sm font-extrabold text-[#142B49]">
              {t("documentsNoneSubmitted")}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-[#888078]">
              {t("documentsEmptyDescription")}
            </p>
          </div>
        )}

        {/* DOCUMENT LIST */}
        {!loading && documents.length > 0 && (
          <section className="w-full space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[9px] font-black tracking-[0.16em] text-[#D96510]">
                  {t("documentsRecordsLabel")}
                </p>
                <h2 className="mt-1 text-lg font-black text-[#142B49] sm:text-xl">
                  {t("documentsYourDocuments")}
                </h2>
                <p className="mt-1 text-xs text-[#888078]">
                  {t("documentsLatestRecordDescription")}
                </p>
              </div>

              <span className="rounded-full border border-[#F2D7C1] bg-white px-2.5 py-1.5 text-[10px] font-bold text-[#C66A1C] sm:text-xs">
                {documents.length} {t("documentsRecordsCount")}
              </span>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
              {documents.map((item) => {
                const statusKey = visibleStatusKey(item.verificationStatus);
                const status = statusKey
                  ? t(statusKey)
                  : item.verificationStatus?.trim().replaceAll("_", " ") ||
                    t("documentsStatusUnavailable");

                const documentUrl = item.downloadUrl || item.fileUrl;
                const labelKey = documentLabelKey(item.documentType);
                const label = labelKey
                  ? t(labelKey)
                  : normalizedType(item.documentType).replaceAll("_", " ");

                return (
                  <article
                    key={item.id}
                    className="flex min-w-0 flex-col rounded-xl border border-[#F0E5DC] bg-white p-3.5 shadow-[0_3px_12px_rgba(60,35,15,0.035)] transition duration-200 hover:border-[#F47B20] hover:shadow-md sm:p-4"
                  >
                    {/* DOCUMENT TITLE AND STATUS */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E7] text-xl">
                          {documentIcon(item.documentType)}
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words text-xs font-extrabold text-[#142B49] sm:text-sm">
                            {label}
                          </h3>

                          {item.source &&
                            item.source !== "captain_documents" && (
                              <p className="mt-1 text-[10px] text-[#999087]">
                                {t("documentsSourceRegistration")}
                              </p>
                            )}
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold sm:text-[10px] ${statusStyle(
                          item.verificationStatus
                        )}`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* VERIFICATION INFORMATION */}
                    <div className="mt-3 flex-1 border-t border-[#F0E5DC] pt-3">
                      <p className="text-[10px] font-medium text-[#888078] sm:text-xs">
                        {t("documentsVerificationStatus")}
                      </p>

                      <p className="mt-1 text-xs font-bold text-[#142B49]">
                        {status}
                      </p>

                      {documentUrl ? (
                        <a
                          href={documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#FFF1E7] px-3 py-2.5 text-xs font-bold text-[#D96510] transition hover:bg-[#FFE5D0] focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30"
                        >
                          <span>↗</span>
                          {t("documentsViewUploaded")}
                        </a>
                      ) : (
                        <p className="mt-3 rounded-lg bg-[#FFFAF6] p-2.5 text-[10px] leading-4 text-[#888078]">
                          {t("documentsNoViewLink")}
                        </p>
                      )}
                    </div>

                    <p className="mt-2 border-t border-[#F0E5DC] pt-2 text-[10px] text-[#999087]">
                      {t("documentsNumberHidden")}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </ProfileSubpage>
  );
}