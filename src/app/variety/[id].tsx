import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BulletList } from '@/components/BulletList';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { IconButton } from '@/components/IconButton';
import { Screen } from '@/components/Screen';
import { SmartImage } from '@/components/SmartImage';
import { Tag } from '@/components/Tag';
import { useApp } from '@/context/AppContext';
import { getVariety, varieties } from '@/data/varieties';
import { useI18n } from '@/i18n';
import { colors, gridItemWidth, ms, radius, spacing, useResponsive } from '@/theme';

/** Styled after the "Farm Details" reference screen */
export default function VarietyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, tl } = useI18n();
  const { bookmarks, toggleBookmark } = useApp();
  const { contentWidth, gutter } = useResponsive();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const variety = getVariety(id ?? '');

  if (!variety) {
    return (
      <Screen header={<Header title={t('variety_details')} />}>
        <EmptyState icon="leaf-outline" title={t('guide_no_results')} />
      </Screen>
    );
  }

  const key = `variety:${variety.id}`;
  const saved = bookmarks.includes(key);
  const inner = contentWidth - gutter * 2;
  const heroHeight = Math.min(inner * 0.72, 340);
  const thumb = Math.min(ms(62), (inner - spacing.sm * 4) / 5);
  const attrWidth = gridItemWidth(inner - spacing.lg * 2, 2, spacing.sm);
  const name = tl(variety.name);
  const others = varieties.filter((v) => v.id !== variety.id);

  return (
    <Screen
      header={
        <Header
          title={t('variety_details')}
          right={
            <IconButton
              icon={saved ? 'heart' : 'heart-outline'}
              color={saved ? colors.danger : colors.text}
              onPress={() => toggleBookmark(key)}
              accessibilityLabel="Save variety"
            />
          }
        />
      }
      footer={
        <View style={styles.footer}>
          <Button
            title={t('variety_ask', { name })}
            icon="add"
            iconCircle
            onPress={() => router.push({ pathname: '/assistant', params: { q: t('variety_ask_prompt', { name }) } })}
          />
        </View>
      }
    >
      {/* Gallery */}
      <View style={[styles.stage, { height: heroHeight }]}>
        <SmartImage imageKey={variety.gallery[active] ?? variety.image} style={styles.stageImg} />
        <View style={styles.pedestal} />
      </View>
      <View style={styles.thumbs}>
        {variety.gallery.map((img, i) => (
          <Pressable
            key={`${img}-${i}`}
            onPress={() => setActive(i)}
            style={[styles.thumbWrap, i === active && styles.thumbActive]}
            accessibilityLabel={`Image ${i + 1}`}
          >
            <SmartImage imageKey={img} style={{ width: thumb, height: thumb, borderRadius: radius.sm }} />
          </Pressable>
        ))}
      </View>

      {/* Details */}
      <Card style={styles.details}>
        <View style={styles.titleRow}>
          <View style={styles.flex}>
            <AppText variant="h2">{name}</AppText>
            {variety.recommendedForNashik ? (
              <AppText variant="label" color={colors.primary}>
                {t('guide_best_nashik')}
              </AppText>
            ) : (
              <AppText variant="label" color={colors.textMuted}>
                {tl(variety.region)}
              </AppText>
            )}
          </View>
          <View style={styles.priceBox}>
            <AppText variant="caption">{t('variety_price')}</AppText>
            <AppText variant="h3" color={colors.primary}>
              {variety.priceRange}
            </AppText>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="star" size={15} color={colors.accent} />
          <AppText variant="label">
            {variety.rating.toFixed(1)} ({variety.reviews})
          </AppText>
          <View style={styles.sep} />
          <Ionicons name="calendar-outline" size={15} color={colors.textMuted} />
          <AppText variant="bodySm" numberOfLines={1} style={styles.flex}>
            {tl(variety.season)}
          </AppText>
        </View>

        <View style={styles.attrs}>
          {variety.attributes.map((a, i) => (
            <View key={i} style={[styles.attr, { width: attrWidth }]}>
              <View style={styles.attrIcon}>
                <Ionicons name={a.icon} size={18} color={colors.primary} />
              </View>
              <View style={styles.flex}>
                <AppText variant="caption" numberOfLines={1}>
                  {tl(a.label)}
                </AppText>
                <AppText variant="label" numberOfLines={2}>
                  {tl(a.value)}
                </AppText>
              </View>
            </View>
          ))}
        </View>

        <AppText variant="h3" style={styles.sectionTitle}>
          {t('variety_description')}
        </AppText>
        <AppText variant="body" numberOfLines={expanded ? undefined : 3}>
          {tl(variety.description)}
        </AppText>
        <Pressable onPress={() => setExpanded((e) => !e)} hitSlop={6}>
          <AppText variant="label" color={colors.primary} style={styles.readMore}>
            {expanded ? t('read_less') : t('read_more')}
          </AppText>
        </Pressable>

        <AppText variant="h3" style={styles.sectionTitle}>
          {t('variety_ideal')}
        </AppText>
        <BulletList items={variety.idealConditions.map(tl)} icon="checkmark-circle" />
      </Card>

      {/* Related */}
      <AppText variant="h3" style={styles.relatedTitle}>
        {t('variety_related')}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={[styles.related, { paddingHorizontal: gutter }]}
      >
        {others.map((v) => (
          <Pressable key={v.id} onPress={() => router.replace(`/variety/${v.id}`)} style={styles.relatedItem}>
            <SmartImage imageKey={v.image} style={styles.relatedImg} />
            <AppText variant="caption" weight="medium" color={colors.text} numberOfLines={1} align="center">
              {tl(v.name)}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
      {saved ? (
        <View style={styles.savedRow}>
          <Tag label={t('available_offline')} tone="success" icon="cloud-done-outline" />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stage: { alignItems: 'center', justifyContent: 'flex-end' },
  stageImg: { width: '86%', height: '88%', borderRadius: radius.xl, position: 'absolute', top: 0 },
  pedestal: {
    width: '70%',
    height: 18,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.primary,
    opacity: 0.35,
  },
  thumbs: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginVertical: spacing.lg },
  thumbWrap: { borderRadius: radius.sm + 3, borderWidth: 2, borderColor: 'transparent', padding: 1 },
  thumbActive: { borderColor: colors.primary },
  details: { gap: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  priceBox: { alignItems: 'flex-end', maxWidth: '45%' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: spacing.xs },
  sep: { width: 1, height: 14, backgroundColor: colors.border, marginHorizontal: 4 },
  attrs: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  attr: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  attrIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.xs },
  readMore: { marginTop: 4 },
  relatedTitle: { marginTop: spacing.xl, marginBottom: spacing.md },
  related: { gap: spacing.md },
  relatedItem: { width: ms(84), gap: 4 },
  relatedImg: { width: ms(84), height: ms(84), borderRadius: radius.md },
  savedRow: { marginTop: spacing.lg, alignItems: 'flex-start' },
  footer: { paddingTop: spacing.sm, paddingBottom: spacing.md },
});
