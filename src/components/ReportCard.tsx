import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { diseaseById } from '@/data/diseases';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, ms, radius, spacing } from '@/theme';
import type { ScanReport } from '@/types';
import { formatDate, formatTime } from '@/utils/format';
import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';
import { SmartImage } from './SmartImage';
import { severityTone, Tag } from './Tag';

/** Report card styled after the "Active Farms" list in the design */
export function ReportCard({ report }: { report: ScanReport }) {
  const { t, tl } = useI18n();
  const disease = diseaseById[report.diseaseId];
  const healthy = report.diseaseId === 'healthy';
  const thumb = ms(86);
  const open = () => router.push({ pathname: '/scan-result', params: { reportId: report.id } });

  return (
    <Card accent={healthy ? colors.success : colors.primary} style={styles.card} onPress={open}>
      <View style={styles.row}>
        <SmartImage
          uri={report.imageUri}
          imageKey={report.imageUri ? undefined : report.imageKey}
          style={[styles.thumb, { width: thumb, height: thumb }]}
        />
        <View style={styles.info}>
          <View style={styles.titleRow}>
            <AppText variant="title" numberOfLines={1} style={styles.flex}>
              {disease ? tl(disease.name) : report.diseaseId}
            </AppText>
            <Tag label={t(`severity_${report.severity}` as TranslationKey)} tone={severityTone[report.severity]} />
          </View>
          <View style={styles.metaRow}>
            <AppText variant="bodySm" weight="medium" color={colors.primary}>
              {t('result_confidence')}
            </AppText>
            <AppText variant="label" weight="semibold">
              {report.confidence}%
            </AppText>
          </View>
          <View style={styles.metaRow}>
            <AppText variant="caption">{formatDate(report.createdAt, t)}</AppText>
            <AppText variant="caption">{formatTime(report.createdAt)}</AppText>
          </View>
          <Button title={t('view_details')} size="sm" onPress={open} style={styles.btn} />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, paddingLeft: spacing.md + 6 },
  row: { flexDirection: 'row', gap: spacing.md },
  thumb: { borderRadius: radius.md },
  info: { flex: 1, gap: 3 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  flex: { flex: 1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  btn: { marginTop: spacing.xs },
});
