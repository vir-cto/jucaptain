// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { useLanguage } from "@/i18n/LanguageContext";
// import type { SupportedLanguage } from "@/i18n/types";

// interface VoiceAssistantProps {
//   step: "personal" | "vehicle" | "documents";
// }

// const STEP_SCRIPTS: Record<
//   "personal" | "vehicle" | "documents",
//   Record<SupportedLanguage, string>
// > = {
//   personal: {
//     en: "Welcome to JuOne Captain registration. Please enter your full name as per your official documents, your active mobile number, email, and service city.",
//     te: "JuOne కెప్టెన్ రిజిస్ట్రేషన్‌కు స్వాగతం. దయచేసి మీ అధికారిక పత్రాల ప్రకారం పూర్తి పేరు, మొబైల్ నంబర్ మరియు సర్వీస్ నగరాన్ని నమోదు చేయండి.",
//     hi: "JuOne कैप्टन पंजीकरण में आपका स्वागत है। कृपया अपने आधिकारिक दस्तावेजों के अनुसार अपना पूरा नाम, मोबाइल नंबर और सेवा शहर दर्ज करें।",
//     ta: "JuOne கேப்டன் பதிவுக்கு வரவேற்கிறோம். தயவுசெய்து உங்கள் அதிகாரப்பூர்வ ஆவணங்களின்படி முழு பெயர், மொபைல் எண் மற்றும் சேவை நகரத்தை உள்ளிடவும்.",
//     kn: "JuOne ಕ್ಯಾಪ್ಟನ್ ನೋಂದಣಿಗೆ ಸುಸ್ವಾಗತ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಧಿಕೃತ ದಾಖಲೆಗಳ ಪ್ರಕಾರ ಪೂರ್ಣ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ನಗರವನ್ನು ನಮೂದಿಸಿ.",
//     ml: "JuOne ക്യാപ്റ്റൻ രജിസ്ട്രേഷനിലേക്ക് സ്വാഗതം. നിങ്ങളുടെ ഔദ്യോഗിക രേഖകൾ പ്രകാരം മുഴുവൻ പേരും മൊബൈൽ നമ്പറും സർവീസ് സിറ്റിയും നൽകുക.",
//   },
//   vehicle: {
//     en: "Please select your primary service vehicle, and enter your vehicle registration number, model, and manufacturing year accurately.",
//     te: "దయచేసి మీ వాహన రకాన్ని ఎంచుకుని, వాహన రిజిస్ట్రేషన్ నంబర్, మోడల్ మరియు తయారీ సంవత్సరాన్ని ఖచ్చితంగా నమోదు చేయండి.",
//     hi: "कृपया अपना वाहन चुनें, और अपना वाहन नंबर, मॉडल और निर्माण वर्ष सही तरीके से दर्ज करें।",
//     ta: "தயவுசெய்து உங்கள் வாகனத்தைத் தேர்ந்தெடுத்து, வாகன எண், மாடல் மற்றும் தயாரிப்பு ஆண்டை உள்ளிடவும்.",
//     kn: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಾಹನವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಮತ್ತು ವಾಹನ ನೋಂದಣಿ ಸಂಖ್ಯೆ, ಮಾದರಿಯನ್ನು ನಮೂದಿಸಿ.",
//     ml: "ദയവായി നിങ്ങളുടെ വാഹനം തിരഞ്ഞെടുത്ത്, വാഹന രജിസ്ട്രേഷൻ നമ്പറും മോഡലും കൃത്യമായി രേഖപ്പെടുത്തുക.",
//   },
//   documents: {
//     en: "Please take a live selfie with your camera, and upload clear photos of your Driving License, Aadhaar, PAN card, and RC Book.",
//     te: "దయచేసి మీ కెమెరాతో లైవ్ సెల్ఫీ తీసుకోండి, మరియు డ్రైవింగ్ లైసెన్స్, ఆధార్, పాన్ మరియు ఆర్సీ పత్రాల స్పష్టమైన ఫోటోలను అప్‌లోడ్ చేయండి.",
//     hi: "कृपया अपने कैमरे से लाइव सेल्फी लें, और अपने ड्राइविंग लाइसेंस, आधार कार्ड, पैन कार्ड और आरसी की स्पष्ट तस्वीरें अपलोड करें।",
//     ta: "தயவுசெய்து நேரடி செல்ஃபி எடுக்கவும், மேலும் உங்கள் ஓட்டுநர் உரிமம், ஆதார், பான் மற்றும் ஆர்சி ஆவணங்களை பதிவேற்றவும்.",
//     kn: "ದಯವಿಟ್ಟು ಲೈವ್ ಸೆಲ್ಫಿ ತೆಗೆದುಕೊಳ್ಳಿ, ಮತ್ತು ಚಾಲನಾ ಪರವಾನಗಿ, ಆಧಾರ್, ಪ್ಯಾನ್ ಮತ್ತು ಆರ್ ಸಿ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
//     ml: "ദയവായി ലൈവ് സെൽഫി എടുക്കുക, ഒപ്പം ഡ്രൈവിംഗ് ലൈസൻസ്, ആധാർ, പാൻ, ആർസി രേഖകൾ അപ്‌ലോഡ് ചെയ്യുക.",
//   },
// };

