import { SkinCondition, CyclePhase, SymptomInsight, TrackingEntry } from "../types";
import { PHASE_NAMES } from "./cycleCalculations";

/**
 * Analyzes tracking entries to identify symptom patterns and trigger insights
 */
export function analyzeSymptomPatterns(
  entries: TrackingEntry[],
  getCurrentPhase: (date: string) => CyclePhase
): SymptomInsight[] {
  if (entries.length < 5) {
    // Need at least 5 days of data for meaningful insights
    return [];
  }

  const insights: SymptomInsight[] = [];

  // Count symptom occurrences by phase
  const symptomsByPhase: Record<CyclePhase, Record<SkinCondition, number>> = {
    menstrual: {} as Record<SkinCondition, number>,
    follicular: {} as Record<SkinCondition, number>,
    ovulatory: {} as Record<SkinCondition, number>,
    luteal: {} as Record<SkinCondition, number>,
  };

  entries.forEach((entry) => {
    const phase = getCurrentPhase(entry.date);
    const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : []);

    conditions.forEach((condition) => {
      if (!symptomsByPhase[phase][condition]) {
        symptomsByPhase[phase][condition] = 0;
      }
      symptomsByPhase[phase][condition]++;
    });
  });

  // Generate insights based on patterns
  const symptoms: SkinCondition[] = ["breakout", "dry", "oily", "sensitive", "irritated"];

  symptoms.forEach((symptom) => {
    // Find which phase has the most occurrences of this symptom
    let maxPhase: CyclePhase = "menstrual";
    let maxCount = 0;

    (Object.keys(symptomsByPhase) as CyclePhase[]).forEach((phase) => {
      const count = symptomsByPhase[phase][symptom] || 0;
      if (count > maxCount) {
        maxCount = count;
        maxPhase = phase;
      }
    });

    // Only create insight if symptom occurred at least 2 times in that phase
    if (maxCount >= 2) {
      insights.push(generateInsightForSymptom(symptom, maxPhase, maxCount));
    }
  });

  return insights;
}

/**
 * Generates a specific insight with recommendation for a symptom-phase combination
 */
