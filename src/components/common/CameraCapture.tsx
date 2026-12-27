// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useLanguage } from "@/i18n/LanguageContext";
// type CameraCaptureProps = {
//   onCapture: (file: File) => void;
//   onClose: () => void;
// };

// export default function CameraCapture({
//   onCapture,
//   onClose,
// }: CameraCaptureProps) {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const streamRef = useRef<MediaStream | null>(null);

//   const [error, setError] = useState("");
//   const [starting, setStarting] = useState(true);

//   useEffect(() => {
//     let cancelled = false;

//     async function startCamera() {
//       try {
//         if (!navigator.mediaDevices?.getUserMedia) {
//           throw new Error(
//             "Camera access is unavailable. Use HTTPS or localhost, or upload a photo instead."
//           );
//         }

//         const stream = await navigator.mediaDevices.getUserMedia({
//           audio: false,
//           video: {
//             facingMode: { ideal: "user" },
//             width: { ideal: 1280 },
//             height: { ideal: 1280 },
//           },
//         });

//         if (cancelled) {
//           stream.getTracks().forEach((track) => track.stop());
//           return;
//         }

//         streamRef.current = stream;

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//           await videoRef.current.play();
//         }

//         if (!cancelled) setStarting(false);
//       } catch (err) {
//         if (cancelled) return;

//         const message =
//           err instanceof Error ? err.message : "Unable to open the camera.";

//         setError(
//           message.includes("Permission")
//             ? "Camera permission was denied. Allow camera access in your browser settings and try again."
//             : message
//         );

//         setStarting(false);
//       }
//     }

//     void startCamera();

//     return () => {
//       cancelled = true;
//       streamRef.current?.getTracks().forEach((track) => track.stop());
//       streamRef.current = null;
//     };
//   }, []);

//   function takePhoto() {
//     const video = videoRef.current;

//     if (!video || !video.videoWidth || !video.videoHeight) {
//       setError("The camera is not ready yet. Please wait and try again.");
//       return;
//     }

//     const canvas = document.createElement("canvas");
//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     const context = canvas.getContext("2d");

//     if (!context) {
//       setError("Unable to capture the photo. Please try again.");
//       return;
//     }

//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     canvas.toBlob(
//       (blob) => {
//         if (!blob) {
//           setError("Unable to create the photo. Please try again.");
//           return;
//         }

//         const file = new File([blob], `captain-selfie-${Date.now()}.jpg`, {
//           type: "image/jpeg",
//         });

//         streamRef.current?.getTracks().forEach((track) => track.stop());
//         streamRef.current = null;

//         onCapture(file);
//       },
//       "image/jpeg",
//       0.9
//     );
//   }

//   function closeCamera() {
//     streamRef.current?.getTracks().forEach((track) => track.stop());
//     streamRef.current = null;
//     onClose();
//   }

//   return (
//     <div
//       className="
//         fixed inset-0 z-[100]
//         flex items-center justify-center
//         bg-[#07152D]/75
//         p-3 sm:p-5
//         backdrop-blur-md
//       "
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="camera-title"
//     >
//       <div
//         className="
//           flex max-h-[94vh] w-full max-w-xl
//           flex-col overflow-hidden
//           rounded-3xl border border-[#F0E5DC]
//           bg-white
//           shadow-[0_25px_80px_rgba(0,0,0,0.25)]
//         "
//       >
//         {/* Header */}
//         <div className="
//           relative flex items-center justify-between
//           overflow-hidden
//           bg-[#142B49]
//           px-5 py-4 sm:px-6 sm:py-5
//         ">
//           <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-white/5" />
//           <div className="absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#F47B20]/10" />

//           <div className="relative flex min-w-0 items-center gap-3">
//             <div className="
//               flex h-12 w-12 shrink-0 items-center justify-center
//               rounded-2xl bg-[#F47B20]
//               text-white shadow-lg shadow-black/10
//             ">
//               <svg
//                 width="25"
//                 height="25"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z" />
//                 <circle cx="12" cy="13" r="3.5" />
//               </svg>
//             </div>

