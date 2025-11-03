import React, { useMemo } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TrackingEntry, CyclePhase } from "../../types";
import { calculateCycleInfo } from "../../utils/cycleCalculations";
import { parseISO, differenceInDays } from "date-fns";

interface HormoneSymptomCorrelationsProps {
  entries: TrackingEntry[];
  lastPeriodDate?: string;
  averageCycleLength?: number;
  className?: string;
}

interface CorrelationBox {
  id: string;
  symptom: string;
  correlation: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bgColor: string;
}

// Helper to determine cycle phase for a given date
const getPhaseForDate = (date: string, lastPeriodDate: string, cycleLength: number): CyclePhase | null => {
  try {
    const targetDate = parseISO(date);
    const periodDate = parseISO(lastPeriodDate);
    const daysDiff = differenceInDays(targetDate, periodDate);
    const cycleDay = ((daysDiff % cycleLength) + cycleLength) % cycleLength + 1;

    // Determine phase based on cycle day
    if (cycleDay <= 5) return "menstrual";
    if (cycleDay <= 13) return "follicular";
    if (cycleDay <= 16) return "ovulatory";
    return "luteal";
  } catch {
    return null;
  }
};

// Get phase display name
const getPhaseName = (phase: CyclePhase): string => {
  const names = {
    menstrual: "Reboot",
    follicular: "Reset",
    ovulatory: "Radiance",
    luteal: "Rescue"
  };
  return names[phase];
};

