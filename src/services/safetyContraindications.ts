/**
 * SAFETY & CONTRAINDICATION LOGIC
 * Automated safety checks and warnings for skincare routines
 */

import { SkinState } from './phaseDermatologyMatrix';
import { IngredientProfile, INGREDIENT_LIBRARY } from './ingredientPhaseMappingEngine';

export interface SafetyRule {
  id: string;
  ruleName: string;
  category: 'phase_contraindication' | 'ingredient_conflict' | 'over_exfoliation' | 'sensitivity_threshold' | 'concentration_limit' | 'pregnancy_safety';
  severity: 'low' | 'medium' | 'high' | 'critical';

  // Conditions that trigger this rule
  conditions: {
    phase?: string[];
    ingredients?: string[];
    skinMetrics?: {
      sensitivity?: { operator: '>' | '<' | '>='; value: number };
      inflammation?: { operator: '>' | '<' | '>='; value: number };
      dryness?: { operator: '>' | '<' | '>='; value: number };
    };
    exfoliantCount?: { operator: '>'; value: number };
    isPregnant?: boolean;
  };

  // Recommended action
  action: 'pause' | 'reduce_frequency' | 'reduce_concentration' | 'avoid' | 'separate_am_pm' | 'alternate_days' | 'consult_dermatologist';
  warningMessage: string;
  explanation: string;
  suggestedAlternatives?: string[];
}

/**
 * Comprehensive safety ruleset
 */
