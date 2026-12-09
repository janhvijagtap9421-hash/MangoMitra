import { Pressable, StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Show the round arrow button instead of a text link */
  arrow?: boolean;
}

export function SectionHeader({ title, actionLabel, onAction, arrow }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <AppText variant="h3" style={styles.title} numberOfLines={1}>
        {title}
      </AppText>
      {onAction && arrow ? (
        <IconButton icon="arrow-forward" onPress={onAction} size={34} background={colors.background} elevated={false} />
      ) : null}
      {onAction && !arrow && actionLabel ? (
        <Pressable onPress={onAction} hitSlop={8} accessibilityRole="link">
          <AppText variant="label" color={colors.primary}>
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  title: { flex: 1 },
});
