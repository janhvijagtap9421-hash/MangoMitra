import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { colors, ms, radius, shadow } from '@/theme';
import { AppText } from './AppText';

interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** Pill toggle with a sliding green indicator (Farming / Nursery style) */
export function SegmentedControl<T extends string>({ options, value, onChange }: SegmentedControlProps<T>) {
  const [width, setWidth] = useState(0);
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  const anim = useState(() => new Animated.Value(index))[0];
  const PAD = 5;
  const segment = width > 0 ? (width - PAD * 2) / options.length : 0;

  useEffect(() => {
    Animated.spring(anim, { toValue: index, useNativeDriver: true, speed: 18, bounciness: 6 }).start();
  }, [index, anim]);

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  return (
    <View style={[styles.wrap, shadow(1)]} onLayout={onLayout} accessibilityRole="tablist">
      {segment > 0 ? (
        <Animated.View
          style={[
            styles.indicator,
            {
              width: segment,
              left: PAD,
              transform: [{ translateX: Animated.multiply(anim, segment) }],
            },
          ]}
        />
      ) : null}
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            style={styles.option}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <AppText
              variant="label"
              weight={active ? 'semibold' : 'medium'}
              color={active ? colors.white : colors.text}
              numberOfLines={1}
            >
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    padding: 5,
    height: ms(52),
  },
  indicator: {
    position: 'absolute',
    top: 5,
    bottom: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  option: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
});
