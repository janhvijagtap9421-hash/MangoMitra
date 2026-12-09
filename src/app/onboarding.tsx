import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { SmartImage } from '@/components/SmartImage';
import { useLanguage } from '@/context/LanguageContext';
import { languageOptions, useI18n } from '@/i18n';
import { colors, MAX_CONTENT_WIDTH, ms, radius, shadow, spacing, useResponsive } from '@/theme';
import type { IconName, Lang } from '@/types';

export default function Onboarding() {
  const { t } = useI18n();
  const { language, setLanguage } = useLanguage();
  const [selected, setSelected] = useState<Lang>(language ?? 'en');
  const { height, gutter, isTablet } = useResponsive();
  const heroHeight = Math.min(isTablet ? 380 : 300, height * 0.36);

  const choose = (code: Lang) => {
    setSelected(code);
    setLanguage(code); // live preview of the UI language
  };

  const start = () => {
    setLanguage(selected);
    router.replace('/home');
  };

  const features: { icon: IconName; label: string }[] = [
    { icon: 'scan-outline', label: t('onb_feature_scan') },
    { icon: 'partly-sunny-outline', label: t('onb_feature_weather') },
    { icon: 'book-outline', label: t('onb_feature_guide') },
  ];

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} bounces={false}>
        <View style={{ height: heroHeight }}>
          <SmartImage imageKey="orchard" style={StyleSheet.absoluteFill} />
          <LinearGradient
            colors={['rgba(10,67,34,0.15)', 'rgba(10,67,34,0.55)', colors.background]}
            locations={[0, 0.65, 1]}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']} style={styles.heroContent}>
            <View style={[styles.logo, shadow(2)]}>
              <AppText size={ms(30)}>🥭</AppText>
            </View>
            <AppText variant="h2" color={colors.white} style={styles.brand}>
              {t('app_name')}
            </AppText>
          </SafeAreaView>
        </View>

        <View style={[styles.body, { paddingHorizontal: gutter }]}>
          <AppText variant="h1" align="center">
            {t('onb_welcome_title')}
          </AppText>
          <AppText variant="body" align="center" style={styles.sub}>
            {t('onb_welcome_sub')}
          </AppText>

          <View style={styles.features}>
            {features.map((f) => (
              <View key={f.icon} style={styles.feature}>
                <View style={styles.featureIcon}>
                  <Ionicons name={f.icon} size={ms(22)} color={colors.primary} />
                </View>
                <AppText variant="caption" weight="medium" color={colors.text} align="center" numberOfLines={2}>
                  {f.label}
                </AppText>
              </View>
            ))}
          </View>

          <AppText variant="h3" style={styles.chooseTitle}>
            {t('onb_choose_language')}
          </AppText>
          <View style={styles.langList}>
            {languageOptions.map((opt) => {
              const active = selected === opt.code;
              return (
                <Pressable
                  key={opt.code}
                  onPress={() => choose(opt.code)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: active }}
                  style={({ pressed }) => [
                    styles.langCard,
                    shadow(1),
                    active && styles.langActive,
                    pressed && { opacity: 0.9 },
                  ]}
                >
                  <View style={[styles.langBadge, active && { backgroundColor: colors.primary }]}>
                    <AppText variant="title" color={active ? colors.white : colors.primary}>
                      {opt.native.charAt(0)}
                    </AppText>
                  </View>
                  <View style={styles.flex}>
                    <AppText variant="h3">{opt.native}</AppText>
                    <AppText variant="caption">
                      {opt.english} · {opt.sample}
                    </AppText>
                  </View>
                  <Ionicons
                    name={active ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={active ? colors.primary : colors.border}
                  />
                </Pressable>
              );
            })}
          </View>
          <AppText variant="caption" align="center" style={styles.hint}>
            {t('onb_language_hint')}
          </AppText>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={[styles.footer, { paddingHorizontal: gutter }]}>
        <Button title={t('onb_get_started')} size="lg" iconRight="arrow-forward" onPress={start} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing.xl },
  heroContent: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: {
    width: ms(68),
    height: ms(68),
    borderRadius: ms(34),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { marginTop: spacing.sm },
  body: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center', marginTop: -spacing.lg },
  sub: { marginTop: spacing.xs },
  features: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl },
  feature: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  featureIcon: {
    width: ms(42),
    height: ms(42),
    borderRadius: ms(21),
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chooseTitle: { marginTop: spacing.xl, marginBottom: spacing.md },
  langList: { gap: spacing.sm },
  langCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  langActive: { borderColor: colors.primary },
  langBadge: {
    width: ms(44),
    height: ms(44),
    borderRadius: ms(22),
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1 },
  hint: { marginTop: spacing.md },
  footer: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
});
