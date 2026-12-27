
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

type DocumentRecord = {
  id: string;
  documentType: string;
  verificationStatus: string;
  downloadUrl?: string;
  fileUrl?: string;
  source?: string;
};

const LOGISTICS_LABELS: Record<string, string> = {
  AADHAAR: "Aadhaar Card",
  AADHAAR_CARD: "Aadhaar Card",
  GOVT_ID: "Aadhaar Card",
  DRIVING_LICENCE: "Driving Licence (Commercial / LMV)",
  DRIVING_LICENSE: "Driving Licence",
  PAN: "PAN Card",
  PAN_CARD: "PAN Card",
  RC_BOOK: "Vehicle RC Book",
  VEHICLE_RC_BOOK: "Vehicle RC Book",
  GOODS_PERMIT: "Goods Carriage Permit",
  COMMERCIAL_PERMIT: "Commercial Transport Permit",
  VEHICLE_INSURANCE: "Commercial Vehicle Insurance",
  SELFIE: "Partner Photo",
};

function formatLabel(type: string): string {
  const normalized = (type || "UNKNOWN")
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  return (
    LOGISTICS_LABELS[normalized] ||
    normalized.replace(/_/g, " ")
  );
}

function getDocumentIcon(type: string): string {
  const normalized = (type || "").toUpperCase();

  if (normalized.includes("AADHAAR") || normalized.includes("GOVT_ID")) {
    return "🪪";
  }

  if (
    normalized.includes("DRIVING") ||
    normalized.includes("LICENSE") ||
    normalized.includes("LICENCE")
  ) {
    return "🚗";
  }

  if (normalized.includes("PAN")) {
    return "📋";
  }

  if (normalized.includes("RC") || normalized.includes("VEHICLE")) {
    return "🚚";
  }

  if (normalized.includes("PERMIT")) {
    return "📑";
  }

  if (normalized.includes("INSURANCE")) {
    return "🛡️";
  }

  if (normalized.includes("SELFIE")) {
    return "📸";
  }

  return "📄";
}

function getStatusStyle(status: string): string {
  switch ((status || "PENDING").toUpperCase()) {
    case "VERIFIED":
      return "border border-emerald-100 bg-emerald-50 text-emerald-700";

    case "REJECTED":
      return "border border-red-100 bg-red-50 text-red-700";

    default:
      return "border border-amber-100 bg-amber-50 text-amber-700";
  }
}

export default function LogisticsDocumentsPage() {
  const router = useRouter();

  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
            source: "captain_documents",
          }));

          sync();
        },
        (err) => {
          console.warn("Docs query warning:", err);

          if (!active) return;

          sync();
        }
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
              source: "captain_profile",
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

  return (
    <ProfileSubpage
      title="Logistics Documents"
      description="Submitted KYC, vehicle and commercial carriage documents for logistics verification."
      backHref="/captain/logistics/profile"
    >
      <div className="w-full max-w-none space-y-7">

        {/* PAGE INTRODUCTION */}
        <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-lg shadow-slate-300/30 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute bottom-[-90px] right-40 h-44 w-44 rounded-full bg-[#F47B20]/15" />

          <div className="relative flex items-center justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4A261] sm:text-sm">
                JU Logistics
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                Document Verification
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                View your submitted identity, driving licence and commercial
                vehicle documents along with their verification status.
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
              📁
            </div>
          </div>

          <div className="relative mt-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white">
            {documents.length} Documents Submitted
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
        </section>

        {/* DOCUMENT REQUIREMENTS */}
        <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-2xl">
              📋
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-[#142B49]">
                Required Logistics Documents
              </h3>

              <p className="mt-1 text-sm leading-5 text-[#888888]">
                The following documents are required for logistics partner
                verification.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "Driving Licence",
              "Vehicle RC",
              "Goods Permit",
              "Aadhaar",
              "PAN",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-2 text-xs font-bold text-[#777777]"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* LOADING STATE */}
        {loading && (
          <div className="flex min-h-64 w-full flex-col items-center justify-center rounded-3xl border border-[#F0E5DC] bg-white py-12 shadow-sm">
            <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

            <p className="mt-4 text-sm font-semibold text-[#777777]">
              Loading your documents...
            </p>

            <p className="mt-1 text-xs text-[#AAAAAA]">
              Please wait a moment
            </p>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && documents.length === 0 && (
          <div className="w-full rounded-3xl border border-[#F0E5DC] bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2E7] text-4xl">
              📂
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-[#142B49]">
              No Documents Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#888888]">
              No documents have been found for this account. Your submitted
              logistics documents will appear here.
            </p>

            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 text-left">
              <p className="text-sm font-bold text-[#D96510]">
                Documents required
              </p>

              <p className="mt-2 text-sm leading-6 text-[#777777]">
                Driving Licence, Vehicle RC, Goods Permit, Aadhaar and PAN.
              </p>
            </div>
          </div>
        )}

        {/* DOCUMENT LIST */}
        {!loading && documents.length > 0 && (
          <section className="w-full space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold text-[#142B49]">
                  Submitted Documents
                </h3>

                <p className="mt-1 text-sm text-[#888888]">
                  Your uploaded verification records
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-[#FFF0E4] px-4 py-2 text-xs font-extrabold text-[#D96510]">
                {documents.length} Files
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {documents.map((item) => {
                const status = (
                  item.verificationStatus || "PENDING"
                ).toUpperCase();

                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#F4C49F] hover:shadow-md"
                  >
                    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E7] text-3xl">
                          {getDocumentIcon(item.documentType)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="break-words text-base font-extrabold leading-6 text-[#142B49]">
                            {formatLabel(item.documentType)}
                          </h4>

                          <p className="mt-1 text-xs font-medium text-[#999999]">
                            Document verification status
                          </p>

                          <span
                            className={`mt-3 inline-flex rounded-full px-3 py-1.5 text-xs font-extrabold ${getStatusStyle(status)}`}
                          >
                            {status === "VERIFIED"
                              ? "✓ VERIFIED"
                              : status === "REJECTED"
                                ? "✕ REJECTED"
                                : "◷ " + status}
                          </span>
                        </div>
                      </div>

                      {(item.downloadUrl || item.fileUrl) && (
                        <div className="mt-5 border-t border-[#F0E5DC] pt-4">
                          <a
                            href={item.downloadUrl || item.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFF2E7] px-4 py-3.5 text-sm font-extrabold text-[#D96510] transition hover:bg-[#FFE8D5]"
                          >
                            <span>📄</span>
                            View Uploaded Document
                            <span>↗</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* FOOTER */}
        {!loading && documents.length > 0 && (
          <p className="pb-3 text-center text-xs font-medium text-[#AAAAAA]">
            JU Captain · Logistics Document Verification
          </p>
        )}
      </div>
    </ProfileSubpage>
  );
}
