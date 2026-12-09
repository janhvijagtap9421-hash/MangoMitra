import Ionicons from '@expo/vector-icons/Ionicons';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, TextInput, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BottomSheet } from '@/components/BottomSheet';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { Header } from '@/components/Header';
import { ListRow } from '@/components/ListRow';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { Tag } from '@/components/Tag';
import { useToast } from '@/components/Toast';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { getVariety } from '@/data/varieties';
import { languageOptions, useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, fontSize, ms, radius, spacing } from '@/theme';
import { fontFamily } from '@/theme/fonts';
import type { FarmerProfile } from '@/types';

type Sheet = 'language' | 'edit' | 'help' | 'about' | null;

export default function ProfileScreen() {
  const { t, tl, lang } = useI18n();
  const toast = useToast();
  const { setLanguage } = useLanguage();
  const { profile, reports, notes, alertsEnabled, setAlertsEnabled, updateProfile, resetDemoData } = useApp();
  const [sheet, setSheet] = useState<Sheet>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [form, setForm] = useState<FarmerProfile>(profile);

  const version = Constants.expoConfig?.version ?? '1.0.0';
  const currentLang = languageOptions.find((l) => l.code === lang);

  const openEdit = () => {
    setForm(profile);
    setSheet('edit');
  };

  const saveProfile = () => {
    updateProfile({
      ...form,
      name: form.name.trim() || profile.name,
      orchardAcres: Number(form.orchardAcres) || profile.orchardAcres,
      trees: Number(form.trees) || profile.trees,
    });
    setSheet(null);
    toast(t('save'));
  };

  const field = (key: keyof FarmerProfile, label: TranslationKey, numeric = false) => (
    <View style={styles.field}>
      <AppText variant="caption" weight="medium">
        {t(label)}
      </AppText>
      <TextInput
        value={String(form[key] ?? '')}
        onChangeText={(v) => setForm((f) => ({ ...f, [key]: numeric ? v.replace(/[^0-9.]/g, '') : v }))}
        keyboardType={numeric ? 'decimal-pad' : 'default'}
        style={[styles.input, { fontFamily: fontFamily(lang) }]}
        placeholderTextColor={colors.textMuted}
      />
    </View>
  );

  const stats = [
    { label: t('profile_scans'), value: reports.length, icon: 'scan-outline' as const },
    { label: t('profile_notes'), value: notes.length, icon: 'create-outline' as const },
    { label: t('profile_trees_label'), value: profile.trees, icon: 'leaf-outline' as const },
  ];

  return (
    <Screen header={<Header title={t('profile_title')} showBack={false} />}>
      {/* Farmer card */}
      <LinearGradient colors={[colors.primaryLight, colors.primaryDark]} style={styles.hero}>
        <View style={styles.heroRow}>
          <View style={styles.avatar}>
            <AppText variant="h1" color={colors.primary}>
              {profile.name.charAt(0)}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText variant="h2" color={colors.white} numberOfLines={1}>
              {profile.name}
            </AppText>
            <View style={styles.inline}>
              <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.85)" />
              <AppText variant="bodySm" color="rgba(255,255,255,0.9)" numberOfLines={1}>
                {profile.village}, {profile.district}
              </AppText>
            </View>
            <View style={styles.inline}>
              <Ionicons name="call-outline" size={14} color="rgba(255,255,255,0.85)" />
              <AppText variant="bodySm" color="rgba(255,255,255,0.9)">
                {profile.phone}
              </AppText>
            </View>
          </View>
          <Pressable onPress={openEdit} style={styles.editBtn} accessibilityLabel={t('profile_edit')}>
            <Ionicons name="create-outline" size={18} color={colors.primary} />
          </Pressable>
        </View>
        <View style={styles.stats}>
          {stats.map((s) => (
            <View key={s.label} style={styles.stat}>
              <Ionicons name={s.icon} size={16} color={colors.accent} />
              <AppText variant="h3" color={colors.white}>
                {s.value}
              </AppText>
              <AppText variant="caption" color="rgba(255,255,255,0.8)" numberOfLines={1}>
                {s.label}
              </AppText>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* Orchard */}
      <SectionHeader title={t('profile_farm')} />
      <Card>
        <View style={styles.orchardRow}>
          <View style={styles.orchardItem}>
            <Ionicons name="map-outline" size={20} color={colors.primary} />
            <AppText variant="title">{t('profile_acres', { value: profile.orchardAcres })}</AppText>
          </View>
          <View style={styles.orchardItem}>
            <Ionicons name="leaf-outline" size={20} color={colors.primary} />
            <AppText variant="title">{t('profile_trees', { value: profile.trees })}</AppText>
          </View>
        </View>
        <AppText variant="caption" style={styles.varLabel}>
          {t('profile_varieties')}
        </AppText>
        <View style={styles.tags}>
          {profile.varieties.map((id) => {
            const v = getVariety(id);
            return v ? (
              <Pressable key={id} onPress={() => router.push(`/variety/${id}`)}>
                <Tag label={tl(v.name)} tone="accent" icon="nutrition-outline" />
              </Pressable>
            ) : null;
          })}
        </View>
      </Card>

      {/* Settings */}
      <SectionHeader title={t('profile_settings')} />
      <Card style={styles.listCard}>
        <ListRow icon="language-outline" title={t('profile_language')} value={currentLang?.native} onPress={() => setSheet('language')} />
        <ListRow
          icon="notifications-outline"
          title={t('profile_alerts')}
          right={
            <Switch
              value={alertsEnabled}
              onValueChange={setAlertsEnabled}
              trackColor={{ true: colors.primaryLight, false: colors.border }}
              thumbColor={colors.white}
            />
          }
        />
        <ListRow icon="document-text-outline" title={t('reports_title')} value={String(reports.length)} onPress={() => router.push('/reports')} />
        <ListRow icon="cloud-download-outline" title={t('profile_offline')} onPress={() => router.push('/offline')} last />
      </Card>

      <Card style={[styles.listCard, styles.mt]}>
        <ListRow icon="help-buoy-outline" title={t('profile_help')} onPress={() => setSheet('help')} />
        <ListRow icon="information-circle-outline" title={t('profile_about')} onPress={() => setSheet('about')} />
        <ListRow icon="refresh-outline" title={t('profile_reset')} destructive onPress={() => setConfirmReset(true)} last />
      </Card>

      <AppText variant="caption" align="center" style={styles.version}>
        {t('app_name')} · {t('profile_version', { version })}
      </AppText>

      {/* Language */}
      <BottomSheet visible={sheet === 'language'} onClose={() => setSheet(null)} title={t('language_title')}>
        <View style={styles.langList}>
          {languageOptions.map((opt) => {
            const active = opt.code === lang;
            return (
              <Pressable
                key={opt.code}
                onPress={() => {
                  setLanguage(opt.code);
                  setSheet(null);
                }}
                style={[styles.langRow, active && styles.langActive]}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
              >
                <View style={styles.flex}>
                  <AppText variant="h3">{opt.native}</AppText>
                  <AppText variant="caption">{opt.english}</AppText>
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
      </BottomSheet>

      {/* Edit profile */}
      <BottomSheet visible={sheet === 'edit'} onClose={() => setSheet(null)} title={t('profile_edit')}>
        {field('name', 'profile_name')}
        {field('village', 'profile_village')}
        {field('phone', 'profile_phone')}
        <View style={styles.fieldRow}>
          <View style={styles.flex}>{field('orchardAcres', 'profile_orchard_acres', true)}</View>
          <View style={styles.flex}>{field('trees', 'profile_tree_count', true)}</View>
        </View>
        <Button title={t('save')} icon="checkmark" onPress={saveProfile} style={styles.mt} />
      </BottomSheet>

      {/* Help */}
      <BottomSheet visible={sheet === 'help'} onClose={() => setSheet(null)} title={t('profile_help')}>
        <View style={styles.helpBox}>
          <Ionicons name="call" size={22} color={colors.primary} />
          <AppText variant="body" color={colors.text} style={styles.flex}>
            {t('help_text')}
          </AppText>
        </View>
        <Button title={t('close')} variant="secondary" onPress={() => setSheet(null)} style={styles.mt} />
      </BottomSheet>

      {/* About */}
      <BottomSheet visible={sheet === 'about'} onClose={() => setSheet(null)} title={t('profile_about')}>
        <View style={styles.aboutLogo}>
          <AppText size={ms(40)}>🥭</AppText>
          <AppText variant="h2">{t('app_name')}</AppText>
          <AppText variant="caption">{t('app_tagline')}</AppText>
        </View>
        <AppText variant="body" align="center">
          {t('about_text')}
        </AppText>
        <AppText variant="caption" align="center" style={styles.mt}>
          {t('profile_version', { version })} · Photos: Wikimedia Commons (see assets/images/CREDITS.md)
        </AppText>
        <Button title={t('close')} variant="secondary" onPress={() => setSheet(null)} style={styles.mt} />
      </BottomSheet>

      <ConfirmDialog
        visible={confirmReset}
        title={t('profile_reset')}
        message={t('profile_reset_confirm')}
        icon="refresh-outline"
        destructive
        confirmLabel={t('reset')}
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
          toast(t('profile_reset'), 'refresh');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  mt: { marginTop: spacing.md },
  hero: { borderRadius: radius.xl, padding: spacing.lg },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: ms(64),
    height: ms(64),
    borderRadius: ms(32),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  editBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  stats: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  orchardRow: { flexDirection: 'row', gap: spacing.md },
  orchardItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  varLabel: { marginTop: spacing.md, marginBottom: spacing.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  listCard: { paddingVertical: spacing.xs },
  version: { marginTop: spacing.xl },
  langList: { gap: spacing.sm },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  langActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  field: { marginBottom: spacing.md, gap: 4 },
  fieldRow: { flexDirection: 'row', gap: spacing.md },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSize.md,
    color: colors.text,
  },
  helpBox: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  aboutLogo: { alignItems: 'center', gap: 2, marginBottom: spacing.lg },
});