//             <div className="min-w-0">
//               <h2
//                 id="camera-title"
//                 className="text-lg font-extrabold tracking-tight text-white sm:text-xl"
//               >
//                 Take Captain Photo
//               </h2>
//               <p className="mt-1 text-xs font-medium text-white/65 sm:text-sm">
//                 Capture a clear profile photograph
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={closeCamera}
//             className="
//               relative flex h-9 w-9 shrink-0 items-center justify-center
//               rounded-xl border border-white/15
//               bg-white/10 text-white
//               transition hover:bg-white/20
//               active:scale-95
//             "
//             aria-label="Close camera"
//           >
//             <svg
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               aria-hidden="true"
//             >
//               <path d="m18 6-12 12M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         {/* Camera Content */}
//         <div className="overflow-y-auto p-4 sm:p-6">
//           {/* Instructions */}
//           <div className="
//             mb-4 flex items-center gap-3
//             rounded-xl border border-orange-100
//             bg-[#FFFAF6] p-3.5
//           ">
//             <div className="
//               flex h-9 w-9 shrink-0 items-center justify-center
//               rounded-lg bg-orange-100 text-[#D96510]
//             ">
//               <svg
//                 width="19"
//                 height="19"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.8"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M12 11v5M12 8h.01" />
//               </svg>
//             </div>

//             <div>
//               <p className="text-sm font-bold text-[#142B49]">
//                 Position yourself in the frame
//               </p>
//               <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
//                 Keep your face visible and look directly at the camera.
//               </p>
//             </div>
//           </div>

//           {/* Camera Preview */}
//           <div className="
//             relative overflow-hidden
//             rounded-2xl border border-[#243B55]
//             bg-[#07152D]
//             shadow-inner
//           ">
//             <video
//               ref={videoRef}
//               autoPlay
//               muted
//               playsInline
//               className="
//                 aspect-[3/4] max-h-[55vh]
//                 w-full object-cover
//               "
//             />

//             {/* Preview Frame */}
//             {!starting && !error && (
//               <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
//                 <div className="
//                   h-[68%] w-[68%]
//                   rounded-[45%]
//                   border-2 border-dashed border-white/65
//                   shadow-[0_0_0_999px_rgba(7,21,45,0.12)]
//                 " />
//               </div>
//             )}

//             {/* Live Indicator */}
//             {!starting && !error && (
//               <div className="
//                 absolute left-3 top-3
//                 flex items-center gap-2
//                 rounded-full border border-white/15
//                 bg-black/45 px-3 py-1.5
//                 backdrop-blur-sm
//               ">
//                 <span className="h-2 w-2 rounded-full bg-red-500" />
//                 <span className="text-[10px] font-bold uppercase tracking-widest text-white">
//                   Live Preview
//                 </span>
//               </div>
//             )}

//             {/* Loading */}
//             {starting && (
//               <div className="
//                 absolute inset-0 flex flex-col
//                 items-center justify-center
//                 bg-[#07152D]/95 text-white
//               ">
//                 <div className="
//                   h-12 w-12 animate-spin
//                   rounded-full border-4
//                   border-white/15 border-t-[#F47B20]
//                 " />

//                 <p className="mt-5 text-sm font-bold">
//                   Starting camera...
//                 </p>

//                 <p className="mt-1 text-xs text-white/55">
//                   Please allow camera access if prompted
//                 </p>
//               </div>
//             )}

//             {/* Camera Error */}
//             {!!error && !starting && (
//               <div className="
//                 absolute inset-0 flex flex-col
//                 items-center justify-center
//                 bg-[#07152D] px-6 text-center
//               ">
//                 <div className="
//                   flex h-14 w-14 items-center justify-center
//                   rounded-2xl bg-red-500/15 text-red-400
//                 ">
//                   <svg
//                     width="28"
//                     height="28"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="1.7"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     aria-hidden="true"
//                   >
//                     <rect x="3" y="7" width="18" height="14" rx="2" />
//                     <path d="M8 7 10 3h4l2 4M12 11v4M12 18h.01" />
//                   </svg>
//                 </div>

//                 <p className="mt-4 text-base font-bold text-white">
//                   Camera unavailable
//                 </p>

//                 <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">
//                   {error}
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Error Details */}
//           {!!error && (
//             <div
//               role="alert"
//               className="
//                 mt-4 flex items-start gap-3
//                 rounded-xl border border-red-200
//                 bg-red-50 p-3.5 text-sm text-red-700
//               "
//             >
//               <span className="
//                 flex h-5 w-5 shrink-0 items-center
//                 justify-center rounded-full bg-red-100
//                 text-xs font-extrabold
//               ">
//                 !
//               </span>
//               <p className="leading-relaxed">{error}</p>
//             </div>
//           )}

