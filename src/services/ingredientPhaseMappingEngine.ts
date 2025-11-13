/**
 * INGREDIENT-PHASE MAPPING ENGINE
 * Weighted scoring system for ingredient recommendations by cycle phase
 */

import { SkinState } from './phaseDermatologyMatrix';

export interface IngredientProfile {
  name: string;
  category: 'retinoid' | 'aha' | 'bha' | 'vitamin_c' | 'niacinamide' | 'peptide' | 'ceramide' | 'hyaluronic_acid' | 'benzoyl_peroxide' | 'azelaic_acid';

  // Phase-specific weights (-10 to +10 scale)
  menstrualWeight: number;
  follicularWeight: number;
  ovulatoryWeight: number;
  lutealWeight: number;

  // Properties
  isActive: boolean;
  isExfoliant: boolean;
  isMoisturizer: boolean;
  isTreatment: boolean;

  // Safety
  contraindications: string[];
  conflictIngredients: string[];
  maxConcentration?: number;

  // Skin benefits
  targetsSkinIssues: string[]; // 'dryness', 'oiliness', 'sensitivity', etc.
  expectedBenefits: string[];
}

/**
 * Comprehensive ingredient library with phase weights
 */
export const INGREDIENT_LIBRARY: Record<string, IngredientProfile> = {
  // RETINOIDS
  'Retinol': {
    name: 'Retinol',
    category: 'retinoid',
    menstrualWeight: 1,
    follicularWeight: 8,
    ovulatoryWeight: 7,
    lutealWeight: 6,
    isActive: true,
    isExfoliant: false,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: ['high_sensitivity', 'menstrual_phase'],
    conflictIngredients: ['aha', 'bha', 'benzoyl_peroxide'],
    targetsSkinIssues: ['aging', 'texture', 'hyperpigmentation'],
    expectedBenefits: ['Increases cell turnover', 'Stimulates collagen', 'Improves texture']
  },
  'Tretinoin': {
    name: 'Tretinoin',
    category: 'retinoid',
    menstrualWeight: 0,
    follicularWeight: 9,
    ovulatoryWeight: 8,
    lutealWeight: 7,
    isActive: true,
    isExfoliant: false,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: ['high_sensitivity', 'menstrual_phase'],
    conflictIngredients: ['aha', 'bha', 'benzoyl_peroxide'],
    targetsSkinIssues: ['aging', 'acne', 'hyperpigmentation'],
    expectedBenefits: ['Prescription-strength anti-aging', 'Treats acne', 'Fades dark spots']
  },

  // AHAs
  'Glycolic Acid': {
    name: 'Glycolic Acid',
    category: 'aha',
    menstrualWeight: 0,
    follicularWeight: 9,
    ovulatoryWeight: 8,
    lutealWeight: 5,
    isActive: true,
    isExfoliant: true,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: ['high_sensitivity', 'menstrual_phase'],
    conflictIngredients: ['retinoid', 'bha'],
    targetsSkinIssues: ['texture', 'dullness', 'hyperpigmentation'],
    expectedBenefits: ['Exfoliates surface layer', 'Brightens skin', 'Smooths texture']
  },
  'Lactic Acid': {
    name: 'Lactic Acid',
    category: 'aha',
    menstrualWeight: 2,
    follicularWeight: 8,
    ovulatoryWeight: 7,
    lutealWeight: 5,
    isActive: true,
    isExfoliant: true,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: ['high_sensitivity'],
    conflictIngredients: ['retinoid'],
    targetsSkinIssues: ['texture', 'dryness', 'dullness'],
    expectedBenefits: ['Gentle exfoliation', 'Hydrates while exfoliating', 'Improves tone']
  },

  // BHAs
  'Salicylic Acid': {
    name: 'Salicylic Acid',
    category: 'bha',
    menstrualWeight: 2,
    follicularWeight: 6,
    ovulatoryWeight: 7,
    lutealWeight: 9,
    isActive: true,
    isExfoliant: true,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: ['high_sensitivity'],
    conflictIngredients: ['retinoid'],
    targetsSkinIssues: ['oiliness', 'acne', 'pores'],
    expectedBenefits: ['Unclogs pores', 'Controls oil', 'Reduces inflammation']
  },

  // ANTIOXIDANTS
  'Vitamin C': {
    name: 'Vitamin C',
    category: 'vitamin_c',
    menstrualWeight: 5,
    follicularWeight: 8,
    ovulatoryWeight: 10,
    lutealWeight: 7,
    isActive: true,
    isExfoliant: false,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: [],
    conflictIngredients: ['niacinamide'],
    targetsSkinIssues: ['dullness', 'hyperpigmentation', 'aging'],
    expectedBenefits: ['Brightens skin', 'Antioxidant protection', 'Boosts collagen']
  },
  'Niacinamide': {
    name: 'Niacinamide',
    category: 'niacinamide',
    menstrualWeight: 7,
    follicularWeight: 8,
    ovulatoryWeight: 9,
    lutealWeight: 10,
    isActive: true,
    isExfoliant: false,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: [],
    conflictIngredients: ['vitamin_c'],
    targetsSkinIssues: ['oiliness', 'inflammation', 'pores'],
    expectedBenefits: ['Reduces inflammation', 'Controls sebum', 'Strengthens barrier']
  },
  'Azelaic Acid': {
    name: 'Azelaic Acid',
    category: 'azelaic_acid',
    menstrualWeight: 5,
    follicularWeight: 7,
    ovulatoryWeight: 8,
    lutealWeight: 9,
    isActive: true,
    isExfoliant: false,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: [],
    conflictIngredients: [],
    targetsSkinIssues: ['acne', 'hyperpigmentation', 'rosacea'],
    expectedBenefits: ['Treats acne and rosacea', 'Fades dark spots', 'Anti-inflammatory']
  },

  // MOISTURIZERS
  'Hyaluronic Acid': {
    name: 'Hyaluronic Acid',
    category: 'hyaluronic_acid',
    menstrualWeight: 10,
    follicularWeight: 8,
    ovulatoryWeight: 7,
    lutealWeight: 6,
    isActive: false,
    isExfoliant: false,
    isMoisturizer: true,
    isTreatment: false,
    contraindications: [],
    conflictIngredients: [],
    targetsSkinIssues: ['dryness', 'dehydration'],
    expectedBenefits: ['Deep hydration', 'Plumps skin', 'Holds 1000x its weight in water']
  },
  'Ceramides': {
    name: 'Ceramides',
    category: 'ceramide',
    menstrualWeight: 10,
    follicularWeight: 7,
    ovulatoryWeight: 6,
    lutealWeight: 7,
    isActive: false,
    isExfoliant: false,
    isMoisturizer: true,
    isTreatment: false,
    contraindications: [],
    conflictIngredients: [],
    targetsSkinIssues: ['dryness', 'sensitivity', 'barrier_damage'],
    expectedBenefits: ['Repairs barrier', 'Reduces sensitivity', 'Locks in moisture']
  },
  'Peptides': {
    name: 'Peptides',
    category: 'peptide',
    menstrualWeight: 7,
    follicularWeight: 9,
    ovulatoryWeight: 10,
    lutealWeight: 8,
    isActive: false,
    isExfoliant: false,
    isMoisturizer: true,
    isTreatment: true,
    contraindications: [],
    conflictIngredients: [],
    targetsSkinIssues: ['aging', 'firmness'],
    expectedBenefits: ['Stimulates collagen', 'Firms skin', 'Anti-aging']
  },

  // TREATMENT
  'Benzoyl Peroxide': {
    name: 'Benzoyl Peroxide',
    category: 'benzoyl_peroxide',
    menstrualWeight: 3,
    follicularWeight: 6,
    ovulatoryWeight: 7,
    lutealWeight: 9,
    isActive: true,
    isExfoliant: false,
    isMoisturizer: false,
    isTreatment: true,
    contraindications: ['high_sensitivity'],
    conflictIngredients: ['retinoid'],
    targetsSkinIssues: ['acne', 'bacteria'],
    expectedBenefits: ['Kills acne bacteria', 'Reduces breakouts', 'Fast-acting']
  }
};

