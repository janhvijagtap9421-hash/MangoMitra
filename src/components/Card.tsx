import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, shadow, spacing } from '@/theme';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  /** Dark-green accent strip on the left (as in the "Active Farms" design) */
  accent?: string;
  elevated?: boolean;
  accessibilityLabel?: string;
}

export function Card({ children, onPress, style, padded = true, accent, elevated = true, accessibilityLabel }: CardProps) {
  const content = (
    <>
      {accent ? <View style={[styles.accent, { backgroundColor: accent }]} /> : null}
      {children}
    </>
  );
  const base = [styles.card, padded && styles.padded, elevated && shadow(1), accent && styles.withAccent, style];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [...base, pressed && styles.pressed]}
      >
        {content}
      </Pressable>
    );
  }
  return <View style={base}>{content}</View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden' },
  padded: { padding: spacing.lg },
  withAccent: { paddingLeft: spacing.lg + 4 },
  accent: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 5 },
  pressed: { opacity: 0.92, transform: [{ scale: 0.99 }] },
});