export function HormoneSymptomCorrelations({
  entries,
  lastPeriodDate,
  averageCycleLength = 28,
  className = ""
}: HormoneSymptomCorrelationsProps) {

  const correlations = useMemo(() => {
    if (!lastPeriodDate || entries.length < 5) {
      return [];
    }

    const discovered: CorrelationBox[] = [];

    // Categorize entries by phase
    const phaseData: Record<CyclePhase, TrackingEntry[]> = {
      menstrual: [],
      follicular: [],
      ovulatory: [],
      luteal: []
    };

    entries.forEach(entry => {
      const phase = getPhaseForDate(entry.date, lastPeriodDate, averageCycleLength);
      if (phase) {
        phaseData[phase].push(entry);
      }
    });

    // 1. Chin/Jawline Breakouts (hormonal indicator)
    const breakoutEntries = entries.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("breakout");
    });

    if (breakoutEntries.length >= 2) {
      // Check if mostly during luteal phase (hormonal)
      const lutealBreakouts = phaseData.luteal.filter(e => {
        const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
        return conditions.includes("breakout");
      }).length;

      if (lutealBreakouts >= 2) {
        discovered.push({
          id: "hormonal-breakout",
          symptom: "Chin/jawline acne",
          correlation: "Hormonal breakout days",
          icon: "alert-circle",
          color: "#dc2626",
          bgColor: "rgba(220, 38, 38, 0.1)"
        });
      }
    }

    // 2. Dryness during Reboot (menstrual phase)
    const menstrualDryness = phaseData.menstrual.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("dry");
    }).length;

    if (menstrualDryness >= 2) {
      discovered.push({
        id: "menstrual-dryness",
        symptom: "More dryness",
        correlation: `During ${getPhaseName("menstrual")}`,
        icon: "water-outline",
        color: "#3b82f6",
        bgColor: "rgba(59, 130, 246, 0.1)"
      });
    }

    // 3. Sensitivity during Reboot
    const menstrualSensitivity = phaseData.menstrual.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("sensitive") || conditions.includes("irritated");
    }).length;

    if (menstrualSensitivity >= 2) {
      discovered.push({
        id: "menstrual-sensitivity",
        symptom: "Extra sensitivity",
        correlation: `During ${getPhaseName("menstrual")}`,
        icon: "warning",
        color: "#f59e0b",
        bgColor: "rgba(245, 158, 11, 0.1)"
      });
    }

    // 4. Oil increase before/during Rescue (luteal)
    const lutealOiliness = phaseData.luteal.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("oily");
    }).length;

    if (lutealOiliness >= 2) {
      discovered.push({
        id: "luteal-oil",
        symptom: "Increased oil",
        correlation: `During ${getPhaseName("luteal")}`,
        icon: "water",
        color: "#8b5cf6",
        bgColor: "rgba(139, 92, 246, 0.1)"
      });
    }

    // 5. Clear skin during Radiance (ovulatory)
    const ovulatoryClear = phaseData.ovulatory.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("clear");
    }).length;

    if (ovulatoryClear >= 2) {
      discovered.push({
        id: "ovulatory-clear",
        symptom: "Clearest skin",
        correlation: `During ${getPhaseName("ovulatory")}`,
        icon: "checkmark-circle",
        color: "#16a34a",
        bgColor: "rgba(22, 163, 74, 0.1)"
      });
    }

    // 6. Clear skin during Reset (follicular)
    const follicularClear = phaseData.follicular.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("clear");
    }).length;

    if (follicularClear >= 3) {
      discovered.push({
        id: "follicular-clear",
        symptom: "Skin resilience",
        correlation: `During ${getPhaseName("follicular")}`,
        icon: "shield-checkmark",
        color: "#16a34a",
        bgColor: "rgba(22, 163, 74, 0.1)"
      });
    }

    // 7. Irritation patterns
    const irritationCount = entries.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("irritated");
    }).length;

    if (irritationCount >= 2) {
      // Find which phase has most irritation
      const irritationByPhase = Object.entries(phaseData).map(([phase, entries]) => ({
        phase: phase as CyclePhase,
        count: entries.filter(e => {
          const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
          return conditions.includes("irritated");
        }).length
      }));

      const maxIrritation = Math.max(...irritationByPhase.map(p => p.count));
      const phaseWithMostIrritation = irritationByPhase.find(p => p.count === maxIrritation);

      if (phaseWithMostIrritation && maxIrritation >= 2) {
        discovered.push({
          id: "irritation-phase",
          symptom: "Skin irritation",
          correlation: `During ${getPhaseName(phaseWithMostIrritation.phase)}`,
          icon: "flame",
          color: "#ef4444",
          bgColor: "rgba(239, 68, 68, 0.1)"
        });
      }
    }

    // 8. Breakouts in late Reset (pre-ovulation)
    const lateFollicularEntries = entries.filter(e => {
      const phase = getPhaseForDate(e.date, lastPeriodDate, averageCycleLength);
      if (!phase) return false;

      const targetDate = parseISO(e.date);
      const periodDate = parseISO(lastPeriodDate);
      const daysDiff = differenceInDays(targetDate, periodDate);
      const cycleDay = ((daysDiff % averageCycleLength) + averageCycleLength) % averageCycleLength + 1;

      // Days 11-13 (late follicular)
      return cycleDay >= 11 && cycleDay <= 13;
    });

    const lateFollicularBreakouts = lateFollicularEntries.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("breakout");
    }).length;

    if (lateFollicularBreakouts >= 2) {
      discovered.push({
        id: "pre-ovulation-breakout",
        symptom: "Pre-ovulation acne",
        correlation: "Estrogen surge timing",
        icon: "trending-up",
        color: "#f97316",
        bgColor: "rgba(249, 115, 22, 0.1)"
      });
    }

    return discovered.slice(0, 6); // Show up to 6 correlations
  }, [entries, lastPeriodDate, averageCycleLength]);

  if (correlations.length === 0) {
    return (
      <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
        <View className="flex-row items-center mb-4">
          <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-3">
            <Ionicons name="pulse" size={20} color="#013220" />
          </View>
          <Text className="text-xl font-semibold text-black flex-1">
            Hormone Connections
          </Text>
        </View>

        <View className="rounded-xl p-6 items-center" style={{ backgroundColor: '#FFFFF7' }}>
          <Ionicons name="hourglass-outline" size={36} color="#b8b5b0" />
          <Text className="text-sm text-black/60 text-center mt-3">
            Track for a few more days to discover your hormone-symptom patterns
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-3">
          <Ionicons name="pulse" size={20} color="#013220" />
        </View>
        <View className="flex-1">
          <Text className="text-xl font-semibold text-black">
            Hormone Connections
          </Text>
          <Text className="text-xs text-black/60">
            Quick symptom patterns
          </Text>
        </View>
      </View>

      {/* Correlation Boxes Grid */}
      <View className="flex-row flex-wrap gap-3">
        {correlations.map((correlation) => (
          <View
            key={correlation.id}
            className="rounded-xl p-4 flex-row items-center"
            style={{
              backgroundColor: correlation.bgColor,
              width: '100%',
              minHeight: 70
            }}
          >
            {/* Icon */}
            <View
              className="w-10 h-10 rounded-full items-center justify-center mr-3"
              style={{ backgroundColor: `${correlation.color}20` }}
            >
              <Ionicons name={correlation.icon} size={20} color={correlation.color} />
            </View>

            {/* Text Content */}
            <View className="flex-1">
              <Text className="text-base font-semibold text-black mb-0.5">
                {correlation.symptom}
              </Text>
              <View className="flex-row items-center">
                <Text className="text-xs text-black/60 mr-1">=</Text>
                <Text className="text-sm text-black/70">
                  {correlation.correlation}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Info Footer */}
      <View className="mt-4 rounded-xl p-3" style={{ backgroundColor: 'rgba(1, 50, 32, 0.05)' }}>
        <Text className="text-xs text-black/60 text-center leading-4">
          These connections help you understand how your hormones affect your skin throughout your cycle
        </Text>
      </View>
    </View>
  );
}
