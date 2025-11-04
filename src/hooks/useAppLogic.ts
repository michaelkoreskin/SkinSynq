import { useMemo } from "react";
import { useUserStore } from "../state/userStore";
import { useCycleStore } from "../state/cycleStore";
import { useTrackingStore } from "../state/trackingStore";
import { useShelfStore } from "../state/shelfStore";
import { runAppLogic, AppLogicResult } from "../utils/appLogic";

/**
 * COMPREHENSIVE APP LOGIC HOOK
 *
 * This hook connects all the app logic to the component layer.
 * It automatically:
 * 1. Determines current cycle phase (Reboot/Reset/Radiance/Rescue)
 * 2. Calculates routine intensity based on phase
 * 3. Detects ingredient conflicts and auto-separates AM/PM
 * 4. Analyzes symptoms and triggers insights
 * 5. Provides warnings when needed
 *
 * Usage:
 * ```tsx
 * const logic = useAppLogic();
 * console.log(logic.phaseName); // "Reboot", "Reset", "Radiance", or "Rescue"
 * console.log(logic.hasConflicts); // true/false
 * console.log(logic.routineSeparation); // { am: [...], pm: [...] }
 * ```
 */
export function useAppLogic(): AppLogicResult | null {
  const profile = useUserStore((state) => state.profile);
  const trackingEntries = useTrackingStore((state) => state.entries);
  const shelfProducts = useShelfStore((state) => state.products);

  const result = useMemo(() => {
    if (!profile?.lastPeriodDate) {
      return null;
    }

    return runAppLogic(
      profile.lastPeriodDate,
      profile.averageCycleLength || 28,
      trackingEntries,
      shelfProducts
    );
  }, [
    profile?.lastPeriodDate,
    profile?.averageCycleLength,
    trackingEntries,
    shelfProducts,
  ]);

  return result;
}

/**
 * Hook to get current phase name only (lighter weight)
 */
export function useCurrentPhase(): {
  phase: string;
  phaseName: string;
  cycleDay: number;
} | null {
  const logic = useAppLogic();

  if (!logic) return null;

  return {
    phase: logic.currentPhase,
    phaseName: logic.phaseName,
    cycleDay: logic.cycleDay,
  };
}

/**
 * Hook to check for ingredient conflicts
 */
export function useIngredientConflicts(): {
  hasConflicts: boolean;
  conflicts: AppLogicResult["ingredientConflicts"];
  routineSeparation: AppLogicResult["routineSeparation"];
} | null {
  const logic = useAppLogic();

  if (!logic) return null;

  return {
    hasConflicts: logic.hasConflicts,
    conflicts: logic.ingredientConflicts,
    routineSeparation: logic.routineSeparation,
  };
}

/**
 * Hook to get symptom insights
 */
export function useSymptomInsights(): {
  insights: AppLogicResult["symptomInsights"];
  shouldShowWarning: boolean;
  warningMessage: string;
} | null {
  const logic = useAppLogic();

  if (!logic) return null;

  return {
    insights: logic.symptomInsights,
    shouldShowWarning: logic.shouldShowWarning,
    warningMessage: logic.warningMessage,
  };
}

/**
 * Hook to check if actives should be used today
 */
export function useShouldUseActivesToday(): {
  retinoid: boolean;
  aha: boolean;
  bha: boolean;
  phase: string;
} | null {
  const logic = useAppLogic();

  if (!logic) return null;

  return {
    retinoid: logic.shouldUseRetinoidToday,
    aha: logic.shouldUseAHAToday,
    bha: logic.shouldUseBHAToday,
    phase: logic.phaseName,
  };
}
