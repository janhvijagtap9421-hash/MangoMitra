/**
 * MOCK disease detector – no ML model is bundled in this prototype.
 * Replace `predictLeaf` with a call to the real model / API later;
 * the rest of the UI only depends on the `Prediction` shape.
 */
import { diseaseById } from '@/data/diseases';
import type { DiseaseId, ImageKey, Severity } from '@/types';
import { hashString } from './format';

export interface Prediction {
  diseaseId: DiseaseId;
  confidence: number;
  severity: Severity;
  alternatives: { diseaseId: DiseaseId; confidence: number }[];
}

/** Bundled leaf photos the farmer can use to try the scanner */
export const sampleLeaves: { key: ImageKey; diseaseId: DiseaseId }[] = [
  { key: 'anthracnose', diseaseId: 'anthracnose' },
  { key: 'powdery_mildew', diseaseId: 'powdery_mildew' },
  { key: 'bacterial_canker', diseaseId: 'bacterial_canker' },
  { key: 'sooty_mould', diseaseId: 'sooty_mould' },
  { key: 'gall_midge', diseaseId: 'gall_midge' },
  { key: 'leaves_healthy', diseaseId: 'healthy' },
];

const ORDER: DiseaseId[] = [
  'anthracnose',
  'powdery_mildew',
  'healthy',
  'sooty_mould',
  'bacterial_canker',
  'die_back',
  'gall_midge',
  'cutting_weevil',
];

const downgrade: Record<Severity, Severity> = { high: 'medium', medium: 'low', low: 'low', none: 'none' };

export function predictLeaf(input: { imageUri?: string; imageKey?: ImageKey }): Prediction {
  const seed = hashString(input.imageUri ?? input.imageKey ?? 'leaf');
  const sample = input.imageKey ? sampleLeaves.find((s) => s.key === input.imageKey) : undefined;
  const diseaseId = sample?.diseaseId ?? ORDER[seed % ORDER.length];

  const confidence = sample ? 90 + (seed % 8) : 81 + (seed % 16);
  const base = diseaseById[diseaseId]?.severity ?? 'medium';
  const severity: Severity = diseaseId === 'healthy' ? 'none' : confidence < 86 ? downgrade[base] : base;

  // Two "runner-up" classes so the report feels like a real model output
  const others = ORDER.filter((d) => d !== diseaseId);
  const remaining = 100 - confidence;
  const first = others[(seed >> 3) % others.length];
  const second = others.filter((d) => d !== first)[(seed >> 6) % (others.length - 1)];
  const firstConf = Math.max(1, Math.round(remaining * 0.6));
  const alternatives = [
    { diseaseId: first, confidence: firstConf },
    { diseaseId: second, confidence: Math.max(1, remaining - firstConf - 1) },
  ];

  return { diseaseId, confidence, severity, alternatives };
}
