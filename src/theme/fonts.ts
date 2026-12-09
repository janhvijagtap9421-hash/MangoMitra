// Per-weight imports keep unused font weights out of the bundle
import { Mukta_400Regular } from '@expo-google-fonts/mukta/400Regular';
import { Mukta_500Medium } from '@expo-google-fonts/mukta/500Medium';
import { Mukta_600SemiBold } from '@expo-google-fonts/mukta/600SemiBold';
import { Mukta_700Bold } from '@expo-google-fonts/mukta/700Bold';
import { Outfit_400Regular } from '@expo-google-fonts/outfit/400Regular';
import { Outfit_500Medium } from '@expo-google-fonts/outfit/500Medium';
import { Outfit_600SemiBold } from '@expo-google-fonts/outfit/600SemiBold';
import { Outfit_700Bold } from '@expo-google-fonts/outfit/700Bold';
import type { Lang } from '@/types';

/** Font files loaded at startup (see src/app/_layout.tsx) */
export const fontAssets = {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  Mukta_400Regular,
  Mukta_500Medium,
  Mukta_600SemiBold,
  Mukta_700Bold,
};

export type FontWeight = 'regular' | 'medium' | 'semibold' | 'bold';

/**
 * Outfit matches the reference design but has no Devanagari glyphs,
 * so Marathi & Hindi switch to Mukta (Latin + Devanagari).
 */
const families: Record<'latin' | 'devanagari', Record<FontWeight, string>> = {
  latin: {
    regular: 'Outfit_400Regular',
    medium: 'Outfit_500Medium',
    semibold: 'Outfit_600SemiBold',
    bold: 'Outfit_700Bold',
  },
  devanagari: {
    regular: 'Mukta_400Regular',
    medium: 'Mukta_500Medium',
    semibold: 'Mukta_600SemiBold',
    bold: 'Mukta_700Bold',
  },
};

export function fontFamily(lang: Lang, weight: FontWeight = 'regular') {
  return families[lang === 'en' ? 'latin' : 'devanagari'][weight];
}

/** Devanagari needs a little more vertical room for matras */
export function lineHeightFor(lang: Lang, size: number) {
  return Math.round(size * (lang === 'en' ? 1.32 : 1.5));
}
