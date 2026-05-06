export type CyclePhase = "menstrual" | "follicular" | "ovulatory" | "luteal";

export type SkinGoal = 
  | "clear_breakouts"
  | "calm_redness" 
  | "more_glow"
  | "even_tone"
  | "hydrate_barrier"
  | "oil_control";

export type SkinType = "dry" | "normal" | "combination" | "oily" | "sensitive";

export type HormoneContext = 
  | "none"
  | "pill_patch_ring"
  | "hormonal_iud"
  | "implant_shot"
  | "postpartum_lactating";

export type ActiveToAvoid = 
  | "retinoid"
  | "aha"
  | "bha"
  | "bpo"
  | "vitamin_c"
  | "hydroquinone"
  | "tretinoin";

export type SkinConcern = 
  | "acne" 
  | "dryness" 
  | "sensitivity" 
  | "aging" 
  | "hyperpigmentation" 
  | "oiliness"
  | "rosacea";

export type BreakoutLocation = "jawline_chin" | "t_zone" | "cheeks" | "rarely";

export type BreakoutSeverity = "mild" | "moderate" | "severe";

export type FitzpatrickType = "I" | "II" | "III" | "IV" | "V" | "VI";

export type RetinoidTolerance = "new" | "tolerant" | "irritated";

export type AcidFrequency = "new" | "1_2_weekly" | "3_4_weekly";

export type ProductCategory = 
  | "cleanser"
  | "vitamin_c"
  | "niacinamide"
  | "aha"
  | "bha"
  | "bpo"
  | "retinoid"
  | "sulfur"
  | "ceramide_moisturizer"
  | "mineral_spf";

export type BudgetLane = "drugstore" | "mid" | "luxe";

export type SkinCondition = "clear" | "breakout" | "dry" | "oily" | "sensitive" | "irritated";

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export type FlowLevel = "light" | "medium" | "heavy" | "spotting";

export type PMSSymptom = 
  | "acne"
  | "bloating" 
  | "mood_changes"
  | "fatigue"
  | "cramps"
  | "breast_tenderness"
  | "cravings"
  | "sleep_changes";