export const SAFETY_RULES: SafetyRule[] = [
  // Phase-specific contraindications
  {
    id: 'menstrual_retinoid',
    ruleName: 'Retinoid during menstrual phase high sensitivity',
    category: 'phase_contraindication',
    severity: 'medium',
    conditions: {
      phase: ['menstrual'],
      ingredients: ['Retinol', 'Tretinoin', 'Adapalene'],
      skinMetrics: {
        sensitivity: { operator: '>=', value: 7 }
      }
    },
    action: 'pause',
    warningMessage: 'Pause retinoids during menstrual phase',
    explanation: 'Your skin barrier is compromised during menstruation. Retinoids may cause excessive irritation.',
    suggestedAlternatives: ['Ceramides', 'Hyaluronic Acid', 'Peptides']
  },
  {
    id: 'menstrual_aha',
    ruleName: 'AHA during menstrual phase high sensitivity',
    category: 'phase_contraindication',
    severity: 'medium',
    conditions: {
      phase: ['menstrual'],
      ingredients: ['Glycolic Acid', 'Lactic Acid'],
      skinMetrics: {
        sensitivity: { operator: '>=', value: 7 }
      }
    },
    action: 'pause',
    warningMessage: 'Avoid AHAs during menstrual phase',
    explanation: 'Acid exfoliants can over-strip your already sensitive skin during menstruation.',
    suggestedAlternatives: ['Gentle cleanser only', 'Hydrating toner']
  },

  // Ingredient conflicts
  {
    id: 'retinoid_aha_conflict',
    ruleName: 'Retinoid + AHA same routine',
    category: 'ingredient_conflict',
    severity: 'high',
    conditions: {
      ingredients: ['Retinol', 'Tretinoin', 'Glycolic Acid', 'Lactic Acid']
    },
    action: 'separate_am_pm',
    warningMessage: 'Retinoid + AHA = High irritation risk',
    explanation: 'Using retinoids and AHAs together increases pH imbalance and can severely damage your skin barrier.',
    suggestedAlternatives: ['Use retinoid PM only, AHA 2x/week on alternate nights']
  },
  {
    id: 'retinoid_bha_conflict',
    ruleName: 'Retinoid + BHA same routine',
    category: 'ingredient_conflict',
    severity: 'high',
    conditions: {
      ingredients: ['Retinol', 'Tretinoin', 'Salicylic Acid']
    },
    action: 'alternate_days',
    warningMessage: 'Retinoid + BHA = Irritation risk',
    explanation: 'Both ingredients increase cell turnover. Using together can cause excessive dryness and peeling.',
    suggestedAlternatives: ['Alternate nights: Retinoid Mon/Wed/Fri, BHA Tue/Thu/Sat']
  },
  {
    id: 'retinoid_benzoyl_conflict',
    ruleName: 'Retinoid + Benzoyl Peroxide conflict',
    category: 'ingredient_conflict',
    severity: 'critical',
    conditions: {
      ingredients: ['Retinol', 'Tretinoin', 'Benzoyl Peroxide']
    },
    action: 'separate_am_pm',
    warningMessage: 'Retinoid + Benzoyl Peroxide = Deactivation + Irritation',
    explanation: 'Benzoyl peroxide oxidizes retinoids, making them inactive. This combination also causes severe irritation.',
    suggestedAlternatives: ['Benzoyl Peroxide AM only, Retinoid PM only']
  },
  {
    id: 'vitamin_c_niacinamide',
    ruleName: 'Vitamin C + Niacinamide pH conflict',
    category: 'ingredient_conflict',
    severity: 'medium',
    conditions: {
      ingredients: ['Vitamin C', 'Niacinamide']
    },
    action: 'separate_am_pm',
    warningMessage: 'Vitamin C + Niacinamide may reduce effectiveness',
    explanation: 'pH differences can cause niacin flushing and reduce the efficacy of both ingredients.',
    suggestedAlternatives: ['Vitamin C AM, Niacinamide PM']
  },

  // Over-exfoliation
  {
    id: 'over_exfoliation_3plus',
    ruleName: 'Too many exfoliants',
    category: 'over_exfoliation',
    severity: 'high',
    conditions: {
      exfoliantCount: { operator: '>', value: 2 }
    },
    action: 'reduce_frequency',
    warningMessage: '⚠️ Over-exfoliation risk: 3+ exfoliants detected',
    explanation: 'Using multiple exfoliants (retinoids, AHAs, BHAs) simultaneously will compromise your skin barrier.',
    suggestedAlternatives: ['Limit to 2 exfoliants max', 'Alternate days between different exfoliants']
  },

  // Sensitivity thresholds
  {
    id: 'high_sensitivity_actives',
    ruleName: 'High sensitivity with actives',
    category: 'sensitivity_threshold',
    severity: 'medium',
    conditions: {
      skinMetrics: {
        sensitivity: { operator: '>=', value: 8 }
      }
    },
    action: 'pause',
    warningMessage: 'Your skin is highly sensitive - pause all actives',
    explanation: 'When sensitivity reaches 8+, your barrier needs repair time. Continuing actives will worsen the condition.',
    suggestedAlternatives: ['Ceramides', 'Centella Asiatica', 'Colloidal Oatmeal', 'Minimal routine for 3-5 days']
  },
  {
    id: 'high_inflammation_exfoliants',
    ruleName: 'High inflammation with exfoliants',
    category: 'sensitivity_threshold',
    severity: 'high',
    conditions: {
      skinMetrics: {
        inflammation: { operator: '>=', value: 7 }
      }
    },
    action: 'pause',
    warningMessage: 'Inflammation detected - stop all exfoliants immediately',
    explanation: 'Exfoliating inflamed skin will spread inflammation and cause lasting damage.',
    suggestedAlternatives: ['Niacinamide (anti-inflammatory)', 'Azelaic Acid', 'Soothing moisturizers only']
  },

  // Concentration limits
  {
    id: 'retinol_concentration_high',
    ruleName: 'Retinol concentration too high for beginners',
    category: 'concentration_limit',
    severity: 'medium',
    conditions: {
      ingredients: ['Retinol']
    },
    action: 'reduce_concentration',
    warningMessage: 'Start with 0.25% retinol, not 1%',
    explanation: 'High retinol concentrations cause severe irritation in non-adapted skin. Start low and build tolerance.',
    suggestedAlternatives: ['Start with 0.25-0.5% retinol 2x/week', 'Increase to 1% after 6-8 weeks']
  },

  // Pregnancy safety
  {
    id: 'pregnancy_retinoid',
    ruleName: 'Retinoid during pregnancy',
    category: 'pregnancy_safety',
    severity: 'critical',
    conditions: {
      ingredients: ['Retinol', 'Tretinoin', 'Adapalene'],
      isPregnant: true
    },
    action: 'avoid',
    warningMessage: '🚫 AVOID: Retinoids are contraindicated during pregnancy',
    explanation: 'Retinoids have teratogenic effects and should never be used during pregnancy or while trying to conceive.',
    suggestedAlternatives: ['Azelaic Acid', 'Glycolic Acid (low concentration)', 'Vitamin C']
  },
  {
    id: 'pregnancy_salicylic_high',
    ruleName: 'High-dose salicylic acid during pregnancy',
    category: 'pregnancy_safety',
    severity: 'high',
    conditions: {
      ingredients: ['Salicylic Acid'],
      isPregnant: true
    },
    action: 'reduce_concentration',
    warningMessage: '⚠️ Limit salicylic acid to 2% or less during pregnancy',
    explanation: 'High concentrations of salicylic acid may be absorbed systemically. Keep to topical 2% or lower.',
    suggestedAlternatives: ['Azelaic Acid', 'Glycolic Acid']
  }
];

