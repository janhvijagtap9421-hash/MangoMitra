import { Platform, type ViewStyle } from 'react-native';
import { ms } from './responsive';

export * from './responsive';

/** Palette derived from the reference designs (deep farm green + soft greys) with a mango accent */
export const colors = {
  primary: '#0F5B2E',
  primaryDark: '#0A4322',
  primaryLight: '#1E7A43',
  primarySoft: '#E6F1E9',
  primaryMuted: '#BFD9C7',

  accent: '#F4A825',
  accentDark: '#D98A06',
  accentSoft: '#FFF4DC',

  background: '#F1F3F1',
  surface: '#FFFFFF',
  surfaceAlt: '#F7F8F7',

  text: '#16201A',
  textSecondary: '#4B5650',
  textMuted: '#7D8781',
  textOnPrimary: '#FFFFFF',

  border: '#E3E7E4',
  divider: '#EDF0EE',

  danger: '#D64545',
  dangerSoft: '#FDECEC',
  warning: '#E69A0B',
  warningSoft: '#FFF5E0',
  success: '#2E9E5B',
  successSoft: '#E5F5EC',
  info: '#2F7FD8',
  infoSoft: '#E7F1FC',

  overlay: 'rgba(10, 20, 14, 0.45)',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 26,
  pill: 999,
} as const;

export const spacing = {
  xxs: 4,
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
} as const;

/** Font sizes – moderately scaled to the device width at startup */
export const fontSize = {
  xs: ms(11),
  sm: ms(12.5),
  md: ms(14),
  base: ms(15),
  lg: ms(17),
  xl: ms(20),
  xxl: ms(24),
  display: ms(34),
  hero: ms(44),
} as const;

/** Soft card shadow used across the app */
export const shadow = (level: 1 | 2 | 3 = 1): ViewStyle => {
  const map = {
    1: { opacity: 0.06, radius: 10, y: 3, elevation: 2 },
    2: { opacity: 0.1, radius: 16, y: 6, elevation: 5 },
    3: { opacity: 0.18, radius: 24, y: 10, elevation: 10 },
  }[level];
  return Platform.select<ViewStyle>({
    web: { boxShadow: `0px ${map.y}px ${map.radius}px rgba(15, 40, 25, ${map.opacity})` } as ViewStyle,
    default: {
      shadowColor: '#0F2819',
      shadowOpacity: map.opacity,
      shadowRadius: map.radius,
      shadowOffset: { width: 0, height: map.y },
      elevation: map.elevation,
    },
  })!;
};

export const theme = { colors, radius, spacing, fontSize, shadow };
export type Theme = typeof theme;
