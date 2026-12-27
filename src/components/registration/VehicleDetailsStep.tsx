// // // // src/components/registration/VehicleDetailsStep.tsx
// // // "use client";

// // // import { useEffect, useRef, useState } from "react";
// // // import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
// // // import { storage } from "@/lib/firebase";
// // // import type { VehicleDetailsStepData } from "@/types/captain-registration";
// // // import { VoiceAssistant } from "./VoiceAssistant";

// // // interface Props {
// // //   value: VehicleDetailsStepData;
// // //   onChange: (v: VehicleDetailsStepData) => void;
// // //   onNext: () => void;
// // //   onBack: () => void;
// // // }

// // // type PhotoKey = "frontPhotoUrl" | "rearPhotoUrl" | "sidePhotoUrl" | "insuranceDocUrl";

// // // interface PhotoCardConfig {
// // //   key: PhotoKey;
// // //   title: string;
// // //   angleTag: string;
// // //   description: string;
// // //   placeholderHint: string;
// // //   icon: string;
// // //   aspect: string;
// // //   requiresPlate?: boolean;
// // //   allowPdf?: boolean;
// // // }

// // // const PHOTO_CONFIGS: PhotoCardConfig[] = [
// // //   {
// // //     key: "frontPhotoUrl",
// // //     title: "1. Front View Photo",
// // //     angleTag: "Front Angle",
// // //     description: "Capture the full front view including headlights, windshield & bumper.",
// // //     placeholderHint: "Clear daylight shot showing full front side",
// // //     icon: "🚘",
// // //     aspect: "aspect-[4/3]",
// // //   },
// // //   {
// // //     key: "rearPhotoUrl",
// // //     title: "2. Rear View Photo",
// // //     angleTag: "Rear (Plate Visible)",
// // //     description: "Crucial: Registration number plate must be sharply legible & taillights visible.",
// // //     placeholderHint: "Number plate must be 100% readable in frame",
// // //     icon: "🔢",
// // //     aspect: "aspect-[4/3]",
// // //     requiresPlate: true,
// // //   },
// // //   {
// // //     key: "sidePhotoUrl",
// // //     title: "3. Side Profile Photo",
// // //     angleTag: "Side Angle",
// // //     description: "Full side profile showing body panels, doors, tyres & overall vehicle condition.",
// // //     placeholderHint: "Full length side profile of the vehicle",
// // //     icon: "📐",
// // //     aspect: "aspect-[4/3]",
// // //   },
// // // ];

// // // const VEHICLE_TYPES = [
// // //   { id: "BIKE", label: "Bike / 2-Wheeler", icon: "🏍️" },
// // //   { id: "AUTO", label: "Auto / 3-Wheeler", icon: "🛺" },
// // //   { id: "CAR", label: "Cab / 4-Wheeler Car", icon: "🚗" },
// // //   { id: "TRUCK", label: "Truck / Commercial", icon: "🚚" },
// // // ] as const;

// // // const TRUCK_SUBCATEGORIES = [
// // //   { id: "3_WHEELER", label: "3-Wheeler Loader" },
// // //   { id: "4_WHEELER", label: "4-Wheeler (Mini Truck / 1T)" },
// // //   { id: "CONTAINER", label: "Closed Container / 2T+" },
// // // ] as const;

// // // export function VehicleDetailsStep({ value, onChange, onNext, onBack }: Props) {
// // //   const selectedType = value.vehicleType || "BIKE";

// // //   // Uploading state tracking per item
// // //   const [uploadingKey, setUploadingKey] = useState<PhotoKey | null>(null);
// // //   const [uploadProgress, setUploadProgress] = useState<number>(0);
// // //   const [error, setError] = useState<string>("");

// // //   // Live Camera State
// // //   const [activeCameraKey, setActiveCameraKey] = useState<PhotoKey | null>(null);
// // //   const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
// // //   const [capturedPreview, setCapturedPreview] = useState<string | null>(null);
// // //   const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
// // //   const videoRef = useRef<HTMLVideoElement | null>(null);

// // //   // Hidden File input refs
// // //   const galleryInputRefs = {
// // //     frontPhotoUrl: useRef<HTMLInputElement | null>(null),
// // //     rearPhotoUrl: useRef<HTMLInputElement | null>(null),
// // //     sidePhotoUrl: useRef<HTMLInputElement | null>(null),
// // //     insuranceDocUrl: useRef<HTMLInputElement | null>(null),
// // //   };

// // //   const nativeCameraInputRefs = {
// // //     frontPhotoUrl: useRef<HTMLInputElement | null>(null),
// // //     rearPhotoUrl: useRef<HTMLInputElement | null>(null),
// // //     sidePhotoUrl: useRef<HTMLInputElement | null>(null),
// // //     insuranceDocUrl: useRef<HTMLInputElement | null>(null),
// // //   };

// // //   // Cleanup media tracks when camera closes or on unmount
// // //   const stopCameraTracks = () => {
// // //     if (cameraStream) {
// // //       cameraStream.getTracks().forEach((track) => track.stop());
// // //       setCameraStream(null);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     return () => {
// // //       stopCameraTracks();
// // //     };
// // //   }, [cameraStream]);

// // //   // Open live webcam/camera
// // //   const openCamera = async (key: PhotoKey) => {
// // //     setError("");
// // //     setCapturedPreview(null);
// // //     setCapturedBlob(null);

// // //     // Check mediaDevices support
// // //     if (
// // //       typeof navigator === "undefined" ||
// // //       !navigator.mediaDevices ||
// // //       !navigator.mediaDevices.getUserMedia
// // //     ) {
// // //       // Fallback directly to native device camera input
// // //       nativeCameraInputRefs[key].current?.click();
// // //       return;
// // //     }

// // //     try {
// // //       stopCameraTracks();
// // //       const stream = await navigator.mediaDevices.getUserMedia({
// // //         video: {
// // //           facingMode: { ideal: "environment" }, // Prefer rear camera on mobile
// // //           width: { ideal: 1920 },
// // //           height: { ideal: 1080 },
// // //         },
// // //         audio: false,
// // //       });

// // //       setCameraStream(stream);
// // //       setActiveCameraKey(key);
// // //     } catch (err: unknown) {
// // //       console.warn("getUserMedia error, falling back to file capture:", err);
// // //       const isDenied =
// // //         err instanceof Error &&
// // //         (err.name === "NotAllowedError" ||
// // //           err.name === "PermissionDeniedError" ||
// // //           err.message.includes("denied"));

// // //       if (isDenied) {
// // //         setError(
// // //           "Camera access permission was denied. Please allow camera permissions in your browser or select an image from your device files."
// // //         );
// // //       }
// // //       // Trigger native camera fallback
// // //       nativeCameraInputRefs[key].current?.click();
// // //     }
// // //   };

// // //   // Attach live stream to video element
// // //   useEffect(() => {
// // //     if (activeCameraKey && videoRef.current && cameraStream && !capturedPreview) {
// // //       videoRef.current.srcObject = cameraStream;
// // //       videoRef.current.play().catch((err) => {
// // //         console.warn("Video play error:", err);
// // //       });
// // //     }
// // //   }, [activeCameraKey, cameraStream, capturedPreview]);

// // //   // Capture snapshot from video stream
// // //   const captureSnapshot = () => {
// // //     if (!videoRef.current) return;
// // //     const video = videoRef.current;
// // //     const canvas = document.createElement("canvas");
// // //     canvas.width = video.videoWidth || 1280;
// // //     canvas.height = video.videoHeight || 720;
// // //     const ctx = canvas.getContext("2d");
// // //     if (!ctx) return;

// // //     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

// // //     canvas.toBlob(
// // //       (blob) => {
// // //         if (!blob) return;
// // //         const previewUrl = URL.createObjectURL(blob);
// // //         setCapturedPreview(previewUrl);
// // //         setCapturedBlob(blob);
// // //       },
// // //       "image/jpeg",
// // //       0.92
// // //     );
// // //   };