// const LANG_LOCALE_MAP: Record<SupportedLanguage, string> = {
//   en: "en-IN",
//   te: "te-IN",
//   hi: "hi-IN",
//   ta: "ta-IN",
//   kn: "kn-IN",
//   ml: "ml-IN",
// };

// export function VoiceAssistant({ step }: VoiceAssistantProps) {
//   const { language } = useLanguage();
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isPaused, setIsPaused] = useState(false);
//   const [isSupported, setIsSupported] = useState(false);
//   const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

//   const textToSpeak =
//     STEP_SCRIPTS[step]?.[language] || STEP_SCRIPTS[step]?.en || "";

//   useEffect(() => {
//     if (typeof window !== "undefined" && "speechSynthesis" in window) {
//       setIsSupported(true);
//     }
//   }, []);

//   // Stop talking when language or step changes
//   useEffect(() => {
//     if (typeof window !== "undefined" && "speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//       setIsPlaying(false);
//       setIsPaused(false);
//     }
//   }, [language, step]);

//   const speak = () => {
//     if (!isSupported || !textToSpeak) return;

//     if (isPaused) {
//       window.speechSynthesis.resume();
//       setIsPlaying(true);
//       setIsPaused(false);
//       return;
//     }

//     window.speechSynthesis.cancel();
//     const utterance = new SpeechSynthesisUtterance(textToSpeak);
//     utterance.lang = LANG_LOCALE_MAP[language] || "en-IN";
//     utterance.rate = 0.95;

//     utterance.onstart = () => {
//       setIsPlaying(true);
//       setIsPaused(false);
//     };

//     utterance.onend = () => {
//       setIsPlaying(false);
//       setIsPaused(false);
//     };

//     utterance.onerror = () => {
//       setIsPlaying(false);
//       setIsPaused(false);
//     };

//     utteranceRef.current = utterance;
//     window.speechSynthesis.speak(utterance);
//   };

//   const pause = () => {
//     if (isPlaying && !isPaused && typeof window !== "undefined") {
//       window.speechSynthesis.pause();
//       setIsPaused(true);
//       setIsPlaying(false);
//     }
//   };

//   const stop = () => {
//     if (typeof window !== "undefined") {
//       window.speechSynthesis.cancel();
//       setIsPlaying(false);
//       setIsPaused(false);
//     }
//   };

//   if (!isSupported) return null;

//   return (
//     <div className="mb-5 overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
//       {/* Main Assistant Panel */}
//       <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
//         {/* Assistant Information */}
//         <div className="flex min-w-0 items-center gap-3">
//           <div
//             className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl transition-all duration-300 ${
//               isPlaying
//                 ? "bg-[#F47B20] text-white shadow-lg shadow-orange-200"
//                 : "bg-[#142B49] text-white"
//             }`}
//           >
//             {isPlaying ? "🔊" : "🎙️"}

//             {isPlaying && (
//               <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
//             )}
//           </div>

//           <div className="min-w-0 flex-1">
//             <div className="flex flex-wrap items-center gap-2">
//               <p className="text-sm font-black text-[#142B49]">
//                 Voice Assistant
//               </p>