export interface UserProfile {
  // Profile customization
  name?: string; // User's display name
  photoUri?: string; // Profile photo URI
  // Onboarding fields
  skinGoals: SkinGoal[];
  skinType: SkinType;
  lastPeriodDate: string; // ISO date string
  averageCycleLength: number; // days
  averagePeriodLength: number; // days
  typicalFlow: FlowLevel;
  pmsSymptoms: PMSSymptom[];
  isRegularCycle: boolean;
  hormoneContext: HormoneContext;
  steadyHormoneMode: boolean;
  fragranceFreePreferred: boolean;
  pregnancySafeMode: boolean;
  activesToAvoid: ActiveToAvoid[];
  allergies: string;
  // Advanced onboarding fields (optional)
  breakoutLocation?: BreakoutLocation;
  breakoutSeverity?: BreakoutSeverity;
  fitzpatrickType?: FitzpatrickType;
  retinoidTolerance?: RetinoidTolerance;
  acidFrequency?: AcidFrequency;
  ownedProducts?: ProductCategory[];
  budgetLane?: BudgetLane;
  veganOnly?: boolean;
  nonComedogenicOnly?: boolean;
  hasConsentedToData?: boolean;
  // Legacy fields for backward compatibility
  skinConcerns: SkinConcern[];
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

export type PainLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type PainLocation = "head" | "chest" | "abdomen" | "back" | "legs" | "joints" | "other";
export type Feeling = "happy" | "sad" | "anxious" | "irritable" | "tired" | "energized" | "calm" | "stressed";
export type Digestion = "bloating" | "heartburn" | "ok" | "nausea" | "constipation" | "diarrhea";
export type Discharge = "none" | "sticky" | "creamy" | "eggwhite" | "atypical";
export type FlowIntensity = "light" | "medium" | "heavy" | "super_heavy";
export type SpottingColor = "red" | "brown";

export interface TrackingEntry {
  id: string;
  date: string; // ISO date string
  skinCondition?: SkinCondition; // Keep for backward compatibility
  skinConditions?: SkinCondition[]; // New field for multiple conditions
  mood?: MoodLevel;
  flow?: FlowLevel;
  pmsSymptoms?: PMSSymptom[]; // Track PMS symptoms
  energyLevel?: 1 | 2 | 3 | 4 | 5; // 1=exhausted, 5=energized
  sleepQuality?: 1 | 2 | 3 | 4 | 5; // 1=terrible, 5=excellent
  waterIntake?: number; // glasses of water
  exercised?: boolean;
  stressLevel?: 1 | 2 | 3 | 4 | 5; // 1=calm, 5=very stressed
  // New symptom tracking fields
  painLevel?: PainLevel;
  painLocation?: PainLocation;
  feelings?: Feeling[];
  hasHotFlash?: boolean;
  digestion?: Digestion[];
  // New period tracking fields
  discharge?: Discharge;
  flowIntensity?: FlowIntensity;
  spottingColor?: SpottingColor;
  notes?: string;
}

export type ProductStep = "cleanser" | "treatment" | "moisturizer" | "spf";

export type ActiveIngredient = 
  | "retinoid"
  | "aha" 
  | "bha"
  | "azelaic"
  | "niacinamide"
  | "bpo"
  | "sulfur"
  | "vitc"
  | "peptides"
  | "ceramides"
  | "squalane"
  | "zinc_pca"
  | "licorice";

export interface ShelfProduct {
  id: string;
  brand: string;
  name: string;
  step: ProductStep;
  actives: ActiveIngredient[];
  strength?: string;
  fragranceFree: boolean;
  nonComedogenic: boolean;
  pregnancySafe: boolean;
  notes?: string;
  imageUri?: string;
  dateAdded: string;
  lastUsed?: string;
  isOnTrial?: boolean;
  trialStartDate?: string;
  trialReactions?: SkinCondition[];
  // PAO (Period After Opening) fields
  openedOn?: string; // ISO date string when product was opened
  pao?: number; // Period After Opening in months (3, 6, 12, or 24)
  expirationDate?: string; // ISO date string calculated from openedOn + pao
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
  permissionGranted?: boolean;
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

export interface RecommendedProduct {
  id: string;
  name: string;
  brand: string;
  category: ProductStep;
  description: string;
  keyIngredients: ActiveIngredient[];
  skinTypes: SkinType[];
  skinConcerns: SkinConcern[];
  cyclePhases?: CyclePhase[];
  price: {
    amount: number;
    currency: string;
  };
  rating: number;
  reviewCount: number;
  imageUrl: string;
  purchaseLinks: PurchaseLink[];
  isFragranceFree: boolean;
  isNonComedogenic: boolean;
  isPregnancySafe: boolean;
  whyRecommended: string[];
}

export interface PurchaseLink {
  retailer: string;
  url: string;
  price: number;
  inStock: boolean;
}

export interface RoutineGap {
  step: ProductStep;
  priority: "high" | "medium" | "low";
  reason: string;
  recommendedProducts: string[]; // Product IDs
}

export interface IngredientConflict {
  ingredient1: ActiveIngredient;
  ingredient2: ActiveIngredient;
  severity: "high" | "medium" | "low";
  reason: string;
  recommendation: string;
}

export interface PhaseRoutineIntensity {
  phase: CyclePhase;
  phaseName: string;
  retinoidFrequency: "every_night" | "every_other_night" | "2x_weekly" | "1x_weekly" | "avoid";
  ahaFrequency: "every_night" | "every_other_night" | "2x_weekly" | "1x_weekly" | "avoid";
  bhaFrequency: "every_night" | "every_other_night" | "2x_weekly" | "1x_weekly" | "avoid";
  reasoning: string;
}

export interface SymptomInsight {
  symptom: SkinCondition;
  phase: CyclePhase;
  frequency: number;
  insight: string;
  recommendation: string;
}