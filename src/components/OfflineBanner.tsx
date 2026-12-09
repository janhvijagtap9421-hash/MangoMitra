import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import { useApp } from '@/context/AppContext';
import { useI18n } from '@/i18n';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';

export function OfflineBanner() {
  const { isOnline } = useApp();
  const { t } = useI18n();
  if (isOnline) return null;
  return (
    <View style={styles.banner} accessibilityLiveRegion="polite">
      <Ionicons name="cloud-offline-outline" size={18} color={colors.warning} />
      <AppText variant="bodySm" color={colors.text} style={styles.text}>
        {t('offline_banner')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.warningSoft,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  text: { flex: 1 },
});