//               <span className="rounded-md border border-[#F6D5BE] bg-[#FFF5EC] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
//                 {language.toUpperCase()}
//               </span>

//               {isPlaying && (
//                 <span className="rounded-full bg-[#F0FAF3] px-2 py-0.5 text-[9px] font-bold text-[#23834D]">
//                   LIVE
//                 </span>
//               )}
//             </div>

//             <p className="mt-1 line-clamp-2 text-xs font-medium leading-5 text-[#777777]">
//               {textToSpeak}
//             </p>
//           </div>
//         </div>

//         {/* Controls */}
//         <div className="flex shrink-0 items-center justify-end gap-2">
//           {!isPlaying && !isPaused ? (
//             <button
//               type="button"
//               onClick={speak}
//               className="flex min-w-[108px] items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-95"
//             >
//               <span>▶</span>
//               Listen
//             </button>
//           ) : isPaused ? (
//             <button
//               type="button"
//               onClick={speak}
//               className="flex min-w-[108px] items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-95"
//             >
//               <span>▶</span>
//               Resume
//             </button>
//           ) : (
//             <>
//               <button
//                 type="button"
//                 onClick={pause}
//                 aria-label="Pause voice assistant"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F6D5BE] bg-[#FFF7F0] text-sm font-black text-[#C9560A] transition hover:bg-[#FFF0E3] active:scale-95"
//               >
//                 ⏸
//               </button>

//               <button
//                 type="button"
//                 onClick={stop}
//                 aria-label="Stop voice assistant"
//                 className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] text-sm font-black text-[#526174] transition hover:bg-[#F5F0EB] active:scale-95"
//               >
//                 ⏹
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Speaking Indicator */}
//       {isPlaying && (
//         <div className="flex items-center justify-between border-t border-[#F0E5DC] bg-[#FFFAF6] px-5 py-3">
//           <div className="flex items-center gap-2.5">
//             <span className="flex h-5 items-center gap-1">
//               <span className="h-2 w-1 animate-pulse rounded-full bg-[#F47B20]" />
//               <span className="h-4 w-1 animate-pulse rounded-full bg-[#D96510] [animation-delay:150ms]" />
//               <span className="h-3 w-1 animate-pulse rounded-full bg-[#F47B20] [animation-delay:300ms]" />
//               <span className="h-4 w-1 animate-pulse rounded-full bg-[#D96510] [animation-delay:450ms]" />
//               <span className="h-2 w-1 animate-pulse rounded-full bg-[#F47B20] [animation-delay:600ms]" />
//             </span>

//             <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C9560A]">
//               Speaking...
//             </span>
//           </div>

//           <span className="text-[10px] font-semibold text-[#99918A]">
//             {language.toUpperCase()} Audio
//           </span>
//         </div>
//       )}

//       {/* Paused Indicator */}
//       {isPaused && (
//         <div className="border-t border-[#F0E5DC] bg-[#FFFAF6] px-5 py-2.5">
//           <p className="text-[10px] font-bold text-[#8A6A55]">
//             <span className="mr-2 text-[#D96510]">Ⅱ</span>
//             Audio paused. Select Resume to continue.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

















































"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { SupportedLanguage } from "@/i18n/types";

interface VoiceAssistantProps {
  step: "personal" | "vehicle" | "documents";
}

const STEP_SCRIPTS: Record<
  "personal" | "vehicle" | "documents",
  Record<SupportedLanguage, string>