/**
 * Calculate ingredient score for a specific phase and skin state
 */
export function calculateIngredientScore(
  ingredient: IngredientProfile,
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal',
  skinState: SkinState,
  userPreferences?: {
    avoidExfoliants?: boolean;
    preferGentle?: boolean;
    focusOnHydration?: boolean;
  }
): number {
  // Base score from phase weight
  let score = 0;
  switch (phase) {
    case 'menstrual':
      score = ingredient.menstrualWeight;
      break;
    case 'follicular':
      score = ingredient.follicularWeight;
      break;
    case 'ovulatory':
      score = ingredient.ovulatoryWeight;
      break;
    case 'luteal':
      score = ingredient.lutealWeight;
      break;
  }

  // Adjust based on current skin state
  if (skinState.sensitivity > 7 && ingredient.isExfoliant) {
    score -= 5; // Heavily penalize exfoliants when sensitive
  }

  if (skinState.dryness > 7 && ingredient.isMoisturizer) {
    score += 3; // Boost moisturizers when dry
  }

  if (skinState.oiliness > 7 && ingredient.category === 'bha') {
    score += 3; // Boost BHAs for oily skin
  }

  if (skinState.breakoutRisk > 7 && (ingredient.category === 'bha' || ingredient.category === 'benzoyl_peroxide')) {
    score += 2; // Boost acne treatments when breakout risk is high
  }

  if (skinState.inflammation > 7 && ingredient.category === 'niacinamide') {
    score += 2; // Boost anti-inflammatory ingredients
  }

  // User preference adjustments
  if (userPreferences?.avoidExfoliants && ingredient.isExfoliant) {
    score -= 5;
  }

  if (userPreferences?.preferGentle && ingredient.isActive) {
    score -= 2;
  }

  if (userPreferences?.focusOnHydration && ingredient.isMoisturizer) {
    score += 3;
  }

  return Math.max(-10, Math.min(10, score)); // Clamp to -10 to +10
}

