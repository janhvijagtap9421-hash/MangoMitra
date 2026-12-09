import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BulletList } from '@/components/BulletList';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { Stepper } from '@/components/Stepper';
import { Tag } from '@/components/Tag';
import { useApp } from '@/context/AppContext';
import { diseases } from '@/data/diseases';
import { getPesticide, pesticides } from '@/data/pesticides';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, gridItemWidth, radius, spacing, useResponsive } from '@/theme';
import type { DiseaseId, ToxicityLabel } from '@/types';
import { formatDose, formatNumber } from '@/utils/format';

type Sprayer = 'knapsack' | 'power' | 'custom';
type TreeSize = 'small' | 'medium' | 'large';

const LITRES_PER_TREE: Record<TreeSize, number> = { small: 3, medium: 6, large: 10 };
const TANK: Record<Exclude<Sprayer, 'custom'>, number> = { knapsack: 16, power: 200 };
const TOX_COLOR: Record<ToxicityLabel, string> = { green: '#2E9E5B', blue: '#2F7FD8', yellow: '#E6B800', red: '#D64545' };

const GENERAL_SAFETY: TranslationKey[] = [
  'safety_ppe',
  'safety_wind',
  'safety_eat',
  'safety_wash',
  'safety_store',
  'safety_dispose',
];

