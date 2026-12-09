import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getCurrentWeather, weatherIcon } from '@/data/weather';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, ms, radius, spacing } from '@/theme';
import type { WeatherCondition } from '@/types';
import { formatDate } from '@/utils/format';
import { AppText } from './AppText';

interface WeatherCardProps {
  onPress?: () => void;
}

/** Composite weather glyph like the design (sun peeking behind a cloud) */
export function WeatherGlyph({ condition, size = 64 }: { condition: WeatherCondition; size?: number }) {
  const showCloud = condition === 'partly_cloudy' || condition === 'cloudy' || condition === 'rain';
  const sunVisible = condition === 'sunny' || condition === 'partly_cloudy';
  if (condition === 'night_clear') {
    return <Ionicons name="moon" size={size * 0.8} color="#FFE39A" />;
  }
  return (
    <View style={{ width: size * 1.2, height: size }}>
      {sunVisible ? (
        <Ionicons
          name="sunny"
          size={size * 0.78}
          color={colors.accent}
          style={{ position: 'absolute', right: 0, top: 0 }}
        />
      ) : null}
      {showCloud ? (
        <Ionicons
          name={condition === 'rain' ? 'rainy' : 'cloud'}
          size={size * 0.8}
          color={condition === 'rain' ? '#D6E6F5' : '#EEF3F0'}
          style={{ position: 'absolute', left: 0, bottom: 0 }}
        />
      ) : null}
    </View>
  );
}

/** The dark green "Today's Weather" card from the reference design */
export function WeatherCard({ onPress }: WeatherCardProps) {
  const { t } = useI18n();
  const w = useMemo(() => getCurrentWeather(), []);
  const condKey = `cond_${w.condition}` as TranslationKey;

  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined}>
      {({ pressed }) => (
        <LinearGradient
          colors={[colors.primaryLight, colors.primary, colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, pressed && { opacity: 0.95 }]}
        >
          <View style={styles.top}>
            <View style={styles.flex}>
              <AppText variant="bodySm" color="rgba(255,255,255,0.85)">
                {w.location}, {formatDate(new Date(), t)}
              </AppText>
              <AppText variant="display" color={colors.white} style={styles.temp}>
                {w.temp}°C
              </AppText>
              <AppText variant="body" color={colors.white}>
                {t('weather_humidity')} {w.humidity}%
              </AppText>
            </View>
            <View style={styles.right}>
              <WeatherGlyph condition={w.condition} size={ms(62)} />
              <AppText variant="body" color={colors.white} style={styles.cond}>
                {t(condKey)}
              </AppText>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.adviceRow}>
            <Ionicons name={w.spray === 'avoid' ? 'warning' : 'leaf'} size={16} color={colors.accent} />
            <AppText variant="bodySm" color={colors.white} style={styles.flex}>
              {w.spray === 'good' ? t('weather_advice_good_day') : t(w.spray === 'avoid' ? 'spray_avoid' : 'spray_moderate')}
            </AppText>
            {onPress ? <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.8)" /> : null}
          </View>
          <View style={[styles.bubble, { backgroundColor: weatherIcon[w.condition].color }]} />
        </LinearGradient>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.xl, padding: spacing.lg, overflow: 'hidden' },
  top: { flexDirection: 'row', alignItems: 'flex-start' },
  flex: { flex: 1 },
  temp: { marginTop: spacing.xs, marginBottom: spacing.xxs },
  right: { alignItems: 'flex-end', justifyContent: 'space-between', alignSelf: 'stretch' },
  cond: { marginTop: spacing.sm },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.18)', marginVertical: spacing.md },
  adviceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  bubble: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    right: -60,
    top: -70,
    opacity: 0.12,
  },
});