// // //   // Confirm snapshot and upload to Firebase Storage
// // //   const confirmCapturedPhoto = async () => {
// // //     if (!capturedBlob || !activeCameraKey) return;
// // //     const key = activeCameraKey;
// // //     const file = new File([capturedBlob], `${key}_${Date.now()}.jpg`, {
// // //       type: "image/jpeg",
// // //     });

// // //     closeCameraModal();
// // //     await handleFileUpload(key, file);
// // //   };

// // //   const retakeSnapshot = () => {
// // //     if (capturedPreview) {
// // //       URL.revokeObjectURL(capturedPreview);
// // //     }
// // //     setCapturedPreview(null);
// // //     setCapturedBlob(null);
// // //   };

// // //   const closeCameraModal = () => {
// // //     stopCameraTracks();
// // //     if (capturedPreview) {
// // //       URL.revokeObjectURL(capturedPreview);
// // //     }
// // //     setCapturedPreview(null);
// // //     setCapturedBlob(null);
// // //     setActiveCameraKey(null);
// // //   };

// // //   // Upload file (from gallery or camera capture) to Firebase Storage
// // //   const handleFileUpload = async (key: PhotoKey, file: File | null) => {
// // //     if (!file) return;

// // //     // Validate size (max 10MB)
// // //     const MAX_SIZE = 10 * 1024 * 1024;
// // //     if (file.size > MAX_SIZE) {
// // //       setError(`File "${file.name}" is too large. Maximum allowed size is 10 MB.`);
// // //       return;
// // //     }

// // //     // Validate type
// // //     const validImageTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
// // //     const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

// // //     if (key === "insuranceDocUrl") {
// // //       if (!validImageTypes.includes(file.type) && !isPdf) {
// // //         setError("Invalid file type for insurance document. Allowed formats: JPG, PNG, WebP, or PDF.");
// // //         return;
// // //       }
// // //     } else {
// // //       if (!validImageTypes.includes(file.type)) {
// // //         setError("Invalid image file. Please upload a valid JPG, PNG, or WebP photo.");
// // //         return;
// // //       }
// // //     }

// // //     setError("");
// // //     setUploadingKey(key);
// // //     setUploadProgress(0);

// // //     try {
// // //       const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
// // //       const storagePath = `captains/vehicle-photos/${Date.now()}_${key}_${sanitizedName}`;
// // //       const storageRef = ref(storage, storagePath);
// // //       const uploadTask = uploadBytesResumable(storageRef, file);

// // //       uploadTask.on(
// // //         "state_changed",
// // //         (snapshot) => {
// // //           const pct = Math.round(
// // //             (snapshot.bytesTransferred / snapshot.totalBytes) * 100
// // //           );
// // //           setUploadProgress(pct);
// // //         },
// // //         (uploadErr) => {
// // //           console.error("Firebase Storage Upload Error:", uploadErr);
// // //           setError("Upload failed. Please check network connection and retry.");
// // //           setUploadingKey(null);
// // //         },
// // //         async () => {
// // //           const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
// // //           if (key === "insuranceDocUrl") {
// // //             onChange({
// // //               ...value,
// // //               insuranceDocUrl: downloadUrl,
// // //               insuranceDocName: file.name,
// // //             });
// // //           } else {
// // //             onChange({
// // //               ...value,
// // //               [key]: downloadUrl,
// // //             });
// // //           }
// // //           setUploadingKey(null);
// // //           setUploadProgress(0);
// // //         }
// // //       );
// // //     } catch (err: unknown) {
// // //       console.error("Upload initiation error:", err);
// // //       setError("Failed to upload document. Please retry.");
// // //       setUploadingKey(null);
// // //     }
// // //   };

// // //   // Remove photo/doc
// // //   const removePhoto = (key: PhotoKey) => {
// // //     if (key === "insuranceDocUrl") {
// // //       onChange({
// // //         ...value,
// // //         insuranceDocUrl: undefined,
// // //         insuranceDocName: undefined,
// // //       });
// // //     } else {
// // //       onChange({
// // //         ...value,
// // //         [key]: undefined,
// // //       });
// // //     }
// // //   };

// // //   // Validation before proceeding
// // //   const handleContinue = () => {
// // //     setError("");

// // //     if (!value.registrationNumber.trim() || value.registrationNumber.trim().length < 4) {
// // //       setError("Please enter a valid vehicle registration number.");
// // //       return;
// // //     }
// // //     if (!value.vehicleModel.trim() || value.vehicleModel.trim().length < 2) {
// // //       setError("Please enter your vehicle model name.");
// // //       return;
// // //     }
// // //     if (!value.vehicleYear || value.vehicleYear.trim().length !== 4) {
// // //       setError("Please select the vehicle manufacturing year.");
// // //       return;
// // //     }
// // //     if (!value.frontPhotoUrl) {
// // //       setError("Vehicle Front View photograph is required. Please capture or upload it.");
// // //       return;
// // //     }
// // //     if (!value.rearPhotoUrl) {
// // //       setError("Vehicle Rear View photograph (with clear number plate) is required. Please capture or upload it.");
// // //       return;
// // //     }
// // //     if (!value.sidePhotoUrl) {
// // //       setError("Vehicle Side View photograph is required. Please capture or upload it.");
// // //       return;
// // //     }
// // //     if (!value.insuranceDocUrl) {
// // //       setError("Vehicle Insurance document is mandatory. Please capture or upload your policy copy.");
// // //       return;
// // //     }
// // //     if (!value.insurancePolicyNumber?.trim()) {
// // //       setError("Please enter your vehicle insurance policy number.");
// // //       return;
// // //     }

// // //     onNext();
// // //   };

// // //   return (
// // //     <div className="space-y-6">
// // //       <div>
// // //         <h2 className="text-xl font-bold text-gray-900">Vehicle Details & Verification</h2>
// // //         <p className="mt-1 text-sm text-gray-500">
// // //           Provide your vehicle details and real photographs for inspection & dispatch onboarding.
// // //         </p>
// // //       </div>

// // //       <VoiceAssistant step="vehicle" />

// // //       {error && (
// // //         <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800 shadow-xs flex items-start gap-2">
// // //           <span className="text-base shrink-0">⚠️</span>
// // //           <span>{error}</span>
// // //         </div>
// // //       )}

// // //       {/* Live Camera Viewfinder Modal */}
// // //       {activeCameraKey && (
// // //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs">
// // //           <div className="w-full max-w-lg rounded-3xl bg-gray-900 text-white shadow-2xl overflow-hidden border border-white/10">
// // //             {/* Modal Header */}
// // //             <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
// // //               <div className="flex items-center gap-2">
// // //                 <span className="text-xl">📸</span>
// // //                 <span className="font-bold text-sm tracking-wide">
// // //                   {activeCameraKey === "frontPhotoUrl"
// // //                     ? "Capture Vehicle Front View"
// // //                     : activeCameraKey === "rearPhotoUrl"
// // //                     ? "Capture Vehicle Rear View (Plate in Focus)"
// // //                     : activeCameraKey === "sidePhotoUrl"
// // //                     ? "Capture Vehicle Side View"
// // //                     : "Scan Vehicle Insurance Document"}
// // //                 </span>
// // //               </div>
// // //               <button
// // //                 type="button"
// // //                 onClick={closeCameraModal}
// // //                 className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/20 transition"
// // //               >
// // //                 ✕
// // //               </button>
// // //             </div>

