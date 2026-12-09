import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { ListRow } from '@/components/ListRow';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { useToast } from '@/components/Toast';
import { useApp } from '@/context/AppContext';
import { diseases } from '@/data/diseases';
import { getArticle, guideArticles } from '@/data/guide';
import { getVariety, varieties } from '@/data/varieties';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, radius, spacing } from '@/theme';
import type { IconName } from '@/types';
import { relativeTime } from '@/utils/format';

/** Bundled photos ≈ 2.4 MB (see assets/images) */
const BUNDLED_MB = 2.4;
const DEVICE_BUDGET_MB = 50;

export default function OfflineScreen() {
  const { t, tl } = useI18n();
  const toast = useToast();
  const app = useApp();
  const { isOnline, reports, notes, chat, bookmarks, lastSync, sync } = app;
  const [syncing, setSyncing] = useState(false);

  const storageMb = useMemo(() => {
    const userData = JSON.stringify({ reports, notes, chat, bookmarks }).length / (1024 * 1024);
    return BUNDLED_MB + userData + reports.filter((r) => r.imageUri).length * 0.35;
  }, [reports, notes, chat, bookmarks]);

  const items: { icon: IconName; label: TranslationKey; count: number; color: string; href?: string }[] = [
    { icon: 'book-outline', label: 'offline_guides', count: guideArticles.length, color: '#2E7D32', href: '/guide?tab=cultivation' },
    { icon: 'leaf-outline', label: 'offline_diseases', count: diseases.length, color: colors.danger, href: '/guide?tab=diseases' },
    { icon: 'nutrition-outline', label: 'offline_varieties', count: varieties.length, color: colors.accentDark, href: '/guide?tab=varieties' },
    { icon: 'document-text-outline', label: 'offline_reports', count: reports.length, color: '#7B4FBF', href: '/reports' },
    { icon: 'create-outline', label: 'offline_notes', count: notes.length, color: colors.info, href: '/weather' },
    { icon: 'partly-sunny-outline', label: 'offline_weather', count: 7, color: '#F57C00', href: '/weather' },
  ];

  const saved = bookmarks
    .map((b) => {
      const [type, id] = b.split(':');
      if (type === 'article') {
        const a = getArticle(id);
        return a ? { key: b, icon: a.icon, title: tl(a.title), href: `/article/${id}` } : null;
      }
      const v = getVariety(id);
      return v ? { key: b, icon: 'nutrition-outline' as IconName, title: tl(v.name), href: `/variety/${id}` } : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);

  const onSync = async () => {
    setSyncing(true);
    await sync();
    setSyncing(false);
    toast(t('offline_synced'), 'cloud-done-outline');
  };

  return (
    <Screen header={<Header title={t('offline_title')} />}>
      <Card style={[styles.status, { backgroundColor: isOnline ? colors.successSoft : colors.warningSoft }]}>
        <View style={styles.statusRow}>
          <View style={styles.statusIcon}>
            <Ionicons
              name={isOnline ? 'cloud-done' : 'cloud-offline'}
              size={26}
              color={isOnline ? colors.success : colors.warning}
            />
          </View>
          <View style={styles.flex}>
            <AppText variant="title">{isOnline ? t('offline_status_online') : t('offline_status_offline')}</AppText>
            <AppText variant="caption">{t('offline_last_sync', { time: relativeTime(lastSync, t) })}</AppText>
          </View>
        </View>
        <Button
          title={t('offline_sync')}
          icon="sync"
          size="sm"
          variant={isOnline ? 'primary' : 'secondary'}
          loading={syncing}
          disabled={!isOnline}
          onPress={onSync}
          style={styles.syncBtn}
        />
      </Card>

      <AppText variant="body" style={styles.intro}>
        {t('offline_intro')}
      </AppText>

      <Card style={styles.listCard}>
        {items.map((it, i) => (
          <ListRow
            key={it.label}
            icon={it.icon}
            iconColor={it.color}
            iconBg={`${it.color}1A`}
            title={t(it.label)}
            subtitle={t('offline_items', { count: it.count })}
            right={<Ionicons name="checkmark-circle" size={20} color={colors.success} />}
            onPress={it.href ? () => router.push(it.href as never) : undefined}
            last={i === items.length - 1}
          />
        ))}
      </Card>

      <Card style={styles.storage}>
        <View style={styles.storageHead}>
          <AppText variant="title">{t('offline_storage')}</AppText>
          <AppText variant="label" color={colors.primary}>
            {storageMb.toFixed(1)} MB
          </AppText>
        </View>
        <ProgressBar value={(storageMb / DEVICE_BUDGET_MB) * 100} />
      </Card>

      {saved.length ? (
        <>
          <SectionHeader title={t('article_saved')} />
          <View style={styles.saved}>
            {saved.map((s) => (
              <Pressable key={s.key} onPress={() => router.push(s.href as never)} style={styles.savedChip}>
                <Ionicons name={s.icon} size={16} color={colors.primary} />
                <AppText variant="label" numberOfLines={1}>
                  {s.title}
                </AppText>
              </Pressable>
            ))}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  status: { gap: spacing.md },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncBtn: { alignSelf: 'flex-start' },
  intro: { marginTop: spacing.lg, marginBottom: spacing.md },
  listCard: { paddingVertical: spacing.xs },
  storage: { marginTop: spacing.md, gap: spacing.sm },
  storageHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  saved: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  savedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