/**
 * Get top N recommended ingredients for a phase and skin state
 */
export function getTopIngredients(
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal',
  skinState: SkinState,
  count: number = 5,
  userPreferences?: {
    avoidExfoliants?: boolean;
    preferGentle?: boolean;
    focusOnHydration?: boolean;
  }
): Array<{ ingredient: IngredientProfile; score: number }> {
  const scored = Object.values(INGREDIENT_LIBRARY).map(ingredient => ({
    ingredient,
    score: calculateIngredientScore(ingredient, phase, skinState, userPreferences)
  }));

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, count);
}

/**
 * Check if an ingredient should be used based on contraindications
 */
export function checkContraindications(
  ingredient: IngredientProfile,
  phase: string,
  skinState: SkinState
): { safe: boolean; warnings: string[] } {
  const warnings: string[] = [];

  // Check phase-specific contraindications
  if (phase === 'menstrual' && ingredient.contraindications.includes('menstrual_phase')) {
    warnings.push(`Avoid ${ingredient.name} during menstrual phase due to high sensitivity`);
  }

  // Check sensitivity contraindications
  if (skinState.sensitivity > 7 && ingredient.contraindications.includes('high_sensitivity')) {
    warnings.push(`Your skin is highly sensitive - ${ingredient.name} may cause irritation`);
  }

  // Check inflammation
  if (skinState.inflammation > 7 && ingredient.isExfoliant) {
    warnings.push(`Skin inflammation detected - pause exfoliants like ${ingredient.name}`);
  }

  return {
    safe: warnings.length === 0,
    warnings
  };
}

/**
 * Detect ingredient conflicts in a routine
 */