/**
 * Evaluate all safety rules against current routine
 */
export function evaluateSafetyRules(input: {
  phase: string;
  ingredients: string[];
  skinState: SkinState;
  isPregnant?: boolean;
  previousReactions?: string[];
  consecutiveDaysOfActives?: number;
}): {
  violations: Array<{
    rule: SafetyRule;
    triggered: boolean;
    affectedIngredients: string[];
  }>;
  overallSafetyScore: number; // 0-100
  criticalWarnings: string[];
  recommendations: string[];
} {
  const violations: Array<{
    rule: SafetyRule;
    triggered: boolean;
    affectedIngredients: string[];
  }> = [];

  let safetyScore = 100;

  // Count exfoliants
  const exfoliantIngredients = input.ingredients.filter(ing => {
    const profile = INGREDIENT_LIBRARY[ing];
    return profile?.isExfoliant || ing.toLowerCase().includes('retinol') ||
           ing.toLowerCase().includes('acid');
  });

  const exfoliantCount = exfoliantIngredients.length;

  // Evaluate each rule
  SAFETY_RULES.forEach(rule => {
    let triggered = false;
    const affectedIngredients: string[] = [];

    // Check phase conditions
    if (rule.conditions.phase && rule.conditions.phase.includes(input.phase)) {
      if (rule.conditions.ingredients) {
        // Check if any of the contraindicated ingredients are present
        const conflictingIngs = input.ingredients.filter(ing =>
          rule.conditions.ingredients!.some(ruleIng =>
            ing.toLowerCase().includes(ruleIng.toLowerCase())
          )
        );

        if (conflictingIngs.length > 0) {
          affectedIngredients.push(...conflictingIngs);

          // Check skin metrics if specified
          if (rule.conditions.skinMetrics) {
            const metricsMatch = checkSkinMetrics(rule.conditions.skinMetrics, input.skinState);
            if (metricsMatch) {
              triggered = true;
            }
          } else {
            triggered = true;
          }
        }
      }
    }

    // Check ingredient conflicts (requires multiple ingredients)
    if (rule.category === 'ingredient_conflict' && rule.conditions.ingredients) {
      const presentIngredients = input.ingredients.filter(ing =>
        rule.conditions.ingredients!.some(ruleIng =>
          ing.toLowerCase().includes(ruleIng.toLowerCase())
        )
      );

      // Need at least 2 conflicting ingredients
      if (presentIngredients.length >= 2) {
        triggered = true;
        affectedIngredients.push(...presentIngredients);
      }
    }

    // Check over-exfoliation
    if (rule.conditions.exfoliantCount) {
      if (exfoliantCount > rule.conditions.exfoliantCount.value) {
        triggered = true;
        affectedIngredients.push(...exfoliantIngredients);
      }
    }

    // Check sensitivity threshold
    if (rule.category === 'sensitivity_threshold' && rule.conditions.skinMetrics) {
      const metricsMatch = checkSkinMetrics(rule.conditions.skinMetrics, input.skinState);
      if (metricsMatch) {
        triggered = true;
        affectedIngredients.push(...input.ingredients.filter(ing => {
          const profile = INGREDIENT_LIBRARY[ing];
          return profile?.isActive;
        }));
      }
    }

    // Check pregnancy safety
    if (rule.conditions.isPregnant && input.isPregnant) {
      const conflictingIngs = input.ingredients.filter(ing =>
        rule.conditions.ingredients!.some(ruleIng =>
          ing.toLowerCase().includes(ruleIng.toLowerCase())
        )
      );

      if (conflictingIngs.length > 0) {
        triggered = true;
        affectedIngredients.push(...conflictingIngs);
      }
    }

    // Record violation
    if (triggered) {
      violations.push({
        rule,
        triggered: true,
        affectedIngredients
      });

      // Reduce safety score based on severity
      switch (rule.severity) {
        case 'critical':
          safetyScore -= 30;
          break;
        case 'high':
          safetyScore -= 20;
          break;
        case 'medium':
          safetyScore -= 10;
          break;
        case 'low':
          safetyScore -= 5;
          break;
      }
    }
  });

  // Extract critical warnings
  const criticalWarnings = violations
    .filter(v => v.rule.severity === 'critical' || v.rule.severity === 'high')
    .map(v => v.rule.warningMessage);

  // Generate recommendations
  const recommendations = generateSafetyRecommendations(violations, input);

  return {
    violations,
    overallSafetyScore: Math.max(0, safetyScore),
    criticalWarnings,
    recommendations
  };
}

