import Ionicons from '@expo/vector-icons/Ionicons';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useI18n } from '@/i18n';
import { colors, radius, spacing } from '@/theme';
import type { IconName } from '@/types';
import { AppText } from './AppText';
import { Button } from './Button';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  icon?: IconName;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Cross-platform confirm dialog (Alert.alert does nothing on web) */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  icon = 'alert-circle-outline',
  destructive,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const { t } = useI18n();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onCancel} />
        <View style={styles.box}>
          <View style={[styles.iconWrap, { backgroundColor: destructive ? colors.dangerSoft : colors.primarySoft }]}>
            <Ionicons name={icon} size={28} color={destructive ? colors.danger : colors.primary} />
          </View>
          <AppText variant="h3" align="center">
            {title}
          </AppText>
          {message ? (
            <AppText variant="body" align="center" style={styles.msg}>
              {message}
            </AppText>
          ) : null}
          <View style={styles.actions}>
            <Button title={t('cancel')} variant="secondary" onPress={onCancel} style={styles.flex} />
            <Button
              title={confirmLabel ?? t('confirm')}
              variant={destructive ? 'danger' : 'primary'}
              onPress={onConfirm}
              style={styles.flex}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: colors.overlay },
  box: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  msg: { marginTop: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl, alignSelf: 'stretch' },
  flex: { flex: 1 },
});