> = {
  personal: {
    en: "Welcome to JuOne Captain registration. Please enter your full name as per your official documents, your active mobile number, email, and service city.",
    te: "JuOne కెప్టెన్ రిజిస్ట్రేషన్‌కు స్వాగతం. దయచేసి మీ అధికారిక పత్రాల ప్రకారం పూర్తి పేరు, మొబైల్ నంబర్ మరియు సర్వీస్ నగరాన్ని నమోదు చేయండి.",
    hi: "JuOne कैप्टन पंजीकरण में आपका स्वागत है। कृपया अपने आधिकारिक दस्तावेजों के अनुसार अपना पूरा नाम, मोबाइल नंबर और सेवा शहर दर्ज करें।",
    ta: "JuOne கேப்டன் பதிவுக்கு வரவேற்கிறோம். தயவுசெய்து உங்கள் அதிகாரப்பூர்வ ஆவணங்களின்படி முழு பெயர், மொபைல் எண் மற்றும் சேவை நகரத்தை உள்ளிடவும்.",
    kn: "JuOne ಕ್ಯಾಪ್ಟನ್ ನೋಂದಣಿಗೆ ಸುಸ್ವಾಗತ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಧಿಕೃತ ದಾಖಲೆಗಳ ಪ್ರಕಾರ ಪೂರ್ಣ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ನಗರವನ್ನು ನಮೂದಿಸಿ.",
    ml: "JuOne ക്യാപ്റ്റൻ രജിസ്ട്രേഷനിലേക്ക് സ്വാഗതം. നിങ്ങളുടെ ഔദ്യോഗിക രേഖകൾ പ്രകാരം മുഴുവൻ പേരും മൊബൈൽ നമ്പറും സർവീസ് സിറ്റിയും നൽകുക.",
  },
  vehicle: {
    en: "Please select your primary service vehicle, and enter your vehicle registration number, model, and manufacturing year accurately.",
    te: "దయచేసి మీ వాహన రకాన్ని ఎంచుకుని, వాహన రిజిస్ట్రేషన్ నంబర్, మోడల్ మరియు తయారీ సంవత్సరాన్ని ఖచ్చితంగా నమోదు చేయండి.",
    hi: "कृपया अपना वाहन चुनें, और अपना वाहन नंबर, मॉडल और निर्माण वर्ष सही तरीके से दर्ज करें।",
    ta: "தயவுசெய்து உங்கள் வாகனத்தைத் தேர்ந்தெடுத்து, வாகன எண், மாடல் மற்றும் தயாரிப்பு ஆண்டை உள்ளிடவும்.",
    kn: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಾಹನವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಮತ್ತು ವಾಹನ ನೋಂದಣಿ ಸಂಖ್ಯೆ, ಮಾದರಿಯನ್ನು ನಮೂದಿಸಿ.",
    ml: "ദയവായി നിങ്ങളുടെ വാഹനം തിരഞ്ഞെടുത്ത്, വാഹന രജിസ്ട്രേഷൻ നമ്പറും മോഡലും കൃത്യമായി രേഖപ്പെടുത്തുക.",
  },
  documents: {
    en: "Please take a live selfie with your camera, and upload clear photos of your Driving License, Aadhaar, PAN card, and RC Book.",
    te: "దయచేసి మీ కెమెరాతో లైవ్ సెల్ఫీ తీసుకోండి, మరియు డ్రైవింగ్ లైసెన్స్, ఆధార్, పాన్ మరియు ఆర్సీ పత్రాల స్పష్టమైన ఫోటోలను అప్‌లోడ్ చేయండి.",
    hi: "कृपया अपने कैमरे से लाइव सेल्फी लें, और अपने ड्राइविंग लाइसेंस, आधार कार्ड, पैन कार्ड और आरसी की स्पष्ट तस्वीरें अपलोड करें।",
    ta: "தயவுசெய்து நேரடி செல்ஃபி எடுக்கவும், மேலும் உங்கள் ஓட்டுநர் உரிமம், ஆதார், பான் மற்றும் ஆர்சி ஆவணங்களை பதிவேற்றவும்.",
    kn: "ದಯವಿಟ್ಟು ಲೈವ್ ಸೆಲ್ಫಿ ತೆಗೆದುಕೊಳ್ಳಿ, ಮತ್ತು ಚಾಲನಾ ಪರವಾನಗಿ, ಆಧಾರ್, ಪ್ಯಾನ್ ಮತ್ತು ಆರ್ ಸಿ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    ml: "ദയവായി ലൈവ് സെൽഫി എടുക്കുക, ഒപ്പം ഡ്രൈവിംഗ് ലൈസൻസ്, ആധാർ, പാൻ, ആർസി രേഖകൾ അപ്‌ലോഡ് ചെയ്യുക.",
  },
};

const LANG_LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  kn: "kn-IN",
  ml: "ml-IN",
};

