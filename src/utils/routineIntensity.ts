import { CyclePhase, PhaseRoutineIntensity } from "../types";
import { PHASE_NAMES } from "./cycleCalculations";

/**
 * Determines appropriate active ingredient frequency based on cycle phase
 *
 * Phase-based logic:
 * - Reboot (Menstrual): Skin is most sensitive - reduce actives
 * - Reset (Follicular): Skin is strongest - increase actives
 * - Radiance (Ovulatory): Maintain glow - moderate actives
 * - Rescue (Luteal): Skin needs support - moderate to high actives (oil control)
 */
export function getPhaseRoutineIntensity(phase: CyclePhase): PhaseRoutineIntensity {
  switch (phase) {
    case "menstrual": // Reboot - Days 1-5
      return {
        phase: "menstrual",
        phaseName: PHASE_NAMES.menstrual,
        retinoidFrequency: "1x_weekly",
        ahaFrequency: "avoid",
        bhaFrequency: "1x_weekly",
        reasoning:
          "During menstruation, estrogen and progesterone are at their lowest, making skin more sensitive and prone to irritation. Reduce active ingredients to give your skin barrier time to recover.",
      };

    case "follicular": // Reset - Days 6-13
      return {
        phase: "follicular",
        phaseName: PHASE_NAMES.follicular,
        retinoidFrequency: "every_other_night",
        ahaFrequency: "2x_weekly",
        bhaFrequency: "every_other_night",
        reasoning:
          "Rising estrogen strengthens your skin barrier and increases collagen production. This is the perfect time to use active ingredients more frequently for maximum benefit.",
      };

    case "ovulatory": // Radiance - Days 14-16
      return {
        phase: "ovulatory",
        phaseName: PHASE_NAMES.ovulatory,
        retinoidFrequency: "every_other_night",
        ahaFrequency: "2x_weekly",
        bhaFrequency: "2x_weekly",
        reasoning:
          "Estrogen peaks during ovulation, giving you your best skin of the month. Maintain your routine with moderate active usage to support your natural glow.",
      };

    case "luteal": // Rescue - Days 17-28
      return {
        phase: "luteal",
        phaseName: PHASE_NAMES.luteal,
        retinoidFrequency: "every_other_night",
        ahaFrequency: "1x_weekly",
        bhaFrequency: "every_other_night",
        reasoning:
          "Rising progesterone increases oil production and can trigger breakouts. Focus on oil-controlling actives like BHA while being gentle with exfoliants to avoid irritation.",
      };
  }
}

/**
 * Checks if a specific active should be used today based on phase and last use date
 */
export function shouldUseActiveToday(
  activeType: "retinoid" | "aha" | "bha",
  phase: CyclePhase,
  lastUsedDate?: string
): { shouldUse: boolean; reason: string } {
  const intensity = getPhaseRoutineIntensity(phase);
  const frequency =
    activeType === "retinoid" ? intensity.retinoidFrequency :
    activeType === "aha" ? intensity.ahaFrequency :
    intensity.bhaFrequency;

  if (frequency === "avoid") {
    return {
      shouldUse: false,
      reason: `Avoid ${activeType} during ${intensity.phaseName} phase - your skin needs extra gentleness.`,
    };
  }

  if (!lastUsedDate) {
    return {
      shouldUse: true,
      reason: `You can use ${activeType} today (${frequency} during ${intensity.phaseName}).`,
    };
  }

  const lastUsed = new Date(lastUsedDate);
  const today = new Date();
  const daysSinceLastUse = Math.floor(
    (today.getTime() - lastUsed.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (frequency === "every_night") {
    return {
      shouldUse: daysSinceLastUse >= 1,
      reason: `Use ${activeType} every night during ${intensity.phaseName} phase.`,
    };
  } else if (frequency === "every_other_night") {
    return {
      shouldUse: daysSinceLastUse >= 2,
      reason: `Use ${activeType} every other night during ${intensity.phaseName} phase.`,
    };
  } else if (frequency === "2x_weekly") {
    return {
      shouldUse: daysSinceLastUse >= 3,
      reason: `Use ${activeType} 2x per week during ${intensity.phaseName} phase.`,
    };
  } else {
    // "1x_weekly"
    return {
      shouldUse: daysSinceLastUse >= 7,
      reason: `Use ${activeType} 1x per week during ${intensity.phaseName} phase.`,
    };
  }
}

/**
 * Gets a user-friendly description of frequency
 */
export function getFrequencyDescription(
  frequency: "every_night" | "every_other_night" | "2x_weekly" | "1x_weekly" | "avoid"
): string {
  const descriptions = {
    every_night: "Every night",
    every_other_night: "Every other night",
    "2x_weekly": "2x per week",
    "1x_weekly": "1x per week",
    avoid: "Avoid for now",
  };
  return descriptions[frequency];
}

/**
 * Compares two phases and determines if active usage should increase or decrease
 */
export function comparePhaseIntensity(
  currentPhase: CyclePhase,
  nextPhase: CyclePhase
): "increase" | "decrease" | "maintain" {
  const currentIntensity = getPhaseRoutineIntensity(currentPhase);
  const nextIntensity = getPhaseRoutineIntensity(nextPhase);

  // Simple scoring system to compare overall intensity
  const getScore = (intensity: PhaseRoutineIntensity): number => {
    const frequencyScores = {
      every_night: 7,
      every_other_night: 5,
      "2x_weekly": 3,
      "1x_weekly": 1,
      avoid: 0,
    };

    return (
      frequencyScores[intensity.retinoidFrequency] +
      frequencyScores[intensity.ahaFrequency] +
      frequencyScores[intensity.bhaFrequency]
    );
  };

  const currentScore = getScore(currentIntensity);
  const nextScore = getScore(nextIntensity);

  if (nextScore > currentScore) return "increase";
  if (nextScore < currentScore) return "decrease";
  return "maintain";
}
