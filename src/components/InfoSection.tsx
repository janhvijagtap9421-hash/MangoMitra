import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';
import { BulletList } from './BulletList';
import { Card } from './Card';

interface InfoSectionProps {
  title: string;
  icon: IconName;
  color?: string;
  background?: string;
  items: string[];
  numbered?: boolean;
}

export function InfoSection({
  title,
  icon,
  color = colors.primary,
  background = colors.primarySoft,
  items,
  numbered,
}: InfoSectionProps) {
  if (!items.length) return null;
  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <View style={[styles.iconWrap, { backgroundColor: background }]}>
          <Ionicons name={icon} size={18} color={color} />
        </View>
        <AppText variant="h3" style={styles.flex}>
          {title}
        </AppText>
      </View>
      <BulletList items={items} color={color} numbered={numbered} icon="ellipse" />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  iconWrap: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1 },
});
