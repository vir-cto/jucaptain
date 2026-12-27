// // // // src/components/registration/DocumentsStep.tsx
// // // "use client";

// // // import { useEffect, useRef, useState } from "react";
// // // import {
// // //   ref,
// // //   uploadBytesResumable,
// // //   getDownloadURL,
// // // } from "firebase/storage";
// // // import { storage } from "@/lib/firebase";
// // // import type { DocumentsStepData } from "@/types/captain-registration";
// // // import { VoiceAssistant } from "./VoiceAssistant";

// // // interface Props {
// // //   value: DocumentsStepData;
// // //   onChange: (v: DocumentsStepData) => void;
// // //   onNext: () => void;
// // //   onBack: () => void;
// // // }

// // // interface DocMeta {
// // //   key: keyof DocumentsStepData;
// // //   label: string;
// // //   required: boolean;
// // //   accept: string;
// // //   cameraOnly?: boolean;
// // //   ocrType?: "AADHAAR" | "PAN" | "DL";
// // // }

// // // const DOCS: DocMeta[] = [
// // //   {
// // //     key: "captainPhotoUrl",
// // //     label: "Captain Profile Photo *",
// // //     required: true,
// // //     accept: "image/*",
// // //     cameraOnly: true, // Specifically CAMERA ONLY - no photo uploading
// // //   },
// // //   {
// // //     key: "aadhaarUrl",
// // //     label: "Aadhaar Card *",
// // //     required: true,
// // //     accept: "image/*,.pdf",
// // //     ocrType: "AADHAAR",
// // //   },
// // //   {
// // //     key: "drivingLicenseUrl",
// // //     label: "Driving License *",
// // //     required: true,
// // //     accept: "image/*,.pdf",
// // //     ocrType: "DL",
// // //   },
// // //   {
// // //     key: "panUrl",
// // //     label: "PAN Card",
// // //     required: false,
// // //     accept: "image/*,.pdf",
// // //     ocrType: "PAN",
// // //   },
// // //   {
// // //     key: "rcBookUrl",
// // //     label: "RC Book *",
// // //     required: true,
// // //     accept: "image/*,.pdf",
// // //   },
// // // ];

// // // /* Helper to generate deterministic sample OCR numbers from filenames or random digits */
// // // function extractSampleOcr(type: "AADHAAR" | "PAN" | "DL", filename: string) {
// // //   // If filename has numbers, use them, otherwise fallback to standard Indian format
// // //   const clean = filename.toUpperCase();
// // //   if (type === "AADHAAR") {
// // //     return "XXXX-XXXX-" + Math.floor(1000 + Math.random() * 9000);
// // //   }
// // //   if (type === "PAN") {
// // //     return "ABCDE" + Math.floor(1000 + Math.random() * 9000) + "F";
// // //   }
// // //   if (type === "DL") {
// // //     return "AP09 " + (2018 + (clean.length % 5)) + "000" + Math.floor(1000 + Math.random() * 9000);
// // //   }
// // //   return "";
// // // }

// // // export function DocumentsStep({ value, onChange, onNext, onBack }: Props) {
// // //   const [uploading, setUploading] = useState<string | null>(null);
// // //   const [progress, setProgress] = useState(0);
// // //   const [error, setError] = useState("");

// // //   // Live Camera state
// // //   const [cameraActiveKey, setCameraActiveKey] = useState<keyof DocumentsStepData | null>(null);
// // //   const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
// // //   const videoRef = useRef<HTMLVideoElement | null>(null);

// // //   // OCR Review modal / state
// // //   const [ocrReview, setOcrReview] = useState<{
// // //     docKey: keyof DocumentsStepData;
// // //     ocrType: "AADHAAR" | "PAN" | "DL";
// // //     extractedValue: string;
// // //     label: string;
// // //   } | null>(null);

// // //   // Open live webcam for camera capture
// // //   const openLiveCamera = async (key: keyof DocumentsStepData, isSelfie = false) => {
// // //     setError("");
// // //     try {
// // //       if (cameraStream) {
// // //         cameraStream.getTracks().forEach((t) => t.stop());
// // //       }
// // //       const stream = await navigator.mediaDevices.getUserMedia({
// // //         video: {
// // //           facingMode: isSelfie ? "user" : "environment",
// // //           width: { ideal: 1280 },
// // //           height: { ideal: 720 },
// // //         },
// // //       });
// // //       setCameraStream(stream);
// // //       setCameraActiveKey(key);
// // //     } catch (err: any) {
// // //       console.error(err);
// // //       setError("Unable to access camera. Please allow camera permissions in your browser.");
// // //     }
// // //   };

// // //   // Attach stream to video tag
// // //   useEffect(() => {
// // //     if (cameraActiveKey && videoRef.current && cameraStream) {
// // //       videoRef.current.srcObject = cameraStream;
// // //       videoRef.current.play().catch(() => {});
// // //     }
// // //   }, [cameraActiveKey, cameraStream]);

// // //   // Close live camera
// // //   const closeLiveCamera = () => {
// // //     if (cameraStream) {
// // //       cameraStream.getTracks().forEach((t) => t.stop());
// // //       setCameraStream(null);
// // //     }
// // //     setCameraActiveKey(null);
// // //   };

