import {
  CyclePhase,
  TrackingEntry,
  ShelfProduct,
  ActiveIngredient,
  IngredientConflict,
  SymptomInsight,
  PhaseRoutineIntensity
} from "../types";
import { calculateCycleInfo, PHASE_NAMES } from "./cycleCalculations";
import { detectConflicts, suggestRoutineSeparation } from "./ingredientConflicts";
import { getPhaseRoutineIntensity, shouldUseActiveToday } from "./routineIntensity";
import { analyzeSymptomPatterns, shouldTriggerWarning } from "./symptomInsights";

/**
 * COMPREHENSIVE APP LOGIC ORCHESTRATOR
 *
 * This is the central brain of the Kore Skin Essentials app.
 *
 * Logic Flow:
 * 1. Cycle → Phase determination (Reboot/Reset/Radiance/Rescue)
 * 2. Phase → Routine intensity (active ingredient frequency)
 * 3. Symptoms logged → Trigger insight rules
 * 4. Conflicting ingredients → Warn + auto-separate AM/PM
 */

// ============================================================================
// CORE LOGIC: CYCLE → PHASE → ROUTINE INTENSITY
// ============================================================================

export interface AppLogicResult {
  // Current cycle state
  currentPhase: CyclePhase;
  phaseName: string;
  cycleDay: number;
  daysUntilNextPhase: number;

  // Routine intensity based on phase
  routineIntensity: PhaseRoutineIntensity;

  // Ingredient conflict detection
  ingredientConflicts: IngredientConflict[];
  hasConflicts: boolean;
  routineSeparation: {
    am: ActiveIngredient[];
    pm: ActiveIngredient[];
  } | null;

  // Symptom insights
  symptomInsights: SymptomInsight[];
  shouldShowWarning: boolean;
  warningMessage: string;

  // Recommendations
  shouldUseRetinoidToday: boolean;
  shouldUseAHAToday: boolean;
  shouldUseBHAToday: boolean;
}

/**
 * Main orchestrator function - analyzes all data and returns comprehensive logic results
 */
export function runAppLogic(
  lastPeriodDate: string,
  cycleLength: number,
  trackingEntries: TrackingEntry[],
  shelfProducts: ShelfProduct[]
): AppLogicResult {
  // Step 1: Determine current cycle phase
  const cycleInfo = calculateCycleInfo(lastPeriodDate, cycleLength);
  const phaseName = PHASE_NAMES[cycleInfo.phase];

  // Step 2: Get routine intensity for this phase
  const routineIntensity = getPhaseRoutineIntensity(cycleInfo.phase);

  // Step 3: Extract all active ingredients from shelf products
  const allActives = extractAllActives(shelfProducts);

  // Step 4: Detect ingredient conflicts
  const ingredientConflicts = detectConflicts(allActives);
  const hasConflicts = ingredientConflicts.length > 0;

  // Step 5: Auto-separate conflicting ingredients into AM/PM if needed
  const routineSeparation = hasConflicts
    ? suggestRoutineSeparation(allActives)
    : null;

  // Step 6: Analyze symptom patterns and generate insights
  const getCurrentPhase = (date: string) => {
    const info = calculateCycleInfo(lastPeriodDate, cycleLength);
    // This is simplified - in production, you'd calculate the phase for the specific date
    return info.phase;
  };
  const symptomInsights = analyzeSymptomPatterns(trackingEntries, getCurrentPhase);

  // Step 7: Check if warning should be triggered
  const warningCheck = shouldTriggerWarning(trackingEntries, 3);

  // Step 8: Determine if actives should be used today
  const retinoidCheck = shouldUseActiveToday("retinoid", cycleInfo.phase);
  const ahaCheck = shouldUseActiveToday("aha", cycleInfo.phase);
  const bhaCheck = shouldUseActiveToday("bha", cycleInfo.phase);

  return {
    currentPhase: cycleInfo.phase,
    phaseName,
    cycleDay: cycleInfo.day,
    daysUntilNextPhase: cycleInfo.daysUntilNextPhase,
    routineIntensity,
    ingredientConflicts,
    hasConflicts,
    routineSeparation,
    symptomInsights,
    shouldShowWarning: warningCheck.shouldWarn,
    warningMessage: warningCheck.message,
    shouldUseRetinoidToday: retinoidCheck.shouldUse,
    shouldUseAHAToday: ahaCheck.shouldUse,
    shouldUseBHAToday: bhaCheck.shouldUse,
  };
}

// ============================================================================
// PHASE-SPECIFIC LOGIC HELPERS
// ============================================================================

/**
 * Gets the user-friendly phase name with emoji
 */
export function getPhaseDisplayName(phase: CyclePhase): string {
  const names = {
    menstrual: "🌊 Reboot",
    follicular: "✨ Reset",
    ovulatory: "💫 Radiance",
    luteal: "🛡️ Rescue",
  };
  return names[phase];
}

