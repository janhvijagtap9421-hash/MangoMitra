import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BulletList } from '@/components/BulletList';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { NotificationBell } from '@/components/Header';
import { ReportCard } from '@/components/ReportCard';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { SmartImage } from '@/components/SmartImage';
import { useToast } from '@/components/Toast';
import { ToolTile } from '@/components/ToolTile';
import { VarietyCard } from '@/components/VarietyCard';
import { WeatherCard } from '@/components/WeatherCard';
import { useApp } from '@/context/AppContext';
import { tipKeys } from '@/data/demo';
import { growthStages, stageByMonth } from '@/data/farming';
import { varieties } from '@/data/varieties';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, gridItemWidth, ms, radius, spacing, useResponsive } from '@/theme';
import type { IconName } from '@/types';

interface Tool {
  key: string;
  label: TranslationKey;
  icon: IconName;
  color: string;
  bg: string;
  href: Href;
}

const TOOLS: Tool[] = [
  { key: 'scan', label: 'tool_scan', icon: 'scan-outline', color: colors.primary, bg: colors.primarySoft, href: '/scan' },
  { key: 'fert', label: 'tool_fertilizer', icon: 'flask-outline', color: '#8A6236', bg: '#F5ECDF', href: '/fertilizer' },
  { key: 'pest', label: 'tool_pesticide', icon: 'calculator-outline', color: '#C2531B', bg: '#FDEBDD', href: '/pesticide' },
  { key: 'weather', label: 'tool_weather', icon: 'partly-sunny-outline', color: colors.accentDark, bg: colors.accentSoft, href: '/weather' },
  { key: 'chat', label: 'tool_assistant', icon: 'chatbubbles-outline', color: colors.info, bg: colors.infoSoft, href: '/assistant' },
  { key: 'guide', label: 'tool_guide', icon: 'book-outline', color: '#2E7D32', bg: '#E3F1E4', href: '/guide' },
  { key: 'reports', label: 'tool_reports', icon: 'document-text-outline', color: '#7B4FBF', bg: '#EFE8FA', href: '/reports' },
  { key: 'offline', label: 'tool_offline', icon: 'cloud-download-outline', color: '#00897B', bg: '#E0F2EF', href: '/offline' },
];

/** Rotates through the tips once per day */
function tipOfTheDay() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0).getTime();
  const day = Math.floor((now.getTime() - start) / 86400000);
  return tipKeys[day % tipKeys.length];
}

