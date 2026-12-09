import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, ms, radius, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';

interface ToolTileProps {
  icon: IconName;
  label: string;
  color: string;
  background: string;
  onPress: () => void;
  width: number;
}

export function ToolTile({ icon, label, color, background, onPress, width }: ToolTileProps) {
  const box = Math.min(ms(58), width - 8);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.tile, { width }, pressed && styles.pressed]}
    >
      <View style={[styles.iconBox, { width: box, height: box, backgroundColor: background }]}>
        <Ionicons name={icon} size={box * 0.46} color={color} />
      </View>
      <AppText variant="caption" weight="medium" color={colors.text} align="center" numberOfLines={2}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', gap: spacing.xs },
  iconBox: { borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.75, transform: [{ scale: 0.96 }] },
});
