import type { FarmerProfile, IconName, Note, ScanReport } from '@/types';
import type { TranslationKey } from '@/i18n/en';

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const ago = (ms: number) => new Date(Date.now() - ms).toISOString();

export const demoProfile: FarmerProfile = {
  name: 'Sanjay Pawar',
  village: 'Pimpalgaon Baswant',
  district: 'Nashik',
  phone: '+91 98XXX XXX21',
  orchardAcres: 4,
  trees: 160,
  varieties: ['kesar', 'alphonso', 'totapuri'],
};

/** Example scan history so the prototype doesn't start empty */
export function seedReports(): ScanReport[] {
  return [
    {
      id: 'seed-r1',
      diseaseId: 'anthracnose',
      confidence: 94,
      severity: 'high',
      createdAt: ago(2 * DAY + 3 * HOUR),
      imageKey: 'anthracnose',
    },
    {
      id: 'seed-r2',
      diseaseId: 'powdery_mildew',
      confidence: 89,
      severity: 'medium',
      createdAt: ago(6 * DAY),
      imageKey: 'powdery_mildew',
    },
    {
      id: 'seed-r3',
      diseaseId: 'healthy',
      confidence: 97,
      severity: 'none',
      createdAt: ago(12 * DAY),
      imageKey: 'leaves_healthy',
    },
  ];
}

export function seedNotes(): Note[] {
  return [
    {
      id: 'seed-n1',
      text: 'New flush on 20 Kesar trees in block B. Few hoppers seen on tender leaves.',
      createdAt: ago(5 * HOUR),
      imageKey: 'leaves_tender',
    },
    {
      id: 'seed-n2',
      text: 'Applied FYM and ring basin work done for 40 trees near the well.',
      createdAt: ago(1 * DAY + 2 * HOUR),
      imageKey: 'orchard',
    },
    {
      id: 'seed-n3',
      text: 'Irrigation stopped from today to induce flowering. Soil is still moist.',
      createdAt: ago(4 * DAY),
      imageKey: 'nashik_farm',
    },
  ];
}

export interface DemoNotification {
  id: string;
  icon: IconName;
  tone: 'warning' | 'success' | 'info' | 'primary';
  title: TranslationKey;
  body: TranslationKey;
  /** minutes ago */
  minutesAgo: number;
  href?: string;
}

export const demoNotifications: DemoNotification[] = [
  { id: 'n1', icon: 'water-outline', tone: 'warning', title: 'notif_1_title', body: 'notif_1_body', minutesAgo: 35, href: '/weather' },
  { id: 'n2', icon: 'leaf-outline', tone: 'success', title: 'notif_2_title', body: 'notif_2_body', minutesAgo: 180, href: '/pesticide' },
  { id: 'n3', icon: 'flower-outline', tone: 'primary', title: 'notif_3_title', body: 'notif_3_body', minutesAgo: 60 * 26, href: '/article/flowering' },
  { id: 'n4', icon: 'cloud-done-outline', tone: 'info', title: 'notif_4_title', body: 'notif_4_body', minutesAgo: 60 * 50, href: '/reports' },
];

export const tipKeys: TranslationKey[] = ['tip_1', 'tip_2', 'tip_3', 'tip_4', 'tip_5'];
