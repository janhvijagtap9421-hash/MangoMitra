import { memo } from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';
import { useLanguage } from '@/context/LanguageContext';
import { colors, fontSize } from '@/theme';
import { fontFamily, lineHeightFor, type FontWeight } from '@/theme/fonts';

export type TextVariant =
  | 'hero'
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'title'
  | 'body'
  | 'bodySm'
  | 'caption'
  | 'label'
  | 'button';

const variants: Record<TextVariant, { size: number; weight: FontWeight; color: string }> = {
  hero: { size: fontSize.hero, weight: 'semibold', color: colors.text },
  display: { size: fontSize.display, weight: 'semibold', color: colors.text },
  h1: { size: fontSize.xxl, weight: 'semibold', color: colors.text },
  h2: { size: fontSize.xl, weight: 'semibold', color: colors.text },
  h3: { size: fontSize.lg, weight: 'semibold', color: colors.text },
  title: { size: fontSize.base, weight: 'semibold', color: colors.text },
  body: { size: fontSize.md, weight: 'regular', color: colors.textSecondary },
  bodySm: { size: fontSize.sm, weight: 'regular', color: colors.textSecondary },
  caption: { size: fontSize.xs, weight: 'regular', color: colors.textMuted },
  label: { size: fontSize.sm, weight: 'medium', color: colors.text },
  button: { size: fontSize.base, weight: 'medium', color: colors.text },
};

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  weight?: FontWeight;
  color?: string;
  align?: TextStyle['textAlign'];
  size?: number;
}

/** Language-aware text: picks Outfit for English and Mukta for Marathi / Hindi */
function AppTextBase({ variant = 'body', weight, color, align, size, style, ...rest }: AppTextProps) {
  const { language } = useLanguage();
  const lang = language ?? 'en';
  const v = variants[variant];
  const finalSize = size ?? v.size;

  return (
    <Text
      {...rest}
      maxFontSizeMultiplier={1.35}
      style={[
        styles.base,
        {
          fontFamily: fontFamily(lang, weight ?? v.weight),
          fontSize: finalSize,
          lineHeight: lineHeightFor(lang, finalSize),
          color: color ?? v.color,
          textAlign: align,
        },
        style,
      ]}
    />
  );
}

export const AppText = memo(AppTextBase);

const styles = StyleSheet.create({
  base: { includeFontPadding: false },
});
