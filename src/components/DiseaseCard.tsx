import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, ms, radius, spacing } from '@/theme';
import type { Disease, DiseaseType } from '@/types';
import { AppText } from './AppText';
import { Card } from './Card';
import { SmartImage } from './SmartImage';
import { Tag, type Tone } from './Tag';

export const diseaseTypeTone: Record<DiseaseType, Tone> = {
  fungal: 'warning',
  bacterial: 'danger',
  pest: 'info',
  healthy: 'success',
};

export function DiseaseCard({ disease }: { disease: Disease }) {
  const { t, tl } = useI18n();
  const size = ms(72);
  return (
    <Card
      onPress={() => router.push(`/disease/${disease.id}`)}
      style={styles.card}
      accessibilityLabel={tl(disease.name)}
    >
      <View style={styles.row}>
        <SmartImage
          imageKey={disease.image}
          fallbackIcon={disease.type === 'pest' ? 'bug' : 'leaf'}
          style={[styles.img, { width: size, height: size }]}
        />
        <View style={styles.info}>
          <AppText variant="title" numberOfLines={1}>
            {tl(disease.name)}
          </AppText>
          <AppText variant="caption" numberOfLines={1} style={styles.italic}>
            {disease.pathogen}
          </AppText>
          <Tag label={t(`type_${disease.type}` as TranslationKey)} tone={diseaseTypeTone[disease.type]} />
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  img: { borderRadius: radius.md },
  info: { flex: 1, gap: 3 },
  italic: { fontStyle: 'italic' },
});
