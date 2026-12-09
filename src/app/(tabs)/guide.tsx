import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ArticleCard } from '@/components/ArticleCard';
import { DiseaseCard } from '@/components/DiseaseCard';
import { EmptyState } from '@/components/EmptyState';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SearchBar } from '@/components/SearchBar';
import { SegmentedControl } from '@/components/SegmentedControl';
import { useToast } from '@/components/Toast';
import { VarietyCard } from '@/components/VarietyCard';
import { diseases } from '@/data/diseases';
import { guideArticles } from '@/data/guide';
import { varieties } from '@/data/varieties';
import { useI18n } from '@/i18n';
import type { LText } from '@/types';
import { gridItemWidth, spacing, useResponsive } from '@/theme';

type Segment = 'varieties' | 'cultivation' | 'diseases';

/** Matches a query against every language so farmers can search in any script */
const matches = (q: string, ...texts: (LText | string)[]) =>
  texts.some((txt) =>
    typeof txt === 'string'
      ? txt.toLowerCase().includes(q)
      : Object.values(txt).some((v) => v.toLowerCase().includes(q)),
  );

export default function GuideScreen() {
  const { t } = useI18n();
  const toast = useToast();
  const params = useLocalSearchParams<{ tab?: Segment }>();
  const [segment, setSegment] = useState<Segment>(params.tab ?? 'varieties');
  const [query, setQuery] = useState('');
  const { contentWidth, gutter, gridColumns, isTablet } = useResponsive();

  // Switch segment when another screen links here with ?tab=…
  const [prevTab, setPrevTab] = useState(params.tab);
  if (params.tab !== prevTab) {
    setPrevTab(params.tab);
    if (params.tab) setSegment(params.tab);
  }

  const inner = contentWidth - gutter * 2;
  const cardWidth = gridItemWidth(inner, gridColumns, spacing.md);
  const q = query.trim().toLowerCase();

  const filteredVarieties = useMemo(
    () => (q ? varieties.filter((v) => matches(q, v.name, v.region, v.description)) : varieties),
    [q],
  );
  const filteredArticles = useMemo(
    () => (q ? guideArticles.filter((a) => matches(q, a.title, a.summary)) : guideArticles),
    [q],
  );
  const filteredDiseases = useMemo(
    () => (q ? diseases.filter((d) => matches(q, d.name, d.pathogen, d.summary)) : diseases),
    [q],
  );

  const count =
    segment === 'varieties' ? filteredVarieties.length : segment === 'cultivation' ? filteredArticles.length : filteredDiseases.length;

  return (
    <Screen header={<Header title={t('guide_title')} showBack={false} />}>
      <SegmentedControl<Segment>
        value={segment}
        onChange={setSegment}
        options={[
          { value: 'varieties', label: t('guide_varieties') },
          { value: 'cultivation', label: t('guide_cultivation') },
          { value: 'diseases', label: t('guide_diseases') },
        ]}
      />
      <View style={styles.search}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={t('search_placeholder')}
          onMicPress={() => toast(t('chat_voice_soon'), 'mic-outline')}
        />
      </View>

      {count === 0 ? <EmptyState icon="search-outline" title={t('guide_no_results')} /> : null}

      {segment === 'varieties' ? (
        <View style={styles.grid}>
          {filteredVarieties.map((v) => (
            <VarietyCard key={v.id} variety={v} width={cardWidth} />
          ))}
        </View>
      ) : null}

      {segment === 'cultivation' ? (
        <View style={[styles.list, isTablet && styles.twoCol]}>
          {filteredArticles.map((a) => (
            <View key={a.id} style={isTablet ? styles.half : undefined}>
              <ArticleCard article={a} />
            </View>
          ))}
        </View>
      ) : null}

      {segment === 'diseases' ? (
        <View style={[styles.list, isTablet && styles.twoCol]}>
          {filteredDiseases.map((d) => (
            <View key={d.id} style={isTablet ? styles.half : undefined}>
              <DiseaseCard disease={d} />
            </View>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { marginTop: spacing.md, marginBottom: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  list: { gap: spacing.md },
  twoCol: { flexDirection: 'row', flexWrap: 'wrap' },
  half: { width: '48.5%' },
});
