import { CyclePhase, ShelfProduct, ProductStep, ActiveIngredient, UserProfile } from "../types";

export interface PhaseKitRecommendation {
  step: ProductStep;
  ownedProduct?: ShelfProduct;
  fitScore: number;
  suggestedProducts: SuggestedProduct[];
}

export interface SuggestedProduct {
  id: string;
  brand: string;
  name: string;
  actives: ActiveIngredient[];
  rationale: string;
  pregnancySafe: boolean;
  fragranceFree: boolean;
  nonComedogenic: boolean;
}

export interface PhaseKit {
  phase: CyclePhase;
  recommendations: PhaseKitRecommendation[];
  overallScore: number;
}

// Phase preferences for active ingredients
const PHASE_PREFERENCES = {
  menstrual: {
    preferred: ["ceramides", "squalane", "peptides"] as ActiveIngredient[],
    cautious: ["aha", "bha", "retinoid", "bpo"] as ActiveIngredient[],
    boost: 1.5,
    penalty: 0.3
  },
  follicular: {
    preferred: ["aha", "vitc", "niacinamide", "azelaic"] as ActiveIngredient[],
    cautious: [] as ActiveIngredient[],
    boost: 1.3,
    penalty: 1.0
  },
  ovulatory: {
    preferred: ["vitc", "niacinamide"] as ActiveIngredient[],
    cautious: [] as ActiveIngredient[],
    boost: 1.2,
    penalty: 1.0
  },
  luteal: {
    preferred: ["bha", "bpo", "sulfur", "zinc_pca", "licorice"] as ActiveIngredient[],
    cautious: ["aha", "retinoid"] as ActiveIngredient[],
    boost: 1.4,
    penalty: 0.7
  }
};

// Catalog of suggested products for empty slots
const PRODUCT_CATALOG: Record<ProductStep, SuggestedProduct[]> = {
  cleanser: [
    {
      id: "cat_cleanser_1",
      brand: "CeraVe",
      name: "Foaming Facial Cleanser",
      actives: ["ceramides"],
      rationale: "Gentle daily cleanser with barrier-supporting ceramides",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_cleanser_2",
      brand: "Neutrogena",
      name: "Ultra Gentle Daily Cleanser",
      actives: [],
      rationale: "Fragrance-free formula perfect for sensitive skin",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_cleanser_3",
      brand: "La Roche-Posay",
      name: "Toleriane Caring Wash",
      actives: [],
      rationale: "Dermatologist-recommended for reactive skin",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    }
  ],
  treatment: [
    {
      id: "cat_treatment_1",
      brand: "The Ordinary",
      name: "Niacinamide 10% + Zinc 1%",
      actives: ["niacinamide", "zinc_pca"],
      rationale: "Controls oil and minimizes pore appearance",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_treatment_2",
      brand: "Paula's Choice",
      name: "2% BHA Liquid Exfoliant",
      actives: ["bha"],
      rationale: "Unclogs pores and smooths skin texture",
      pregnancySafe: false,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_treatment_3",
      brand: "Skinceuticals",
      name: "CE Ferulic",
      actives: ["vitc"],
      rationale: "Potent antioxidant protection and brightening",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_treatment_4",
      brand: "Differin",
      name: "Adapalene Gel 0.1%",
      actives: ["retinoid"],
      rationale: "Gentle retinoid for acne and anti-aging",
      pregnancySafe: false,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_treatment_5",
      brand: "The INKEY List",
      name: "Azelaic Acid Suspension",
      actives: ["azelaic"],
      rationale: "Reduces redness and improves skin texture",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    }
  ],
  moisturizer: [
    {
      id: "cat_moisturizer_1",
      brand: "Vanicream",
      name: "Daily Facial Moisturizer",
      actives: ["ceramides"],
      rationale: "Gentle hydration for sensitive skin",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_moisturizer_2",
      brand: "The Ordinary",
      name: "Natural Moisturizing Factors + HA",
      actives: [],
      rationale: "Lightweight hydration that mimics skin's natural moisture",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_moisturizer_3",
      brand: "Olay",
      name: "Regenerist Micro-Sculpting Cream",
      actives: ["peptides"],
      rationale: "Anti-aging peptides with deep hydration",
      pregnancySafe: true,
      fragranceFree: false,
      nonComedogenic: true
    }
  ],
  spf: [
    {
      id: "cat_spf_1",
      brand: "EltaMD",
      name: "UV Clear Broad-Spectrum SPF 46",
      actives: ["niacinamide", "zinc_pca"],
      rationale: "Zinc-based SPF with oil control benefits",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    },
    {
      id: "cat_spf_2",
      brand: "Neutrogena",
      name: "Ultra Sheer Dry-Touch SPF 30",
      actives: [],
      rationale: "Lightweight daily protection that won't clog pores",
      pregnancySafe: true,
      fragranceFree: false,
      nonComedogenic: true
    },
    {
      id: "cat_spf_3",
      brand: "La Roche-Posay",
      name: "Anthelios Melt-in Milk SPF 60",
      actives: [],
      rationale: "High protection with comfortable, non-greasy feel",
      pregnancySafe: true,
      fragranceFree: true,
      nonComedogenic: true
    }
  ]
};

