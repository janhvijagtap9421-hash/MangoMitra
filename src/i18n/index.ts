import { useCallback, useMemo } from 'react';
import type { LText, Lang } from '@/types';
import { useLanguage } from '@/context/LanguageContext';
import en, { type TranslationKey, type Translations } from './en';
import hi from './hi';
import mr from './mr';

export type { TranslationKey };

export const translations: Record<Lang, Translations> = { en, mr, hi };

export const languageOptions: { code: Lang; native: string; english: string; sample: string }[] = [
  { code: 'en', native: 'English', english: 'English', sample: 'Hello, farmer!' },
  { code: 'mr', native: 'मराठी', english: 'Marathi', sample: 'नमस्कार, शेतकरी मित्रा!' },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi', sample: 'नमस्ते, किसान भाई!' },
];

export type TranslateVars = Record<string, string | number>;

export function translate(lang: Lang, key: TranslationKey, vars?: TranslateVars) {
  let str = translations[lang]?.[key] ?? en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.split(`{${k}}`).join(String(v));
    }
  }
  return str;
}

/** Resolve a localized data string, falling back to English */
export function pickText(lang: Lang, text: LText | undefined) {
  if (!text) return '';
  return text[lang] || text.en;
}

/**
 * Main i18n hook.
 *  t('key', { vars })  – UI strings
 *  tl(ltext)           – localized data content
 */
export function useI18n() {
  const { language } = useLanguage();
  const lang: Lang = language ?? 'en';

  const t = useCallback((key: TranslationKey, vars?: TranslateVars) => translate(lang, key, vars), [lang]);
  const tl = useCallback((text: LText | undefined) => pickText(lang, text), [lang]);

  return useMemo(() => ({ lang, t, tl }), [lang, t, tl]);
}