// // //             {/* Video Viewfinder / Image Preview */}
// // //             <div className="relative aspect-[4/3] bg-black overflow-hidden flex items-center justify-center">
// // //               {capturedPreview ? (
// // //                 // eslint-disable-next-line @next/next/no-img-element
// // //                 <img
// // //                   src={capturedPreview}
// // //                   alt="Captured vehicle snapshot preview"
// // //                   className="h-full w-full object-cover"
// // //                 />
// // //               ) : (
// // //                 <>
// // //                   <video
// // //                     ref={videoRef}
// // //                     autoPlay
// // //                     playsInline
// // //                     muted
// // //                     className="h-full w-full object-cover"
// // //                   />
// // //                   {/* Camera Guides */}
// // //                   <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
// // //                     {activeCameraKey === "rearPhotoUrl" ? (
// // //                       <div className="w-full h-full border-2 border-dashed border-amber-400/90 rounded-2xl flex flex-col justify-end p-4">
// // //                         <div className="h-14 w-48 mx-auto border-2 border-green-400 bg-green-500/20 rounded-lg flex items-center justify-center">
// // //                           <span className="text-[11px] font-bold text-green-300 tracking-wider">
// // //                             ALIGN NUMBER PLATE HERE
// // //                           </span>
// // //                         </div>
// // //                       </div>
// // //                     ) : (
// // //                       <div className="w-full h-full border-2 border-dashed border-white/70 rounded-2xl flex items-center justify-center">
// // //                         <span className="text-xs font-semibold bg-black/60 px-3 py-1 rounded-full text-white/90">
// // //                           Fit whole vehicle in frame
// // //                         </span>
// // //                       </div>
// // //                     )}
// // //                   </div>
// // //                 </>
// // //               )}
// // //             </div>

// // //             {/* Modal Controls */}
// // //             <div className="p-4 bg-gray-950 flex gap-3">
// // //               {capturedPreview ? (
// // //                 <>
// // //                   <button
// // //                     type="button"
// // //                     onClick={retakeSnapshot}
// // //                     className="flex-1 rounded-xl border border-gray-700 bg-gray-800 py-3 text-sm font-semibold text-gray-200 hover:bg-gray-700 transition"
// // //                   >
// // //                     🔄 Retake
// // //                   </button>
// // //                   <button
// // //                     type="button"
// // //                     onClick={confirmCapturedPhoto}
// // //                     className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-500 transition"
// // //                   >
// // //                     ✓ Use This Photo
// // //                   </button>
// // //                 </>
// // //               ) : (
// // //                 <>
// // //                   <button
// // //                     type="button"
// // //                     onClick={closeCameraModal}
// // //                     className="flex-1 rounded-xl border border-gray-700 bg-gray-800 py-3 text-sm font-semibold text-gray-300 hover:bg-gray-700 transition"
// // //                   >
// // //                     Cancel
// // //                   </button>
// // //                   <button
// // //                     type="button"
// // //                     onClick={captureSnapshot}
// // //                     className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-500 transition flex items-center justify-center gap-1.5"
// // //                   >
// // //                     <span>📸</span>
// // //                     <span>Capture Snapshot</span>
// // //                   </button>
// // //                 </>
// // //               )}
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Vehicle Type Selection */}
// // //       <div>
// // //         <label className="mb-2 block text-sm font-medium text-gray-700">Vehicle Type *</label>
// // //         <div className="grid grid-cols-2 gap-2.5">
// // //           {VEHICLE_TYPES.map((t) => (
// // //             <button
// // //               key={t.id}
// // //               type="button"
// // //               onClick={() => onChange({ ...value, vehicleType: t.id })}
// // //               className={`flex items-center gap-2 rounded-xl border p-3 text-left transition ${
// // //                 selectedType === t.id
// // //                   ? "border-blue-600 bg-blue-50 text-blue-900 shadow-xs"
// // //                   : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
// // //               }`}
// // //             >
// // //               <span className="text-2xl">{t.icon}</span>
// // //               <span className="text-sm font-semibold">{t.label}</span>
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       {/* Truck Subcategory (if TRUCK selected) */}
// // //       {selectedType === "TRUCK" && (
// // //         <div>
// // //           <label className="mb-2 block text-sm font-medium text-gray-700">
// // //             Commercial Truck Subcategory *
// // //           </label>
// // //           <div className="grid grid-cols-3 gap-2">
// // //             {TRUCK_SUBCATEGORIES.map((sub) => (
// // //               <button
// // //                 key={sub.id}
// // //                 type="button"
// // //                 onClick={() => onChange({ ...value, truckSubcategory: sub.id })}
// // //                 className={`rounded-xl border p-2.5 text-center text-xs font-semibold transition ${
// // //                   value.truckSubcategory === sub.id
// // //                     ? "border-blue-600 bg-blue-50 text-blue-900 shadow-xs"
// // //                     : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
// // //                 }`}
// // //               >
// // //                 {sub.label}
// // //               </button>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Registration Number */}
// // //       <div>
// // //         <label className="mb-1 block text-sm font-medium text-gray-700">
// // //           Vehicle Registration Number *
// // //         </label>
// // //         <input
// // //           className="w-full rounded-xl border border-gray-300 p-3 font-mono text-base uppercase text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //           placeholder="e.g. AP09 XX 1234 or TS09 AB 5678"
// // //           value={value.registrationNumber}
// // //           onChange={(e) =>
// // //             onChange({
// // //               ...value,
// // //               registrationNumber: e.target.value.toUpperCase().replace(/\s+/g, " "),
// // //             })
// // //           }
// // //         />
// // //         <p className="mt-1 text-xs text-gray-500">
// // //           Must match exactly with the rear photo number plate and RC book.
// // //         </p>
// // //       </div>

// // //       {/* Model Name */}
// // //       <div>
// // //         <label className="mb-1 block text-sm font-medium text-gray-700">
// // //           Vehicle Model & Make *
// // //         </label>
// // //         <input
// // //           className="w-full rounded-xl border border-gray-300 p-3 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //           placeholder="e.g. Hero Splendor, Bajaj Pulsar, Maruti Swift, Tata Ace"
// // //           value={value.vehicleModel}
// // //           onChange={(e) => onChange({ ...value, vehicleModel: e.target.value })}
// // //         />
// // //       </div>

// // //       {/* Year & Color */}
// // //       <div className="grid grid-cols-2 gap-3">
// // //         <div>
// // //           <label className="mb-1 block text-sm font-medium text-gray-700">Year *</label>
// // //           <select
// // //             className="w-full rounded-xl border border-gray-300 p-3 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //             value={value.vehicleYear}
// // //             onChange={(e) => onChange({ ...value, vehicleYear: e.target.value })}
// // //           >
// // //             <option value="">Select Year</option>
// // //             {Array.from({ length: 15 }, (_, i) => 2026 - i).map((y) => (
// // //               <option key={y} value={String(y)}>
// // //                 {y}
// // //               </option>
// // //             ))}
// // //           </select>
// // //         </div>
// // //         <div>
// // //           <label className="mb-1 block text-sm font-medium text-gray-700">Color</label>
// // //           <input
// // //             className="w-full rounded-xl border border-gray-300 p-3 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //             placeholder="e.g. Blue, White, Black"
// // //             value={value.vehicleColor || ""}
// // //             onChange={(e) => onChange({ ...value, vehicleColor: e.target.value })}
// // //           />
// // //         </div>
// // //       </div>

// // //       {/* Driving License Number */}
// // //       <div>
// // //         <label className="mb-1 block text-sm font-medium text-gray-700">
// // //           Driving License Number
// // //         </label>
// // //         <input
// // //           className="w-full rounded-xl border border-gray-300 p-3 font-mono text-base uppercase text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //           placeholder="e.g. AP09 20170001234"
// // //           value={value.drivingLicenseNumber || ""}
// // //           onChange={(e) =>
// // //             onChange({
// // //               ...value,
// // //               drivingLicenseNumber: e.target.value.toUpperCase(),
// // //             })
// // //           }
// // //         />
// // //         <p className="mt-1 text-xs text-gray-500">
// // //           Enter as per your physical Driving License card.
// // //         </p>
// // //       </div>

// // //       {/* SECTION 1: VEHICLE PHOTOGRAPHS (3 VIEWS) */}
// // //       <div className="space-y-4 pt-2">
// // //         <div className="border-t border-gray-200 pt-4">
// // //           <div className="flex items-center justify-between">
// // //             <h3 className="text-base font-bold text-gray-900">
// // //               Vehicle Photographs (3 Angles Required) *
// // //             </h3>
// // //             <span className="text-xs bg-blue-100 text-blue-800 font-semibold px-2 py-0.5 rounded-full">
// // //               Real Camera / Upload
// // //             </span>
// // //           </div>
// // //           <p className="mt-0.5 text-xs text-gray-500">
// // //             Real photos verify physical roadworthiness, passenger safety & registration identity.
// // //           </p>
// // //         </div>

