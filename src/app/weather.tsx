import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BottomSheet } from '@/components/BottomSheet';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { SmartImage } from '@/components/SmartImage';
import { toneColor, type Tone } from '@/components/Tag';
import { useToast } from '@/components/Toast';
import { WeatherCard } from '@/components/WeatherCard';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { weatherAdvisories } from '@/data/farming';
import { getCurrentWeather, getDailyForecast, getHourlyForecast, weatherIcon, type SprayRating } from '@/data/weather';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n/en';
import { colors, fontSize, gridItemWidth, ms, radius, spacing, useResponsive } from '@/theme';
import { fontFamily } from '@/theme/fonts';
import type { AdvisoryLevel, IconName } from '@/types';
import { formatDate, formatHour, formatTime, formatWeekday } from '@/utils/format';

const sprayTone: Record<SprayRating, Tone> = { good: 'success', moderate: 'warning', avoid: 'danger' };
const levelTone: Record<AdvisoryLevel, Tone> = { good: 'success', info: 'info', warning: 'warning', danger: 'danger' };

export default function WeatherScreen() {
  const { t, tl } = useI18n();
  const { language } = useLanguage();
  const toast = useToast();
  const { notes, addNote, deleteNote } = useApp();
  const { contentWidth, gutter, isTablet } = useResponsive();
  const [sheet, setSheet] = useState(false);
  const [draft, setDraft] = useState('');
  const [showAllNotes, setShowAllNotes] = useState(false);

  const now = useMemo(() => getCurrentWeather(), []);
  const hourly = useMemo(() => getHourlyForecast(), []);
  const daily = useMemo(() => getDailyForecast(), []);
  const weekMin = Math.min(...daily.map((d) => d.min));
  const weekMax = Math.max(...daily.map((d) => d.max));

  const inner = contentWidth - gutter * 2;
  const statCols = isTablet ? 6 : 3;
  const statWidth = gridItemWidth(inner, statCols, spacing.sm);

  const stats: { icon: IconName; label: TranslationKey; value: string; color: string }[] = [
    { icon: 'water-outline', label: 'weather_humidity', value: `${now.humidity}%`, color: colors.info },
    { icon: 'speedometer-outline', label: 'weather_wind', value: `${now.windKmh} km/h`, color: colors.primary },
    { icon: 'umbrella-outline', label: 'weather_rain', value: `${now.rainChance}%`, color: '#5C6BC0' },
    { icon: 'sunny-outline', label: 'weather_uv', value: String(now.uvIndex), color: colors.accentDark },
    { icon: 'partly-sunny-outline', label: 'weather_sunrise', value: now.sunrise, color: '#F57C00' },
    { icon: 'moon-outline', label: 'weather_sunset', value: now.sunset, color: '#7E57C2' },
  ];

  const saveNote = () => {
    if (!draft.trim()) return;
    addNote(draft);
    setDraft('');
    setSheet(false);
    toast(t('notes_saved'));
  };

  const visibleNotes = showAllNotes ? notes : notes.slice(0, 4);

  return (
    <Screen header={<Header title={t('weather_title')} />}>
      <WeatherCard />
      <AppText variant="caption" align="right" style={styles.updated}>
        {t('weather_updated', { time: formatTime(new Date()) })} · {t('weather_feels_like', { value: now.feelsLike })}
      </AppText>

      {/* Stats */}
      <View style={styles.stats}>
        {stats.map((s) => (
          <View key={s.label} style={[styles.stat, { width: statWidth }]}>
            <Ionicons name={s.icon} size={ms(20)} color={s.color} />
            <AppText variant="caption" numberOfLines={1}>
              {t(s.label)}
            </AppText>
            <AppText variant="title" numberOfLines={1}>
              {s.value}
            </AppText>
          </View>
        ))}
      </View>

      {/* Hourly */}
      <SectionHeader title={t('weather_hourly')} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={[styles.hourly, { paddingHorizontal: gutter }]}
      >
        {hourly.map((h, i) => {
          const active = i === 0;
          const ic = weatherIcon[h.condition];
          return (
            <View key={i} style={[styles.hour, active && styles.hourActive]}>
              <AppText variant="caption" weight="medium" color={active ? colors.white : colors.textMuted}>
                {active ? t('weather_now') : formatHour(h.hour)}
              </AppText>
              <Ionicons name={ic.icon} size={ms(24)} color={active ? colors.accent : ic.color} />
              <AppText variant="title" color={active ? colors.white : colors.text}>
                {h.temp}°
              </AppText>
            </View>
          );
        })}
      </ScrollView>

      {/* 7-day */}
      <SectionHeader title={t('weather_7day')} />
      <Card style={styles.daily}>
        {daily.map((d, i) => {
          const ic = weatherIcon[d.condition];
          const left = ((d.min - weekMin) / (weekMax - weekMin)) * 100;
          const width = ((d.max - d.min) / (weekMax - weekMin)) * 100;
          const tone = toneColor(sprayTone[d.spray]);
          return (
            <View key={i} style={[styles.dayRow, i < daily.length - 1 && styles.dayDivider]}>
              <View style={styles.dayName}>
                <AppText variant="label" numberOfLines={1}>
                  {i === 0 ? t('weather_today') : formatWeekday(d.date, t)}
                </AppText>
                <AppText variant="caption" numberOfLines={1}>
                  {formatDate(d.date, t, false)}
                </AppText>
              </View>
              <Ionicons name={ic.icon} size={ms(22)} color={ic.color} />
              <View style={styles.rain}>
                <Ionicons name="water" size={11} color={colors.info} />
                <AppText variant="caption">{d.rainChance}%</AppText>
              </View>
              <AppText variant="bodySm" style={styles.tempMin}>
                {d.min}°
              </AppText>
              <View style={styles.rangeTrack}>
                <View style={[styles.rangeFill, { left: `${left}%`, width: `${Math.max(width, 8)}%` }]} />
              </View>
              <AppText variant="label" style={styles.tempMax}>
                {d.max}°
              </AppText>
              <View style={[styles.sprayDot, { backgroundColor: tone.fg }]} />
            </View>
          );
        })}
        <View style={styles.legend}>
          <AppText variant="caption" weight="medium">
            {t('weather_spray')}:
          </AppText>
          {(['good', 'moderate', 'avoid'] as SprayRating[]).map((r) => (
            <View key={r} style={styles.legendItem}>
              <View style={[styles.sprayDot, { backgroundColor: toneColor(sprayTone[r]).fg }]} />
              <AppText variant="caption">{t(`spray_${r}` as TranslationKey)}</AppText>
            </View>
          ))}
        </View>
      </Card>

      {/* Advisories */}
      <SectionHeader title={t('weather_advisories')} />
      <View style={styles.advisories}>
        {weatherAdvisories.map((a) => {
          const tone = toneColor(levelTone[a.level]);
          return (
            <View key={a.id} style={[styles.advisory, { backgroundColor: tone.bg, borderLeftColor: tone.fg }]}>
              <View style={[styles.advIcon, { backgroundColor: colors.white }]}>
                <Ionicons name={a.icon} size={20} color={tone.fg} />
              </View>
              <View style={styles.flex}>
                <AppText variant="title">{tl(a.title)}</AppText>
                <AppText variant="bodySm" color={colors.textSecondary}>
                  {tl(a.body)}
                </AppText>
              </View>
            </View>
          );
        })}
      </View>

      {/* Notes – as in the reference design */}
      <Card style={styles.notesCard}>
        <SectionHeader
          title={t('notes_title')}
          arrow
          onAction={notes.length > 4 ? () => setShowAllNotes((s) => !s) : undefined}
        />
        {notes.length === 0 ? (
          <AppText variant="body" align="center" style={styles.noNotes}>
            {t('notes_empty')}
          </AppText>
        ) : (
          visibleNotes.map((n) => (
            <View key={n.id} style={styles.note}>
              <SmartImage imageKey={n.imageKey} fallbackIcon="create-outline" style={styles.noteImg} />
              <View style={styles.flex}>
                <AppText variant="title">
                  {formatDate(n.createdAt, t, false)} · {formatTime(n.createdAt)}
                </AppText>
                <AppText variant="bodySm" color={colors.textSecondary} numberOfLines={3}>
                  {n.text}
                </AppText>
              </View>
              <Pressable onPress={() => deleteNote(n.id)} hitSlop={8} accessibilityLabel={t('delete')}>
                <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
              </Pressable>
            </View>
          ))
        )}
        <Button title={t('notes_add')} icon="add" iconCircle onPress={() => setSheet(true)} style={styles.addNote} />
      </Card>

      <BottomSheet visible={sheet} onClose={() => setSheet(false)} title={t('notes_new_title')}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={t('notes_placeholder')}
          placeholderTextColor={colors.textMuted}
          multiline
          autoFocus
          style={[styles.input, { fontFamily: fontFamily(language ?? 'en') }]}
          textAlignVertical="top"
        />
        <Button title={t('save')} icon="checkmark" onPress={saveNote} disabled={!draft.trim()} style={styles.saveBtn} />
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  updated: { marginTop: spacing.sm },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  stat: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 3,
  },
  hourly: { gap: spacing.sm, paddingBottom: 2 },
  hour: {
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingVertical: spacing.md,
    width: ms(64),
  },
  hourActive: { backgroundColor: colors.primary },
  daily: { paddingVertical: spacing.sm },
  dayRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm },
  dayDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  dayName: { width: ms(62) },
  rain: { flexDirection: 'row', alignItems: 'center', gap: 2, width: ms(40) },
  tempMin: { width: 28, textAlign: 'right' },
  tempMax: { width: 28 },
  rangeTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.divider, overflow: 'hidden' },
  rangeFill: { position: 'absolute', top: 0, bottom: 0, borderRadius: 3, backgroundColor: colors.accent },
  sprayDot: { width: 9, height: 9, borderRadius: 5 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  advisories: { gap: spacing.sm },
  advisory: {
    flexDirection: 'row',
    gap: spacing.md,
    borderRadius: radius.md,
    padding: spacing.md,
    borderLeftWidth: 4,
  },
  advIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  notesCard: { marginTop: spacing.xl, paddingTop: 0 },
  noNotes: { paddingVertical: spacing.lg },
  note: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, marginBottom: spacing.md },
  noteImg: { width: ms(64), height: ms(64), borderRadius: radius.sm },
  addNote: { marginTop: spacing.sm },
  input: {
    minHeight: 130,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  saveBtn: { marginTop: spacing.lg },
});
