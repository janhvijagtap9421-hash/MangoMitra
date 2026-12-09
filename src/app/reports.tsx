import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Chip } from '@/components/Chip';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { IconButton } from '@/components/IconButton';
import { ReportCard } from '@/components/ReportCard';
import { Screen } from '@/components/Screen';
import { useApp } from '@/context/AppContext';
import { useI18n } from '@/i18n';
import { colors, spacing, useResponsive } from '@/theme';

type Filter = 'all' | 'diseased' | 'healthy';

export default function ReportsScreen() {
  const { t } = useI18n();
  const { reports, clearReports } = useApp();
  const { isTablet } = useResponsive();
  const [filter, setFilter] = useState<Filter>('all');
  const [confirm, setConfirm] = useState(false);

  const list = useMemo(
    () =>
      reports.filter((r) =>
        filter === 'all' ? true : filter === 'healthy' ? r.diseaseId === 'healthy' : r.diseaseId !== 'healthy',
      ),
    [reports, filter],
  );

  return (
    <Screen
      header={
        <Header
          title={t('reports_title')}
          right={
            <IconButton
              icon="trash-outline"
              color={colors.danger}
              disabled={reports.length === 0}
              onPress={() => setConfirm(true)}
              accessibilityLabel={t('reports_clear')}
            />
          }
        />
      }
    >
      <View style={styles.filters}>
        {(['all', 'diseased', 'healthy'] as Filter[]).map((f) => (
          <Chip key={f} label={t(`reports_filter_${f}`)} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>
      {reports.length ? (
        <AppText variant="caption" style={styles.count}>
          {t('reports_count', { count: reports.length })} · {t('available_offline')}
        </AppText>
      ) : null}

      {list.length === 0 ? (
        <EmptyState
          icon="document-text-outline"
          title={t('reports_empty_title')}
          subtitle={t('reports_empty_sub')}
          actionLabel={t('home_scan_cta')}
          onAction={() => router.navigate('/scan')}
        />
      ) : (
        <View style={[styles.list, isTablet && styles.twoCol]}>
          {list.map((r) => (
            <View key={r.id} style={isTablet ? styles.half : undefined}>
              <ReportCard report={r} />
            </View>
          ))}
        </View>
      )}

      <ConfirmDialog
        visible={confirm}
        title={t('reports_clear')}
        message={t('reports_clear_confirm')}
        icon="trash-outline"
        destructive
        confirmLabel={t('delete')}
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          clearReports();
          setConfirm(false);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  count: { marginTop: spacing.md, marginBottom: spacing.sm },
  list: { gap: spacing.md, marginTop: spacing.sm },
  twoCol: { flexDirection: 'row', flexWrap: 'wrap' },
  half: { width: '48.5%' },
});
