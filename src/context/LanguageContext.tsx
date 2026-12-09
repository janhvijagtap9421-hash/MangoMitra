import { createContext, useContext } from 'react';
import type { Lang } from '@/types';

export interface LanguageContextValue {
  /** null until the farmer picks a language on first launch */
  language: Lang | null;
  setLanguage: (lang: Lang) => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
});

export const useLanguage = () => useContext(LanguageContext);
