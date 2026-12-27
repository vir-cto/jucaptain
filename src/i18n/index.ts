// src/i18n/index.ts

import { en, type TranslationKey } from "./translations/en";
import { te } from "./translations/te";
import { hi } from "./translations/hi";
import { ta } from "./translations/ta";
import { kn } from "./translations/kn";
import { ml } from "./translations/ml";
import type { SupportedLanguage } from "./types";

export * from "./types";
export * from "./translations/en";

export const translations: Record<SupportedLanguage, Record<TranslationKey, string>> = {
  en,
  te,
  hi,
  ta,
  kn,
  ml,
};

export function translate(
  key: TranslationKey,
  lang: SupportedLanguage = "en",
  params?: Record<string, string | number>
): string {
  const dict = translations[lang] || translations.en;
  let text = dict[key] || translations.en[key] || key;

  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`{${k}}`, "g"), String(v));
    }
  }

  return text;
}


