// // //         {/* 3 Upload Cards */}
// // //         <div className="space-y-4">
// // //           {PHOTO_CONFIGS.map((cfg) => {
// // //             const currentUrl = value[cfg.key] as string | undefined;
// // //             const isUploading = uploadingKey === cfg.key;

// // //             return (
// // //               <div
// // //                 key={cfg.key}
// // //                 className={`rounded-2xl border transition overflow-hidden shadow-xs ${
// // //                   currentUrl
// // //                     ? "border-green-300 bg-green-50/20"
// // //                     : "border-gray-200 bg-white"
// // //                 }`}
// // //               >
// // //                 {/* Hidden File Inputs */}
// // //                 <input
// // //                   ref={galleryInputRefs[cfg.key]}
// // //                   type="file"
// // //                   accept="image/jpeg,image/png,image/webp,image/jpg"
// // //                   className="hidden"
// // //                   onChange={(e) => {
// // //                     const file = e.target.files?.[0];
// // //                     if (file) handleFileUpload(cfg.key, file);
// // //                     e.target.value = "";
// // //                   }}
// // //                 />
// // //                 <input
// // //                   ref={nativeCameraInputRefs[cfg.key]}
// // //                   type="file"
// // //                   accept="image/*"
// // //                   capture="environment"
// // //                   className="hidden"
// // //                   onChange={(e) => {
// // //                     const file = e.target.files?.[0];
// // //                     if (file) handleFileUpload(cfg.key, file);
// // //                     e.target.value = "";
// // //                   }}
// // //                 />

// // //                 <div className="p-4">
// // //                   {/* Card Header */}
// // //                   <div className="flex items-start justify-between gap-2 pb-2.5">
// // //                     <div>
// // //                       <div className="flex items-center gap-2">
// // //                         <span className="text-xl">{cfg.icon}</span>
// // //                         <h4 className="font-bold text-gray-900 text-sm">{cfg.title}</h4>
// // //                       </div>
// // //                       <p className="mt-1 text-xs text-gray-500 leading-relaxed">
// // //                         {cfg.description}
// // //                       </p>
// // //                     </div>

// // //                     {currentUrl ? (
// // //                       <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">
// // //                         ✓ Ready
// // //                       </span>
// // //                     ) : (
// // //                       <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
// // //                         * Required
// // //                       </span>
// // //                     )}
// // //                   </div>

// // //                   {/* Uploading Progress */}
// // //                   {isUploading && (
// // //                     <div className="my-3 rounded-xl border border-blue-200 bg-blue-50 p-3 space-y-1.5">
// // //                       <div className="flex justify-between text-xs font-semibold text-blue-900">
// // //                         <span>Uploading photo...</span>
// // //                         <span>{uploadProgress}%</span>
// // //                       </div>
// // //                       <div className="h-2 w-full overflow-hidden rounded-full bg-blue-200">
// // //                         <div
// // //                           className="h-full bg-blue-600 transition-all duration-200"
// // //                           style={{ width: `${uploadProgress}%` }}
// // //                         />
// // //                       </div>
// // //                     </div>
// // //                   )}

// // //                   {/* Image Preview or Placeholder Guide */}
// // //                   {currentUrl ? (
// // //                     <div className="space-y-3 pt-1">
// // //                       <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-900 aspect-[16/10]">
// // //                         {/* eslint-disable-next-line @next/next/no-img-element */}
// // //                         <img
// // //                           src={currentUrl}
// // //                           alt={cfg.title}
// // //                           className="h-full w-full object-cover"
// // //                         />
// // //                         <div className="absolute bottom-2 left-2 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
// // //                           {cfg.angleTag}
// // //                         </div>
// // //                       </div>

// // //                       {/* Action buttons */}
// // //                       <div className="flex items-center gap-2">
// // //                         <button
// // //                           type="button"
// // //                           onClick={() => openCamera(cfg.key)}
// // //                           className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-semibold text-gray-700 shadow-2xs hover:bg-gray-50 active:scale-98 transition flex items-center justify-center gap-1.5"
// // //                         >
// // //                           <span>🔄</span>
// // //                           <span>Retake (Camera)</span>
// // //                         </button>
// // //                         <button
// // //                           type="button"
// // //                           onClick={() => galleryInputRefs[cfg.key].current?.click()}
// // //                           className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-semibold text-gray-700 shadow-2xs hover:bg-gray-50 active:scale-98 transition flex items-center justify-center gap-1.5"
// // //                         >
// // //                           <span>🖼️</span>
// // //                           <span>Replace</span>
// // //                         </button>
// // //                         <button
// // //                           type="button"
// // //                           onClick={() => removePhoto(cfg.key)}
// // //                           className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 hover:bg-red-100 transition"
// // //                           title="Remove Photo"
// // //                         >
// // //                           🗑️
// // //                         </button>
// // //                       </div>
// // //                     </div>
// // //                   ) : (
// // //                     <div className="space-y-3 pt-1">
// // //                       {/* Guide Placeholder Box */}
// // //                       <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50/80 p-5 text-center">
// // //                         <span className="text-3xl mb-1 opacity-70">{cfg.icon}</span>
// // //                         <p className="text-xs font-semibold text-gray-700">
// // //                           {cfg.placeholderHint}
// // //                         </p>
// // //                         <p className="text-[11px] text-gray-400 mt-0.5">
// // //                           Max size: 10 MB • JPG, PNG, WebP
// // //                         </p>
// // //                       </div>

// // //                       {/* Primary Actions: Open Camera & Upload from Gallery */}
// // //                       <div className="grid grid-cols-2 gap-2.5">
// // //                         <button
// // //                           type="button"
// // //                           onClick={() => openCamera(cfg.key)}
// // //                           className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 px-3 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-98 transition"
// // //                         >
// // //                           <span className="text-base">📸</span>
// // //                           <span>Open Camera</span>
// // //                         </button>

// // //                         <button
// // //                           type="button"
// // //                           onClick={() => galleryInputRefs[cfg.key].current?.click()}
// // //                           className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 px-3 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-50 active:scale-98 transition"
// // //                         >
// // //                           <span className="text-base">🖼️</span>
// // //                           <span>Upload Gallery</span>
// // //                         </button>
// // //                       </div>
// // //                     </div>
// // //                   )}
// // //                 </div>
// // //               </div>
// // //             );
// // //           })}
// // //         </div>
// // //       </div>

// // //       {/* SECTION 2: VEHICLE INSURANCE UPLOAD & POLICY DETAILS */}
// // //       <div className="space-y-4 pt-2">
// // //         <div className="border-t border-gray-200 pt-4">
// // //           <div className="flex items-center justify-between">
// // //             <h3 className="text-base font-bold text-gray-900">
// // //               Vehicle Insurance Document *
// // //             </h3>
// // //             <span className="text-xs bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded-full">
// // //               Mandatory
// // //             </span>
// // //           </div>
// // //           <p className="mt-0.5 text-xs text-gray-500">
// // //             Active commercial or third-party/comprehensive insurance document (PDF or Photo).
// // //           </p>
// // //         </div>

// // //         {/* Insurance Document Card */}
// // //         <div
// // //           className={`rounded-2xl border transition overflow-hidden shadow-xs ${
// // //             value.insuranceDocUrl
// // //               ? "border-green-300 bg-green-50/20"
// // //               : "border-gray-200 bg-white"
// // //           }`}
// // //         >
// // //           {/* Hidden File Inputs */}
// // //           <input
// // //             ref={galleryInputRefs.insuranceDocUrl}
// // //             type="file"
// // //             accept="image/jpeg,image/png,image/webp,image/jpg,.pdf,application/pdf"
// // //             className="hidden"
// // //             onChange={(e) => {
// // //               const file = e.target.files?.[0];
// // //               if (file) handleFileUpload("insuranceDocUrl", file);
// // //               e.target.value = "";
// // //             }}
// // //           />
// // //           <input
// // //             ref={nativeCameraInputRefs.insuranceDocUrl}
// // //             type="file"
// // //             accept="image/*"
// // //             capture="environment"
// // //             className="hidden"
// // //             onChange={(e) => {
// // //               const file = e.target.files?.[0];
// // //               if (file) handleFileUpload("insuranceDocUrl", file);
// // //               e.target.value = "";
// // //             }}
// // //           />

