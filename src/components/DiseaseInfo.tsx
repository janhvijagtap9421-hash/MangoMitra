import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { getPesticide } from '@/data/pesticides';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, radius, spacing } from '@/theme';
import type { Disease } from '@/types';
import { formatNumber } from '@/utils/format';
import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';
import { InfoSection } from './InfoSection';
import { SectionHeader } from './SectionHeader';
import { Tag } from './Tag';

/** About + symptoms / prevention / treatment + recommended sprays for a disease */
export function DiseaseInfo({ disease }: { disease: Disease }) {
  const { t, tl } = useI18n();
  const sprays = disease.pesticideIds.map(getPesticide).filter((p): p is NonNullable<typeof p> => !!p);
  const healthy = disease.id === 'healthy';

  return (
    <View>
      <Card style={styles.about}>
        <AppText variant="h3" style={styles.aboutTitle}>
          {t('result_about')}
        </AppText>
        <AppText variant="body" color={colors.text}>
          {tl(disease.summary)}
        </AppText>
        <View style={styles.metaGrid}>
          <View style={styles.meta}>
            <Ionicons name="flask-outline" size={16} color={colors.primary} />
            <View style={styles.flex}>
              <AppText variant="caption">{t('result_pathogen')}</AppText>
              <AppText variant="label" style={styles.italic}>
                {disease.pathogen}
              </AppText>
            </View>
          </View>
          <View style={styles.meta}>
            <Ionicons name="calendar-outline" size={16} color={colors.primary} />
            <View style={styles.flex}>
              <AppText variant="caption">{t('result_season')}</AppText>
              <AppText variant="label">{tl(disease.season)}</AppText>
            </View>
          </View>
        </View>
      </Card>

      <InfoSection
        title={t('result_symptoms')}
        icon="eye-outline"
        color={colors.warning}
        background={colors.warningSoft}
        items={disease.symptoms.map(tl)}
      />
      <InfoSection
        title={t('result_causes')}
        icon="cloudy-outline"
        color={colors.info}
        background={colors.infoSoft}
        items={disease.causes.map(tl)}
      />
      <InfoSection
        title={t('result_prevention')}
        icon="shield-checkmark-outline"
        color={colors.success}
        background={colors.successSoft}
        items={disease.prevention.map(tl)}
      />
      {!healthy ? (
        <InfoSection
          title={t('result_treatment')}
          icon="flask-outline"
          color={colors.danger}
          background={colors.dangerSoft}
          items={disease.treatment.map(tl)}
          numbered
        />
      ) : null}
      <InfoSection title={t('result_organic')} icon="leaf-outline" items={disease.organic.map(tl)} />

      {sprays.length ? (
        <>
          <SectionHeader title={t('result_recommended')} />
          <View style={styles.sprays}>
            {sprays.map((p) => (
              <Card key={p.id} style={styles.spray}>
                <View style={styles.sprayHead}>
                  <View style={styles.sprayIcon}>
                    <Ionicons name={p.category === 'organic' ? 'leaf' : 'flask'} size={18} color={colors.primary} />
                  </View>
                  <View style={styles.flex}>
                    <AppText variant="title" numberOfLines={2}>
                      {p.name}
                    </AppText>
                    <AppText variant="caption">{tl(p.note)}</AppText>
                  </View>
                </View>
                <View style={styles.sprayFoot}>
                  <Tag label={t(`cat_${p.category}` as TranslationKey)} tone={p.category === 'organic' ? 'success' : 'primary'} />
                  <AppText variant="label" color={colors.primary}>
                    {t('pest_per_litre', {
                      dose: formatNumber(p.dosePerLitre),
                      unit: t(p.doseUnit === 'g' ? 'unit_g' : 'unit_ml'),
                    })}
                  </AppText>
                </View>
                <Button
                  title={t('result_calc_dose')}
                  size="sm"
                  variant="secondary"
                  icon="calculator-outline"
                  onPress={() => router.push({ pathname: '/pesticide', params: { pesticideId: p.id } })}
                />
              </Card>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  italic: { fontStyle: 'italic' },
  about: { marginBottom: spacing.md },
  aboutTitle: { marginBottom: spacing.sm },
  metaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.md },
  meta: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
    flexGrow: 1,
    flexBasis: 200,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  sprays: { gap: spacing.md },
  spray: { gap: spacing.md },
  sprayHead: { flexDirection: 'row', gap: spacing.md },
  sprayIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sprayFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
