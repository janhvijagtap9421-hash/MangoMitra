import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, ms, radius, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';

interface ListRowProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  value?: string;
  right?: ReactNode;
  onPress?: () => void;
  iconColor?: string;
  iconBg?: string;
  destructive?: boolean;
  last?: boolean;
}

export function ListRow({
  icon,
  title,
  subtitle,
  value,
  right,
  onPress,
  iconColor = colors.primary,
  iconBg = colors.primarySoft,
  destructive,
  last,
}: ListRowProps) {
  const box = ms(40);
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => [styles.row, !last && styles.divider, pressed && { opacity: 0.7 }]}
    >
      <View
        style={[
          styles.icon,
          { width: box, height: box, backgroundColor: destructive ? colors.dangerSoft : iconBg },
        ]}
      >
        <Ionicons name={icon} size={ms(20)} color={destructive ? colors.danger : iconColor} />
      </View>
      <View style={styles.text}>
        <AppText variant="title" weight="medium" color={destructive ? colors.danger : colors.text} numberOfLines={1}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" numberOfLines={2}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {value ? (
        <AppText variant="bodySm" color={colors.textMuted} numberOfLines={1}>
          {value}
        </AppText>
      ) : null}
      {right ?? (onPress ? <Ionicons name="chevron-forward" size={18} color={colors.textMuted} /> : null)}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  icon: { borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 1 },
});
