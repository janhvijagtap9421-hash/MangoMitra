import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BulletList } from '@/components/BulletList';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SmartImage } from '@/components/SmartImage';
import { Tag } from '@/components/Tag';
import { useToast } from '@/components/Toast';
import { useApp } from '@/context/AppContext';
import { getArticle, guideArticles } from '@/data/guide';
import { useI18n } from '@/i18n';
import { colors, radius, spacing, useResponsive } from '@/theme';

export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, tl } = useI18n();
  const toast = useToast();
  const { bookmarks, toggleBookmark } = useApp();
  const { contentWidth, gutter } = useResponsive();
  const article = getArticle(id ?? '');

  if (!article) {
    return (
      <Screen header={<Header title={t('guide_cultivation')} />}>
        <EmptyState icon="book-outline" title={t('guide_no_results')} />
      </Screen>
    );
  }

  const key = `article:${article.id}`;
  const saved = bookmarks.includes(key);
  const index = guideArticles.findIndex((a) => a.id === article.id);
  const next = guideArticles[(index + 1) % guideArticles.length];
  const heroHeight = Math.min((contentWidth - gutter * 2) * 0.56, 280);

  const onSave = () => {
    toggleBookmark(key);
    toast(saved ? t('article_save') : t('article_saved'), saved ? 'bookmark-outline' : 'bookmark');
  };

  return (
    <Screen
      header={<Header title={t('guide_cultivation')} />}
      footer={
        <View style={styles.footer}>
          <Button
            title={saved ? t('article_saved') : t('article_save')}
            variant={saved ? 'secondary' : 'primary'}
            icon={saved ? 'bookmark' : 'bookmark-outline'}
            onPress={onSave}
          />
        </View>
      }
    >
      <View>
        <SmartImage imageKey={article.image} style={[styles.hero, { height: heroHeight }]} />
        <View style={[styles.badge, { backgroundColor: article.color }]}>
          <Ionicons name={article.icon} size={22} color={colors.white} />
        </View>
      </View>

      <AppText variant="h1" style={styles.title}>
        {tl(article.title)}
      </AppText>
      <AppText variant="body">{tl(article.summary)}</AppText>
      <View style={styles.meta}>
        <Tag label={t('guide_min_read', { min: article.readMinutes })} tone="neutral" icon="time-outline" />
        <Tag label={t('available_offline')} tone="success" icon="cloud-done-outline" />
      </View>

      {article.sections.map((section, i) => (
        <Card key={i} style={styles.section}>
          <View style={styles.sectionHead}>
            <View style={[styles.num, { backgroundColor: article.color }]}>
              <AppText variant="label" weight="bold" color={colors.white}>
                {i + 1}
              </AppText>
            </View>
            <AppText variant="h3" style={styles.flex}>
              {tl(section.heading)}
            </AppText>
          </View>
          <BulletList items={section.points.map(tl)} color={article.color} icon="checkmark-circle" />
        </Card>
      ))}

      {next && next.id !== article.id ? (
        <Card onPress={() => router.replace(`/article/${next.id}`)} style={styles.next}>
          <View style={[styles.nextIcon, { backgroundColor: next.color }]}>
            <Ionicons name={next.icon} size={18} color={colors.white} />
          </View>
          <View style={styles.flex}>
            <AppText variant="caption">{t('continue')}</AppText>
            <AppText variant="title" numberOfLines={1}>
              {tl(next.title)}
            </AppText>
          </View>
          <Ionicons name="arrow-forward" size={20} color={colors.primary} />
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { width: '100%', borderRadius: radius.xl },
  badge: {
    position: 'absolute',
    bottom: -22,
    left: spacing.lg,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.background,
  },
  title: { marginTop: spacing.xxl, marginBottom: spacing.xs },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.md, marginBottom: spacing.lg },
  section: { marginBottom: spacing.md },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  num: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  next: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm },
  nextIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingTop: spacing.sm, paddingBottom: spacing.md },
});