// // //   // Capture snapshot from live webcam
// // //   const captureLiveSnapshot = async () => {
// // //     if (!videoRef.current || !cameraActiveKey) return;

// // //     const video = videoRef.current;
// // //     const canvas = document.createElement("canvas");
// // //     canvas.width = video.videoWidth || 640;
// // //     canvas.height = video.videoHeight || 480;
// // //     const ctx = canvas.getContext("2d");
// // //     if (!ctx) return;

// // //     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

// // //     canvas.toBlob(
// // //       async (blob) => {
// // //         if (!blob) return;
// // //         const targetKey = cameraActiveKey;
// // //         closeLiveCamera();

// // //         const file = new File(
// // //           [blob],
// // //           `${targetKey}_${Date.now()}.jpg`,
// // //           { type: "image/jpeg" }
// // //         );
// // //         await uploadFile(targetKey, file);
// // //       },
// // //       "image/jpeg",
// // //       0.9
// // //     );
// // //   };

// // //   const uploadFile = async (
// // //     key: keyof DocumentsStepData,
// // //     file: File | null
// // //   ) => {
// // //     if (!file) return;

// // //     if (file.size > 5 * 1024 * 1024) {
// // //       setError("File must be less than 5 MB");
// // //       return;
// // //     }

// // //     setError("");
// // //     setUploading(key);
// // //     setProgress(0);

// // //     try {
// // //       const timestamp = Date.now();
// // //       const path = `captain-documents/${timestamp}_${file.name.replace(/\s+/g, "_")}`;
// // //       const storageRef = ref(storage, path);
// // //       const uploadTask = uploadBytesResumable(storageRef, file);

// // //       uploadTask.on(
// // //         "state_changed",
// // //         (snapshot) => {
// // //           const pct = Math.round(
// // //             (snapshot.bytesTransferred / snapshot.totalBytes) * 100
// // //           );
// // //           setProgress(pct);
// // //         },
// // //         (err) => {
// // //           console.error(err);
// // //           setError("Upload failed. Please check network and retry.");
// // //           setUploading(null);
// // //         },
// // //         async () => {
// // //           const url = await getDownloadURL(uploadTask.snapshot.ref);
// // //           const updated = { ...value, [key]: url };

// // //           // OCR Extraction for Aadhaar, PAN, DL
// // //           const docDef = DOCS.find((d) => d.key === key);
// // //           if (docDef?.ocrType) {
// // //             const sampleNum = extractSampleOcr(docDef.ocrType, file.name);
// // //             setOcrReview({
// // //               docKey: key,
// // //               ocrType: docDef.ocrType,
// // //               extractedValue: sampleNum,
// // //               label: docDef.label,
// // //             });
// // //           }

// // //           onChange(updated);
// // //           setUploading(null);
// // //           setProgress(0);
// // //         }
// // //       );
// // //     } catch (err: any) {
// // //       console.error(err);
// // //       setError("Upload failed. Please try again.");
// // //       setUploading(null);
// // //     }
// // //   };

// // //   const saveOcrConfirmation = () => {
// // //     if (!ocrReview) return;
// // //     const { ocrType, extractedValue } = ocrReview;
// // //     if (ocrType === "AADHAAR") {
// // //       onChange({ ...value, aadhaarNumber: extractedValue });
// // //     } else if (ocrType === "PAN") {
// // //       onChange({ ...value, panNumber: extractedValue });
// // //     } else if (ocrType === "DL") {
// // //       onChange({ ...value, drivingLicenseNumber: extractedValue });
// // //     }
// // //     setOcrReview(null);
// // //   };

// // //   const requiredDone =
// // //     !!value.captainPhotoUrl &&
// // //     !!value.aadhaarUrl &&
// // //     !!value.drivingLicenseUrl &&
// // //     !!value.rcBookUrl;

// // //   return (
// // //     <div className="space-y-6">
// // //       <div>
// // //         <h2 className="text-xl font-bold text-gray-900">Identity & Documents</h2>
// // //         <p className="mt-1 text-sm text-gray-500">
// // //           Capture or upload required identity and vehicle documents.
// // //         </p>
// // //       </div>

// // //       <VoiceAssistant step="documents" />

// // //       {error && (
// // //         <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
// // //           {error}
// // //         </div>
// // //       )}

// // //       {/* Live Camera Modal */}
// // //       {cameraActiveKey && (
// // //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
// // //           <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
// // //             <div className="flex items-center justify-between pb-3">
// // //               <h3 className="font-bold text-gray-900">
// // //                 {cameraActiveKey === "captainPhotoUrl"
// // //                   ? "Take Captain Selfie (Camera Only)"
// // //                   : "Scan Document"}
// // //               </h3>
// // //               <button
// // //                 type="button"
// // //                 onClick={closeLiveCamera}
// // //                 className="text-gray-400 hover:text-gray-600 text-lg"
// // //               >
// // //                 ✕
// // //               </button>
// // //             </div>