/**
 * Gets phase-specific skincare focus areas
 */
export function getPhaseFocusAreas(phase: CyclePhase): string[] {
  const focus = {
    menstrual: [
      "Gentle cleansing",
      "Barrier repair",
      "Soothing ingredients",
      "Minimal actives",
      "Extra hydration"
    ],
    follicular: [
      "Active treatments",
      "Exfoliation",
      "Cell turnover",
      "Collagen support",
      "Maximum efficacy"
    ],
    ovulatory: [
      "Protection",
      "Antioxidants",
      "Hydration",
      "Glow maintenance",
      "SPF focus"
    ],
    luteal: [
      "Oil control",
      "Pore care",
      "Breakout prevention",
      "Balance",
      "Targeted treatments"
    ],
  };
  return focus[phase];
}

/**
 * Gets recommended product types for each phase
 */
export function getPhaseRecommendedProducts(phase: CyclePhase): {
  prioritize: string[];
  avoid: string[];
} {
  const recommendations = {
    menstrual: {
      prioritize: [
        "Gentle cleansers",
        "Ceramide moisturizers",
        "Soothing serums",
        "Hydrating toners",
        "Barrier repair products"
      ],
      avoid: [
        "Strong exfoliants",
        "High-strength retinoids",
        "Drying treatments",
        "New active ingredients"
      ]
    },
    follicular: {
      prioritize: [
        "Retinoids",
        "AHA/BHA exfoliants",
        "Vitamin C serums",
        "Active treatments",
        "Renewal products"
      ],
      avoid: [
        "Overly gentle products (your skin can handle more!)"
      ]
    },
    ovulatory: {
      prioritize: [
        "Antioxidant serums",
        "SPF protection",
        "Hydrating products",
        "Glow-boosting treatments",
        "Vitamin C"
      ],
      avoid: [
        "Harsh treatments (maintain your natural glow)"
      ]
    },
    luteal: {
      prioritize: [
        "BHA for oil control",
        "Niacinamide",
        "Clay masks",
        "Oil-free moisturizers",
        "Spot treatments"
      ],
      avoid: [
        "Heavy oils",
        "Overly rich moisturizers",
        "Pore-clogging ingredients"
      ]
    },
  };
  return recommendations[phase];
}

// ============================================================================
// INGREDIENT CONFLICT LOGIC
// ============================================================================

/**
 * Extracts all unique active ingredients from shelf products
 */
export function extractAllActives(products: ShelfProduct[]): ActiveIngredient[] {
  const activesSet = new Set<ActiveIngredient>();
  products.forEach((product) => {
    product.actives.forEach((active) => {
      activesSet.add(active);
    });
  });
  return Array.from(activesSet);
}

/**
 * Gets severity color for ingredient conflicts
 */
export function getConflictSeverityColor(severity: "high" | "medium" | "low"): string {
  const colors = {
    high: "#DC2626", // red-600
    medium: "#F59E0B", // amber-500
    low: "#3B82F6", // blue-500
  };
  return colors[severity];
}

/**
 * Checks if a specific product should be used in AM or PM based on conflicts
 */
export function getProductTimeOfDay(
  product: ShelfProduct,
  routineSeparation: { am: ActiveIngredient[]; pm: ActiveIngredient[] } | null
): "AM" | "PM" | "EITHER" {
  if (!routineSeparation) return "EITHER";

  // Check if any of the product's actives are in AM-only list
  const hasAMActives = product.actives.some((active) =>
    routineSeparation.am.includes(active)
  );

  // Check if any of the product's actives are in PM-only list
  const hasPMActives = product.actives.some((active) =>
    routineSeparation.pm.includes(active)
  );

  if (hasAMActives && !hasPMActives) return "AM";
  if (hasPMActives && !hasAMActives) return "PM";
  return "EITHER";
}

// ============================================================================
// SYMPTOM INSIGHT LOGIC
// ============================================================================

/**
 * Gets the severity level of an insight (for UI display)
 */
export function getInsightSeverity(insight: SymptomInsight): "warning" | "info" | "positive" {
  if (insight.symptom === "irritated" || insight.symptom === "sensitive") {
    return "warning";
  }
  if (insight.symptom === "clear") {
    return "positive";
  }
  return "info";
}

/**
 * Formats symptom insights for user display
 */
export function formatSymptomInsight(insight: SymptomInsight): string {
  return `${insight.insight}\n\n💡 ${insight.recommendation}`;
}

// ============================================================================
// ROUTINE BUILDING LOGIC
// ============================================================================

/**
 * Builds a recommended routine for today based on phase and conflicts
 */
