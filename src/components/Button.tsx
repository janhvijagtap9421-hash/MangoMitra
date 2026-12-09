import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { ActivityIndicator, Platform, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, ms, radius, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  /** Icon inside a white circle, like the "Add New Note" button in the design */
  iconCircle?: boolean;
  iconRight?: IconName;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

const palette: Record<Variant, { bg: string; fg: string; border?: string }> = {
  primary: { bg: colors.primary, fg: colors.white },
  secondary: { bg: colors.primarySoft, fg: colors.primary },
  outline: { bg: colors.surface, fg: colors.primary, border: colors.primary },
  ghost: { bg: 'transparent', fg: colors.primary },
  accent: { bg: colors.accent, fg: colors.text },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
};

const heights: Record<Size, number> = { sm: ms(38), md: ms(48), lg: ms(54) };

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconCircle,
  iconRight,
  loading,
  disabled,
  fullWidth = true,
  style,
}: ButtonProps) {
  const p = palette[variant];
  const h = heights[size];
  const iconSize = size === 'sm' ? ms(16) : ms(19);

  const handlePress = () => {
    if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
    onPress?.();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      style={({ pressed }) => [
        styles.btn,
        {
          height: h,
          backgroundColor: p.bg,
          borderColor: p.border ?? 'transparent',
          paddingHorizontal: size === 'sm' ? spacing.md : spacing.xl,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        pressed && styles.pressed,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <View style={styles.content}>
          {icon ? (
            iconCircle ? (
              <View style={[styles.iconCircle, { width: iconSize + 6, height: iconSize + 6 }]}>
                <Ionicons name={icon} size={iconSize - 2} color={p.bg === 'transparent' ? colors.primary : p.bg} />
              </View>
            ) : (
              <Ionicons name={icon} size={iconSize} color={p.fg} />
            )
          ) : null}
          <AppText
            variant={size === 'sm' ? 'label' : 'button'}
            color={p.fg}
            numberOfLines={1}
            style={styles.title}
          >
            {title}
          </AppText>
          {iconRight ? <Ionicons name={iconRight} size={iconSize} color={p.fg} /> : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: radius.pill,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, maxWidth: '100%' },
  title: { flexShrink: 1 },
  iconCircle: {
    borderRadius: 999,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  disabled: { opacity: 0.5 },
});
