import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius } from '@/theme';
import type { IconName, Severity } from '@/types';
import { AppText } from './AppText';

export type Tone = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent';

const tones: Record<Tone, { bg: string; fg: string }> = {
  primary: { bg: colors.primarySoft, fg: colors.primary },
  success: { bg: colors.successSoft, fg: colors.success },
  warning: { bg: colors.warningSoft, fg: colors.warning },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
  info: { bg: colors.infoSoft, fg: colors.info },
  neutral: { bg: colors.surfaceAlt, fg: colors.textSecondary },
  accent: { bg: colors.accentSoft, fg: colors.accentDark },
};

export const severityTone: Record<Severity, Tone> = {
  none: 'success',
  low: 'info',
  medium: 'warning',
  high: 'danger',
};

interface TagProps {
  label: string;
  tone?: Tone;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
  solid?: boolean;
}

export function Tag({ label, tone = 'primary', icon, style, solid }: TagProps) {
  const t = tones[tone];
  const bg = solid ? t.fg : t.bg;
  const fg = solid ? colors.white : t.fg;
  return (
    <View style={[styles.tag, { backgroundColor: bg }, style]}>
      {icon ? <Ionicons name={icon} size={12} color={fg} /> : null}
      <AppText variant="caption" weight="semibold" color={fg} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

export function toneColor(tone: Tone) {
  return tones[tone];
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
});
