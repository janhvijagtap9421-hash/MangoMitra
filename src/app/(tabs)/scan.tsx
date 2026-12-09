import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { SmartImage } from '@/components/SmartImage';
import { useToast } from '@/components/Toast';
import { diseaseById, diseases } from '@/data/diseases';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, gridItemWidth, ms, radius, spacing, useResponsive } from '@/theme';
import type { IconName } from '@/types';
import { sampleLeaves } from '@/utils/mockAi';

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

const TIPS: { icon: IconName; key: TranslationKey }[] = [
  { icon: 'sunny-outline', key: 'scan_tip_light' },
  { icon: 'leaf-outline', key: 'scan_tip_single' },
  { icon: 'scan-outline', key: 'scan_tip_focus' },
  { icon: 'eye-outline', key: 'scan_tip_side' },
];

/** Corner brackets drawn over the scan frame */
function FrameCorners({ color = colors.primary }: { color?: string }) {
  const c = { borderColor: color };
  return (
    <>
      <View style={[styles.corner, styles.tl, c]} />
      <View style={[styles.corner, styles.tr, c]} />
      <View style={[styles.corner, styles.bl, c]} />
      <View style={[styles.corner, styles.br, c]} />
    </>
  );
}

export default function ScanScreen() {
  const { t, tl } = useI18n();
  const toast = useToast();
  const { contentWidth, gutter, height } = useResponsive();
  // Side-by-side buttons only when there is room for long Marathi / Hindi labels
  const stackButtons = contentWidth < 440;
  const [imageUri, setImageUri] = useState<string | null>(null);

  const inner = contentWidth - gutter * 2;
  const frameSize = Math.min(inner, height * 0.42, 420);
  const tipWidth = gridItemWidth(inner - spacing.lg * 2, 2, spacing.md);

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return toast(t('scan_permission_camera'), 'alert-circle');
    const result = await ImagePicker.launchCameraAsync(PICKER_OPTIONS);
    if (!result.canceled && result.assets?.[0]) setImageUri(result.assets[0].uri);
  };

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return toast(t('scan_permission_gallery'), 'alert-circle');
    const result = await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
    if (!result.canceled && result.assets?.[0]) setImageUri(result.assets[0].uri);
  };

  const analyze = () => {
    if (!imageUri) return;
    router.push({ pathname: '/scan-result', params: { imageUri } });
    setImageUri(null);
  };

  return (
    <Screen header={<Header title={t('scan_title')} showBack={false} />}>
      <AppText variant="body" align="center" style={styles.subtitle}>
        {t('scan_subtitle')}
      </AppText>

      {/* Scan frame */}
      <View style={[styles.frame, { width: frameSize, height: frameSize }]}>
        {imageUri ? (
          <>
            <SmartImage uri={imageUri} style={styles.preview} />
            <Pressable onPress={() => setImageUri(null)} style={styles.clear} accessibilityLabel={t('scan_change')}>
              <Ionicons name="close" size={18} color={colors.white} />
            </Pressable>
          </>
        ) : (
          <View style={styles.placeholder}>
            <View style={styles.leafCircle}>
              <Ionicons name="leaf" size={ms(40)} color={colors.primary} />
            </View>
            <AppText variant="label" color={colors.textSecondary} align="center">
              {t('scan_frame_hint')}
            </AppText>
          </View>
        )}
        <FrameCorners color={imageUri ? colors.accent : colors.primary} />
      </View>

      {imageUri ? (
        <View style={styles.actions}>
          <Button title={t('scan_analyze')} size="lg" icon="sparkles" onPress={analyze} />
          <Button title={t('scan_change')} variant="ghost" size="sm" icon="refresh" onPress={pickImage} />
        </View>
      ) : (
        <View style={[styles.actions, !stackButtons && styles.actionsRow]}>
          <Button title={t('scan_take_photo')} icon="camera" onPress={takePhoto} style={!stackButtons && styles.flex} />
          <Button
            title={t('scan_upload')}
            variant="outline"
            icon="images-outline"
            onPress={pickImage}
            style={!stackButtons && styles.flex}
          />
        </View>
      )}

      {/* Samples */}
      <SectionHeader title={t('scan_samples')} />
      <AppText variant="bodySm" style={styles.sampleHint}>
        {t('scan_samples_hint')}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={[styles.samples, { paddingHorizontal: gutter }]}
      >
        {sampleLeaves.map((s) => (
          <Pressable
            key={s.key}
            onPress={() => router.push({ pathname: '/scan-result', params: { sample: s.key } })}
            style={({ pressed }) => [styles.sample, pressed && { opacity: 0.8 }]}
            accessibilityRole="button"
          >
            <SmartImage imageKey={s.key} style={styles.sampleImg} />
            <AppText variant="caption" weight="medium" color={colors.text} numberOfLines={2} align="center">
              {tl(diseaseById[s.diseaseId]?.name)}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>

      {/* Tips */}
      <SectionHeader title={t('scan_tips')} />
      <Card>
        <View style={styles.tips}>
          {TIPS.map((tip) => (
            <View key={tip.key} style={[styles.tip, { width: tipWidth }]}>
              <View style={styles.tipIcon}>
                <Ionicons name={tip.icon} size={18} color={colors.primary} />
              </View>
              <AppText variant="bodySm" color={colors.text} style={styles.flex}>
                {t(tip.key)}
              </AppText>
            </View>
          ))}
        </View>
      </Card>

      {/* Detectable problems */}
      <SectionHeader title={t('scan_detectable')} />
      <View style={styles.chips}>
        {diseases
          .filter((d) => d.id !== 'healthy')
          .map((d) => (
            <Chip
              key={d.id}
              label={tl(d.name)}
              icon={d.type === 'pest' ? 'bug-outline' : 'leaf-outline'}
              onPress={() => router.push(`/disease/${d.id}`)}
            />
          ))}
      </View>
    </Screen>
  );
}

const CORNER = 28;
const styles = StyleSheet.create({
  flex: { flex: 1 },
  subtitle: { marginBottom: spacing.lg, paddingHorizontal: spacing.md },
  frame: {
    alignSelf: 'center',
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    padding: 10,
  },
  preview: { flex: 1, borderRadius: radius.lg },
  placeholder: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.primaryMuted,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  leafCircle: {
    width: ms(84),
    height: ms(84),
    borderRadius: ms(42),
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clear: {
    position: 'absolute',
    top: 18,
    right: 18,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  corner: { position: 'absolute', width: CORNER, height: CORNER, borderWidth: 0 },
  tl: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: radius.xl },
  tr: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: radius.xl },
  bl: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: radius.xl },
  br: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: radius.xl },
  actions: { marginTop: spacing.xl, gap: spacing.sm },
  actionsRow: { flexDirection: 'row' },
  sampleHint: { marginTop: -spacing.sm, marginBottom: spacing.md },
  samples: { gap: spacing.md },
  sample: { width: ms(92), gap: spacing.xs, alignItems: 'center' },
  sampleImg: { width: ms(92), height: ms(92), borderRadius: radius.md },
  tips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tip: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  tipIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
