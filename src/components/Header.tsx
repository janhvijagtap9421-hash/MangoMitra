import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useApp } from '@/context/AppContext';
import { demoNotifications } from '@/data/demo';
import { ms, spacing } from '@/theme';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  /** Custom right element; defaults to the notification bell. Pass null to hide. */
  right?: ReactNode | null;
}

export function NotificationBell() {
  const { readNotifications } = useApp();
  const unread = demoNotifications.some((n) => !readNotifications.includes(n.id));
  return (
    <IconButton
      icon="notifications-outline"
      badge={unread}
      onPress={() => router.push('/notifications')}
      accessibilityLabel="Notifications"
    />
  );
}

/** Centered-title header with round back + bell buttons (as in the reference design) */
export function Header({ title, showBack = true, onBack, right }: HeaderProps) {
  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const size = ms(42);
  return (
    <View style={styles.row}>
      <View style={[styles.side, { width: size }]}>
        {showBack ? <IconButton icon="arrow-back" onPress={handleBack} accessibilityLabel="Back" /> : null}
      </View>
      <AppText variant="h3" weight="medium" align="center" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      <View style={[styles.side, styles.right, { minWidth: size }]}>
        {right === undefined ? <NotificationBell /> : right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  side: { alignItems: 'flex-start' },
  right: { alignItems: 'flex-end' },
  title: { flex: 1 },
});