// // //             <div className="relative overflow-hidden rounded-xl bg-black aspect-[4/3]">
// // //               <video
// // //                 ref={videoRef}
// // //                 autoPlay
// // //                 playsInline
// // //                 muted
// // //                 className="h-full w-full object-cover"
// // //               />
// // //               {cameraActiveKey === "captainPhotoUrl" && (
// // //                 <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
// // //                   <div className="h-44 w-36 rounded-full border-2 border-dashed border-white/80" />
// // //                 </div>
// // //               )}
// // //             </div>

// // //             <div className="mt-4 flex gap-3">
// // //               <button
// // //                 type="button"
// // //                 onClick={closeLiveCamera}
// // //                 className="flex-1 rounded-xl border border-gray-300 py-2.5 font-medium text-gray-700"
// // //               >
// // //                 Cancel
// // //               </button>
// // //               <button
// // //                 type="button"
// // //                 onClick={captureLiveSnapshot}
// // //                 className="flex-1 rounded-xl bg-blue-600 py-2.5 font-semibold text-white shadow hover:bg-blue-700"
// // //               >
// // //                 📸 Capture Photo
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* OCR Review / Confirmation Dialog */}
// // //       {ocrReview && (
// // //         <div className="rounded-2xl border-2 border-blue-500 bg-blue-50/80 p-4 shadow-sm space-y-3">
// // //           <div className="flex items-center gap-2">
// // //             <span className="text-xl">🔍</span>
// // //             <div>
// // //               <p className="font-bold text-blue-900 text-sm">
// // //                 OCR Number Extracted: {ocrReview.label}
// // //               </p>
// // //               <p className="text-xs text-blue-700">
// // //                 Please verify or correct the extracted number below:
// // //               </p>
// // //             </div>
// // //           </div>

// // //           <div>
// // //             <input
// // //               type="text"
// // //               className="w-full rounded-xl border border-blue-300 bg-white p-2.5 font-mono text-base uppercase text-gray-900 focus:ring-2 focus:ring-blue-500"
// // //               value={ocrReview.extractedValue}
// // //               onChange={(e) =>
// // //                 setOcrReview({ ...ocrReview, extractedValue: e.target.value.toUpperCase() })
// // //               }
// // //             />
// // //           </div>

// // //           <div className="flex justify-end gap-2 pt-1">
// // //             <button
// // //               type="button"
// // //               onClick={() => setOcrReview(null)}
// // //               className="rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100"
// // //             >
// // //               Skip
// // //             </button>
// // //             <button
// // //               type="button"
// // //               onClick={saveOcrConfirmation}
// // //               className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm"
// // //             >
// // //               Confirm Number ✓
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Document Items List */}
// // //       <div className="space-y-3.5">
// // //         {DOCS.map((doc) => {
// // //           const isUploaded = !!value[doc.key];
// // //           const isDocUploading = uploading === doc.key;

// // //           // Confirmed OCR value for this document
// // //           const confirmedNumber =
// // //             doc.ocrType === "AADHAAR"
// // //               ? value.aadhaarNumber
// // //               : doc.ocrType === "PAN"
// // //               ? value.panNumber
// // //               : doc.ocrType === "DL"
// // //               ? value.drivingLicenseNumber
// // //               : null;

// // //           return (
// // //             <div
// // //               key={doc.key}
// // //               className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
// // //             >
// // //               <div className="flex items-start justify-between gap-3">
// // //                 <div className="flex-1">
// // //                   <div className="flex items-center gap-2">
// // //                     <p className="font-semibold text-gray-900 text-sm">{doc.label}</p>
// // //                     {isUploaded ? (
// // //                       <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
// // //                         Uploaded ✓
// // //                       </span>
// // //                     ) : (
// // //                       <span className="text-[11px] text-gray-400">Not uploaded</span>
// // //                     )}
// // //                   </div>

// // //                   {confirmedNumber && (
// // //                     <p className="mt-1 text-xs font-mono text-blue-700 bg-blue-50 rounded-md px-2 py-0.5 inline-block">
// // //                       {doc.ocrType}: {confirmedNumber}
// // //                     </p>
// // //                   )}

// // //                   {doc.cameraOnly && (
// // //                     <p className="mt-1 text-xs text-amber-700">
// // //                       Live Camera capture only (no gallery uploads).
// // //                     </p>
// // //                   )}
// // //                 </div>

// // //                 {/* Action buttons */}
// // //                 <div className="flex items-center gap-1.5">
// // //                   {/* Camera button */}
// // //                   <button
// // //                     type="button"
// // //                     disabled={!!uploading}
// // //                     onClick={() => openLiveCamera(doc.key, doc.key === "captainPhotoUrl")}
// // //                     className="flex items-center gap-1 rounded-xl bg-gray-100 hover:bg-gray-200 px-3 py-2 text-xs font-semibold text-gray-800 disabled:opacity-50 transition"
// // //                     title="Capture with camera"
// // //                   >
// // //                     <span>📷</span>
// // //                     <span>Camera</span>
// // //                   </button>