export function VoiceAssistant({ step }: VoiceAssistantProps) {
  const { language, t } = useLanguage();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const textToSpeak =
    STEP_SCRIPTS[step]?.[language] || STEP_SCRIPTS[step]?.en || "";

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setIsSupported(true);
    }
  }, []);

  // Stop speaking when language or step changes.
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      setIsPlaying(false);
      setIsPaused(false);
    }
  }, [language, step]);

  const speak = () => {
    if (!isSupported || !textToSpeak) return;

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = LANG_LOCALE_MAP[language] || "en-IN";
    utterance.rate = 0.95;

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const pause = () => {
    if (isPlaying && !isPaused && typeof window !== "undefined") {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const stop = () => {
    if (typeof window !== "undefined") {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      setIsPlaying(false);
      setIsPaused(false);
    }
  };

  if (!isSupported) return null;

  return (
    <div className="mb-5 overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
      {/* Main Assistant Panel */}
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        {/* Assistant Information */}
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl transition-all duration-300 ${
              isPlaying
                ? "bg-[#F47B20] text-white shadow-lg shadow-orange-200"
                : "bg-[#142B49] text-white"
            }`}
          >
            {isPlaying ? "🔊" : "🎙️"}

            {isPlaying && (
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-black text-[#142B49]">
                {t("voiceAssistantTitle")}
              </p>

              <span className="rounded-md border border-[#F6D5BE] bg-[#FFF5EC] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#D96510]">
                {language.toUpperCase()}
              </span>

              {isPlaying && (
                <span className="rounded-full bg-[#F0FAF3] px-2 py-0.5 text-[9px] font-bold text-[#23834D]">
                  {t("voiceAssistantLive")}
                </span>
              )}
            </div>

            <p className="mt-1 line-clamp-2 text-xs font-medium leading-5 text-[#777777]">
              {textToSpeak}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex shrink-0 items-center justify-end gap-2">
          {!isPlaying && !isPaused ? (
            <button
              type="button"
              onClick={speak}
              className="flex min-w-[108px] items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-95"
            >
              <span>▶</span>
              {t("voiceAssistantListen")}
            </button>
          ) : isPaused ? (
            <button
              type="button"
              onClick={speak}
              className="flex min-w-[108px] items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-95"
            >
              <span>▶</span>
              {t("voiceAssistantResume")}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={pause}
                aria-label={t("voiceAssistantPause")}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F6D5BE] bg-[#FFF7F0] text-sm font-black text-[#C9560A] transition hover:bg-[#FFF0E3] active:scale-95"
              >
                ⏸
              </button>

              <button
                type="button"
                onClick={stop}
                aria-label={t("voiceAssistantStop")}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] text-sm font-black text-[#526174] transition hover:bg-[#F5F0EB] active:scale-95"
              >
                ⏹
              </button>
            </>
          )}
        </div>
      </div>

      {/* Speaking Indicator */}
      {isPlaying && (
        <div className="flex items-center justify-between border-t border-[#F0E5DC] bg-[#FFFAF6] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-5 items-center gap-1">
              <span className="h-2 w-1 animate-pulse rounded-full bg-[#F47B20]" />
              <span className="h-4 w-1 animate-pulse rounded-full bg-[#D96510] [animation-delay:150ms]" />
              <span className="h-3 w-1 animate-pulse rounded-full bg-[#F47B20] [animation-delay:300ms]" />
              <span className="h-4 w-1 animate-pulse rounded-full bg-[#D96510] [animation-delay:450ms]" />
              <span className="h-2 w-1 animate-pulse rounded-full bg-[#F47B20] [animation-delay:600ms]" />
            </span>

            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C9560A]">
              {t("voiceAssistantSpeaking")}
            </span>
          </div>

          <span className="text-[10px] font-semibold text-[#99918A]">
            {language.toUpperCase()} {t("voiceAssistantAudio")}
          </span>
        </div>
      )}

      {/* Paused Indicator */}
      {isPaused && (
        <div className="border-t border-[#F0E5DC] bg-[#FFFAF6] px-5 py-2.5">
          <p className="text-[10px] font-bold text-[#8A6A55]">
            <span className="mr-2 text-[#D96510]">Ⅱ</span>
            {t("voiceAssistantPausedDescription")}
          </p>
        </div>
      )}
    </div>
  );
}
