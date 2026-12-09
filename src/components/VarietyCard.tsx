import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useApp } from '@/context/AppContext';
import { useI18n } from '@/i18n';
import { colors, radius, shadow, spacing } from '@/theme';
import type { Variety } from '@/types';
import { AppText } from './AppText';
import { SmartImage } from './SmartImage';

interface VarietyCardProps {
  variety: Variety;
  width: number;
}

/** Card styled after the "Planting" list in the design (rating + heart on image) */
export function VarietyCard({ variety, width }: VarietyCardProps) {
  const { tl, t } = useI18n();
  const { bookmarks, toggleBookmark } = useApp();
  const key = `variety:${variety.id}`;
  const saved = bookmarks.includes(key);

  return (
    <Pressable
      onPress={() => router.push(`/variety/${variety.id}`)}
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, shadow(1), { width }, pressed && { opacity: 0.93 }]}
    >
      <View>
        <SmartImage imageKey={variety.image} style={[styles.image, { height: width * 0.66 }]} />
        <View style={styles.rating}>
          <Ionicons name="star" size={12} color={colors.accent} />
          <AppText variant="caption" weight="semibold" color={colors.white}>
            {variety.rating.toFixed(1)}
          </AppText>
        </View>
        <Pressable
          onPress={() => toggleBookmark(key)}
          hitSlop={8}
          style={styles.heart}
          accessibilityLabel="Save variety"
        >
          <Ionicons name={saved ? 'heart' : 'heart-outline'} size={16} color={saved ? colors.danger : colors.text} />
        </Pressable>
        {variety.recommendedForNashik ? (
          <View style={styles.badge}>
            <AppText variant="caption" weight="semibold" color={colors.white} numberOfLines={1}>
              {t('guide_best_nashik')}
            </AppText>
          </View>
        ) : null}
      </View>
      <View style={styles.body}>
        <AppText variant="title" numberOfLines={1}>
          {tl(variety.name)}
        </AppText>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={13} color={colors.textMuted} />
          <AppText variant="caption" numberOfLines={1} style={styles.flex}>
            {tl(variety.region)}
          </AppText>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <AppText variant="caption" numberOfLines={1} style={styles.flex}>
            {tl(variety.season)}
          </AppText>
        </View>
        <AppText variant="label" weight="semibold" color={colors.primary} style={styles.price}>
          {variety.priceRange}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.xs + 2 },
  image: { width: '100%', borderRadius: radius.md },
  rating: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0,0,0,0.38)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
    maxWidth: '90%',
  },
  body: { paddingHorizontal: spacing.xs, paddingTop: spacing.sm, paddingBottom: spacing.xs, gap: 2 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  flex: { flex: 1 },
  price: { marginTop: 2 },
});