export function detectIngredientConflicts(
  ingredients: string[]
): Array<{ ingredient1: string; ingredient2: string; severity: 'high' | 'medium' | 'low'; message: string }> {
  const conflicts: Array<{ ingredient1: string; ingredient2: string; severity: 'high' | 'medium' | 'low'; message: string }> = [];

  for (let i = 0; i < ingredients.length; i++) {
    const ing1 = INGREDIENT_LIBRARY[ingredients[i]];
    if (!ing1) continue;

    for (let j = i + 1; j < ingredients.length; j++) {
      const ing2 = INGREDIENT_LIBRARY[ingredients[j]];
      if (!ing2) continue;

      // Check if they conflict
      if (ing1.conflictIngredients.includes(ing2.category) ||
          ing2.conflictIngredients.includes(ing1.category)) {

        let severity: 'high' | 'medium' | 'low' = 'medium';
        let message = `${ing1.name} and ${ing2.name} may cause irritation when used together`;

        // High severity conflicts
        if ((ing1.category === 'retinoid' && ing2.isExfoliant) ||
            (ing2.category === 'retinoid' && ing1.isExfoliant)) {
          severity = 'high';
          message = `${ing1.name} + ${ing2.name} = High irritation risk. Separate into AM/PM or alternate days`;
        }

        // Medium severity
        if ((ing1.category === 'vitamin_c' && ing2.category === 'niacinamide') ||
            (ing2.category === 'vitamin_c' && ing1.category === 'niacinamide')) {
          severity = 'medium';
          message = `${ing1.name} and ${ing2.name} may reduce effectiveness. Use in separate routines (AM/PM)`;
        }

        conflicts.push({
          ingredient1: ing1.name,
          ingredient2: ing2.name,
          severity,
          message
        });
      }
    }
  }

  return conflicts;
}

/**
 * Suggest routine separation to avoid conflicts
 */
export function suggestRoutineSeparation(
  ingredients: string[]
): { morning: string[]; evening: string[] } {
  const morning: string[] = [];
  const evening: string[] = [];

  ingredients.forEach(ingredientName => {
    const ingredient = INGREDIENT_LIBRARY[ingredientName];
    if (!ingredient) return;

    // Retinoids always go in PM (light-sensitive)
    if (ingredient.category === 'retinoid') {
      evening.push(ingredientName);
    }
    // Vitamin C in AM (antioxidant protection)
    else if (ingredient.category === 'vitamin_c') {
      morning.push(ingredientName);
    }
    // BHA can go either, but prefer PM
    else if (ingredient.category === 'bha') {
      evening.push(ingredientName);
    }
    // AHAs prefer PM
    else if (ingredient.category === 'aha') {
      evening.push(ingredientName);
    }
    // Benzoyl peroxide in AM (to avoid pillow bleaching)
    else if (ingredient.category === 'benzoyl_peroxide') {
      morning.push(ingredientName);
    }
    // Everything else can go in morning
    else {
      morning.push(ingredientName);
    }
  });

  return { morning, evening };
}

/**
 * Calculate frequency recommendation for an ingredient based on phase
 */
export function getFrequencyRecommendation(
  ingredient: IngredientProfile,
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal',
  skinState: SkinState
): { frequency: string; explanation: string } {
  const score = calculateIngredientScore(ingredient, phase, skinState);

  // High scores = use more frequently
  if (score >= 8) {
    if (ingredient.category === 'retinoid') {
      return {
        frequency: 'Every other night',
        explanation: 'Your skin is strong during this phase - maximize retinoid benefits'
      };
    }
    return {
      frequency: 'Daily (AM or PM)',
      explanation: 'Optimal phase for this ingredient'
    };
  }

  if (score >= 5) {
    return {
      frequency: '2-3x per week',
      explanation: 'Moderate use recommended for this phase'
    };
  }

  if (score >= 2) {
    return {
      frequency: '1x per week',
      explanation: 'Gentle use only during this phase'
    };
  }

  return {
    frequency: 'Pause',
    explanation: 'Avoid this ingredient during this phase to prevent irritation'
  };
}
