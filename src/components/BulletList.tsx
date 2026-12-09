import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';

interface BulletListProps {
  items: string[];
  icon?: IconName;
  color?: string;
  numbered?: boolean;
}

export function BulletList({ items, icon = 'checkmark-circle', color = colors.primary, numbered }: BulletListProps) {
  return (
    <View style={styles.list}>
      {items.map((item, i) => (
        <View key={i} style={styles.row}>
          {numbered ? (
            <View style={[styles.num, { backgroundColor: color }]}>
              <AppText variant="caption" weight="bold" color={colors.white}>
                {i + 1}
              </AppText>
            </View>
          ) : (
            <Ionicons name={icon} size={18} color={color} style={styles.icon} />
          )}
          <AppText variant="body" color={colors.text} style={styles.text}>
            {item}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  icon: { marginTop: 2 },
  num: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  text: { flex: 1 },
});