/**
 * Check if skin metrics match rule conditions
 */
function checkSkinMetrics(
  conditions: {
    sensitivity?: { operator: '>' | '<' | '>='; value: number };
    inflammation?: { operator: '>' | '<' | '>='; value: number };
    dryness?: { operator: '>' | '<' | '>='; value: number };
  },
  skinState: SkinState
): boolean {
  if (conditions.sensitivity) {
    const { operator, value } = conditions.sensitivity;
    const actual = skinState.sensitivity;
    if (operator === '>=' && actual < value) return false;
    if (operator === '>' && actual <= value) return false;
    if (operator === '<' && actual >= value) return false;
  }

  if (conditions.inflammation) {
    const { operator, value } = conditions.inflammation;
    const actual = skinState.inflammation;
    if (operator === '>=' && actual < value) return false;
    if (operator === '>' && actual <= value) return false;
    if (operator === '<' && actual >= value) return false;
  }

  if (conditions.dryness) {
    const { operator, value } = conditions.dryness;
    const actual = skinState.dryness;
    if (operator === '>=' && actual < value) return false;
    if (operator === '>' && actual <= value) return false;
    if (operator === '<' && actual >= value) return false;
  }

  return true;
}

/**
 * Generate actionable recommendations from violations
 */
function generateSafetyRecommendations(
  violations: Array<{
    rule: SafetyRule;
    triggered: boolean;
    affectedIngredients: string[];
  }>,
  input: {
    phase: string;
    ingredients: string[];
    skinState: SkinState;
  }
): string[] {
  const recommendations: string[] = [];

  violations.forEach(violation => {
    const { rule, affectedIngredients } = violation;

    switch (rule.action) {
      case 'pause':
        recommendations.push(
          `Pause ${affectedIngredients.join(', ')} for 3-5 days to allow barrier recovery`
        );
        break;

      case 'separate_am_pm':
        recommendations.push(
          `Separate ${affectedIngredients[0]} (AM) and ${affectedIngredients[1]} (PM) to avoid interaction`
        );
        break;

      case 'alternate_days':
        recommendations.push(
          `Use ${affectedIngredients[0]} and ${affectedIngredients[1]} on alternate nights, not together`
        );
        break;

      case 'reduce_frequency':
        recommendations.push(
          `Reduce ${affectedIngredients.join(', ')} to 1-2x per week instead of daily`
        );
        break;

      case 'reduce_concentration':
        recommendations.push(
          `Switch to lower concentration of ${affectedIngredients.join(', ')}`
        );
        break;

      case 'avoid':
        recommendations.push(
          `Completely avoid ${affectedIngredients.join(', ')} - ${rule.explanation}`
        );
        break;

      case 'consult_dermatologist':
        recommendations.push(
          `Consult a dermatologist before using ${affectedIngredients.join(', ')}`
        );
        break;
    }

    // Add alternatives if available
    if (rule.suggestedAlternatives && rule.suggestedAlternatives.length > 0) {
      recommendations.push(
        `Consider alternatives: ${rule.suggestedAlternatives.join(', ')}`
      );
    }
  });

  return recommendations;
}

