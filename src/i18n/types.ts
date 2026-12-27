// src/i18n/types.ts

export type SupportedLanguage = "en" | "te" | "hi" | "ta" | "kn" | "ml";

export interface LanguageMeta {
  code: SupportedLanguage;
  label: string;
  native: string;
  voiceLang: string; // for speech synthesis, e.g. "te-IN"
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: "en", label: "English", native: "English", voiceLang: "en-IN" },
  { code: "te", label: "Telugu", native: "తెలుగు", voiceLang: "te-IN" },
  { code: "hi", label: "Hindi", native: "हिन्दी", voiceLang: "hi-IN" },
  { code: "ta", label: "Tamil", native: "தமிழ்", voiceLang: "ta-IN" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ", voiceLang: "kn-IN" },
  { code: "ml", label: "Malayalam", native: "മലയാളം", voiceLang: "ml-IN" },
];

