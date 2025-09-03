export type CyclePhase = "menstrual" | "follicular" | "ovulatory" | "luteal";

export type SkinConcern = 
  | "acne" 
  | "dryness" 
  | "sensitivity" 
  | "aging" 
  | "hyperpigmentation" 
  | "oiliness"
  | "rosacea";

export type SkinCondition = "clear" | "breakout" | "dry" | "oily" | "sensitive" | "irritated";

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export type FlowLevel = "light" | "medium" | "heavy" | "spotting";

export interface UserProfile {
  name: string;
  skinConcerns: SkinConcern[];
  lastPeriodDate: string; // ISO date string
  averageCycleLength: number; // days
  hasCompletedOnboarding: boolean;
}

export interface CycleData {
  currentPhase: CyclePhase;
  currentDay: number;
  nextPeriodDate: string; // ISO date string
  cycleHistory: CycleEntry[];
}

export interface CycleEntry {
  date: string; // ISO date string
  phase: CyclePhase;
  day: number;
}

export interface TrackingEntry {
  id: string;
  date: string; // ISO date string
  skinCondition?: SkinCondition;
  mood?: MoodLevel;
  flow?: FlowLevel;
  notes?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "cleanser" | "moisturizer" | "serum" | "sunscreen" | "treatment";
  description: string;
}

export interface RoutineStep {
  id: string;
  product: Product;
  order: number;
  completed: boolean;
}

export interface Routine {
  id: string;
  type: "morning" | "evening";
  phase: CyclePhase;
  steps: RoutineStep[];
  rationale: string;
}

export interface LearnCard {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: "hormones" | "skincare" | "cycle" | "wellness";
  phase?: CyclePhase;
  isFavorite: boolean;
}

export interface NotificationSettings {
  morningRoutineEnabled: boolean;
  morningRoutineTime: string; // HH:MM format
  eveningRoutineEnabled: boolean;
  eveningRoutineTime: string; // HH:MM format
  phaseChangeEnabled: boolean;
}

export interface ProgressData {
  routineStreaks: {
    current: number;
    longest: number;
  };
  skinTrends: {
    date: string;
    condition: SkinCondition;
  }[];
  moodTrends: {
    date: string;
    mood: MoodLevel;
  }[];
}