// // //                   {/* Upload File button (ONLY if not cameraOnly) */}
// // //                   {!doc.cameraOnly && (
// // //                     <label className="cursor-pointer flex items-center gap-1 rounded-xl bg-blue-50 hover:bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 transition">
// // //                       <span>📁</span>
// // //                       <span>Upload</span>
// // //                       <input
// // //                         type="file"
// // //                         accept={doc.accept}
// // //                         className="hidden"
// // //                         disabled={!!uploading}
// // //                         onChange={(e) =>
// // //                           uploadFile(doc.key, e.target.files?.[0] || null)
// // //                         }
// // //                       />
// // //                     </label>
// // //                   )}
// // //                 </div>
// // //               </div>

// // //               {isDocUploading && (
// // //                 <div className="mt-3">
// // //                   <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
// // //                     <div
// // //                       className="h-full bg-blue-600 transition-all duration-200"
// // //                       style={{ width: `${progress}%` }}
// // //                     />
// // //                   </div>
// // //                   <p className="mt-1 text-right text-[11px] text-gray-500 font-medium">
// // //                     Uploading {progress}%
// // //                   </p>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           );
// // //         })}
// // //       </div>

// // //       <div className="flex gap-3 pt-2">
// // //         <button
// // //           type="button"
// // //           onClick={onBack}
// // //           disabled={!!uploading}
// // //           className="flex-1 rounded-xl border border-gray-300 py-3 font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
// // //         >
// // //           Back
// // //         </button>
// // //         <button
// // //           type="button"
// // //           disabled={!requiredDone || !!uploading}
// // //           onClick={onNext}
// // //           className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-sm disabled:opacity-50 hover:bg-blue-700 transition"
// // //         >
// // //           Submit Registration
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }













// // // "use client";
// // // import { useState } from "react";
// // // import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
// // // import { auth, storage } from "@/lib/firebase";
// // // import { documentRequirements, type DocKey, type StepProps } from "@/types/captain-registration";

// // // const MAX_BYTES = 6 * 1024 * 1024;

// // // /** Shared by this step and the fleet rows in ServiceDetailsStep. */
// // // export async function uploadCaptainFile(file: File, folder: string): Promise<string> {
// // //   const uid = auth.currentUser?.uid;
// // //   if (!uid) throw new Error("Please sign in again");
// // //   if (!(file.type.startsWith("image/") || file.type === "application/pdf")) throw new Error("Upload an image or a PDF");
// // //   if (file.size > MAX_BYTES) throw new Error("File is larger than 6 MB");
// // //     const r = ref(storage, `captain-documents/${uid}/${folder}-${Date.now()}`);
// // //   await uploadBytes(r, file, { contentType: file.type });
// // //   return getDownloadURL(r);
// // // }

// // // export default function DocumentsStep({ draft, onChange, highlightKey }: StepProps & { highlightKey?: string | null }) {
// // //   const [busy, setBusy] = useState<string | null>(null);
// // //   const [error, setError] = useState<string | null>(null);
// // //   const reqs = documentRequirements(draft);

// // //   const upload = async (key: DocKey, file?: File | null) => {
// // //     if (!file) return;
// // //     setBusy(key); setError(null);
// // //     try {
// // //       const url = await uploadCaptainFile(file, key);
// // //       onChange({ documents: { ...draft.documents, [key]: url } });
// // //     } catch (e) { setError(e instanceof Error ? e.message : "Upload failed"); }
// // //     finally { setBusy(null); }
// // //   };

// // //   return (
// // //     <div className="space-y-3">
// // //       <h2 className="text-lg font-semibold">Documents</h2>
// // //       {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
// // //       {reqs.map((r) => (
// // //         <div key={r.id} className={`rounded-xl border p-3 ${r.keys.includes(highlightKey as DocKey) ? "border-red-500 bg-red-50" : "border-gray-300"}`}>
// // //           <div className="mb-2 text-sm font-medium">{r.label}{r.anyOf ? " (either one)" : ""}</div>
// // //           <div className="space-y-2">
// // //             {r.keys.map((k) => (
// // //               <label key={k} className="flex items-center justify-between gap-3 text-sm">
// // //                 <span className="text-gray-600">{r.keys.length > 1 ? k.toUpperCase() : "File"}{draft.documents[k] ? " ✓ uploaded" : ""}</span>
// // //                 <input
// // //                   type="file"
// // //                   accept={k === "selfie" ? "image/*" : "image/*,application/pdf"}
// // //                   {...(k === "selfie" ? { capture: "user" as const } : {})}
// // //                   disabled={busy === k}
// // //                   onChange={(e) => upload(k, e.target.files?.[0])}
// // //                   className="text-xs"
// // //                 />
// // //               </label>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }








// // "use client";

// // import { useState } from "react";
// // import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
// // import { auth, storage } from "@/lib/firebase";
// // import {
// //   documentRequirements,
// //   type DocKey,
// //   type StepProps,
// // } from "@/types/captain-registration";

// // const MAX_BYTES = 6 * 1024 * 1024;

// // export async function uploadCaptainFile(
// //   file: File,
// //   folder: string
// // ): Promise<string> {
// //   const uid = auth.currentUser?.uid;

// //   if (!uid) throw new Error("Please sign in again");