//           {/* Footer Actions */}
//           <div className="mt-5 grid grid-cols-2 gap-3">
//             <button
//               type="button"
//               onClick={closeCamera}
//               className="
//                 flex min-h-12 items-center justify-center
//                 rounded-xl border border-[#E8E2DC]
//                 bg-white px-4 py-3
//                 text-sm font-bold text-[#142B49]
//                 transition-all duration-200
//                 hover:border-orange-200 hover:bg-[#FFFAF6]
//                 active:scale-[0.98]
//               "
//             >
//               Cancel
//             </button>

//             <button
//               type="button"
//               onClick={takePhoto}
//               disabled={starting || !!error}
//               className="
//                 flex min-h-12 items-center justify-center gap-2
//                 rounded-xl bg-[#F47B20]
//                 px-4 py-3
//                 text-sm font-extrabold text-white
//                 shadow-md shadow-orange-200/60
//                 transition-all duration-200
//                 hover:bg-[#D96510] hover:shadow-lg
//                 active:scale-[0.98]
//                 disabled:cursor-not-allowed
//                 disabled:opacity-50
//                 disabled:shadow-none
//               "
//             >
//               <svg
//                 width="19"
//                 height="19"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.9"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z" />
//                 <circle cx="12" cy="13" r="3.5" />
//               </svg>

//               Capture Photo
//             </button>
//           </div>

//           <p className="mt-4 text-center text-[11px] font-medium text-gray-400">
//             Your photo will be captured in JPEG format.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }












"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

type CameraCaptureProps = {
  onCapture: (file: File) => void;
  onClose: () => void;
};