// // //           <div className="p-4">
// // //             <div className="flex items-start justify-between gap-2 pb-2.5">
// // //               <div>
// // //                 <div className="flex items-center gap-2">
// // //                   <span className="text-xl">📄</span>
// // //                   <h4 className="font-bold text-gray-900 text-sm">
// // //                     Insurance Certificate / Policy Copy
// // //                   </h4>
// // //                 </div>
// // //                 <p className="mt-1 text-xs text-gray-500">
// // //                   Upload a clear digital PDF or snap a photograph of the physical policy certificate.
// // //                 </p>
// // //               </div>

// // //               {value.insuranceDocUrl ? (
// // //                 <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">
// // //                   ✓ Uploaded
// // //                 </span>
// // //               ) : (
// // //                 <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
// // //                   * Required
// // //                 </span>
// // //               )}
// // //             </div>

// // //             {/* Insurance Upload Progress */}
// // //             {uploadingKey === "insuranceDocUrl" && (
// // //               <div className="my-3 rounded-xl border border-blue-200 bg-blue-50 p-3 space-y-1.5">
// // //                 <div className="flex justify-between text-xs font-semibold text-blue-900">
// // //                   <span>Uploading insurance document...</span>
// // //                   <span>{uploadProgress}%</span>
// // //                 </div>
// // //                 <div className="h-2 w-full overflow-hidden rounded-full bg-blue-200">
// // //                   <div
// // //                     className="h-full bg-blue-600 transition-all duration-200"
// // //                     style={{ width: `${uploadProgress}%` }}
// // //                   />
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {/* Preview or Upload Controls */}
// // //             {value.insuranceDocUrl ? (
// // //               <div className="space-y-3 pt-1">
// // //                 <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-white p-3.5 shadow-2xs">
// // //                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl shrink-0">
// // //                     {value.insuranceDocName?.toLowerCase().endsWith(".pdf") ? "📑" : "🖼️"}
// // //                   </div>
// // //                   <div className="min-w-0 flex-1">
// // //                     <p className="truncate text-sm font-bold text-gray-900">
// // //                       {value.insuranceDocName || "Vehicle_Insurance_Document"}
// // //                     </p>
// // //                     <p className="text-xs text-green-700 font-medium">
// // //                       ✓ Document safely stored in Firebase
// // //                     </p>
// // //                   </div>
// // //                 </div>

// // //                 <div className="flex items-center gap-2">
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => openCamera("insuranceDocUrl")}
// // //                     className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-semibold text-gray-700 shadow-2xs hover:bg-gray-50 active:scale-98 transition flex items-center justify-center gap-1.5"
// // //                   >
// // //                     <span>📸</span>
// // //                     <span>Retake (Camera)</span>
// // //                   </button>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => galleryInputRefs.insuranceDocUrl.current?.click()}
// // //                     className="flex-1 rounded-xl border border-gray-300 bg-white py-2.5 text-xs font-semibold text-gray-700 shadow-2xs hover:bg-gray-50 active:scale-98 transition flex items-center justify-center gap-1.5"
// // //                   >
// // //                     <span>📁</span>
// // //                     <span>Replace File</span>
// // //                   </button>
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => removePhoto("insuranceDocUrl")}
// // //                     className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 hover:bg-red-100 transition"
// // //                     title="Remove Document"
// // //                   >
// // //                     🗑️
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             ) : (
// // //               <div className="space-y-3 pt-1">
// // //                 <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50/80 p-5 text-center">
// // //                   <span className="text-3xl mb-1 opacity-70">📑</span>
// // //                   <p className="text-xs font-semibold text-gray-700">
// // //                     Upload PDF policy certificate or capture document photo
// // //                   </p>
// // //                   <p className="text-[11px] text-gray-400 mt-0.5">
// // //                     Formats: PDF, JPG, PNG, WebP • Max size: 10 MB
// // //                   </p>
// // //                 </div>

// // //                 <div className="grid grid-cols-2 gap-2.5">
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => openCamera("insuranceDocUrl")}
// // //                     className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 px-3 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-98 transition"
// // //                   >
// // //                     <span className="text-base">📸</span>
// // //                     <span>Capture Doc</span>
// // //                   </button>

// // //                   <button
// // //                     type="button"
// // //                     onClick={() => galleryInputRefs.insuranceDocUrl.current?.click()}
// // //                     className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 px-3 text-xs font-bold text-gray-700 shadow-xs hover:bg-gray-50 active:scale-98 transition"
// // //                   >
// // //                     <span className="text-base">📁</span>
// // //                     <span>Upload File</span>
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>

// // //         {/* Insurance Form Fields */}
// // //         <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-4 space-y-3">
// // //           <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600">
// // //             Policy Particulars
// // //           </h4>

// // //           <div className="grid grid-cols-2 gap-2.5">
// // //             <div>
// // //               <label className="block text-xs font-semibold text-gray-700 mb-1">
// // //                 Policy Number *
// // //               </label>
// // //               <input
// // //                 className="w-full rounded-xl border border-gray-300 bg-white p-2.5 text-xs uppercase font-mono text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //                 placeholder="e.g. 1004/293819/00"
// // //                 value={value.insurancePolicyNumber || ""}
// // //                 onChange={(e) =>
// // //                   onChange({ ...value, insurancePolicyNumber: e.target.value.toUpperCase() })
// // //                 }
// // //               />
// // //             </div>
// // //             <div>
// // //               <label className="block text-xs font-semibold text-gray-700 mb-1">
// // //                 Insurance Provider
// // //               </label>
// // //               <input
// // //                 className="w-full rounded-xl border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //                 placeholder="e.g. ICICI Lombard / Digit"
// // //                 value={value.insuranceProvider || ""}
// // //                 onChange={(e) => onChange({ ...value, insuranceProvider: e.target.value })}
// // //               />
// // //             </div>
// // //           </div>

// // //           <div>
// // //             <label className="block text-xs font-semibold text-gray-700 mb-1">
// // //               Insurance Expiry Date
// // //             </label>
// // //             <input
// // //               type="date"
// // //               className="w-full rounded-xl border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
// // //               value={value.insuranceExpiryDate || ""}
// // //               onChange={(e) => onChange({ ...value, insuranceExpiryDate: e.target.value })}
// // //             />
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Navigation Buttons */}
// // //       <div className="flex gap-3 pt-3">
// // //         <button
// // //           type="button"
// // //           onClick={onBack}
// // //           className="flex-1 rounded-xl border border-gray-300 py-3.5 font-medium text-gray-700 hover:bg-gray-50 active:scale-98 transition"
// // //         >
// // //           Back
// // //         </button>
// // //         <button
// // //           type="button"
// // //           onClick={handleContinue}
// // //           className="flex-1 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-sm hover:bg-blue-700 active:scale-98 transition"
// // //         >
// // //           Continue →
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default VehicleDetailsStep;
















// // // "use client";
// // // import { SERVICE_LABEL, VEHICLE_LABEL, servicesForVehicle, type VehicleClass } from "@/lib/service-vehicle-map";
// // // import type { StepProps, TruckType } from "@/types/captain-registration";

// // // const CLASSES: VehicleClass[] = ["BIKE", "AUTO", "CAR", "TRUCK"];
// // // const TRUCKS: Array<{ v: TruckType; label: string }> = [{ v: "3W", label: "3 Wheeler" }, { v: "4W", label: "4 Wheeler" }, { v: "CONTAINER", label: "Container" }];
// // // const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm";

