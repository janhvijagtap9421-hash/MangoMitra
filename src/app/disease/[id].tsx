import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { diseaseTypeTone } from '@/components/DiseaseCard';
import { DiseaseInfo } from '@/components/DiseaseInfo';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SmartImage } from '@/components/SmartImage';
import { severityTone, Tag } from '@/components/Tag';
import { getDisease } from '@/data/diseases';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { radius, spacing, useResponsive } from '@/theme';

export default function DiseaseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, tl } = useI18n();
  const { contentWidth, gutter } = useResponsive();
  const disease = getDisease(id ?? '');

  if (!disease) {
    return (
      <Screen header={<Header title={t('disease_detail')} />}>
        <EmptyState icon="leaf-outline" title={t('guide_no_results')} />
      </Screen>
    );
  }

  const heroHeight = Math.min((contentWidth - gutter * 2) * 0.62, 300);

  return (
    <Screen
      header={<Header title={t('disease_detail')} />}
      footer={
        <View style={styles.footer}>
          <Button title={t('home_scan_cta')} icon="scan" onPress={() => router.navigate('/scan')} />
        </View>
      }
    >
      <SmartImage
        imageKey={disease.image}
        fallbackIcon={disease.type === 'pest' ? 'bug' : 'leaf'}
        style={[styles.hero, { height: heroHeight }]}
      />
      <Card style={styles.titleCard}>
        <AppText variant="h1">{tl(disease.name)}</AppText>
        <AppText variant="bodySm" style={styles.italic}>
          {disease.pathogen}
        </AppText>
        <View style={styles.tags}>
          <Tag label={t(`type_${disease.type}` as TranslationKey)} tone={diseaseTypeTone[disease.type]} />
          <Tag
            label={`${t('result_severity')}: ${t(`severity_${disease.severity}` as TranslationKey)}`}
            tone={severityTone[disease.severity]}
          />
        </View>
      </Card>
      <DiseaseInfo disease={disease} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', borderRadius: radius.xl },
  italic: { fontStyle: 'italic' },
  titleCard: { marginTop: -spacing.xl, marginHorizontal: spacing.sm, marginBottom: spacing.md, gap: 2 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.sm },
  footer: { paddingTop: spacing.sm, paddingBottom: spacing.md },
});
