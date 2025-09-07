import { ShelfProduct } from "../types";

export interface IngredientInteraction {
  ingredient1: string;
  ingredient2: string;
  type: 'avoid' | 'caution' | 'synergy';
  reason: string;
  severity: 'high' | 'medium' | 'low';
}

export interface CompatibilityResult {
  compatible: boolean;
  interactions: IngredientInteraction[];
  recommendations: string[];
  score: number; // 0-100
}

// Common skincare ingredient interactions
const INGREDIENT_INTERACTIONS: IngredientInteraction[] = [
  {
    ingredient1: 'retinoid',
    ingredient2: 'vitc',
    type: 'caution',
    reason: 'May cause irritation when used together. Use at different times.',
    severity: 'medium'
  },
  {
    ingredient1: 'retinoid',
    ingredient2: 'aha',
    type: 'avoid',
    reason: 'High risk of irritation and over-exfoliation.',
    severity: 'high'
  },
  {
    ingredient1: 'retinoid',
    ingredient2: 'bha',
    type: 'avoid',
    reason: 'Can cause severe irritation and compromise skin barrier.',
    severity: 'high'
  },
  {
    ingredient1: 'aha',
    ingredient2: 'bha',
    type: 'caution',
    reason: 'May over-exfoliate. Start slowly and monitor skin response.',
    severity: 'medium'
  },
  {
    ingredient1: 'vitc',
    ingredient2: 'niacinamide',
    type: 'caution',
    reason: 'May reduce effectiveness. Wait 10-15 minutes between applications.',
    severity: 'low'
  },
  {
    ingredient1: 'ceramides',
    ingredient2: 'squalane',
    type: 'synergy',
    reason: 'Work together to boost hydration and strengthen skin barrier.',
    severity: 'low'
  },
  {
    ingredient1: 'niacinamide',
    ingredient2: 'zinc_pca',
    type: 'synergy',
    reason: 'Complement each other for oil control and pore refinement.',
    severity: 'low'
  },
  {
    ingredient1: 'peptides',
    ingredient2: 'ceramides',
    type: 'synergy',
    reason: 'Enhance anti-aging benefits and skin hydration.',
    severity: 'low'
  }
];

export function checkProductCompatibility(products: ShelfProduct[]): CompatibilityResult {
  const interactions: IngredientInteraction[] = [];
  const recommendations: string[] = [];
  let score = 100;

  // Check all product combinations
  for (let i = 0; i < products.length; i++) {
    for (let j = i + 1; j < products.length; j++) {
      const product1 = products[i];
      const product2 = products[j];
      
      // Check ingredient interactions
      for (const active1 of product1.actives) {
        for (const active2 of product2.actives) {
          const interaction = findInteraction(active1, active2);
          if (interaction) {
            interactions.push(interaction);
            
            // Adjust score based on interaction severity
            if (interaction.type === 'avoid') {
              score -= interaction.severity === 'high' ? 30 : 20;
            } else if (interaction.type === 'caution') {
              score -= interaction.severity === 'high' ? 15 : 10;
            } else if (interaction.type === 'synergy') {
              score += 5;
            }
          }
        }
      }
    }
  }

  // Generate recommendations
  if (interactions.some(i => i.type === 'avoid')) {
    recommendations.push('Consider separating conflicting products into different routines (AM/PM)');
  }
  
  if (interactions.some(i => i.severity === 'high')) {
    recommendations.push('Start with one active ingredient and gradually introduce others');
  }
  
  if (interactions.filter(i => i.type === 'synergy').length > 0) {
    recommendations.push('Great ingredient combinations detected! These work well together');
  }

  const compatible = !interactions.some(i => i.type === 'avoid' && i.severity === 'high');
  
  return {
    compatible,
    interactions,
    recommendations,
    score: Math.max(0, Math.min(100, score))
  };
}