// // // export default function VehicleDetailsStep({ draft, onChange }: StepProps) {
// // //   const v = draft.vehicle;
// // //   const setV = (patch: Partial<typeof v>) => onChange({ vehicle: { ...v, ...patch } });
// // //   return (
// // //     <div className="space-y-4">
// // //       <h2 className="text-lg font-semibold">Your vehicle</h2>
// // //       <div className="grid grid-cols-4 gap-2">
// // //         {CLASSES.map((c) => (
// // //           <button key={c} type="button" onClick={() => onChange({ vehicleClass: c })}
// // //             className={`rounded-xl border p-3 text-sm font-medium ${draft.vehicleClass === c ? "border-black ring-2 ring-black" : "border-gray-300"}`}>
// // //             {VEHICLE_LABEL[c]}
// // //           </button>
// // //         ))}
// // //       </div>

// // //       {draft.vehicleClass && (
// // //         <div className="rounded-xl bg-gray-50 p-3 text-sm">
// // //           <div className="mb-1 font-medium">Services this vehicle unlocks (locked)</div>
// // //           <ul className="list-disc pl-5 text-gray-600">
// // //             {servicesForVehicle(draft.vehicleClass).map((s) => <li key={s}>{SERVICE_LABEL[s]}</li>)}
// // //           </ul>
// // //         </div>
// // //       )}

// // //       {draft.vehicleClass === "TRUCK" && (
// // //         <div className="flex gap-2">
// // //           {TRUCKS.map((t) => (
// // //             <button key={t.v} type="button" onClick={() => setV({ truckType: t.v })}
// // //               className={`flex-1 rounded-lg border p-2 text-sm ${v.truckType === t.v ? "border-black ring-2 ring-black" : "border-gray-300"}`}>{t.label}</button>
// // //           ))}
// // //         </div>
// // //       )}

// // //       {draft.vehicleClass && (
// // //         <div className="space-y-2">
// // //           <input className={input} placeholder="Registration number (e.g. AP39 AB 1234)" value={v.registrationNumber} onChange={(e) => setV({ registrationNumber: e.target.value.toUpperCase() })} />
// // //           <input className={input} placeholder="Make (e.g. Honda)" value={v.make} onChange={(e) => setV({ make: e.target.value })} />
// // //           <input className={input} placeholder="Model" value={v.model} onChange={(e) => setV({ model: e.target.value })} />
// // //           <input className={input} placeholder="Year" inputMode="numeric" value={v.year} onChange={(e) => setV({ year: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }




// // "use client";

// // import {
// //   RIDE_CLASSES,
// //   SERVICE_LABEL,
// //   VEHICLE_LABEL,
// //   servicesForVehicle,
// // } from "@/lib/service-vehicle-map";

// // import type { StepProps } from "@/types/captain-registration";

// // const input =
// //   "w-full rounded-xl border border-[#F0E5DC] bg-[#FFFCF9] px-4 py-3.5 text-sm font-semibold text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

// // const label =
// //   "mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#625A53]";

// // const VEHICLE_ICONS = ["🏍️", "🛵", "🛺", "🛺", "🚕", "🚗", "🚖", "🚘"];

// // export default function VehicleDetailsStep({ draft, onChange }: StepProps) {
// //   const v = draft.vehicle;

// //   const setV = (patch: Partial<typeof v>) =>
// //     onChange({ vehicle: { ...v, ...patch } });

// //   return (
// //     <div className="w-full space-y-6">

// //       {/* Header */}
// //       <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/40 sm:p-7 lg:p-8">
// //         <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
// //         <div className="pointer-events-none absolute -bottom-20 right-1/4 h-40 w-40 rounded-full bg-white/10" />

// //         <div className="relative flex items-center gap-4">
// //           <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-4xl sm:h-20 sm:w-20">
// //             🚗
// //           </div>

// //           <div>
// //             <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/75">
// //               STEP 4 · VEHICLE REGISTRATION
// //             </p>

// //             <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
// //               Your Vehicle
// //             </h2>

// //             <p className="mt-1 text-xs leading-5 text-white/85 sm:text-sm">
// //               Choose your vehicle and enter its details.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Vehicle Selection */}
// //       <section className="rounded-3xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6 lg:p-7">

// //         <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
// //           <div>
// //             <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#D96510]">
// //               VEHICLE CATEGORY
// //             </p>

// //             <h3 className="mt-1 text-lg font-black text-[#242424] sm:text-xl">
// //               Select Vehicle Type
// //             </h3>

// //             <p className="mt-1 text-xs text-[#888078] sm:text-sm">
// //               Choose the vehicle you want to operate.
// //             </p>
// //           </div>

// //           <span className="rounded-full bg-[#FFF2E8] px-3 py-2 text-xs font-bold text-[#D96510]">
// //             {RIDE_CLASSES.length} Options
// //           </span>
// //         </div>

// //         {/* Responsive Vehicle Grid */}
// //         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
// //           {RIDE_CLASSES.map((c, index) => {
// //             const selected = draft.vehicleClass === c;

// //             return (
// //               <button
// //                 key={c}
// //                 type="button"
// //                 onClick={() => onChange({ vehicleClass: c })}
// //                 aria-pressed={selected}
// //                 className={`group relative flex min-h-[105px] items-center gap-4 overflow-hidden rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] sm:min-h-[120px] sm:p-5 ${
// //                   selected
// //                     ? "border-[#F47B20] bg-[#FFF3E9] shadow-[0_5px_18px_rgba(244,123,32,0.12)]"
// //                     : "border-[#F0E5DC] bg-[#FFFCF9] hover:border-[#F4B27F] hover:bg-white hover:shadow-md"
// //                 }`}
// //               >
// //                 {/* Vehicle Icon */}
// //                 <div
// //                   className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl transition-all duration-200 sm:h-16 sm:w-16 ${
// //                     selected
// //                       ? "bg-[#F47B20] shadow-md shadow-orange-200"
// //                       : "border border-[#F0E5DC] bg-white group-hover:bg-[#FFF2E8]"
// //                   }`}
// //                 >
// //                   {VEHICLE_ICONS[index % VEHICLE_ICONS.length]}
// //                 </div>

// //                 {/* Vehicle Name */}
// //                 <div className="min-w-0 flex-1">
// //                   <h4
// //                     className={`text-sm font-black sm:text-base ${
// //                       selected ? "text-[#C9560A]" : "text-[#242424]"
// //                     }`}
// //                   >
// //                     {VEHICLE_LABEL[c]}
// //                   </h4>

// //                   <p className="mt-1 text-[10px] font-medium text-[#99918A] sm:text-xs">
// //                     {selected ? "Selected vehicle" : "Tap to select"}
// //                   </p>
// //                 </div>

// //                 {/* Selection Indicator */}
// //                 <div
// //                   className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
// //                     selected
// //                       ? "border-[#F47B20] bg-[#F47B20] text-white"
// //                       : "border-[#D9CEC5] bg-white"
// //                   }`}
// //                 >
// //                   {selected && (
// //                     <span className="text-xs font-black">✓</span>
// //                   )}
// //                 </div>
// //               </button>
// //             );
// //           })}
// //         </div>

// //         {!draft.vehicleClass && (
// //           <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#F6C29F] bg-[#FFF7F0] p-3">
// //             <span className="text-lg">💡</span>
// //             <p className="text-xs font-medium leading-5 text-[#8A4B24]">
// //               Select one vehicle type to continue with your registration.
// //             </p>
// //           </div>
// //         )}
// //       </section>

// //       {/* Supported Services */}
// //       {draft.vehicleClass && (
// //         <section className="rounded-3xl border border-[#F6C29F] bg-[#FFF7F0] p-4 sm:p-6">

// //           <div className="mb-4 flex items-center gap-3">
// //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
// //               ✨
// //             </div>

// //             <div>
// //               <h3 className="text-base font-black text-[#242424]">
// //                 Available Services
// //               </h3>
// //               <p className="mt-1 text-xs text-[#888078]">
// //                 Services supported by your selected vehicle
// //               </p>
// //             </div>
// //           </div>

