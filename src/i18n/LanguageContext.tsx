// // src/i18n/LanguageContext.tsx
// "use client";

// import React, { createContext, useContext, useEffect, useState } from "react";
// import {
//   type SupportedLanguage,
//   SUPPORTED_LANGUAGES,
//   type LanguageMeta,
// } from "./types";
// import { translate } from "./index";
// import type { TranslationKey } from "./translations/en";

// interface LanguageContextValue {
//   language: SupportedLanguage;
//   setLanguage: (lang: SupportedLanguage) => void;
//   t: (key: TranslationKey, params?: Record<string, string | number>) => string;
//   languages: LanguageMeta[];
//   hasSelectedLanguage: boolean;
//   markLanguageSelected: () => void;
// }

// const LanguageContext = createContext<LanguageContextValue | null>(null);

// const STORAGE_KEY_LANG = "ju_language";
// const STORAGE_KEY_SELECTED = "ju_language_selected";

// export function LanguageProvider({ children }: { children: React.ReactNode }) {
//   const [language, setLanguageState] = useState<SupportedLanguage>("en");
//   const [hasSelectedLanguage, setHasSelectedLanguage] = useState<boolean>(false);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//     if (typeof window !== "undefined") {
//       const savedLang = localStorage.getItem(STORAGE_KEY_LANG) as SupportedLanguage | null;
//       const isSelected = localStorage.getItem(STORAGE_KEY_SELECTED) === "true";

//       if (savedLang && ["en", "te", "hi", "ta", "kn", "ml"].includes(savedLang)) {
//         setLanguageState(savedLang);
//       }
//       setHasSelectedLanguage(isSelected);
//       document.documentElement.lang = savedLang || "en";
//     }
//   }, []);

//   const setLanguage = (lang: SupportedLanguage) => {
//     setLanguageState(lang);
//     if (typeof window !== "undefined") {
//       localStorage.setItem(STORAGE_KEY_LANG, lang);
//       document.documentElement.lang = lang;
//     }
//   };

//   const markLanguageSelected = () => {
//     setHasSelectedLanguage(true);
//     if (typeof window !== "undefined") {
//       localStorage.setItem(STORAGE_KEY_SELECTED, "true");
//     }
//   };

//   const t = (key: TranslationKey, params?: Record<string, string | number>) => {
//     return translate(key, language, params);
//   };

//   return (
//     <LanguageContext.Provider
//       value={{
//         language,
//         setLanguage,
//         t,
//         languages: SUPPORTED_LANGUAGES,
//         hasSelectedLanguage,
//         markLanguageSelected,
//       }}
//     >
//       {children}
//     </LanguageContext.Provider>
//   );
// }

// export function useLanguage(): LanguageContextValue {
//   const ctx = useContext(LanguageContext);
//   if (!ctx) {
//     // Fallback if accessed outside provider
//     return {
//       language: "en",
//       setLanguage: () => {},
//       t: (key, params) => translate(key, "en", params),
//       languages: SUPPORTED_LANGUAGES,
//       hasSelectedLanguage: false,
//       markLanguageSelected: () => {},
//     };
//   }
//   return ctx;
// }



"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  type SupportedLanguage,
  SUPPORTED_LANGUAGES,
  type LanguageMeta,
} from "./types";

import { translate } from "./index";
import type { TranslationKey } from "./translations/en";

interface LanguageContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (
    key: TranslationKey,
    params?: Record<string, string | number>
  ) => string;
  languages: LanguageMeta[];
  hasSelectedLanguage: boolean;
  markLanguageSelected: () => void;
}

const LanguageContext =
  createContext<LanguageContextValue | null>(null);

const STORAGE_KEY_LANG = "ju_language";
const STORAGE_KEY_SELECTED = "ju_language_selected";

const isSupportedLanguage = (
  value: string | null
): value is SupportedLanguage => {
  return (
    value !== null &&
    SUPPORTED_LANGUAGES.some((item) => item.code === value)
  );
};

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] =
    useState<SupportedLanguage>("en");

  const [hasSelectedLanguage, setHasSelectedLanguage] =
    useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const savedLang = localStorage.getItem(STORAGE_KEY_LANG);
    const isSelected =
      localStorage.getItem(STORAGE_KEY_SELECTED) === "true";

    const validLanguage = isSupportedLanguage(savedLang)
      ? savedLang
      : "en";

    setLanguageState(validLanguage);
    setHasSelectedLanguage(isSelected);

    document.documentElement.lang = validLanguage;
  }, []);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
      document.documentElement.lang = lang;
    }
  };

  const markLanguageSelected = () => {
    setHasSelectedLanguage(true);

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_SELECTED, "true");
    }
  };

  const t = (
    key: TranslationKey,
    params?: Record<string, string | number>
  ): string => {
    return translate(key, language, params);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        languages: SUPPORTED_LANGUAGES,
        hasSelectedLanguage,
        markLanguageSelected,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);

  if (!ctx) {
    return {
      language: "en",
      setLanguage: () => {},
      t: (key, params) => translate(key, "en", params),
      languages: SUPPORTED_LANGUAGES,
      hasSelectedLanguage: false,
      markLanguageSelected: () => {},
    };
  }

  return ctx;
}