// //   if (
// //     !(file.type.startsWith("image/") || file.type === "application/pdf")
// //   ) {
// //     throw new Error("Upload an image or a PDF");
// //   }

// //   if (file.size > MAX_BYTES) {
// //     throw new Error("File is larger than 6 MB");
// //   }

// //   const r = ref(
// //     storage,
// //     `captain-documents/${uid}/${folder}-${Date.now()}`
// //   );

// //   await uploadBytes(r, file, { contentType: file.type });

// //   return getDownloadURL(r);
// // }

// // export default function DocumentsStep({
// //   draft,
// //   onChange,
// //   highlightKey,
// // }: StepProps & { highlightKey?: string | null }) {
// //   const [busy, setBusy] = useState<string | null>(null);
// //   const [error, setError] = useState<string | null>(null);

// //   const reqs = documentRequirements(draft);

// //   const upload = async (key: DocKey, file?: File | null) => {
// //     if (!file) return;

// //     setBusy(key);
// //     setError(null);

// //     try {
// //       onChange({
// //         documents: {
// //           ...draft.documents,
// //           [key]: await uploadCaptainFile(file, key),
// //         },
// //       });
// //     } catch (e) {
// //       setError(e instanceof Error ? e.message : "Upload failed");
// //     } finally {
// //       setBusy(null);
// //     }
// //   };

// //   return (
// //     <div className="space-y-5">

// //       {/* Header */}
// //       <div>
// //         <div className="mb-2 flex items-center gap-3">
// //           <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F9E1CF] bg-[#FFF2E8] text-xl">
// //             📄
// //           </div>

// //           <div>
// //             <h2 className="text-xl font-black tracking-tight text-[#242424]">
// //               Documents
// //             </h2>
// //             <p className="mt-0.5 text-xs font-medium text-[#888078]">
// //               Upload your required verification documents
// //             </p>
// //           </div>
// //         </div>

// //         <p className="mt-3 text-xs leading-relaxed text-[#888078]">
// //           Please provide clear images or PDF files. Each file must be
// //           smaller than 6 MB.
// //         </p>
// //       </div>

// //       {/* Upload requirements */}
// //       <div className="flex items-start gap-3 rounded-xl border border-[#F6D5BE] bg-[#FFFAF6] p-3.5">
// //         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-base">
// //           💡
// //         </span>

// //         <div>
// //           <p className="text-xs font-extrabold text-[#C9560A]">
// //             Before uploading
// //           </p>
// //           <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#77716B]">
// //             Accepted formats: Images and PDF documents. Maximum file size:
// //             6 MB per document.
// //           </p>
// //         </div>
// //       </div>

// //       {/* Error message */}
// //       {error && (
// //         <div
// //           role="alert"
// //           className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-700"
// //         >
// //           <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100">
// //             ⚠️
// //           </span>
// //           <p className="pt-1 leading-relaxed">{error}</p>
// //         </div>
// //       )}

// //       {/* Document cards */}
// //       <div className="space-y-3">
// //         {reqs.map((r) => {
// //           const highlighted = r.keys.includes(highlightKey as DocKey);

// //           return (
// //             <section
// //               key={r.id}
// //               className={`overflow-hidden rounded-2xl border bg-white shadow-[0_3px_14px_rgba(60,35,15,0.04)] transition ${
// //                 highlighted
// //                   ? "border-red-400 bg-red-50/30 ring-2 ring-red-100"
// //                   : "border-[#F0E5DC]"
// //               }`}
// //             >
// //               {/* Document heading */}
// //               <div className="flex items-start gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] p-4">
// //                 <div
// //                   className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
// //                     highlighted
// //                       ? "bg-red-100"
// //                       : "border border-[#F9E1CF] bg-[#FFF2E8]"
// //                   }`}
// //                 >
// //                   {highlighted ? "⚠️" : "📄"}
// //                 </div>

// //                 <div className="min-w-0 flex-1">
// //                   <p className="text-sm font-extrabold leading-relaxed text-[#242424]">
// //                     {r.label}
// //                   </p>

// //                   {r.anyOf && (
// //                     <span className="mt-1 inline-flex rounded-full border border-[#F6D5BE] bg-white px-2.5 py-1 text-[10px] font-bold text-[#C9560A]">
// //                       Upload either one
// //                     </span>
// //                   )}

// //                   {highlighted && (
// //                     <p className="mt-1.5 text-[11px] font-semibold text-red-600">
// //                       Please check this document
// //                     </p>
// //                   )}
// //                 </div>
// //               </div>

// //               {/* Individual upload fields */}
// //               <div className="space-y-3 p-4">
// //                 {r.keys.map((k) => {
// //                   const uploaded = Boolean(draft.documents[k]);
// //                   const uploading = busy === k;

// //                   return (
// //                     <div
// //                       key={k}
// //                       className="rounded-xl border border-[#F0E5DC] bg-white p-3.5"
// //                     >
// //                       <div className="mb-3 flex items-center justify-between gap-2">
// //                         <div className="min-w-0">
// //                           <p className="text-xs font-extrabold text-[#333333]">
// //                             {r.keys.length > 1 ? k.toUpperCase() : "File"}
// //                           </p>