// //           <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
// //             {servicesForVehicle(draft.vehicleClass).map((s) => (
// //               <div
// //                 key={s}
// //                 className="flex items-center gap-3 rounded-xl border border-[#F0E5DC] bg-white p-3"
// //               >
// //                 <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0E3] text-xs font-black text-[#D96510]">
// //                   ✓
// //                 </span>

// //                 <span className="text-xs font-bold text-[#55504B]">
// //                   {SERVICE_LABEL[s]}
// //                 </span>
// //               </div>
// //             ))}
// //           </div>
// //         </section>
// //       )}

// //       {/* Vehicle Information */}
// //       {draft.vehicleClass && (
// //         <section className="rounded-3xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6 lg:p-7">

// //           <div className="mb-5 flex items-center gap-3 border-b border-[#F0E5DC] pb-4">
// //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
// //               📋
// //             </div>

// //             <div>
// //               <h3 className="text-base font-black text-[#242424] sm:text-lg">
// //                 Vehicle Information
// //               </h3>
// //               <p className="mt-1 text-xs text-[#888078]">
// //                 Enter your registered vehicle details.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="space-y-5">

// //             {/* Registration Number */}
// //             <div>
// //               <label className={label}>
// //                 Registration Number
// //               </label>

// //               <input
// //                 className={input}
// //                 placeholder="e.g. AP 07 AB 1234"
// //                 value={v.registrationNumber}
// //                 onChange={(e) =>
// //                   setV({
// //                     registrationNumber: e.target.value.toUpperCase(),
// //                   })
// //                 }
// //               />
// //             </div>

// //             {/* Make and Model */}
// //             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// //               <div>
// //                 <label className={label}>Vehicle Make</label>

// //                 <input
// //                   className={input}
// //                   placeholder="e.g. Honda"
// //                   value={v.make}
// //                   onChange={(e) => setV({ make: e.target.value })}
// //                 />
// //               </div>

// //               <div>
// //                 <label className={label}>Vehicle Model</label>

// //                 <input
// //                   className={input}
// //                   placeholder="e.g. Activa"
// //                   value={v.model}
// //                   onChange={(e) => setV({ model: e.target.value })}
// //                 />
// //               </div>
// //             </div>

// //             {/* Manufacturing Year */}
// //             <div className="sm:max-w-sm">
// //               <label className={label}>
// //                 Manufacturing Year
// //               </label>

// //               <input
// //                 className={input}
// //                 placeholder="YYYY"
// //                 inputMode="numeric"
// //                 maxLength={4}
// //                 value={v.year}
// //                 onChange={(e) =>
// //                   setV({
// //                     year: e.target.value.replace(/\D/g, "").slice(0, 4),
// //                   })
// //                 }
// //               />
// //             </div>

// //           </div>
// //         </section>
// //       )}

// //     </div>
// //   );
// // }





















// "use client";

// import {
//   RIDE_CLASSES,
//   SERVICE_LABEL,
//   VEHICLE_LABEL,
//   servicesForVehicle,
// } from "@/lib/service-vehicle-map";

// import type { StepProps } from "@/types/captain-registration";

// const input =
//   "w-full rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3 text-sm font-medium text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#99918B] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-orange-100";

// const label =
//   "mb-2 block text-xs font-bold text-[#101D32]";

// const VEHICLE_ICONS = ["🏍️", "🛵", "🛺", "🛺", "🚕", "🚗", "🚖", "🚘"];

// export default function VehicleDetailsStep({ draft, onChange }: StepProps) {
//   const v = draft.vehicle;

//   const setV = (patch: Partial<typeof v>) =>
//     onChange({ vehicle: { ...v, ...patch } });

//   return (
//     <div className="w-full space-y-5">

//       {/* Vehicle category */}
//       <section>
//         <div className="mb-3">
//           <h3 className="text-sm font-bold text-[#101D32]">
//             Select Vehicle Type
//           </h3>
//           <p className="mt-1 text-xs text-[#788496]">
//             Choose the vehicle you want to operate.
//           </p>
//         </div>

//         <div className="grid grid-cols-2 gap-3">
//           {RIDE_CLASSES.map((c, index) => {
//             const selected = draft.vehicleClass === c;

//             return (
//               <button
//                 key={c}
//                 type="button"
//                 onClick={() => {
//                   const choices = servicesForVehicle(c);
//                   onChange({
//                     vehicleClass: c,
//                     selectedServices: choices.length === 1 ? choices : [],
//                   });
//                 }}
//                 aria-pressed={selected}
//                 className={`flex min-h-[76px] items-center gap-2 rounded-xl border p-3 text-left transition ${
//                   selected
//                     ? "border-[#F47B20] bg-[#FFF3E8] shadow-sm"
//                     : "border-[#F0E5DC] bg-white hover:border-[#F4B27F]"
//                 }`}
//               >
//                 <span
//                   className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${
//                     selected ? "bg-white" : "bg-[#FFFAF6]"
//                   }`}
//                 >
//                   {VEHICLE_ICONS[index % VEHICLE_ICONS.length]}
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span
//                     className={`block text-xs font-extrabold leading-5 ${
//                       selected ? "text-[#D96510]" : "text-[#101D32]"
//                     }`}
//                   >
//                     {VEHICLE_LABEL[c]}
//                   </span>
//                   <span className="mt-0.5 block text-[10px] text-[#929BA8]">
//                     {selected ? "Selected" : "Select vehicle"}
//                   </span>
//                 </span>

//                 <span
//                   className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
//                     selected
//                       ? "border-[#F47B20] bg-[#F47B20] text-white"
//                       : "border-[#E5DDD6] text-transparent"
//                   }`}
//                 >
//                   ✓
//                 </span>
//               </button>
//             );
//           })}
//         </div>

//         {!draft.vehicleClass && (
//           <p className="mt-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#788496]">
//             💡 Select a vehicle type to see its available services and enter
//             its details.
//           </p>
//         )}
//       </section>

//       {draft.vehicleClass &&
//         (() => {
//           const vehicleClass = draft.vehicleClass;
//           const availableServices = servicesForVehicle(vehicleClass);

//           return (
//             <>
//               {/* Available services */}
//               <section className="border-t border-[#F0E5DC] pt-5">
//                 <div className="mb-3">
//                   <h3 className="text-sm font-bold text-[#101D32]">
//                     Available Services
//                   </h3>
//                   <p className="mt-1 text-xs text-[#788496]">
//                     Services supported by your selected vehicle.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
//                   {availableServices.map((s) => {
//                     const on = (draft.selectedServices ?? []).includes(s);
//                     const only = availableServices.length === 1;

//                     return (
//                       <button
//                         key={s}
//                         type="button"
//                         disabled={only}
//                         onClick={() => {
//                           const current = draft.selectedServices ?? [];
//                           onChange({
//                             selectedServices: on
//                               ? current.filter((item) => item !== s)
//                               : [...current, s],
//                           });
//                         }}
//                         className={`flex min-h-[52px] items-center gap-3 rounded-xl border p-3 text-left transition ${
//                           on
//                             ? "border-[#F47B20] bg-[#FFF3E8]"
//                             : "border-[#F0E5DC] bg-white hover:border-[#F4B27F]"
//                         } ${only ? "cursor-default" : "cursor-pointer"}`}
//                       >
//                         <span
//                           className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
//                             on
//                               ? "bg-[#F47B20] text-white"
//                               : "border border-[#F0E5DC] bg-[#FFFAF6] text-transparent"
//                           }`}
//                         >
//                           ✓
//                         </span>

//                         <span
//                           className={`text-xs font-bold ${
//                             on ? "text-[#D96510]" : "text-[#101D32]"
//                           }`}
//                         >
//                           {SERVICE_LABEL[s]}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </section>

//               {/* Vehicle information */}
//               <section className="border-t border-[#F0E5DC] pt-5">
//                 <div className="mb-4">
//                   <h3 className="text-sm font-bold text-[#101D32]">
//                     Vehicle Information
//                   </h3>
//                   <p className="mt-1 text-xs text-[#788496]">
//                     Enter your registered vehicle information.
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//                   {/* Registration number */}
//                   <div className="sm:col-span-2">
//                     <label className={label}>
//                       Registration Number
//                     </label>
//                     <input
//                       className={input}
//                       placeholder="e.g. AP 07 AB 1234"
//                       value={v.registrationNumber}
//                       onChange={(e) =>
//                         setV({
//                           registrationNumber: e.target.value.toUpperCase(),
//                         })
//                       }
//                     />
//                   </div>

