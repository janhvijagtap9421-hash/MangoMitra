import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ImageKey } from '@/constants/images';

export type { ImageKey };

/** Supported app languages */
export type Lang = 'en' | 'mr' | 'hi';

/** A piece of user-facing text in every supported language */
export type LText = Record<Lang, string>;

/** Any valid Ionicons glyph name */
export type IconName = ComponentProps<typeof Ionicons>['name'];

/* ------------------------------------------------------------------ */
/* Diseases                                                            */
/* ------------------------------------------------------------------ */

/** The 8 leaf classes the (future) ML model will predict – MangoLeafBD style */
export type DiseaseId =
  | 'anthracnose'
  | 'bacterial_canker'
  | 'cutting_weevil'
  | 'die_back'
  | 'gall_midge'
  | 'healthy'
  | 'powdery_mildew'
  | 'sooty_mould';

export type DiseaseType = 'fungal' | 'bacterial' | 'pest' | 'healthy';
export type Severity = 'none' | 'low' | 'medium' | 'high';

export interface Disease {
  id: DiseaseId;
  name: LText;
  /** Scientific name of the pathogen / pest (not translated) */
  pathogen: string;
  type: DiseaseType;
  /** Optional photo – when absent the UI shows an illustrated placeholder */
  image?: ImageKey;
  /** Typical severity of the problem */
  severity: Severity;
  /** When it is most common in the Nashik region */
  season: LText;
  /** 1–2 sentence overview */
  summary: LText;
  symptoms: LText[];
  /** Conditions that favour the problem */
  causes: LText[];
  prevention: LText[];
  /** Chemical control */
  treatment: LText[];
  /** Organic / cultural control */
  organic: LText[];
  /** ids from src/data/pesticides.ts */
  pesticideIds: string[];
}

/* ------------------------------------------------------------------ */
/* Pesticides                                                          */
/* ------------------------------------------------------------------ */

export type ToxicityLabel = 'green' | 'blue' | 'yellow' | 'red';
export type DoseUnit = 'g' | 'ml';
export type PesticideCategory = 'fungicide' | 'insecticide' | 'bactericide' | 'organic';

export interface Pesticide {
  id: string;
  /** Product / active ingredient with formulation, e.g. "Wettable Sulphur 80% WP" */
  name: string;
  category: PesticideCategory;
  /** Quantity of product per 1 litre of water */
  dosePerLitre: number;
  doseUnit: DoseUnit;
  /** Problems it is recommended for */
  targets: DiseaseId[];
  /** Human-readable target list, e.g. "Powdery mildew, Anthracnose" */
  targetLabel: LText;
  /** Pre-harvest interval in days */
  phiDays: number;
  toxicity: ToxicityLabel;
  /** Product-specific safety notes */
  safety: LText[];
  /** Usage tip – timing / spray interval */
  note: LText;
}

/* ------------------------------------------------------------------ */
/* Guide                                                               */
/* ------------------------------------------------------------------ */

export interface VarietyAttribute {
  icon: IconName;
  label: LText;
  value: LText;
}

export interface Variety {
  id: string;
  name: LText;
  image: ImageKey;
  gallery: ImageKey[];
  /** Origin / main growing region */
  region: LText;
  rating: number;
  reviews: number;
  /** Harvest season */
  season: LText;
  /** Indicative market price, e.g. "₹80–120/kg" */
  priceRange: string;
  recommendedForNashik: boolean;
  description: LText;
  attributes: VarietyAttribute[];
  idealConditions: LText[];
}

export interface GuideSection {
  heading: LText;
  points: LText[];
}

export interface GuideArticle {
  id: string;
  icon: IconName;
  /** Accent colour (hex) for the topic tile */
  color: string;
  image: ImageKey;
  title: LText;
  summary: LText;
  readMinutes: number;
  sections: GuideSection[];
}

/* ------------------------------------------------------------------ */
/* Assistant                                                           */
/* ------------------------------------------------------------------ */

export interface ChatTopic {
  id: string;
  /** Lower-case keywords / stems in English, Marathi and Hindi used for matching */
  keywords: string[];
  answer: LText;
}

export interface SuggestedQuestion {
  id: string;
  text: LText;
}

/* ------------------------------------------------------------------ */
/* Weather & Fertilizer                                                */
/* ------------------------------------------------------------------ */

export type WeatherCondition = 'sunny' | 'partly_cloudy' | 'cloudy' | 'rain' | 'thunder' | 'night_clear';
export type AdvisoryLevel = 'good' | 'info' | 'warning' | 'danger';

export interface Advisory {
  id: string;
  icon: IconName;
  level: AdvisoryLevel;
  title: LText;
  body: LText;
}

export type GrowthStageId =
  | 'post_harvest'
  | 'vegetative'
  | 'pre_flowering'
  | 'flowering'
  | 'fruit_set'
  | 'fruit_development';

export interface GrowthStage {
  id: GrowthStageId;
  icon: IconName;
  name: LText;
  /** Typical months in Nashik */
  months: LText;
  /** What to apply / do at this stage */
  advice: LText[];
  /** Foliar sprays recommended at this stage */
  sprays: LText[];
}

export type SoilTypeId = 'black' | 'medium' | 'light' | 'laterite';

export interface SoilType {
  id: SoilTypeId;
  name: LText;
  tips: LText[];
}

/* ------------------------------------------------------------------ */
/* App state                                                           */
/* ------------------------------------------------------------------ */

export interface ScanReport {
  id: string;
  diseaseId: DiseaseId;
  /** 0–100 */
  confidence: number;
  severity: Severity;
  /** ISO date string */
  createdAt: string;
  /** A photo the farmer took / picked … */
  imageUri?: string;
  /** … or one of the bundled sample images */
  imageKey?: ImageKey;
}

export interface Note {
  id: string;
  text: string;
  createdAt: string;
  imageKey?: ImageKey;
}

export interface FarmerProfile {
  name: string;
  village: string;
  district: string;
  phone: string;
  orchardAcres: number;
  trees: number;
  varieties: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  createdAt: string;
}
