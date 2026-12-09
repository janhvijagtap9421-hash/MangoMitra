import type { IconName, WeatherCondition } from '@/types';

/**
 * Demo weather for Nashik (early-winter pattern: cool nights, warm sunny days).
 * Values are generated relative to "now" so the prototype always looks current.
 */

export type SprayRating = 'good' | 'moderate' | 'avoid';

export interface HourForecast {
  hour: number; // 0–23
  temp: number;
  condition: WeatherCondition;
  rainChance: number;
}

export interface DayForecast {
  date: Date;
  min: number;
  max: number;
  condition: WeatherCondition;
  rainChance: number;
  humidity: number;
  spray: SprayRating;
}

export interface CurrentWeather {
  location: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windKmh: number;
  rainChance: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  condition: WeatherCondition;
  spray: SprayRating;
}

const tempAt = (h: number) => Math.round(21.5 + 7.5 * Math.cos(((h - 15) / 24) * 2 * Math.PI));
const conditionAt = (h: number): WeatherCondition =>
  h < 6 || h >= 18 ? 'night_clear' : h >= 12 && h < 15 ? 'partly_cloudy' : 'sunny';

export function getCurrentWeather(now = new Date()): CurrentWeather {
  const h = now.getHours();
  const today = getTodayForecast(now);
  const temp = Math.min(today.max, Math.max(today.min, tempAt(h)));
  const isDay = h >= 6 && h < 18;
  return {
    location: 'Nashik',
    temp,
    feelsLike: temp + (h >= 11 && h <= 16 ? 2 : -1),
    humidity: Math.min(95, today.humidity + (h < 9 ? 15 : h < 17 ? -3 : 6)),
    windKmh: today.spray === 'avoid' ? 18 : 8,
    rainChance: today.rainChance,
    uvIndex: isDay && h >= 10 && h <= 15 ? (today.condition === 'sunny' ? 7 : 4) : 1,
    sunrise: '6:59 AM',
    sunset: '5:58 PM',
    condition: !isDay && today.condition !== 'rain' ? 'night_clear' : today.condition === 'sunny' ? conditionAt(h) : today.condition,
    spray: today.spray,
  };
}

export function getHourlyForecast(now = new Date(), count = 10): HourForecast[] {
  const start = now.getHours();
  return Array.from({ length: count }, (_, i) => {
    const hour = (start + i) % 24;
    return { hour, temp: tempAt(hour), condition: conditionAt(hour), rainChance: hour >= 13 && hour <= 16 ? 10 : 0 };
  });
}

/**
 * Weekly pattern indexed by weekday (0 = Sunday) so it matches the advisories
 * in src/data/farming.ts: spray window Mon–Wed, humid from Thursday, rain on Saturday.
 */
const WEEKDAY_PATTERN: Omit<DayForecast, 'date'>[] = [
  { min: 15, max: 27, condition: 'partly_cloudy', rainChance: 20, humidity: 70, spray: 'moderate' }, // Sun
  { min: 13, max: 29, condition: 'sunny', rainChance: 0, humidity: 55, spray: 'good' }, // Mon
  { min: 14, max: 30, condition: 'sunny', rainChance: 0, humidity: 52, spray: 'good' }, // Tue
  { min: 15, max: 29, condition: 'partly_cloudy', rainChance: 10, humidity: 62, spray: 'good' }, // Wed
  { min: 17, max: 27, condition: 'cloudy', rainChance: 30, humidity: 82, spray: 'moderate' }, // Thu
  { min: 17, max: 26, condition: 'cloudy', rainChance: 40, humidity: 85, spray: 'moderate' }, // Fri
  { min: 17, max: 25, condition: 'rain', rainChance: 65, humidity: 88, spray: 'avoid' }, // Sat
];

export function getDailyForecast(now = new Date()): DayForecast[] {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now);
    date.setDate(now.getDate() + i);
    return { ...WEEKDAY_PATTERN[date.getDay()], date };
  });
}

export function getTodayForecast(now = new Date()): DayForecast {
  return { ...WEEKDAY_PATTERN[now.getDay()], date: now };
}

export const weatherIcon: Record<WeatherCondition, { icon: IconName; color: string }> = {
  sunny: { icon: 'sunny', color: '#F4A825' },
  partly_cloudy: { icon: 'partly-sunny', color: '#F4B740' },
  cloudy: { icon: 'cloudy', color: '#9AA7A0' },
  rain: { icon: 'rainy', color: '#4A90D9' },
  thunder: { icon: 'thunderstorm', color: '#6B6FD6' },
  night_clear: { icon: 'moon', color: '#8E9BD8' },
};