export default function PesticideScreen() {
  const { t, tl } = useI18n();
  const params = useLocalSearchParams<{ pesticideId?: string }>();
  const { profile } = useApp();
  const { contentWidth, gutter } = useResponsive();

  const initial = getPesticide(params.pesticideId ?? '') ?? pesticides[0];
  const [problem, setProblem] = useState<DiseaseId | 'all'>('all');
  const [selectedId, setSelectedId] = useState(initial.id);
  const [sprayer, setSprayer] = useState<Sprayer>('knapsack');
  const [customTank, setCustomTank] = useState(50);
  const [trees, setTrees] = useState(Math.min(profile.trees, 100));
  const [size, setSize] = useState<TreeSize>('large');

  const list = useMemo(
    () => (problem === 'all' ? pesticides : pesticides.filter((p) => p.targets.includes(problem))),
    [problem],
  );
  const product = getPesticide(selectedId) ?? list[0] ?? pesticides[0];

  const selectProblem = (p: DiseaseId | 'all') => {
    setProblem(p);
    const next = p === 'all' ? pesticides : pesticides.filter((x) => x.targets.includes(p));
    if (next.length && !next.some((x) => x.id === selectedId)) setSelectedId(next[0].id);
  };

  const tank = sprayer === 'custom' ? customTank : TANK[sprayer];
  const totalLitres = trees * LITRES_PER_TREE[size];
  const totalProduct = product.dosePerLitre * totalLitres;
  const perTank = product.dosePerLitre * tank;
  const tanks = Math.max(1, Math.ceil(totalLitres / Math.max(tank, 1)));
  const unitLabel = t(product.doseUnit === 'g' ? 'unit_g' : 'unit_ml');

  const inner = contentWidth - gutter * 2;
  const tileWidth = gridItemWidth(inner - spacing.lg * 2, 2, spacing.sm);

  const results = [
    { icon: 'water-outline' as const, label: t('pest_total_solution'), value: `${formatNumber(totalLitres, 0)} ${t('unit_l')}` },
    { icon: 'flask-outline' as const, label: t('pest_total_product'), value: formatDose(totalProduct, product.doseUnit, t) },
    { icon: 'beaker-outline' as const, label: t('pest_per_tank'), value: formatDose(perTank, product.doseUnit, t) },
    { icon: 'repeat-outline' as const, label: t('pest_tanks'), value: String(tanks) },
  ];

  return (
    <Screen header={<Header title={t('pest_title')} />}>
      <AppText variant="body" style={styles.intro}>
        {t('pest_intro')}
      </AppText>

      {/* Problem filter */}
      <AppText variant="label" style={styles.label}>
        {t('pest_problem')}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={[styles.hChips, { paddingHorizontal: gutter }]}
      >
        <Chip label={t('pest_all')} selected={problem === 'all'} onPress={() => selectProblem('all')} />
        {diseases
          .filter((d) => d.id !== 'healthy')
          .map((d) => (
            <Chip key={d.id} label={tl(d.name)} selected={problem === d.id} onPress={() => selectProblem(d.id)} />
          ))}
      </ScrollView>

      {/* Product list */}
      <SectionHeader title={t('pest_select')} />
      <View style={styles.products}>
        {list.map((p) => {
          const active = p.id === product.id;
          return (
            <Pressable
              key={p.id}
              onPress={() => setSelectedId(p.id)}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              style={[styles.product, active && styles.productActive]}
            >
              <Ionicons
                name={active ? 'radio-button-on' : 'radio-button-off'}
                size={22}
                color={active ? colors.primary : colors.textMuted}
              />
              <View style={styles.flex}>
                <AppText variant="title" numberOfLines={1}>
                  {p.name}
                </AppText>
                <AppText variant="caption" numberOfLines={1}>
                  {tl(p.targetLabel)}
                </AppText>
              </View>
              <View style={styles.productRight}>
                <AppText variant="label" color={colors.primary}>
                  {t('pest_per_litre', { dose: formatNumber(p.dosePerLitre), unit: t(p.doseUnit === 'g' ? 'unit_g' : 'unit_ml') })}
                </AppText>
                <View style={[styles.tox, { backgroundColor: TOX_COLOR[p.toxicity] }]} />
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Inputs */}
      <Card style={styles.inputs}>
        <AppText variant="label" style={styles.label}>
          {t('pest_sprayer')}
        </AppText>
        <View style={styles.chips}>
          {(['knapsack', 'power', 'custom'] as Sprayer[]).map((s) => (
            <Chip key={s} label={t(`sprayer_${s}` as TranslationKey)} selected={sprayer === s} onPress={() => setSprayer(s)} />
          ))}
        </View>
        {sprayer === 'custom' ? (
          <View style={styles.inlineRow}>
            <AppText variant="label" style={styles.flex}>
              {t('pest_tank_size')}
            </AppText>
            <Stepper value={customTank} onChange={setCustomTank} min={1} max={2000} step={5} />
          </View>
        ) : null}

        <View style={styles.inlineRow}>
          <AppText variant="label" style={styles.flex}>
            {t('pest_trees')}
          </AppText>
          <Stepper value={trees} onChange={setTrees} min={1} max={5000} step={5} />
        </View>

        <AppText variant="label" style={[styles.label, styles.mt]}>
          {t('pest_tree_size')}
        </AppText>
        <View style={styles.sizes}>
          {(['small', 'medium', 'large'] as TreeSize[]).map((s) => {
            const active = size === s;
            return (
              <Pressable
                key={s}
                onPress={() => setSize(s)}
                style={[styles.size, active && styles.sizeActive]}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
              >
                <Ionicons
                  name="leaf"
                  size={s === 'small' ? 16 : s === 'medium' ? 21 : 26}
                  color={active ? colors.white : colors.primary}
                />
                <AppText variant="label" color={active ? colors.white : colors.text} numberOfLines={1}>
                  {t(`size_${s}` as TranslationKey)}
                </AppText>
                <AppText variant="caption" color={active ? 'rgba(255,255,255,0.85)' : colors.textMuted} numberOfLines={1}>
                  {t('size_litres_per_tree', { value: LITRES_PER_TREE[s] })}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </Card>

      {/* Results */}
      <SectionHeader title={t('pest_result')} />
      <LinearGradient colors={[colors.primaryLight, colors.primaryDark]} style={styles.resultCard}>
        <AppText variant="title" color={colors.white} numberOfLines={2}>
          {product.name}
        </AppText>
        <AppText variant="caption" color="rgba(255,255,255,0.8)">
          {t('pest_dose')}: {t('pest_per_litre', { dose: formatNumber(product.dosePerLitre), unit: unitLabel })} · {tank}{' '}
          {t('unit_l')}
        </AppText>
        <View style={styles.tiles}>
          {results.map((r) => (
            <View key={r.label} style={[styles.tile, { width: tileWidth }]}>
              <Ionicons name={r.icon} size={18} color={colors.accent} />
              <AppText variant="h2" color={colors.white} numberOfLines={1} adjustsFontSizeToFit>
                {r.value}
              </AppText>
              <AppText variant="caption" color="rgba(255,255,255,0.8)" numberOfLines={2}>
                {r.label}
              </AppText>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* Mixing */}
      <Card style={styles.block}>
        <AppText variant="h3" style={styles.blockTitle}>
          {t('pest_how_to')}
        </AppText>
        <BulletList
          numbered
          items={[
            t('pest_mix_step1'),
            t('pest_mix_step2', { amount: formatDose(perTank, product.doseUnit, t), product: product.name }),
            t('pest_mix_step3', { tank }),
          ]}
        />
        <View style={styles.metaRow}>
          <View style={styles.meta}>
            <AppText variant="caption">{t('pest_phi')}</AppText>
            <AppText variant="title">{t('pest_phi_days', { days: product.phiDays })}</AppText>
          </View>
          <View style={styles.meta}>
            <AppText variant="caption">{t('pest_toxicity')}</AppText>
            <View style={styles.toxRow}>
              <View style={[styles.toxTriangle, { borderBottomColor: TOX_COLOR[product.toxicity] }]} />
              <AppText variant="title" numberOfLines={1} style={styles.flex}>
                {t(`tox_${product.toxicity}` as TranslationKey)}
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.noteRow}>
          <Tag label={t(`cat_${product.category}` as TranslationKey)} tone={product.category === 'organic' ? 'success' : 'primary'} />
          <AppText variant="bodySm" style={styles.flex}>
            {tl(product.note)}
          </AppText>
        </View>
      </Card>

      {/* Safety */}
      <Card style={[styles.block, styles.safetyCard]}>
        <View style={styles.safetyHead}>
          <Ionicons name="shield-checkmark" size={22} color={colors.danger} />
          <AppText variant="h3">{t('pest_safety')}</AppText>
        </View>
        <BulletList items={product.safety.map(tl)} icon="alert-circle" color={colors.danger} />
        <View style={styles.divider} />
        <BulletList items={GENERAL_SAFETY.map((k) => t(k))} icon="checkmark-circle" color={colors.primary} />
      </Card>

      <View style={styles.disclaimer}>
        <Ionicons name="information-circle-outline" size={18} color={colors.textMuted} />
        <AppText variant="caption" style={styles.flex}>
          {t('demo_disclaimer')}
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  intro: { marginBottom: spacing.md },
  label: { marginBottom: spacing.sm },
  mt: { marginTop: spacing.lg },
  hChips: { gap: spacing.sm, paddingVertical: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  products: { gap: spacing.sm },
  product: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  productActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  productRight: { alignItems: 'flex-end', gap: 6 },
  tox: { width: 14, height: 14, borderRadius: 3, transform: [{ rotate: '45deg' }] },
  inputs: { marginTop: spacing.lg },
  inlineRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.lg },
  sizes: { flexDirection: 'row', gap: spacing.sm },
  size: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 2,
    paddingVertical: spacing.md,
    paddingHorizontal: 4,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 92,
  },
  sizeActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  resultCard: { borderRadius: radius.xl, padding: spacing.lg },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  tile: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: radius.md, padding: spacing.md, gap: 2 },
  block: { marginTop: spacing.md },
  blockTitle: { marginBottom: spacing.md },
  metaRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
  meta: { flex: 1, backgroundColor: colors.surfaceAlt, borderRadius: radius.sm, padding: spacing.sm, gap: 2 },
  toxRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  toxTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md },
  safetyCard: { backgroundColor: '#FFF8F8' },
  safetyHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  disclaimer: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg, paddingHorizontal: spacing.xs },
});