export default function HomeScreen() {
  const { t, tl } = useI18n();
  const { profile, reports, sync } = useApp();
  const toast = useToast();
  const { contentWidth, gutter, toolColumns, isTablet } = useResponsive();
  const [refreshing, setRefreshing] = useState(false);

  const inner = contentWidth - gutter * 2;
  const toolGap = spacing.sm;
  const toolWidth = gridItemWidth(inner - spacing.md * 2, toolColumns, toolGap);
  const varietyWidth = Math.max(160, Math.min(230, inner * 0.46));

  const hour = new Date().getHours();
  const greeting = t(hour < 12 ? 'home_greeting_morning' : hour < 17 ? 'home_greeting_afternoon' : 'home_greeting_evening');
  const firstName = profile.name.split(' ')[0];

  const stage = useMemo(() => {
    const id = stageByMonth[new Date().getMonth()];
    return growthStages.find((s) => s.id === id) ?? growthStages[0];
  }, []);

  const [tip] = useState(tipOfTheDay);

  const onRefresh = async () => {
    setRefreshing(true);
    await sync();
    setRefreshing(false);
    toast(t('offline_synced'), 'cloud-done-outline');
  };

  return (
    <Screen
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />}
      header={
        <View style={styles.topRow}>
          <Pressable onPress={() => router.push('/profile')} style={styles.avatar} accessibilityLabel={t('tab_profile')}>
            <AppText variant="title" color={colors.white}>
              {profile.name.charAt(0)}
            </AppText>
          </Pressable>
          <View style={styles.flex}>
            <AppText variant="h3" numberOfLines={1}>
              {greeting}, {firstName} 👋
            </AppText>
            <View style={styles.locRow}>
              <Ionicons name="location" size={13} color={colors.primary} />
              <AppText variant="caption" numberOfLines={1}>
                {profile.village}, {t('home_location')}
              </AppText>
            </View>
          </View>
          <NotificationBell />
        </View>
      }
    >
      <WeatherCard onPress={() => router.push('/weather')} />

      {/* Scan hero */}
      <Pressable onPress={() => router.push('/scan')} accessibilityRole="button" style={styles.scanHero}>
        <SmartImage imageKey="leaves_healthy" style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={['rgba(10,67,34,0.92)', 'rgba(10,67,34,0.55)', 'rgba(10,67,34,0.1)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.scanContent}>
          <View style={styles.scanBadge}>
            <Ionicons name="sparkles" size={12} color={colors.text} />
            <AppText variant="caption" weight="semibold" color={colors.text}>
              AI
            </AppText>
          </View>
          <AppText variant="h2" color={colors.white} style={styles.scanTitle}>
            {t('home_scan_title')}
          </AppText>
          <AppText variant="bodySm" color="rgba(255,255,255,0.9)" style={styles.scanSub}>
            {t('home_scan_sub')}
          </AppText>
          <Button
            title={t('home_scan_cta')}
            variant="accent"
            size="sm"
            icon="camera"
            fullWidth={false}
            onPress={() => router.push('/scan')}
          />
        </View>
      </Pressable>

      {/* Tools */}
      <SectionHeader title={t('home_tools')} />
      <Card style={styles.toolsCard}>
        <View style={[styles.toolsGrid, { gap: toolGap }]}>
          {TOOLS.map((tool) => (
            <ToolTile
              key={tool.key}
              icon={tool.icon}
              label={t(tool.label)}
              color={tool.color}
              background={tool.bg}
              width={toolWidth}
              onPress={() => router.push(tool.href)}
            />
          ))}
        </View>
      </Card>

      {/* Seasonal advisory */}
      <SectionHeader title={t('home_seasonal')} />
      <Card accent={colors.accent}>
        <View style={styles.stageHead}>
          <View style={styles.stageIcon}>
            <Ionicons name={stage.icon} size={22} color={colors.accentDark} />
          </View>
          <View style={styles.flex}>
            <AppText variant="caption">{t('home_current_stage')}</AppText>
            <AppText variant="h3">{tl(stage.name)}</AppText>
          </View>
          <View style={styles.monthPill}>
            <AppText variant="caption" weight="semibold" color={colors.primary}>
              {tl(stage.months)}
            </AppText>
          </View>
        </View>
        <BulletList items={stage.advice.slice(0, 2).map(tl)} icon="checkmark-circle" />
        <Button
          title={t('tool_fertilizer')}
          variant="secondary"
          size="sm"
          icon="flask-outline"
          onPress={() => router.push({ pathname: '/fertilizer', params: { stage: stage.id } })}
          style={styles.stageBtn}
        />
      </Card>

      {/* Recent reports */}
      <SectionHeader title={t('home_recent_reports')} actionLabel={t('view_all')} onAction={() => router.push('/reports')} />
      {reports.length === 0 ? (
        <Card>
          <AppText variant="body" align="center">
            {t('home_no_reports')}
          </AppText>
        </Card>
      ) : (
        <View style={[styles.reportGrid, isTablet && styles.reportGridTablet]}>
          {reports.slice(0, isTablet ? 4 : 2).map((r) => (
            <View key={r.id} style={isTablet ? styles.half : undefined}>
              <ReportCard report={r} />
            </View>
          ))}
        </View>
      )}

      {/* Varieties */}
      <SectionHeader title={t('home_varieties')} actionLabel={t('view_all')} onAction={() => router.push('/guide')} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.hList, { paddingHorizontal: gutter }]}
        style={{ marginHorizontal: -gutter }}
      >
        {varieties.map((v) => (
          <VarietyCard key={v.id} variety={v} width={varietyWidth} />
        ))}
      </ScrollView>

      {/* Tip */}
      <Card style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <Ionicons name="bulb" size={22} color={colors.accentDark} />
        </View>
        <View style={styles.flex}>
          <AppText variant="label" color={colors.accentDark}>
            {t('home_tip_title')}
          </AppText>
          <AppText variant="body" color={colors.text}>
            {t(tip)}
          </AppText>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingTop: spacing.sm, paddingBottom: spacing.md },
  avatar: {
    width: ms(44),
    height: ms(44),
    borderRadius: ms(22),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  scanHero: { marginTop: spacing.lg, borderRadius: radius.xl, overflow: 'hidden', minHeight: ms(170) },
  scanContent: { padding: spacing.lg, maxWidth: '78%', alignItems: 'flex-start' },
  scanBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  scanTitle: { marginTop: spacing.sm },
  scanSub: { marginTop: 2, marginBottom: spacing.md },
  toolsCard: { padding: spacing.md },
  toolsGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.lg },
  stageHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  stageIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthPill: { backgroundColor: colors.primarySoft, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4, maxWidth: '38%' },
  stageBtn: { marginTop: spacing.lg },
  reportGrid: { gap: spacing.md },
  reportGridTablet: { flexDirection: 'row', flexWrap: 'wrap' },
  half: { width: '48.5%' },
  hList: { gap: spacing.md, paddingBottom: spacing.sm, paddingTop: 2 },
  tipCard: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl, backgroundColor: colors.accentSoft },
  tipIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
