import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors } from '@/theme';

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  color?: string;
  track?: string;
  height?: number;
}

export function ProgressBar({ value, color = colors.primary, track = colors.primarySoft, height = 8 }: ProgressBarProps) {
  // Start at the real value so the bar is correct even before/without animation frames
  const anim = useState(() => new Animated.Value(Math.max(0, Math.min(100, value))))[0];

  useEffect(() => {
    Animated.timing(anim, { toValue: Math.max(0, Math.min(100, value)), duration: 700, useNativeDriver: false }).start();
  }, [value, anim]);

  const width = anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });

  return (
    <View style={[styles.track, { backgroundColor: track, height, borderRadius: height / 2 }]}>
      <Animated.View style={[styles.fill, { width, backgroundColor: color, borderRadius: height / 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', overflow: 'hidden' },
  fill: { height: '100%' },
});
