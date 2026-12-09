import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useRef, useState } from 'react';
import { StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { AppText } from '@/components/AppText';
import { BulletList } from '@/components/BulletList';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { Stepper } from '@/components/Stepper';
import { useApp } from '@/context/AppContext';
import { growthStages, soilTypes, stageByMonth } from '@/data/farming';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, radius, spacing } from '@/theme';
import type { GrowthStageId, SoilTypeId } from '@/types';
import { formatMass, formatNumber } from '@/utils/format';

type Irrigation = 'drip' | 'flood' | 'rainfed';

const AGE_GROUPS: { key: TranslationKey; years: number }[] = [
  { key: 'fert_age_1', years: 2 },
  { key: 'fert_age_2', years: 5 },
  { key: 'fert_age_3', years: 8 },
  { key: 'fert_age_4', years: 10 },
];

/**
 * Demo nutrient model (general Maharashtra recommendation pattern):
 * per year of tree age 100 g N, 50 g P2O5, 100 g K2O and 5 kg FYM, capped at 10 years.
 */
function calculate(years: number, trees: number) {
  const age = Math.min(years, 10);
  const n = 100 * age;
  const p = 50 * age;
  const k = 100 * age;
  const fymKg = 5 * age;
  const urea = n / 0.46;
  const ssp = p / 0.16;
  const mop = k / 0.6;
  return { n, p, k, fymKg, urea, ssp, mop, trees };
}