export default function CameraCapture({
  onCapture,
  onClose,
}: CameraCaptureProps) {
  const { t } = useLanguage();

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [error, setError] = useState("");
  const [starting, setStarting] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function startCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(t("cameraAccessUnavailable"));
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: "user" },
            width: { ideal: 1280 },
            height: { ideal: 1280 },
          },
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        if (!cancelled) setStarting(false);
      } catch (err) {
        if (cancelled) return;

        const message =
          err instanceof Error ? err.message : t("unableToOpenCamera");

        setError(
          message.includes("Permission")
            ? t("cameraPermissionDenied")
            : message
        );

        setStarting(false);
      }
    }

    void startCamera();

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [t]);

  function takePhoto() {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      setError(t("cameraNotReady"));
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      setError(t("unableToCapturePhoto"));
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError(t("unableToCreatePhoto"));
          return;
        }

        const file = new File([blob], `captain-selfie-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });

        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        onCapture(file);
      },
      "image/jpeg",
      0.9
    );
  }

  function closeCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    onClose();
  }

  return (
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-[#07152D]/75
        p-3 sm:p-5
        backdrop-blur-md
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="camera-title"
    >
      <div
        className="
          flex max-h-[94vh] w-full max-w-xl
          flex-col overflow-hidden
          rounded-3xl border border-[#F0E5DC]
          bg-white
          shadow-[0_25px_80px_rgba(0,0,0,0.25)]
        "
      >
        {/* Header */}
        <div
          className="
            relative flex items-center justify-between
            overflow-hidden
            bg-[#142B49]
            px-5 py-4 sm:px-6 sm:py-5
          "
        >
          <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-white/5" />
          <div className="absolute -bottom-12 right-24 h-28 w-28 rounded-full bg-[#F47B20]/10" />

          <div className="relative flex min-w-0 items-center gap-3">
            <div
              className="
                flex h-12 w-12 shrink-0 items-center justify-center
                rounded-2xl bg-[#F47B20]
                text-white shadow-lg shadow-black/10
              "
            >
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
            </div>

            <div className="min-w-0">
              <h2
                id="camera-title"
                className="text-lg font-extrabold tracking-tight text-white sm:text-xl"
              >
                {t("takeCaptainPhoto")}
              </h2>

              <p className="mt-1 text-xs font-medium text-white/65 sm:text-sm">
                {t("captureProfilePhotograph")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCamera}
            className="
              relative flex h-9 w-9 shrink-0 items-center justify-center
              rounded-xl border border-white/15
              bg-white/10 text-white
              transition hover:bg-white/20
              active:scale-95
            "
            aria-label={t("closeCamera")}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Camera Content */}
        <div className="overflow-y-auto p-4 sm:p-6">
          {/* Instructions */}
          <div
            className="
              mb-4 flex items-center gap-3
              rounded-xl border border-orange-100
              bg-[#FFFAF6] p-3.5
            "
          >
            <div
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-lg bg-orange-100 text-[#D96510]
              "
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
            </div>

            <div>
              <p className="text-sm font-bold text-[#142B49]">
                {t("positionYourselfInFrame")}
              </p>

              <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                {t("keepFaceVisible")}
              </p>
            </div>
          </div>

          {/* Camera Preview */}
          <div
            className="
              relative overflow-hidden
              rounded-2xl border border-[#243B55]
              bg-[#07152D]
              shadow-inner
            "
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="
                aspect-[3/4] max-h-[55vh]
                w-full object-cover
              "
            />

            {/* Preview Frame */}
            {!starting && !error && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div
                  className="
                    h-[68%] w-[68%]
                    rounded-[45%]
                    border-2 border-dashed border-white/65
                    shadow-[0_0_0_999px_rgba(7,21,45,0.12)]
                  "
                />
              </div>
            )}

            {/* Live Indicator */}
            {!starting && !error && (
              <div
                className="
                  absolute left-3 top-3
                  flex items-center gap-2
                  rounded-full border border-white/15
                  bg-black/45 px-3 py-1.5
                  backdrop-blur-sm
                "
              >
                <span className="h-2 w-2 rounded-full bg-red-500" />

                <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                  {t("livePreview")}
                </span>
              </div>
            )}

            {/* Loading */}
            {starting && (
              <div
                className="
                  absolute inset-0 flex flex-col
                  items-center justify-center
                  bg-[#07152D]/95 text-white
                "
              >
                <div
                  className="
                    h-12 w-12 animate-spin
                    rounded-full border-4
                    border-white/15 border-t-[#F47B20]
                  "
                />

                <p className="mt-5 text-sm font-bold">
                  {t("startingCamera")}
                </p>

                <p className="mt-1 text-xs text-white/55">
                  {t("allowCameraAccess")}
                </p>
              </div>
            )}

            {/* Camera Error */}
            {!!error && !starting && (
              <div
                className="
                  absolute inset-0 flex flex-col
                  items-center justify-center
                  bg-[#07152D] px-6 text-center
                "
              >
                <div
                  className="
                    flex h-14 w-14 items-center justify-center
                    rounded-2xl bg-red-500/15 text-red-400
                  "
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="7" width="18" height="14" rx="2" />
                    <path d="M8 7 10 3h4l2 4M12 11v4M12 18h.01" />
                  </svg>
                </div>

                <p className="mt-4 text-base font-bold text-white">
                  {t("cameraUnavailable")}
                </p>

                <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">
                  {error}
                </p>
              </div>
            )}
          </div>

          {/* Error Details */}
          {!!error && (
            <div
              role="alert"
              className="
                mt-4 flex items-start gap-3
                rounded-xl border border-red-200
                bg-red-50 p-3.5 text-sm text-red-700
              "
            >
              <span
                className="
                  flex h-5 w-5 shrink-0 items-center
                  justify-center rounded-full bg-red-100
                  text-xs font-extrabold
                "
              >
                !
              </span>

              <p className="leading-relaxed">{error}</p>
            </div>
          )}

          {/* Footer Actions */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={closeCamera}
              className="
                flex min-h-12 items-center justify-center
                rounded-xl border border-[#E8E2DC]
                bg-white px-4 py-3
                text-sm font-bold text-[#142B49]
                transition-all duration-200
                hover:border-orange-200 hover:bg-[#FFFAF6]
                active:scale-[0.98]
              "
            >
              {t("cancel")}
            </button>

            <button
              type="button"
              onClick={takePhoto}
              disabled={starting || !!error}
              className="
                flex min-h-12 items-center justify-center gap-2
                rounded-xl bg-[#F47B20]
                px-4 py-3
                text-sm font-extrabold text-white
                shadow-md shadow-orange-200/60
                transition-all duration-200
                hover:bg-[#D96510] hover:shadow-lg
                active:scale-[0.98]
                disabled:cursor-not-allowed
                disabled:opacity-50
                disabled:shadow-none
              "
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 4h-4L8 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>

              {t("capturePhoto")}
            </button>
          </div>

          <p className="mt-4 text-center text-[11px] font-medium text-gray-400">
            {t("photoJpegFormat")}
          </p>
        </div>
      </div>
    </div>
  );
}