//                   {/* Make */}
//                   <div>
//                     <label className={label}>Vehicle Make</label>
//                     <input
//                       className={input}
//                       placeholder="e.g. Honda"
//                       value={v.make}
//                       onChange={(e) => setV({ make: e.target.value })}
//                     />
//                   </div>

//                   {/* Model */}
//                   <div>
//                     <label className={label}>Vehicle Model</label>
//                     <input
//                       className={input}
//                       placeholder="e.g. Activa"
//                       value={v.model}
//                       onChange={(e) => setV({ model: e.target.value })}
//                     />
//                   </div>

//                   {/* Manufacturing year */}
//                   <div className="sm:col-span-2">
//                     <label className={label}>Manufacturing Year</label>
//                     <input
//                       className={`${input} sm:max-w-[220px]`}
//                       placeholder="YYYY"
//                       inputMode="numeric"
//                       maxLength={4}
//                       value={v.year}
//                       onChange={(e) =>
//                         setV({
//                           year: e.target.value.replace(/\D/g, "").slice(0, 4),
//                         })
//                       }
//                     />
//                   </div>
//                 </div>
//               </section>
//             </>
//           );
//         })()}
//     </div>
//   );
// }




























"use client";

import {
  RIDE_CLASSES,
  SERVICE_LABEL,
  VEHICLE_LABEL,
  servicesForVehicle,
} from "@/lib/service-vehicle-map";

import type { StepProps } from "@/types/captain-registration";
import { useLanguage } from "@/i18n/LanguageContext";

const input =
  "w-full rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3 text-sm font-medium text-[#242424] outline-none transition placeholder:font-normal placeholder:text-[#99918B] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-orange-100";

const label =
  "mb-2 block text-xs font-bold text-[#101D32]";

const VEHICLE_ICONS = ["🏍️", "🛵", "🛺", "🛺", "🚕", "🚗", "🚖", "🚘"];

export default function VehicleDetailsStep({ draft, onChange }: StepProps) {
  const { t } = useLanguage();
  const v = draft.vehicle;

  const setV = (patch: Partial<typeof v>) =>
    onChange({ vehicle: { ...v, ...patch } });

  return (
    <div className="w-full space-y-5">
      {/* Vehicle category */}
      <section>
        <div className="mb-3">
          <h3 className="text-sm font-bold text-[#101D32]">
            {t("vehicleStepSelectType")}
          </h3>
          <p className="mt-1 text-xs text-[#788496]">
            {t("vehicleStepSelectDescription")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {RIDE_CLASSES.map((c, index) => {
            const selected = draft.vehicleClass === c;

            return (
              <button
                key={c}
                type="button"
                onClick={() => {
                  const choices = servicesForVehicle(c);
                  onChange({
                    vehicleClass: c,
                    selectedServices: choices.length === 1 ? choices : [],
                  });
                }}
                aria-pressed={selected}
                className={`flex min-h-[76px] items-center gap-2 rounded-xl border p-3 text-left transition ${
                  selected
                    ? "border-[#F47B20] bg-[#FFF3E8] shadow-sm"
                    : "border-[#F0E5DC] bg-white hover:border-[#F4B27F]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${
                    selected ? "bg-white" : "bg-[#FFFAF6]"
                  }`}
                >
                  {VEHICLE_ICONS[index % VEHICLE_ICONS.length]}
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-xs font-extrabold leading-5 ${
                      selected ? "text-[#D96510]" : "text-[#101D32]"
                    }`}
                  >
                    {VEHICLE_LABEL[c]}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-[#929BA8]">
                    {selected
                      ? t("vehicleStepSelected")
                      : t("vehicleStepSelectVehicle")}
                  </span>
                </span>

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                    selected
                      ? "border-[#F47B20] bg-[#F47B20] text-white"
                      : "border-[#E5DDD6] text-transparent"
                  }`}
                >
                  ✓
                </span>
              </button>
            );
          })}
        </div>

        {!draft.vehicleClass && (
          <p className="mt-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3 text-xs leading-5 text-[#788496]">
            💡 {t("vehicleStepChooseHint")}
          </p>
        )}
      </section>

      {draft.vehicleClass &&
        (() => {
          const vehicleClass = draft.vehicleClass;
          const availableServices = servicesForVehicle(vehicleClass);

          return (
            <>
              {/* Available services */}
              <section className="border-t border-[#F0E5DC] pt-5">
                <div className="mb-3">
                  <h3 className="text-sm font-bold text-[#101D32]">
                    {t("vehicleStepAvailableServices")}
                  </h3>
                  <p className="mt-1 text-xs text-[#788496]">
                    {t("vehicleStepAvailableServicesDescription")}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {availableServices.map((s) => {
                    const on = (draft.selectedServices ?? []).includes(s);
                    const only = availableServices.length === 1;

                    return (
                      <button
                        key={s}
                        type="button"
                        disabled={only}
                        onClick={() => {
                          const current = draft.selectedServices ?? [];
                          onChange({
                            selectedServices: on
                              ? current.filter((item) => item !== s)
                              : [...current, s],
                          });
                        }}
                        className={`flex min-h-[52px] items-center gap-3 rounded-xl border p-3 text-left transition ${
                          on
                            ? "border-[#F47B20] bg-[#FFF3E8]"
                            : "border-[#F0E5DC] bg-white hover:border-[#F4B27F]"
                        } ${only ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            on
                              ? "bg-[#F47B20] text-white"
                              : "border border-[#F0E5DC] bg-[#FFFAF6] text-transparent"
                          }`}
                        >
                          ✓
                        </span>

                        <span
                          className={`text-xs font-bold ${
                            on ? "text-[#D96510]" : "text-[#101D32]"
                          }`}
                        >
                          {SERVICE_LABEL[s]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Vehicle information */}
              <section className="border-t border-[#F0E5DC] pt-5">
                <div className="mb-4">
                  <h3 className="text-sm font-bold text-[#101D32]">
                    {t("vehicleStepInformation")}
                  </h3>
                  <p className="mt-1 text-xs text-[#788496]">
                    {t("vehicleStepInformationDescription")}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Registration number */}
                  <div className="sm:col-span-2">
                    <label className={label}>
                      {t("vehicleStepRegistrationNumber")}
                    </label>
                    <input
                      className={input}
                      placeholder={t("vehicleStepRegistrationPlaceholder")}
                      value={v.registrationNumber}
                      onChange={(e) =>
                        setV({
                          registrationNumber: e.target.value.toUpperCase(),
                        })
                      }
                    />
                  </div>

                  {/* Make */}
                  <div>
                    <label className={label}>
                      {t("vehicleStepMake")}
                    </label>
                    <input
                      className={input}
                      placeholder={t("vehicleStepMakePlaceholder")}
                      value={v.make}
                      onChange={(e) => setV({ make: e.target.value })}
                    />
                  </div>

                  {/* Model */}
                  <div>
                    <label className={label}>
                      {t("vehicleStepModel")}
                    </label>
                    <input
                      className={input}
                      placeholder={t("vehicleStepModelPlaceholder")}
                      value={v.model}
                      onChange={(e) => setV({ model: e.target.value })}
                    />
                  </div>

                  {/* Manufacturing year */}
                  <div className="sm:col-span-2">
                    <label className={label}>
                      {t("vehicleStepManufacturingYear")}
                    </label>
                    <input
                      className={`${input} sm:max-w-[220px]`}
                      placeholder="YYYY"
                      inputMode="numeric"
                      maxLength={4}
                      value={v.year}
                      onChange={(e) =>
                        setV({
                          year: e.target.value.replace(/\D/g, "").slice(0, 4),
                        })
                      }
                    />
                  </div>
                </div>
              </section>
            </>
          );
        })()}
    </div>
  );
}