export function buildTodaysRoutine(
  phase: CyclePhase,
  timeOfDay: "AM" | "PM",
  products: ShelfProduct[],
  routineSeparation: { am: ActiveIngredient[]; pm: ActiveIngredient[] } | null
): {
  steps: Array<{
    product: ShelfProduct;
    reason: string;
  }>;
  phaseBanner: string;
} {
  const routineIntensity = getPhaseRoutineIntensity(phase);

  // Filter products by time of day if there are conflicts
  let relevantProducts = products;
  if (routineSeparation) {
    relevantProducts = products.filter((product) => {
      const timeSlot = getProductTimeOfDay(product, routineSeparation);
      return timeSlot === timeOfDay || timeSlot === "EITHER";
    });
  }

  // Sort products by step order
  const stepOrder: Record<string, number> = {
    cleanser: 1,
    treatment: 2,
    moisturizer: 3,
    spf: 4,
  };

  const sortedProducts = relevantProducts.sort((a, b) =>
    (stepOrder[a.step] || 99) - (stepOrder[b.step] || 99)
  );

  // Build steps with reasoning
  const steps = sortedProducts.map((product) => {
    let reason = "";

    // Determine why this product is recommended for this phase
    if (product.actives.includes("retinoid") && phase === "follicular") {
      reason = "Your skin is strongest now - perfect for retinoid renewal";
    } else if (product.actives.includes("bha") && phase === "luteal") {
      reason = "BHA helps control oil production during this phase";
    } else if (product.actives.includes("ceramides") && phase === "menstrual") {
      reason = "Barrier repair is essential during your most sensitive phase";
    } else if (product.step === "spf" && phase === "ovulatory") {
      reason = "Protect your natural radiance with SPF";
    } else {
      reason = `Essential ${product.step} for your ${PHASE_NAMES[phase]} phase`;
    }

    return { product, reason };
  });

  // Create phase-specific banner message
  const phaseBanner = `${PHASE_NAMES[phase]} Phase (Day ${routineIntensity.phase}): ${routineIntensity.reasoning}`;

  return { steps, phaseBanner };
}

// ============================================================================
// WARNING & ALERT LOGIC
// ============================================================================

/**
 * Generates user-facing warning messages for various conditions
 */
export function generateWarningMessages(
  conflicts: IngredientConflict[],
  symptomWarning: { shouldWarn: boolean; message: string },
  phase: CyclePhase
): Array<{
  type: "conflict" | "symptom" | "phase";
  severity: "high" | "medium" | "low";
  title: string;
  message: string;
}> {
  const warnings = [];

  // Add conflict warnings
  conflicts.forEach((conflict) => {
    warnings.push({
      type: "conflict" as const,
      severity: conflict.severity,
      title: `Ingredient Conflict Detected`,
      message: `${conflict.reason}\n\n💡 ${conflict.recommendation}`,
    });
  });

  // Add symptom warning
  if (symptomWarning.shouldWarn) {
    warnings.push({
      type: "symptom" as const,
      severity: "high" as const,
      title: "Skin Needs Attention",
      message: symptomWarning.message,
    });
  }

  // Add phase-specific tips
  if (phase === "menstrual") {
    warnings.push({
      type: "phase" as const,
      severity: "low" as const,
      title: "Reboot Phase Reminder",
      message: "Your skin is more sensitive right now. Reduce actives and focus on gentle, soothing products.",
    });
  }

  return warnings;
}

// ============================================================================
// EXPORT SUMMARY
// ============================================================================

/**
 * Generates a text summary of the app logic for debugging or display
 */
export function generateLogicSummary(result: AppLogicResult): string {
  return `
🌟 KORE SKIN ESSENTIALS - APP LOGIC SUMMARY

📅 CYCLE STATUS
• Current Phase: ${result.phaseName} (Day ${result.cycleDay})
• Days Until Next Phase: ${result.daysUntilNextPhase}

💪 ROUTINE INTENSITY
• Retinoid: ${result.routineIntensity.retinoidFrequency}
• AHA: ${result.routineIntensity.ahaFrequency}
• BHA: ${result.routineIntensity.bhaFrequency}

⚠️ INGREDIENT CONFLICTS
• Conflicts Detected: ${result.hasConflicts ? "Yes" : "No"}
• Number of Conflicts: ${result.ingredientConflicts.length}

🔍 SYMPTOM INSIGHTS
• Insights Generated: ${result.symptomInsights.length}
• Warning Active: ${result.shouldShowWarning ? "Yes" : "No"}

✅ TODAY'S RECOMMENDATIONS
• Use Retinoid: ${result.shouldUseRetinoidToday ? "Yes" : "No"}
• Use AHA: ${result.shouldUseAHAToday ? "Yes" : "No"}
• Use BHA: ${result.shouldUseBHAToday ? "Yes" : "No"}
  `.trim();
}
