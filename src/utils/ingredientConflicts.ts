import { ActiveIngredient, IngredientConflict } from "../types";

/**
 * Defines known ingredient conflicts that should not be used together
 * in the same routine (AM or PM)
 */
const CONFLICT_RULES: Array<{
  ingredient1: ActiveIngredient;
  ingredient2: ActiveIngredient;
  severity: "high" | "medium" | "low";
  reason: string;
  recommendation: string;
}> = [
  {
    ingredient1: "retinoid",
    ingredient2: "aha",
    severity: "high",
    reason: "Both retinoids and AHAs increase cell turnover and can cause severe irritation when combined.",
    recommendation: "Use retinoid at night and AHA in the morning, or alternate nights.",
  },
  {
    ingredient1: "retinoid",
    ingredient2: "bha",
    severity: "high",
    reason: "Combining retinoids with BHA can lead to excessive dryness and irritation.",
    recommendation: "Use retinoid at night and BHA in the morning, or alternate nights.",
  },
  {
    ingredient1: "retinoid",
    ingredient2: "bpo",
    severity: "high",
    reason: "Benzoyl peroxide can oxidize and deactivate retinoids, reducing effectiveness.",
    recommendation: "Use benzoyl peroxide in the morning and retinoid at night.",
  },
  {
    ingredient1: "retinoid",
    ingredient2: "vitc",
    severity: "medium",
    reason: "Both are pH-sensitive and may reduce each other's effectiveness when combined.",
    recommendation: "Use vitamin C in the morning and retinoid at night.",
  },
  {
    ingredient1: "aha",
    ingredient2: "bha",
    severity: "medium",
    reason: "Using multiple acids together can cause over-exfoliation and irritation.",
    recommendation: "Alternate days or use one in AM and one in PM with caution.",
  },
  {
    ingredient1: "aha",
    ingredient2: "vitc",
    severity: "medium",
    reason: "Both are acidic and can cause irritation when layered together.",
    recommendation: "Use vitamin C in the morning and AHA at night, or alternate days.",
  },
  {
    ingredient1: "bha",
    ingredient2: "bpo",
    severity: "medium",
    reason: "Both target acne but can cause excessive dryness when combined.",
    recommendation: "Alternate application or use one in AM and one in PM with moisturizer.",
  },
  {
    ingredient1: "niacinamide",
    ingredient2: "vitc",
    severity: "low",
    reason: "Old research suggested conflicts, but modern formulations are generally safe. Some may experience flushing.",
    recommendation: "Most people can use both together, but separate if you notice redness.",
  },
];

/**
 * Checks if two ingredients conflict with each other
 */
export function hasConflict(
  ingredient1: ActiveIngredient,
  ingredient2: ActiveIngredient
): IngredientConflict | null {
  const conflict = CONFLICT_RULES.find(
    (rule) =>
      (rule.ingredient1 === ingredient1 && rule.ingredient2 === ingredient2) ||
      (rule.ingredient1 === ingredient2 && rule.ingredient2 === ingredient1)
  );

  if (!conflict) return null;

  return {
    ingredient1: conflict.ingredient1,
    ingredient2: conflict.ingredient2,
    severity: conflict.severity,
    reason: conflict.reason,
    recommendation: conflict.recommendation,
  };
}

/**
 * Analyzes a list of active ingredients for conflicts
 * Returns all detected conflicts
 */
export function detectConflicts(actives: ActiveIngredient[]): IngredientConflict[] {
  const conflicts: IngredientConflict[] = [];

  // Check every pair of ingredients
  for (let i = 0; i < actives.length; i++) {
    for (let j = i + 1; j < actives.length; j++) {
      const conflict = hasConflict(actives[i], actives[j]);
      if (conflict) {
        conflicts.push(conflict);
      }
    }
  }

  return conflicts;
}

/**
 * Suggests how to separate conflicting ingredients into AM/PM routines
 */
export function suggestRoutineSeparation(actives: ActiveIngredient[]): {
  am: ActiveIngredient[];
  pm: ActiveIngredient[];
  conflicts: IngredientConflict[];
} {
  const conflicts = detectConflicts(actives);

  if (conflicts.length === 0) {
    // No conflicts, can use all in PM (night routine typically better for actives)
    return { am: [], pm: actives, conflicts: [] };
  }

  const am: ActiveIngredient[] = [];
  const pm: ActiveIngredient[] = [];

  // Priority rules for separation:
  // - Retinoids always go PM (light-sensitive)
  // - Vitamin C goes AM (antioxidant protection during day)
  // - BPO goes AM (can bleach pillowcases)
  // - AHA/BHA can go either but prefer PM if retinoid is in AM

  actives.forEach((active) => {
    if (active === "retinoid") {
      pm.push(active);
    } else if (active === "vitc") {
      am.push(active);
    } else if (active === "bpo") {
      am.push(active);
    } else if (active === "aha" || active === "bha") {
      // If retinoid is in PM, put acids in AM
      if (pm.includes("retinoid")) {
        am.push(active);
      } else {
        pm.push(active);
      }
    } else {
      // Non-conflicting ingredients can go in either routine
      // Distribute evenly
      if (pm.length <= am.length) {
        pm.push(active);
      } else {
        am.push(active);
      }
    }
  });

  return { am, pm, conflicts };
}

/**
 * Gets user-friendly name for an active ingredient
 */
export function getIngredientDisplayName(ingredient: ActiveIngredient): string {
  const names: Record<ActiveIngredient, string> = {
    retinoid: "Retinoid",
    aha: "AHA (Alpha Hydroxy Acid)",
    bha: "BHA (Beta Hydroxy Acid)",
    azelaic: "Azelaic Acid",
    niacinamide: "Niacinamide",
    bpo: "Benzoyl Peroxide",
    sulfur: "Sulfur",
    vitc: "Vitamin C",
    peptides: "Peptides",
    ceramides: "Ceramides",
    squalane: "Squalane",
    zinc_pca: "Zinc PCA",
    licorice: "Licorice Extract",
  };
  return names[ingredient] || ingredient;
}