/**
 * Detect sensitization patterns over time
 */
export function detectSensitizationPattern(
  skinHistory: Array<{ date: Date; sensitivity: number; ingredients: string[] }>
): {
  isSensitizing: boolean;
  suspectedIngredients: string[];
  recommendation: string;
} {
  if (skinHistory.length < 7) {
    return {
      isSensitizing: false,
      suspectedIngredients: [],
      recommendation: 'Need more data to detect patterns'
    };
  }

  // Check if sensitivity is trending upward
  const recentSensitivity = skinHistory.slice(-7).map(h => h.sensitivity);
  const avgRecent = recentSensitivity.reduce((a, b) => a + b, 0) / recentSensitivity.length;

  const olderSensitivity = skinHistory.slice(-14, -7).map(h => h.sensitivity);
  const avgOlder = olderSensitivity.length > 0
    ? olderSensitivity.reduce((a, b) => a + b, 0) / olderSensitivity.length
    : avgRecent;

  const isSensitizing = avgRecent > avgOlder + 1.5;

  if (!isSensitizing) {
    return {
      isSensitizing: false,
      suspectedIngredients: [],
      recommendation: 'No sensitization pattern detected'
    };
  }

  // Find ingredients used during high sensitivity periods
  const highSensitivityDays = skinHistory.filter(h => h.sensitivity >= 7);
  const ingredientFrequency: Record<string, number> = {};

  highSensitivityDays.forEach(day => {
    day.ingredients.forEach(ing => {
      ingredientFrequency[ing] = (ingredientFrequency[ing] || 0) + 1;
    });
  });

  // Find most frequent ingredients
  const suspectedIngredients = Object.entries(ingredientFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([ing]) => ing);

  return {
    isSensitizing: true,
    suspectedIngredients,
    recommendation: `Your skin sensitivity is increasing. Consider pausing ${suspectedIngredients.join(', ')} which appear frequently on high-sensitivity days.`
  };
}

/**
 * Generate a safety report for a routine
 */
export function generateSafetyReport(input: {
  phase: string;
  ingredients: string[];
  skinState: SkinState;
  isPregnant?: boolean;
}): {
  safetyScore: number;
  riskLevel: 'safe' | 'moderate' | 'high' | 'critical';
  summary: string;
  violations: Array<{
    rule: SafetyRule;
    triggered: boolean;
    affectedIngredients: string[];
  }>;
  recommendations: string[];
} {
  const evaluation = evaluateSafetyRules(input);

  let riskLevel: 'safe' | 'moderate' | 'high' | 'critical' = 'safe';
  if (evaluation.overallSafetyScore < 50) riskLevel = 'critical';
  else if (evaluation.overallSafetyScore < 70) riskLevel = 'high';
  else if (evaluation.overallSafetyScore < 85) riskLevel = 'moderate';

  const summary = generateSafetySummary(evaluation, riskLevel);

  return {
    safetyScore: evaluation.overallSafetyScore,
    riskLevel,
    summary,
    violations: evaluation.violations,
    recommendations: evaluation.recommendations
  };
}

function generateSafetySummary(
  evaluation: ReturnType<typeof evaluateSafetyRules>,
  riskLevel: string
): string {
  if (riskLevel === 'safe') {
    return '✅ Your routine is safe and well-balanced for your current skin state.';
  }

  if (riskLevel === 'moderate') {
    return `⚠️ Minor concerns detected. ${evaluation.violations.length} potential issue(s) found. Review recommendations.`;
  }

  if (riskLevel === 'high') {
    return `🚨 Important safety concerns detected. ${evaluation.criticalWarnings.length} high-priority warning(s). Adjust routine immediately.`;
  }

  return `🛑 CRITICAL SAFETY ISSUES. Do not proceed with this routine. ${evaluation.criticalWarnings.length} critical violation(s) detected.`;
}
