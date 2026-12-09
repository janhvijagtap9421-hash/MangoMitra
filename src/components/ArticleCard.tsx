import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useApp } from '@/context/AppContext';
import { useI18n } from '@/i18n';
import { colors, ms, radius, spacing } from '@/theme';
import type { GuideArticle } from '@/types';
import { AppText } from './AppText';
import { Card } from './Card';
import { SmartImage } from './SmartImage';

export function ArticleCard({ article }: { article: GuideArticle }) {
  const { t, tl } = useI18n();
  const { bookmarks } = useApp();
  const saved = bookmarks.includes(`article:${article.id}`);
  const size = ms(88);

  return (
    <Card onPress={() => router.push(`/article/${article.id}`)} style={styles.card} accessibilityLabel={tl(article.title)}>
      <View style={styles.row}>
        <View>
          <SmartImage imageKey={article.image} style={[styles.img, { width: size, height: size }]} />
          <View style={[styles.iconBadge, { backgroundColor: article.color }]}>
            <Ionicons name={article.icon} size={14} color={colors.white} />
          </View>
        </View>
        <View style={styles.info}>
          <AppText variant="title" numberOfLines={2}>
            {tl(article.title)}
          </AppText>
          <AppText variant="caption" numberOfLines={2}>
            {tl(article.summary)}
          </AppText>
          <View style={styles.meta}>
            <Ionicons name="time-outline" size={13} color={colors.textMuted} />
            <AppText variant="caption">{t('guide_min_read', { min: article.readMinutes })}</AppText>
            <View style={styles.dot} />
            <Ionicons
              name={saved ? 'bookmark' : 'cloud-done-outline'}
              size={13}
              color={saved ? colors.accentDark : colors.success}
            />
            <AppText variant="caption" color={saved ? colors.accentDark : colors.success} numberOfLines={1} style={styles.flex}>
              {saved ? t('article_saved') : t('available_offline')}
            </AppText>
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md },
  row: { flexDirection: 'row', gap: spacing.md },
  img: { borderRadius: radius.md },
  iconBadge: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  info: { flex: 1, gap: 3 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.textMuted, marginHorizontal: 2 },
  flex: { flexShrink: 1 },
});