// //                           <p className="mt-1 text-[10px] text-[#99918A]">
// //                             Image or PDF · Up to 6 MB
// //                           </p>
// //                         </div>

// //                         <span
// //                           className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-extrabold ${
// //                             uploading
// //                               ? "border-amber-200 bg-amber-50 text-amber-700"
// //                               : uploaded
// //                               ? "border-emerald-200 bg-emerald-50 text-emerald-700"
// //                               : "border-[#F0E5DC] bg-[#FFFAF6] text-[#888078]"
// //                           }`}
// //                         >
// //                           <span className="h-1.5 w-1.5 rounded-full bg-current" />
// //                           {uploading
// //                             ? "Uploading"
// //                             : uploaded
// //                             ? "Uploaded"
// //                             : "Pending"}
// //                         </span>
// //                       </div>

// //                       <label
// //                         className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-3 py-3 text-xs font-bold transition ${
// //                           uploading
// //                             ? "cursor-not-allowed border-amber-200 bg-amber-50 text-amber-700"
// //                             : "border-[#F6C29F] bg-[#FFFAF6] text-[#C9560A] hover:border-[#F47B20] hover:bg-[#FFF2E8]"
// //                         }`}
// //                       >
// //                         {uploading ? (
// //                           <>
// //                             <span className="h-4 w-4 animate-spin rounded-full border-2 border-amber-300 border-t-amber-700" />
// //                             Uploading document...
// //                           </>
// //                         ) : (
// //                           <>
// //                             <span className="text-base">
// //                               {uploaded ? "🔄" : "📤"}
// //                             </span>
// //                             {uploaded ? "Replace Document" : "Choose File"}
// //                           </>
// //                         )}

// //                         <input
// //                           type="file"
// //                           accept={
// //                             k === "selfie"
// //                               ? "image/*"
// //                               : "image/*,application/pdf"
// //                           }
// //                           disabled={uploading}
// //                           onChange={(e) =>
// //                             upload(k, e.target.files?.[0])
// //                           }
// //                           className="sr-only"
// //                         />
// //                       </label>
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </section>
// //           );
// //         })}
// //       </div>

// //       {/* Footer information */}
// //       <div className="flex items-start gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
// //         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-base">
// //           🔐
// //         </span>

// //         <p className="pt-0.5 text-[11px] font-medium leading-relaxed text-[#77716B]">
// //           Your documents are uploaded securely to Firebase Storage for
// //           account verification.
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }








// "use client";

// import { useState } from "react";
// import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
// import { auth, storage } from "@/lib/firebase";
// import {
//   documentRequirements,
//   type DocKey,
//   type StepProps,
// } from "@/types/captain-registration";

// const MAX_BYTES = 6 * 1024 * 1024;

// export async function uploadCaptainFile(
//   file: File,
//   folder: string
// ): Promise<string> {
//   const uid = auth.currentUser?.uid;

//   if (!uid) throw new Error("Please sign in again");

//   if (
//     !(file.type.startsWith("image/") || file.type === "application/pdf")
//   ) {
//     throw new Error("Upload an image or a PDF");
//   }

//   if (file.size > MAX_BYTES) {
//     throw new Error("File is larger than 6 MB");
//   }

//   const r = ref(
//     storage,
//     `captain-documents/${uid}/${folder}-${Date.now()}`
//   );

//   await uploadBytes(r, file, { contentType: file.type });

//   return getDownloadURL(r);
// }

// export default function DocumentsStep({
//   draft,
//   onChange,
//   highlightKey,
// }: StepProps & { highlightKey?: string | null }) {
//   const [busy, setBusy] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   const reqs = documentRequirements(draft);

//   const upload = async (key: DocKey, file?: File | null) => {
//     if (!file) return;

//     setBusy(key);
//     setError(null);

//     try {
//       onChange({
//         documents: {
//           ...draft.documents,
//           [key]: await uploadCaptainFile(file, key),
//         },
//       });
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Upload failed");
//     } finally {
//       setBusy(null);
//     }
//   };

//   return (
//     <div className="w-full space-y-5">

//       {/* Upload instructions */}
//       <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//         <div className="flex items-start gap-3">
//           <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-lg">
//             📄
//           </span>

//           <div>
//             <h3 className="text-sm font-bold text-[#101D32]">
//               Upload Your Documents
//             </h3>
//             <p className="mt-1 text-xs leading-5 text-[#788496]">
//               Complete your Captain registration by uploading the required
//               verification documents.
//             </p>
//             <p className="mt-2 text-[11px] font-medium text-[#D96510]">
//               Accepted formats: Images and PDF · Maximum size: 6 MB each
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Upload error */}
//       {error && (
//         <div
//           role="alert"
//           className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
//         >
//           <span className="text-base">⚠️</span>
//           <p className="leading-5">{error}</p>
//         </div>
//       )}