function generateInsightForSymptom(
  symptom: SkinCondition,
  phase: CyclePhase,
  frequency: number
): SymptomInsight {
  const phaseName = PHASE_NAMES[phase];

  const insightMap: Record<
    SkinCondition,
    Record<CyclePhase, { insight: string; recommendation: string }>
  > = {
    breakout: {
      menstrual: {
        insight: `You experience breakouts during ${phaseName} (menstrual phase). This is common as hormones drop and inflammation increases.`,
        recommendation:
          "Focus on gentle anti-inflammatory ingredients like niacinamide and avoid harsh actives. Keep your routine minimal and soothing.",
      },
      follicular: {
        insight: `Breakouts during ${phaseName} (follicular phase) are less common but may indicate product irritation or other triggers.`,
        recommendation:
          "Review recent product changes and consider reducing active ingredient frequency. Check for ingredient conflicts in your routine.",
      },
      ovulatory: {
        insight: `Breakouts during ${phaseName} (ovulatory phase) may be related to the estrogen surge around ovulation.`,
        recommendation:
          "Use gentle exfoliants like BHA to keep pores clear without irritation. Maintain a consistent routine through this phase.",
      },
      luteal: {
        insight: `Breakouts during ${phaseName} (luteal phase) are very common due to rising progesterone increasing oil production.`,
        recommendation:
          "Increase use of oil-controlling ingredients like BHA and niacinamide. Consider spot treatments with benzoyl peroxide as needed.",
      },
    },
    dry: {
      menstrual: {
        insight: `Dryness during ${phaseName} (menstrual phase) occurs because low estrogen reduces your skin's oil production and barrier strength.`,
        recommendation:
          "Layer hydrating products with ceramides and hyaluronic acid. Reduce actives and focus on barrier repair and moisture.",
      },
      follicular: {
        insight: `Dryness during ${phaseName} (follicular phase) is uncommon as estrogen rises. May indicate over-exfoliation or barrier damage.`,
        recommendation:
          "Reduce frequency of active ingredients and focus on barrier repair with ceramides and squalane. Check for product irritation.",
      },
      ovulatory: {
        insight: `Dryness during ${phaseName} (ovulatory phase) is unusual with peak estrogen. Consider product-related causes.`,
        recommendation:
          "Review your routine for drying ingredients. Add more hydrating layers and consider if you're over-cleansing or over-exfoliating.",
      },
      luteal: {
        insight: `Some dryness during ${phaseName} (luteal phase) can occur despite increased oil, as skin may feel dehydrated under the surface.`,
        recommendation:
          "Balance oil control with hydration. Use lightweight, oil-free hydrators like hyaluronic acid alongside your active treatments.",
      },
    },
    oily: {
      menstrual: {
        insight: `Increased oil during ${phaseName} (menstrual phase) is less common but can happen if skin overcompensates for dryness.`,
        recommendation:
          "Don't over-strip your skin. Use gentle cleansers and lightweight hydrators to balance oil production naturally.",
      },
      follicular: {
        insight: `Some oiliness during ${phaseName} (follicular phase) is normal as skin becomes more resilient and active.`,
        recommendation:
          "Maintain your routine with gentle cleansing and oil-free hydrators. This is a good time to use actives that help with texture.",
      },
      ovulatory: {
        insight: `Oiliness during ${phaseName} (ovulatory phase) can occur as estrogen peaks and skin metabolism increases.`,
        recommendation:
          "Use oil-controlling ingredients like niacinamide and consider a gentle BHA if needed. Don't over-cleanse or strip your skin.",
      },
      luteal: {
        insight: `Increased oil during ${phaseName} (luteal phase) is very common as progesterone stimulates sebaceous glands.`,
        recommendation:
          "This is the best time to use BHA and oil-controlling ingredients. Consider clay masks 1-2x weekly and oil-free moisturizers.",
      },
    },
    sensitive: {
      menstrual: {
        insight: `Sensitivity during ${phaseName} (menstrual phase) is very common as low hormones weaken your skin barrier.`,
        recommendation:
          "Minimize actives, use fragrance-free products, and focus on soothing ingredients like ceramides, centella, and colloidal oatmeal.",
      },
      follicular: {
        insight: `Sensitivity during ${phaseName} (follicular phase) is less common. May indicate product irritation or barrier damage.`,
        recommendation:
          "Reduce active ingredients immediately and focus on barrier repair. Consider if you introduced new products or increased active usage too quickly.",
      },
      ovulatory: {
        insight: `Sensitivity during ${phaseName} (ovulatory phase) is unusual with strong skin barriers. Check for product reactions.`,
        recommendation:
          "Review recent product changes and reduce all actives. Focus on gentle, barrier-supporting products until sensitivity resolves.",
      },
      luteal: {
        insight: `Some sensitivity during ${phaseName} (luteal phase) can occur as hormonal shifts make skin more reactive.`,
        recommendation:
          "Be cautious with active ingredients. Consider alternating actives with soothing nights, and avoid introducing new products during this phase.",
      },
    },
    irritated: {
      menstrual: {
        insight: `Irritation during ${phaseName} (menstrual phase) suggests your skin barrier needs more support during this sensitive time.`,
        recommendation:
          "Stop all actives immediately and focus on barrier repair. Use only gentle, fragrance-free basics until irritation clears.",
      },
      follicular: {
        insight: `Irritation during ${phaseName} (follicular phase) may indicate you increased actives too quickly despite strong skin.`,
        recommendation:
          "Reduce active frequency by half and add more barrier-supporting steps. Don't rush to increase actives even when skin feels strong.",
      },
      ovulatory: {
        insight: `Irritation during ${phaseName} (ovulatory phase) is a red flag for product reactions or over-treatment.`,
        recommendation:
          "Stop all actives and new products immediately. Return to a basic, gentle routine and consider patch testing products separately.",
      },
      luteal: {
        insight: `Irritation during ${phaseName} (luteal phase) may occur if you're using too many actives during an already reactive time.`,
        recommendation:
          "Reduce active ingredient frequency and separate them by days. Focus on barrier support alongside any treatments you continue.",
      },
    },
    clear: {
      menstrual: {
        insight: `Clear skin during ${phaseName} (menstrual phase) is great! Your routine is working well even during a sensitive time.`,
        recommendation: "Maintain your current gentle routine during this phase. What you're doing is working!",
      },
      follicular: {
        insight: `Clear skin during ${phaseName} (follicular phase) is excellent! This is when your skin is strongest and most resilient.`,
        recommendation:
          "This is the best time to introduce new actives or increase frequency if desired. Your skin can handle more during this phase.",
      },
      ovulatory: {
        insight: `Clear skin during ${phaseName} (ovulatory phase) is your natural glow! Estrogen peaks give you your best skin.`,
        recommendation:
          "Maintain your routine to support this natural radiance. Focus on protection (SPF) and hydration to keep glowing.",
      },
      luteal: {
        insight: `Clear skin during ${phaseName} (luteal phase) means your oil-control strategy is working well despite hormonal changes.`,
        recommendation:
          "Keep up with your current routine. Your approach to managing luteal phase oil production is effective!",
      },
    },
  };

  return {
    symptom,
    phase,
    frequency,
    insight: insightMap[symptom][phase].insight,
    recommendation: insightMap[symptom][phase].recommendation,
  };
}

/**
 * Checks if symptoms warrant immediate attention/warning
 */
export function shouldTriggerWarning(entries: TrackingEntry[], daysToCheck: number = 3): {
  shouldWarn: boolean;
  message: string;
} {
  const recentEntries = entries.slice(-daysToCheck);

  // Check for consecutive days of irritation
  const consecutiveIrritation = recentEntries.every((entry) => {
    const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : []);
    return conditions.includes("irritated") || conditions.includes("sensitive");
  });

  if (consecutiveIrritation && recentEntries.length >= 3) {
    return {
      shouldWarn: true,
      message:
        "Your skin has been irritated or sensitive for 3+ days. Consider stopping all active ingredients and focusing on barrier repair with gentle, fragrance-free products.",
    };
  }

  // Check for sudden breakout increase
  const recentBreakouts = recentEntries.filter((entry) => {
    const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : []);
    return conditions.includes("breakout");
  });

  if (recentBreakouts.length === recentEntries.length && recentEntries.length >= 3) {
    return {
      shouldWarn: true,
      message:
        "You've logged breakouts for 3+ consecutive days. If this is unusual for you, consider if you recently started a new product or changed your routine.",
    };
  }

  return {
    shouldWarn: false,
    message: "",
  };
}

/**
 * Gets user-friendly name for skin condition
 */
export function getConditionDisplayName(condition: SkinCondition): string {
  const names: Record<SkinCondition, string> = {
    clear: "Clear skin",
    breakout: "Breakouts",
    dry: "Dryness",
    oily: "Oily skin",
    sensitive: "Sensitivity",
    irritated: "Irritation",
  };
  return names[condition];
}
