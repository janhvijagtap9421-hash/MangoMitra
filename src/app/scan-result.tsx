import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { DiseaseInfo } from '@/components/DiseaseInfo';
import { diseaseTypeTone } from '@/components/DiseaseCard';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { IconButton } from '@/components/IconButton';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { SmartImage } from '@/components/SmartImage';
import { severityTone, Tag } from '@/components/Tag';
import { useToast } from '@/components/Toast';
import type { ImageKey } from '@/constants/images';
import { images } from '@/constants/images';
import { useApp } from '@/context/AppContext';
import { diseaseById } from '@/data/diseases';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, ms, radius, spacing, useResponsive } from '@/theme';
import type { ScanReport } from '@/types';
import { formatDate, formatTime } from '@/utils/format';
import { predictLeaf } from '@/utils/mockAi';

const STEPS: TranslationKey[] = ['result_step_prepare', 'result_step_detect', 'result_step_report'];

export default function ScanResultScreen() {
  const { t, tl } = useI18n();
  const toast = useToast();
  const { reports, addReport, deleteReport } = useApp();
  const { contentWidth, gutter } = useResponsive();
  const params = useLocalSearchParams<{ imageUri?: string; sample?: string; reportId?: string }>();

  const sampleKey = params.sample && params.sample in images ? (params.sample as ImageKey) : undefined;
  const existing = params.reportId ? reports.find((r) => r.id === params.reportId) : undefined;

  const [report, setReport] = useState<ScanReport | undefined>(existing);
  const [step, setStep] = useState(existing ? STEPS.length : 0);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const isNewScan = !params.reportId;

  // Run the (mock) analysis once for a new scan
  useEffect(() => {
    if (!isNewScan) return;
    if (!params.imageUri && !sampleKey) return;
    const timers = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 1600),
      setTimeout(() => {
        const p = predictLeaf({ imageUri: params.imageUri, imageKey: sampleKey });
        const saved = addReport({
          diseaseId: p.diseaseId,
          confidence: p.confidence,
          severity: p.severity,
          imageUri: params.imageUri,
          imageKey: sampleKey,
        });
        setReport(saved);
        setStep(STEPS.length);
        if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      }, 2600),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alternatives = useMemo(
    () => (report ? predictLeaf({ imageUri: report.imageUri, imageKey: report.imageKey }).alternatives : []),
    [report],
  );

  const heroHeight = Math.min((contentWidth - gutter * 2) * 0.68, 320);

  // Report id given but it was deleted / never existed
  if (!isNewScan && !report) {
    return (
      <Screen header={<Header title={t('result_title')} />}>
        <EmptyState icon="document-outline" title={t('reports_empty_title')} />
      </Screen>
    );
  }

  if (!report) {
    return <Analyzing imageUri={params.imageUri} imageKey={sampleKey} step={step} height={heroHeight} />;
  }

  const disease = diseaseById[report.diseaseId];
  const healthy = report.diseaseId === 'healthy';
  const name = tl(disease?.name);

  return (
    <Screen
      header={
        <Header
          title={t('result_title')}
          right={
            <IconButton
              icon="trash-outline"
              color={colors.danger}
              onPress={() => setConfirmDelete(true)}
              accessibilityLabel={t('result_delete')}
            />
          }
        />
      }
      footer={
        <View style={styles.footer}>
          {!healthy ? (
            <Button
              title={t('result_ask_mitra')}
              variant="outline"
              icon="chatbubbles-outline"
              style={styles.flex}
              onPress={() => router.push({ pathname: '/assistant', params: { q: t('result_ask_prompt', { disease: name }) } })}
            />
          ) : null}
          <Button title={t('result_scan_again')} icon="scan" style={styles.flex} onPress={() => router.navigate('/scan')} />
        </View>
      }
    >
      <View style={[styles.hero, { height: heroHeight }]}>
        <SmartImage uri={report.imageUri} imageKey={report.imageUri ? undefined : report.imageKey} style={StyleSheet.absoluteFill} />
        <View style={styles.heroTag}>
          <Ionicons name={healthy ? 'checkmark-circle' : 'alert-circle'} size={14} color={healthy ? colors.success : colors.danger} />
          <AppText variant="caption" weight="semibold" color={colors.text}>
            {t('result_detected')} · {formatDate(report.createdAt, t)}, {formatTime(report.createdAt)}
          </AppText>
        </View>
      </View>

      {/* Main result */}
      <Card style={styles.resultCard}>
        {healthy ? (
          <View style={styles.healthyRow}>
            <View style={styles.healthyIcon}>
              <Ionicons name="happy-outline" size={30} color={colors.success} />
            </View>
            <View style={styles.flex}>
              <AppText variant="h2">{t('result_healthy_title')}</AppText>
              <AppText variant="body">{t('result_healthy_sub')}</AppText>
            </View>
          </View>
        ) : (
          <>
            <AppText variant="h1">{name}</AppText>
            <AppText variant="bodySm" style={styles.italic}>
              {disease?.pathogen}
            </AppText>
          </>
        )}
        <View style={styles.tags}>
          {disease ? <Tag label={t(`type_${disease.type}` as TranslationKey)} tone={diseaseTypeTone[disease.type]} /> : null}
          <Tag
            label={`${t('result_severity')}: ${t(`severity_${report.severity}` as TranslationKey)}`}
            tone={severityTone[report.severity]}
          />
        </View>

        <View style={styles.confRow}>
          <AppText variant="label">{t('result_confidence')}</AppText>
          <AppText variant="h3" color={colors.primary}>
            {report.confidence}%
          </AppText>
        </View>
        <ProgressBar value={report.confidence} color={healthy ? colors.success : colors.primary} />

        {alternatives.length ? (
          <View style={styles.alts}>
            <AppText variant="caption" weight="medium">
              {t('result_alternatives')}
            </AppText>
            {alternatives.map((a) => (
              <View key={a.diseaseId} style={styles.altRow}>
                <AppText variant="bodySm" style={styles.flex} numberOfLines={1}>
                  {tl(diseaseById[a.diseaseId]?.name)}
                </AppText>
                <View style={styles.altBar}>
                  <ProgressBar value={a.confidence * 4} height={5} color={colors.textMuted} track={colors.divider} />
                </View>
                <AppText variant="caption" style={styles.altPct}>
                  {a.confidence}%
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.saved}>
          <Ionicons name="cloud-done-outline" size={16} color={colors.success} />
          <AppText variant="caption" weight="medium" color={colors.success} style={styles.flex}>
            {t('result_saved')}
          </AppText>
        </View>
      </Card>

      {disease ? <DiseaseInfo disease={disease} /> : null}

      <View style={styles.note}>
        <Ionicons name="information-circle-outline" size={18} color={colors.info} />
        <AppText variant="caption" color={colors.textSecondary} style={styles.flex}>
          {t('result_ai_note')}
        </AppText>
      </View>

      <ConfirmDialog
        visible={confirmDelete}
        title={t('result_delete')}
        message={t('result_delete_confirm')}
        confirmLabel={t('delete')}
        icon="trash-outline"
        destructive
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => {
          setConfirmDelete(false);
          deleteReport(report.id);
          toast(t('result_delete'), 'trash-outline');
          if (router.canGoBack()) router.back();
          else router.replace('/reports');
        }}
      />
    </Screen>
  );
}

/** Animated "analyzing" state with a moving scan line */
function Analyzing({ imageUri, imageKey, step, height }: { imageUri?: string; imageKey?: ImageKey; step: number; height: number }) {
  const { t } = useI18n();
  const line = useState(() => new Animated.Value(0))[0];
  const pulse = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(line, { toValue: 1, duration: 1300, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(line, { toValue: 0, duration: 1300, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    const p = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 900, useNativeDriver: true }),
      ]),
    );
    a.start();
    p.start();
    return () => {
      a.stop();
      p.stop();
    };
  }, [line, pulse]);

  const size = Math.min(height * 1.1, 340);

  return (
    <Screen header={<Header title={t('result_title')} right={null} />} scroll={false} contentStyle={styles.center}>
      <View style={[styles.scanBox, { width: size, height: size }]}>
        <SmartImage uri={imageUri} imageKey={imageKey} style={StyleSheet.absoluteFill} />
        <View style={styles.scanTint} />
        <Animated.View
          style={[
            styles.scanLine,
            { transform: [{ translateY: line.interpolate({ inputRange: [0, 1], outputRange: [8, size - 12] }) }] },
          ]}
        />
      </View>
      <Animated.View style={{ opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }) }}>
        <AppText variant="h2" align="center" style={styles.analyzingTitle}>
          {t('result_analyzing')}
        </AppText>
      </Animated.View>
      <Card style={styles.steps}>
        {STEPS.map((key, i) => {
          const done = step > i;
          const active = step === i;
          return (
            <View key={key} style={styles.stepRow}>
              <View style={[styles.stepDot, done && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
                {done ? (
                  <Ionicons name="checkmark" size={14} color={colors.white} />
                ) : active ? (
                  <ActivityIndicator size="small" color={colors.primary} />
                ) : null}
              </View>
              <AppText variant="body" color={done || active ? colors.text : colors.textMuted}>
                {t(key)}
              </AppText>
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  italic: { fontStyle: 'italic' },
  center: { alignItems: 'center', justifyContent: 'center', paddingBottom: spacing.xxl },
  hero: { borderRadius: radius.xl, overflow: 'hidden', backgroundColor: colors.primarySoft },
  heroTag: {
    position: 'absolute',
    left: spacing.md,
    top: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    maxWidth: '90%',
  },
  resultCard: { marginTop: -spacing.xl, marginHorizontal: spacing.sm, marginBottom: spacing.md, gap: spacing.xs },
  healthyRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  healthyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.successSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.xs },
  confRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.md },
  alts: { marginTop: spacing.md, gap: 6 },
  altRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  altBar: { width: ms(70) },
  altPct: { width: 34, textAlign: 'right' },
  saved: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: spacing.md,
    backgroundColor: colors.successSoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
  },
  note: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.infoSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  footer: { flexDirection: 'row', gap: spacing.sm, paddingTop: spacing.sm, paddingBottom: spacing.md },
  scanBox: { borderRadius: radius.xl, overflow: 'hidden', backgroundColor: colors.primarySoft },
  scanTint: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(15,91,46,0.18)' },
  scanLine: {
    position: 'absolute',
    left: 10,
    right: 10,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 6,
  },
  analyzingTitle: { marginTop: spacing.xl, marginBottom: spacing.lg },
  steps: { width: '100%', maxWidth: 380, gap: spacing.md },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stepDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