function findInteraction(ingredient1: string, ingredient2: string): IngredientInteraction | null {
  return INGREDIENT_INTERACTIONS.find(interaction => 
    (interaction.ingredient1 === ingredient1 && interaction.ingredient2 === ingredient2) ||
    (interaction.ingredient1 === ingredient2 && interaction.ingredient2 === ingredient1)
  ) || null;
}

export function getProductRecommendations(
  skinConcerns: string[], 
  skinType: string,
  currentProducts: ShelfProduct[]
): { missing: string[], suggested: ShelfProduct[] } {
  const missing: string[] = [];
  const suggested: ShelfProduct[] = [];

  // Basic routine essentials
  const hasCleanser = currentProducts.some(p => p.step === 'cleanser');
  const hasMoisturizer = currentProducts.some(p => p.step === 'moisturizer');
  const hasSPF = currentProducts.some(p => p.step === 'spf');

  if (!hasCleanser) missing.push('Gentle cleanser for your skin type');
  if (!hasMoisturizer) missing.push('Moisturizer suitable for ' + skinType + ' skin');
  if (!hasSPF) missing.push('Broad spectrum SPF 30+ for daily protection');

  // Concern-specific recommendations
  if (skinConcerns.includes('acne')) {
    const hasBHA = currentProducts.some(p => p.actives.includes('bha'));
    if (!hasBHA) missing.push('BHA (Salicylic Acid) for acne treatment');
  }

  if (skinConcerns.includes('aging')) {
    const hasRetinoid = currentProducts.some(p => p.actives.includes('retinoid'));
    const hasVitaminC = currentProducts.some(p => p.actives.includes('vitc'));
    if (!hasRetinoid) missing.push('Retinoid for anti-aging benefits');
    if (!hasVitaminC) missing.push('Vitamin C serum for antioxidant protection');
  }

  if (skinConcerns.includes('hyperpigmentation')) {
    const hasNiacinamide = currentProducts.some(p => p.actives.includes('niacinamide'));
    const hasAHA = currentProducts.some(p => p.actives.includes('aha'));
    if (!hasNiacinamide) missing.push('Niacinamide for evening skin tone');
    if (!hasAHA) missing.push('AHA for gentle exfoliation and brightening');
  }

  return { missing, suggested };
}

export function analyzeRoutineEffectiveness(products: ShelfProduct[], skinConcerns: string[]): {
  effectiveness: number;
  gaps: string[];
  strengths: string[];
} {
  let effectiveness = 0;
  const gaps: string[] = [];
  const strengths: string[] = [];

  // Check coverage for each concern
  skinConcerns.forEach(concern => {
    const relevantProducts = products.filter(p => 
      getIngredientsForConcern(concern).some(ingredient => 
        p.actives.includes(ingredient)
      )
    );

    if (relevantProducts.length > 0) {
      effectiveness += 20;
      strengths.push(`Good coverage for ${concern}`);
    } else {
      gaps.push(`Missing targeted treatment for ${concern}`);
    }
  });

  // Check for routine completeness
  const steps: Array<'cleanser' | 'treatment' | 'moisturizer' | 'spf'> = ['cleanser', 'treatment', 'moisturizer', 'spf'];
  const completeness = steps.filter(step => 
    products.some(p => p.step === step)
  ).length / steps.length;
  
  effectiveness += completeness * 40;

  return {
    effectiveness: Math.min(100, effectiveness),
    gaps,
    strengths
  };
}

import { ActiveIngredient } from "../types";

function getIngredientsForConcern(concern: string): ActiveIngredient[] {
  const concernMap: Record<string, ActiveIngredient[]> = {
    'acne': ['bha', 'niacinamide', 'zinc_pca', 'bpo'],
    'aging': ['retinoid', 'peptides', 'vitc', 'aha'],
    'hyperpigmentation': ['vitc', 'niacinamide', 'aha', 'azelaic'],
    'dryness': ['ceramides', 'squalane'],
    'sensitivity': ['niacinamide', 'ceramides', 'azelaic'],
    'oiliness': ['niacinamide', 'bha', 'zinc_pca']
  };
  
  return concernMap[concern] || [];
}