export function scoreProductForPhase(
  product: ShelfProduct,
  phase: CyclePhase,
  userProfile: UserProfile
): number {
  let score = 1.0; // Base score
  
  const phasePrefs = PHASE_PREFERENCES[phase];
  
  // Score based on active ingredients
  for (const active of product.actives) {
    if (phasePrefs.preferred.includes(active)) {
      score *= phasePrefs.boost;
    } else if (phasePrefs.cautious.includes(active)) {
      score *= phasePrefs.penalty;
    }
  }
  
  // Pregnancy-safe mode penalties
  if (userProfile.pregnancySafeMode && !product.pregnancySafe) {
    score *= 0.1; // Heavy penalty for non-pregnancy-safe products
  }
  
  // Retinoid penalty in pregnancy-safe mode
  if (userProfile.pregnancySafeMode && product.actives.includes("retinoid")) {
    score *= 0.05; // Very heavy penalty
  }
  
  // Sensitivity boosts
  if (userProfile.fragranceFreePreferred && product.fragranceFree) {
    score *= 1.2;
  }
  
  if (userProfile.skinType === "sensitive") {
    if (product.fragranceFree) score *= 1.3;
    if (product.nonComedogenic) score *= 1.1;
  }
  
  // Skin type specific adjustments
  if (userProfile.skinType === "oily" && product.nonComedogenic) {
    score *= 1.2;
  }
  
  return Math.min(score, 3.0); // Cap at 3.0 to prevent extreme scores
}

export function selectBestProductForStep(
  products: ShelfProduct[],
  step: ProductStep,
  phase: CyclePhase,
  userProfile: UserProfile
): { product?: ShelfProduct; score: number } {
  const stepProducts = products.filter(p => p.step === step);
  
  if (stepProducts.length === 0) {
    return { score: 0 };
  }
  
  let bestProduct = stepProducts[0];
  let bestScore = scoreProductForPhase(bestProduct, phase, userProfile);
  
  for (let i = 1; i < stepProducts.length; i++) {
    const score = scoreProductForPhase(stepProducts[i], phase, userProfile);
    if (score > bestScore) {
      bestScore = score;
      bestProduct = stepProducts[i];
    }
  }
  
  return { product: bestProduct, score: bestScore };
}

export function getSuggestedProducts(
  step: ProductStep,
  phase: CyclePhase,
  userProfile: UserProfile,
  limit: number = 3
): SuggestedProduct[] {
  const catalogProducts = PRODUCT_CATALOG[step];
  const phasePrefs = PHASE_PREFERENCES[phase];
  
  // Score catalog products for this phase
  const scoredProducts = catalogProducts.map(product => {
    let score = 1.0;
    
    // Phase preference scoring
    for (const active of product.actives) {
      if (phasePrefs.preferred.includes(active)) {
        score *= phasePrefs.boost;
      } else if (phasePrefs.cautious.includes(active)) {
        score *= phasePrefs.penalty;
      }
    }
    
    // User preference scoring
    if (userProfile.pregnancySafeMode && !product.pregnancySafe) {
      score *= 0.1;
    }
    
    if (userProfile.fragranceFreePreferred && product.fragranceFree) {
      score *= 1.2;
    }
    
    if (userProfile.skinType === "sensitive" && product.fragranceFree) {
      score *= 1.3;
    }
    
    return { ...product, score };
  });
  
  // Sort by score and return top products
  return scoredProducts
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ score, ...product }) => product);
}

export function buildPhaseKit(
  ownedProducts: ShelfProduct[],
  phase: CyclePhase,
  userProfile: UserProfile
): PhaseKit {
  const steps: ProductStep[] = ["cleanser", "treatment", "moisturizer", "spf"];
  const recommendations: PhaseKitRecommendation[] = [];
  let totalScore = 0;
  
  for (const step of steps) {
    const { product, score } = selectBestProductForStep(ownedProducts, step, phase, userProfile);
    const suggestedProducts = getSuggestedProducts(step, phase, userProfile, 3);
    
    recommendations.push({
      step,
      ownedProduct: product,
      fitScore: score,
      suggestedProducts
    });
    
    totalScore += score;
  }
  
  return {
    phase,
    recommendations,
    overallScore: totalScore / steps.length
  };
}