export default function FertilizerScreen() {
  const { t, tl } = useI18n();
  const params = useLocalSearchParams<{ stage?: GrowthStageId }>();
  const { profile } = useApp();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const resultY = useRef(0);

  const [ageIndex, setAgeIndex] = useState(3);
  const [trees, setTrees] = useState(profile.trees);
  const [stageId, setStageId] = useState<GrowthStageId>(params.stage ?? stageByMonth[new Date().getMonth()]);
  const [soil, setSoil] = useState<SoilTypeId>('medium');
  const [irrigation, setIrrigation] = useState<Irrigation>('drip');
  const [result, setResult] = useState<ReturnType<typeof calculate> | null>(null);

  const stage = growthStages.find((s) => s.id === stageId) ?? growthStages[0];
  const soilType = soilTypes.find((s) => s.id === soil) ?? soilTypes[0];

  const getRecommendation = () => {
    setResult(calculate(AGE_GROUPS[ageIndex].years, trees));
    setTimeout(() => scrollRef.current?.scrollTo({ y: resultY.current - 10, animated: true }), 120);
  };

  const products = useMemo(() => {
    if (!result) return [];
    const total = (g: number) => formatMass(g * result.trees, t);
    return [
      { name: t('fert_fym'), perTree: `${formatNumber(result.fymKg)} ${t('unit_kg')}`, total: total(result.fymKg * 1000), color: '#8A6236' },
      { name: t('fert_urea'), perTree: formatMass(result.urea, t), total: total(result.urea), color: colors.info },
      { name: t('fert_ssp'), perTree: formatMass(result.ssp, t), total: total(result.ssp), color: '#C2531B' },
      { name: t('fert_mop'), perTree: formatMass(result.mop, t), total: total(result.mop), color: '#7B4FBF' },
    ];
  }, [result, t]);

  return (
    <Screen header={<Header title={t('fert_title')} />} scrollRef={scrollRef}>
      <AppText variant="body" style={styles.intro}>
        {t('fert_intro')}
      </AppText>

      <Card style={styles.inputCard}>
        <AppText variant="label" style={styles.label}>
          {t('fert_tree_age')}
        </AppText>
        <View style={styles.chips}>
          {AGE_GROUPS.map((g, i) => (
            <Chip key={g.key} label={t(g.key)} selected={ageIndex === i} onPress={() => setAgeIndex(i)} />
          ))}
        </View>

        <View style={styles.treeRow}>
          <AppText variant="label" style={styles.flex}>
            {t('fert_trees')}
          </AppText>
          <Stepper value={trees} onChange={setTrees} min={1} max={5000} step={10} />
        </View>
      </Card>

      <Card style={styles.inputCard}>
        <AppText variant="label" style={styles.label}>
          {t('fert_stage')}
        </AppText>
        <View style={styles.chips}>
          {growthStages.map((s) => (
            <Chip key={s.id} label={tl(s.name)} icon={s.icon} selected={stageId === s.id} onPress={() => setStageId(s.id)} />
          ))}
        </View>

        <AppText variant="label" style={[styles.label, styles.mt]}>
          {t('fert_soil')}
        </AppText>
        <View style={styles.chips}>
          {soilTypes.map((s) => (
            <Chip key={s.id} label={tl(s.name)} selected={soil === s.id} onPress={() => setSoil(s.id)} />
          ))}
        </View>

        <AppText variant="label" style={[styles.label, styles.mt]}>
          {t('fert_irrigation')}
        </AppText>
        <View style={styles.chips}>
          {(['drip', 'flood', 'rainfed'] as Irrigation[]).map((i) => (
            <Chip
              key={i}
              label={t(`irr_${i}` as TranslationKey)}
              icon={i === 'drip' ? 'water-outline' : i === 'flood' ? 'git-merge-outline' : 'rainy-outline'}
              selected={irrigation === i}
              onPress={() => setIrrigation(i)}
            />
          ))}
        </View>
      </Card>

      <Button title={t('fert_get')} size="lg" icon="sparkles" onPress={getRecommendation} style={styles.getBtn} />

      {result ? (
        <View onLayout={(e) => (resultY.current = e.nativeEvent.layout.y)}>
          <SectionHeader title={t('fert_result')} />

          {/* NPK summary */}
          <LinearGradient colors={[colors.primaryLight, colors.primaryDark]} style={styles.npkCard}>
            <AppText variant="label" color="rgba(255,255,255,0.85)">
              {t('fert_nutrients')} · {t('fert_per_tree')}
            </AppText>
            <View style={styles.npkRow}>
              {[
                { k: 'N', label: t('fert_nitrogen'), v: result.n },
                { k: 'P', label: t('fert_phosphorus'), v: result.p },
                { k: 'K', label: t('fert_potassium'), v: result.k },
              ].map((x) => (
                <View key={x.k} style={styles.npk}>
                  <View style={styles.npkCircle}>
                    <AppText variant="h3" color={colors.primary}>
                      {x.k}
                    </AppText>
                  </View>
                  <AppText variant="h3" color={colors.white}>
                    {formatMass(x.v, t)}
                  </AppText>
                  <AppText variant="caption" color="rgba(255,255,255,0.8)" numberOfLines={1}>
                    {x.label}
                  </AppText>
                </View>
              ))}
            </View>
          </LinearGradient>

          {/* Products table */}
          <Card style={styles.block}>
            <AppText variant="h3" style={styles.blockTitle}>
              {t('fert_products')}
            </AppText>
            <View style={[styles.tr, styles.thead]}>
              <AppText variant="caption" weight="semibold" style={styles.tdName}>
                {' '}
              </AppText>
              <AppText variant="caption" weight="semibold" style={styles.td}>
                {t('fert_per_tree')}
              </AppText>
              <AppText variant="caption" weight="semibold" style={styles.td}>
                {t('fert_total', { count: result.trees })}
              </AppText>
            </View>
            {products.map((p) => (
              <View key={p.name} style={styles.tr}>
                <View style={[styles.tdName, styles.nameCell]}>
                  <View style={[styles.swatch, { backgroundColor: p.color }]} />
                  <AppText variant="bodySm" color={colors.text} style={styles.flex}>
                    {p.name}
                  </AppText>
                </View>
                <AppText variant="label" style={styles.td}>
                  {p.perTree}
                </AppText>
                <AppText variant="label" color={colors.primary} style={styles.td}>
                  {p.total}
                </AppText>
              </View>
            ))}
          </Card>

          {/* Schedule */}
          <Card style={styles.block}>
            <AppText variant="h3" style={styles.blockTitle}>
              {t('fert_schedule')}
            </AppText>
            {irrigation === 'rainfed' ? (
              <View style={styles.tip}>
                <Ionicons name="rainy-outline" size={18} color={colors.info} />
                <AppText variant="bodySm" color={colors.text} style={styles.flex}>
                  {t('fert_rainfed_tip')}
                </AppText>
              </View>
            ) : (
              [
                { title: t('fert_split1'), desc: t('fert_split1_desc') },
                { title: t('fert_split2'), desc: t('fert_split2_desc') },
              ].map((s, i) => (
                <View key={i} style={styles.timelineRow}>
                  <View style={styles.timelineCol}>
                    <View style={styles.timelineDot}>
                      <AppText variant="caption" weight="bold" color={colors.white}>
                        {i + 1}
                      </AppText>
                    </View>
                    {i === 0 ? <View style={styles.timelineLine} /> : null}
                  </View>
                  <View style={[styles.flex, styles.timelineBody]}>
                    <AppText variant="title">{s.title}</AppText>
                    <AppText variant="bodySm">{s.desc}</AppText>
                  </View>
                </View>
              ))
            )}
            {irrigation === 'drip' ? (
              <View style={[styles.tip, styles.mt]}>
                <Ionicons name="water-outline" size={18} color={colors.info} />
                <AppText variant="bodySm" color={colors.text} style={styles.flex}>
                  {t('fert_drip_tip')}
                </AppText>
              </View>
            ) : null}
          </Card>

          {/* Stage specific */}
          <Card style={styles.block} accent={colors.accent}>
            <View style={styles.stageHead}>
              <Ionicons name={stage.icon} size={20} color={colors.accentDark} />
              <AppText variant="h3" style={styles.flex}>
                {t('fert_stage_now', { stage: tl(stage.name) })}
              </AppText>
            </View>
            <AppText variant="caption" style={styles.stageMonths}>
              {tl(stage.months)}
            </AppText>
            <BulletList items={stage.advice.map(tl)} />
            <AppText variant="label" style={[styles.mt, styles.label]}>
              {t('fert_sprays')}
            </AppText>
            <BulletList items={stage.sprays.map(tl)} icon="water" color={colors.info} />
          </Card>

          {/* Soil */}
          <Card style={styles.block}>
            <AppText variant="h3" style={styles.blockTitle}>
              {t('fert_soil_tips')} · {tl(soilType.name)}
            </AppText>
            <BulletList items={soilType.tips.map(tl)} icon="earth" color="#8A6236" />
          </Card>

          <View style={styles.disclaimer}>
            <Ionicons name="information-circle-outline" size={18} color={colors.textMuted} />
            <AppText variant="caption" style={styles.flex}>
              {t('demo_disclaimer')}
            </AppText>
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  intro: { marginBottom: spacing.md },
  inputCard: { marginBottom: spacing.md },
  label: { marginBottom: spacing.sm },
  mt: { marginTop: spacing.lg },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  treeRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg, gap: spacing.md },
  getBtn: { marginTop: spacing.xs },
  npkCard: { borderRadius: radius.xl, padding: spacing.lg },
  npkRow: { flexDirection: 'row', marginTop: spacing.md, gap: spacing.sm },
  npk: { flex: 1, alignItems: 'center', gap: 2 },
  npkCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  block: { marginTop: spacing.md },
  blockTitle: { marginBottom: spacing.md },
  tr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    gap: spacing.xs,
  },
  thead: { paddingTop: 0 },
  tdName: { flex: 1.4 },
  nameCell: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  td: { flex: 1, textAlign: 'right' },
  swatch: { width: 10, height: 10, borderRadius: 5 },
  tip: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.infoSoft,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  timelineRow: { flexDirection: 'row', gap: spacing.md },
  timelineCol: { alignItems: 'center' },
  timelineDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineLine: { flex: 1, width: 2, backgroundColor: colors.primaryMuted, marginVertical: 2 },
  timelineBody: { paddingBottom: spacing.lg },
  stageHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stageMonths: { marginBottom: spacing.md, marginTop: 2 },
  disclaimer: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg, paddingHorizontal: spacing.xs },
});
