import type { TranslationKey } from '@/i18n/en';

type T = (key: TranslationKey, vars?: Record<string, string | number>) => string;

let counter = 0;
export function uid(prefix = 'id') {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}-${Math.random().toString(36).slice(2, 7)}`;
}

const monthKey = (m: number) => `month_${m}` as TranslationKey;
const weekdayKey = (d: number) => `weekday_${d}` as TranslationKey;

/** "6 Dec 2026" */
export function formatDate(input: Date | string, t: T, withYear = true) {
  const d = typeof input === 'string' ? new Date(input) : input;
  return `${d.getDate()} ${t(monthKey(d.getMonth()))}${withYear ? ` ${d.getFullYear()}` : ''}`;
}

/** "Sun" */
export function formatWeekday(input: Date, t: T) {
  return t(weekdayKey(input.getDay()));
}

/** "9:41 AM" */
export function formatTime(input: Date | string) {
  const d = typeof input === 'string' ? new Date(input) : input;
  return formatHour(d.getHours(), d.getMinutes());
}

export function formatHour(hour: number, minutes = 0) {
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return minutes ? `${h12}:${String(minutes).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

/** "Just now", "5 min ago", "Yesterday", "6 Dec" */
export function relativeTime(iso: string, t: T) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return t('time_just_now');
  if (min < 60) return t('time_min_ago', { n: min });
  const hours = Math.floor(min / 60);
  if (hours < 24) return t('time_hours_ago', { n: hours });
  const days = Math.floor(hours / 24);
  if (days === 1) return t('time_yesterday');
  if (days < 7) return t('time_days_ago', { n: days });
  return formatDate(iso, t, false);
}

/** 12.50 → "12.5", 3 → "3", 0.333 → "0.33" */
export function formatNumber(value: number, maxDecimals = 2) {
  if (!Number.isFinite(value)) return '0';
  return String(Number(value.toFixed(maxDecimals)));
}

/** Converts grams to a friendly "850 g" / "1.25 kg" */
export function formatMass(grams: number, t: T) {
  return grams >= 1000 ? `${formatNumber(grams / 1000)} ${t('unit_kg')}` : `${formatNumber(grams, 0)} ${t('unit_g')}`;
}

/** Converts ml / g amounts into friendly units */
export function formatDose(amount: number, unit: 'g' | 'ml', t: T) {
  if (unit === 'g') return formatMass(amount, t);
  return amount >= 1000 ? `${formatNumber(amount / 1000)} ${t('unit_l')}` : `${formatNumber(amount, 1)} ${t('unit_ml')}`;
}

/** Stable hash of a string – used by the mock AI to give consistent results per photo */
export function hashString(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