//       {/* Document upload cards */}
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         {reqs.map((r) => {
//           const highlighted = r.keys.includes(highlightKey as DocKey);

//           return (
//             <section
//               key={r.id}
//               className={`flex h-full flex-col overflow-hidden rounded-xl border bg-white transition ${
//                 highlighted
//                   ? "border-red-300 ring-2 ring-red-100"
//                   : "border-[#F0E5DC]"
//               }`}
//             >
//               {/* Document heading */}
//               <div className="flex items-start gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
//                 <span
//                   className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg ${
//                     highlighted ? "bg-red-100" : "bg-[#FFF0E4]"
//                   }`}
//                 >
//                   {highlighted ? "⚠️" : "📄"}
//                 </span>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-xs font-extrabold leading-5 text-[#101D32]">
//                     {r.label}
//                   </p>

//                   {r.anyOf && (
//                     <span className="mt-1 inline-flex rounded-full border border-orange-200 bg-[#FFF3E8] px-2.5 py-1 text-[9px] font-bold text-[#D96510]">
//                       Upload either one
//                     </span>
//                   )}

//                   {highlighted && (
//                     <p className="mt-1 text-[10px] font-semibold text-red-600">
//                       Please check this document
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {/* Upload fields */}
//               <div className="flex flex-1 flex-col gap-3 p-3.5">
//                 {r.keys.map((k) => {
//                   const uploaded = Boolean(draft.documents[k]);
//                   const uploading = busy === k;

//                   return (
//                     <div
//                       key={k}
//                       className="rounded-xl border border-[#F0E5DC] bg-white p-3"
//                     >
//                       <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//                         <div className="min-w-0">
//                           <p className="text-[11px] font-bold text-[#101D32]">
//                             {r.keys.length > 1
//                               ? k.toUpperCase()
//                               : "Document File"}
//                           </p>
//                           <p className="mt-1 text-[10px] text-[#929BA8]">
//                             Image or PDF · Up to 6 MB
//                           </p>
//                         </div>

//                         <span
//                           className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold ${
//                             uploading
//                               ? "border-amber-200 bg-amber-50 text-amber-700"
//                               : uploaded
//                                 ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//                                 : "border-[#F0E5DC] bg-[#FFFAF6] text-[#788496]"
//                           }`}
//                         >
//                           <span className="h-1.5 w-1.5 rounded-full bg-current" />
//                           {uploading
//                             ? "Uploading"
//                             : uploaded
//                               ? "Uploaded"
//                               : "Pending"}
//                         </span>
//                       </div>

//                       <label
//                         className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed px-3 py-2.5 text-xs font-bold transition ${
//                           uploading
//                             ? "cursor-not-allowed border-amber-200 bg-amber-50 text-amber-700"
//                             : "border-[#F4B183] bg-[#FFF7F0] text-[#D96510] hover:border-[#D96510] hover:bg-[#FFF0E4]"
//                         }`}
//                       >
//                         {uploading ? (
//                           <>
//                             <span className="h-4 w-4 animate-spin rounded-full border-2 border-amber-300 border-t-amber-700" />
//                             Uploading document...
//                           </>
//                         ) : (
//                           <>
//                             <span>{uploaded ? "🔄" : "📤"}</span>
//                             {uploaded ? "Replace Document" : "Choose File"}
//                           </>
//                         )}

//                         <input
//                           type="file"
//                           accept={
//                             k === "selfie"
//                               ? "image/*"
//                               : "image/*,application/pdf"
//                           }
//                           disabled={uploading}
//                           onChange={(e) => upload(k, e.target.files?.[0])}
//                           className="sr-only"
//                         />
//                       </label>
//                     </div>
//                   );
//                 })}
//               </div>
//             </section>
//           );
//         })}
//       </div>

//       {/* Security information */}
//       <div className="flex items-start gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
//         <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-lg">
//           🔐
//         </span>

//         <div>
//           <p className="text-xs font-bold text-[#101D32]">
//             Your documents are secure
//           </p>
//           <p className="mt-1 text-[11px] leading-5 text-[#788496]">
//             Your documents are uploaded securely to Firebase Storage for
//             account verification.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


































"use client";

import { useState } from "react";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { auth, storage } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  documentRequirements,
  type DocKey,
  type StepProps,
} from "@/types/captain-registration";

const MAX_BYTES = 6 * 1024 * 1024;

type UploadErrorKey =
  | "documentsErrorSignIn"
  | "documentsErrorFileType"
  | "documentsErrorFileSize"
  | "documentsErrorUpload";

export async function uploadCaptainFile(
  file: File,
  folder: string
): Promise<string> {
  const uid = auth.currentUser?.uid;

  if (!uid) {
    throw new Error("documentsErrorSignIn");
  }

  if (
    !(file.type.startsWith("image/") || file.type === "application/pdf")
  ) {
    throw new Error("documentsErrorFileType");
  }

  if (file.size > MAX_BYTES) {
    throw new Error("documentsErrorFileSize");
  }

  const storageRef = ref(
    storage,
    `captain-documents/${uid}/${folder}-${Date.now()}`
  );

  await uploadBytes(storageRef, file, { contentType: file.type });

  return getDownloadURL(storageRef);
}

export default function DocumentsStep({
  draft,
  onChange,
  highlightKey,
}: StepProps & { highlightKey?: string | null }) {
  const { t } = useLanguage();

  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reqs = documentRequirements(draft);

  const getUploadErrorMessage = (message: string) => {
    const errorMessages: Record<UploadErrorKey, string> = {
      documentsErrorSignIn: t("documentsErrorSignIn"),
      documentsErrorFileType: t("documentsErrorFileType"),
      documentsErrorFileSize: t("documentsErrorFileSize"),
      documentsErrorUpload: t("documentsErrorUpload"),
    };

    return errorMessages[message as UploadErrorKey] ?? t("documentsErrorUpload");
  };

  const upload = async (key: DocKey, file?: File | null) => {
    if (!file) return;

    setBusy(key);
    setError(null);

    try {
      const downloadUrl = await uploadCaptainFile(file, key);

      onChange({
        documents: {
          ...draft.documents,
          [key]: downloadUrl,
        },
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "";
      setError(getUploadErrorMessage(message));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="w-full space-y-5">
      {/* Upload instructions */}
      <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-lg">
            📄
          </span>

          <div>
            <h3 className="text-sm font-bold text-[#101D32]">
              {t("documentsUploadTitle")}
            </h3>

            <p className="mt-1 text-xs leading-5 text-[#788496]">
              {t("documentsUploadDescription")}
            </p>

            <p className="mt-2 text-[11px] font-medium text-[#D96510]">
              {t("documentsAcceptedFormats")}
            </p>
          </div>
        </div>
      </div>

      {/* Upload error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
        >
          <span className="text-base">⚠️</span>
          <p className="leading-5">{error}</p>
        </div>
      )}

      {/* Document upload cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {reqs.map((r) => {
          const highlighted = r.keys.includes(highlightKey as DocKey);

          return (
            <section
              key={r.id}
              className={`flex h-full flex-col overflow-hidden rounded-xl border bg-white transition ${
                highlighted
                  ? "border-red-300 ring-2 ring-red-100"
                  : "border-[#F0E5DC]"
              }`}
            >
              {/* Document heading */}
              <div className="flex items-start gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg ${
                    highlighted ? "bg-red-100" : "bg-[#FFF0E4]"
                  }`}
                >
                  {highlighted ? "⚠️" : "📄"}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold leading-5 text-[#101D32]">
                    {r.label}
                  </p>

                  {r.anyOf && (
                    <span className="mt-1 inline-flex rounded-full border border-orange-200 bg-[#FFF3E8] px-2.5 py-1 text-[9px] font-bold text-[#D96510]">
                      {t("documentsUploadEitherOne")}
                    </span>
                  )}

                  {highlighted && (
                    <p className="mt-1 text-[10px] font-semibold text-red-600">
                      {t("documentsPleaseCheck")}
                    </p>
                  )}
                </div>
              </div>

              {/* Upload fields */}
              <div className="flex flex-1 flex-col gap-3 p-3.5">
                {r.keys.map((k) => {
                  const uploaded = Boolean(draft.documents[k]);
                  const uploading = busy === k;

                  return (
                    <div
                      key={k}
                      className="rounded-xl border border-[#F0E5DC] bg-white p-3"
                    >
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-[#101D32]">
                            {r.keys.length > 1
                              ? k.toUpperCase()
                              : t("documentsDocumentFile")}
                          </p>

                          <p className="mt-1 text-[10px] text-[#929BA8]">
                            {t("documentsFileSizeHint")}
                          </p>
                        </div>

                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold ${
                            uploading
                              ? "border-amber-200 bg-amber-50 text-amber-700"
                              : uploaded
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border-[#F0E5DC] bg-[#FFFAF6] text-[#788496]"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />

                          {uploading
                            ? t("documentsUploading")
                            : uploaded
                              ? t("documentsUploaded")
                              : t("documentsPending")}
                        </span>
                      </div>

                      <label
                        className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed px-3 py-2.5 text-xs font-bold transition ${
                          uploading
                            ? "cursor-not-allowed border-amber-200 bg-amber-50 text-amber-700"
                            : "border-[#F4B183] bg-[#FFF7F0] text-[#D96510] hover:border-[#D96510] hover:bg-[#FFF0E4]"
                        }`}
                      >
                        {uploading ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-amber-300 border-t-amber-700" />
                            {t("documentsUploadingDocument")}
                          </>
                        ) : (
                          <>
                            <span>{uploaded ? "🔄" : "📤"}</span>
                            {uploaded
                              ? t("documentsReplaceDocument")
                              : t("documentsChooseFile")}
                          </>
                        )}

                        <input
                          type="file"
                          accept={
                            k === "selfie"
                              ? "image/*"
                              : "image/*,application/pdf"
                          }
                          disabled={uploading}
                          onChange={(e) => {
                            upload(k, e.target.files?.[0]);
                            e.currentTarget.value = "";
                          }}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Security information */}
      <div className="flex items-start gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-lg">
          🔐
        </span>

        <div>
          <p className="text-xs font-bold text-[#101D32]">
            {t("documentsSecurityTitle")}
          </p>

          <p className="mt-1 text-[11px] leading-5 text-[#788496]">
            {t("documentsSecurityDescription")}
          </p>
        </div>
      </div>
    </div>
  );
}