import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { toneColor } from '@/components/Tag';
import { useApp } from '@/context/AppContext';
import { demoNotifications } from '@/data/demo';
import { useI18n } from '@/i18n';
import { colors, spacing } from '@/theme';
import { relativeTime } from '@/utils/format';

const minutesAgoIso = (minutes: number) => new Date(new Date().getTime() - minutes * 60000).toISOString();

export default function NotificationsScreen() {
  const { t } = useI18n();
  const { readNotifications, markNotificationsRead } = useApp();
  const unread = demoNotifications.filter((n) => !readNotifications.includes(n.id));

  return (
    <Screen header={<Header title={t('notif_title')} right={null} />}>
      {unread.length ? (
        <Pressable
          onPress={() => markNotificationsRead(demoNotifications.map((n) => n.id))}
          style={styles.markAll}
          hitSlop={8}
        >
          <Ionicons name="checkmark-done" size={16} color={colors.primary} />
          <AppText variant="label" color={colors.primary}>
            {t('notif_mark_read')}
          </AppText>
        </Pressable>
      ) : (
        <AppText variant="bodySm" align="center" style={styles.caught}>
          {t('notif_empty')}
        </AppText>
      )}

      <View style={styles.list}>
        {demoNotifications.map((n) => {
          const isUnread = !readNotifications.includes(n.id);
          const tone = toneColor(n.tone);
          const createdAt = minutesAgoIso(n.minutesAgo);
          return (
            <Card
              key={n.id}
              style={[styles.card, isUnread && styles.unreadCard]}
              onPress={() => {
                markNotificationsRead([n.id]);
                if (n.href) router.push(n.href as Href);
              }}
            >
              <View style={styles.row}>
                <View style={[styles.icon, { backgroundColor: tone.bg }]}>
                  <Ionicons name={n.icon} size={20} color={tone.fg} />
                </View>
                <View style={styles.flex}>
                  <View style={styles.titleRow}>
                    <AppText variant="title" style={styles.flex}>
                      {t(n.title)}
                    </AppText>
                    {isUnread ? <View style={styles.dot} /> : null}
                  </View>
                  <AppText variant="bodySm">{t(n.body)}</AppText>
                  <AppText variant="caption" style={styles.time}>
                    {relativeTime(createdAt, t)}
                  </AppText>
                </View>
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  markAll: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-end', marginBottom: spacing.md },
  caught: { marginBottom: spacing.md },
  list: { gap: spacing.sm },
  card: { padding: spacing.md },
  unreadCard: { borderWidth: 1, borderColor: colors.primaryMuted },
  row: { flexDirection: 'row', gap: spacing.md },
  icon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.danger },
  time: { marginTop: 4 },
});
