import React, { useMemo } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TrackingEntry, CyclePhase } from "../../types";
import { format, parseISO, differenceInDays } from "date-fns";
import { calculateCycleInfo } from "../../utils/cycleCalculations";

interface CorrelationInsightsProps {
  entries: TrackingEntry[];
  lastPeriodDate?: string;
  averageCycleLength?: number;
  className?: string;
}

interface Insight {
  id: string;
  type: "pattern" | "correlation" | "observation";
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  confidence: "high" | "medium" | "low";
}

// Helper to determine cycle phase for a given date
const getPhaseForDate = (date: string, lastPeriodDate: string, cycleLength: number): CyclePhase | null => {
  try {
    const cycleInfo = calculateCycleInfo(lastPeriodDate, cycleLength);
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

// Helper to get phase transition timing
const getDaysUntilPhase = (currentPhase: CyclePhase, targetPhase: CyclePhase, cycleDay: number, cycleLength: number): number => {
  const phaseStarts = {
    menstrual: 1,
    follicular: 6,
    ovulatory: 14,
    luteal: 17
  };

  const targetStart = phaseStarts[targetPhase];

  if (cycleDay < targetStart) {
    return targetStart - cycleDay;
  } else {
    return (cycleLength - cycleDay) + targetStart;
  }
};

export function CorrelationInsights({
  entries,
  lastPeriodDate,
  averageCycleLength = 28,
  className = ""
}: CorrelationInsightsProps) {

  const insights = useMemo(() => {
    if (!lastPeriodDate || entries.length < 7) {
      return [];
    }

    const discovered: Insight[] = [];

    // Analyze data by phase
    const phaseData: Record<CyclePhase, TrackingEntry[]> = {
      menstrual: [],
      follicular: [],
      ovulatory: [],
      luteal: []
    };

    // Categorize entries by phase
    entries.forEach(entry => {
      const phase = getPhaseForDate(entry.date, lastPeriodDate, averageCycleLength);
      if (phase) {
        phaseData[phase].push(entry);
      }
    });

    // 1. Analyze breakout patterns by phase
    const breakoutsByPhase: Record<CyclePhase, number> = {
      menstrual: 0,
      follicular: 0,
      ovulatory: 0,
      luteal: 0
    };

    Object.keys(phaseData).forEach(phase => {
      const phaseEntries = phaseData[phase as CyclePhase];
      const breakouts = phaseEntries.filter(e => {
        const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
        return conditions.includes("breakout");
      }).length;
      breakoutsByPhase[phase as CyclePhase] = breakouts;
    });

    // Find phase with most breakouts
    const maxBreakouts = Math.max(...Object.values(breakoutsByPhase));
    const phaseWithMostBreakouts = Object.keys(breakoutsByPhase).find(
      p => breakoutsByPhase[p as CyclePhase] === maxBreakouts
    ) as CyclePhase;

    if (maxBreakouts >= 2) {
      const phaseName = phaseWithMostBreakouts === "menstrual" ? "Reboot" :
                        phaseWithMostBreakouts === "follicular" ? "Reset" :
                        phaseWithMostBreakouts === "ovulatory" ? "Radiance" : "Rescue";

      discovered.push({
        id: "breakout-phase",
        type: "correlation",
        title: `Breakouts peak during ${phaseName} phase`,
        description: `You've experienced ${maxBreakouts} breakouts during your ${phaseWithMostBreakouts} phase. This is common due to hormonal fluctuations.`,
        icon: "alert-circle",
        color: "#dc2626",
        confidence: maxBreakouts >= 3 ? "high" : "medium"
      });
    }

    // 2. Analyze pre-luteal patterns (2-3 days before luteal)
    const preLutealEntries = entries.filter(entry => {
      const phase = getPhaseForDate(entry.date, lastPeriodDate, averageCycleLength);
      if (!phase) return false;

      const targetDate = parseISO(entry.date);
      const periodDate = parseISO(lastPeriodDate);
      const daysDiff = differenceInDays(targetDate, periodDate);
      const cycleDay = ((daysDiff % averageCycleLength) + averageCycleLength) % averageCycleLength + 1;

      // Check if 1-3 days before luteal phase (days 14-16 for typical 28-day cycle)
      const lutealStart = 17;
      return cycleDay >= lutealStart - 3 && cycleDay < lutealStart;
    });

    const preLutealBreakouts = preLutealEntries.filter(e => {
      const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
      return conditions.includes("breakout");
    }).length;

    if (preLutealBreakouts >= 2) {
      discovered.push({
        id: "pre-luteal-breakout",
        type: "pattern",
        title: "Breakouts increase 2-3 days before Rescue phase",
        description: `${preLutealBreakouts} breakouts detected in the days leading up to your luteal phase. Consider preventive treatments during ovulation.`,
        icon: "trending-up",
        color: "#f59e0b",
        confidence: preLutealBreakouts >= 3 ? "high" : "medium"
      });
    }

    // 3. Analyze clear skin patterns
    const clearEntriesByPhase: Record<CyclePhase, number> = {
      menstrual: 0,
      follicular: 0,
      ovulatory: 0,
      luteal: 0
    };

    Object.keys(phaseData).forEach(phase => {
      const phaseEntries = phaseData[phase as CyclePhase];
      const clearDays = phaseEntries.filter(e => {
        const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
        return conditions.includes("clear");
      }).length;
      clearEntriesByPhase[phase as CyclePhase] = clearDays;
    });

    const maxClear = Math.max(...Object.values(clearEntriesByPhase));
    const phaseWithClearestSkin = Object.keys(clearEntriesByPhase).find(
      p => clearEntriesByPhase[p as CyclePhase] === maxClear
    ) as CyclePhase;

    if (maxClear >= 3) {
      const phaseName = phaseWithClearestSkin === "menstrual" ? "Reboot" :
                        phaseWithClearestSkin === "follicular" ? "Reset" :
                        phaseWithClearestSkin === "ovulatory" ? "Radiance" : "Rescue";

      discovered.push({
        id: "clear-phase",
        type: "observation",
        title: `Clearest skin during ${phaseName} phase`,
        description: `You've had ${maxClear} days of clear skin during your ${phaseWithClearestSkin} phase. This is your skin's sweet spot!`,
        icon: "checkmark-circle",
        color: "#16a34a",
        confidence: maxClear >= 4 ? "high" : "medium"
      });
    }

    // 4. Analyze sensitivity patterns
    const sensitiveByPhase: Record<CyclePhase, number> = {
      menstrual: 0,
      follicular: 0,
      ovulatory: 0,
      luteal: 0
    };

    Object.keys(phaseData).forEach(phase => {
      const phaseEntries = phaseData[phase as CyclePhase];
      const sensitiveDays = phaseEntries.filter(e => {
        const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
        return conditions.includes("sensitive") || conditions.includes("irritated");
      }).length;
      sensitiveByPhase[phase as CyclePhase] = sensitiveDays;
    });

    const maxSensitive = Math.max(...Object.values(sensitiveByPhase));
    const phaseWithMostSensitivity = Object.keys(sensitiveByPhase).find(
      p => sensitiveByPhase[p as CyclePhase] === maxSensitive
    ) as CyclePhase;

    if (maxSensitive >= 2) {
      const phaseName = phaseWithMostSensitivity === "menstrual" ? "Reboot" :
                        phaseWithMostSensitivity === "follicular" ? "Reset" :
                        phaseWithMostSensitivity === "ovulatory" ? "Radiance" : "Rescue";

      discovered.push({
        id: "sensitive-phase",
        type: "correlation",
        title: `Increased sensitivity during ${phaseName} phase`,
        description: `Your skin shows more sensitivity during ${phaseWithMostSensitivity} phase. Consider gentler products during this time.`,
        icon: "warning",
        color: "#f59e0b",
        confidence: maxSensitive >= 3 ? "high" : "medium"
      });
    }

    // 5. Oiliness patterns
    const oilyByPhase: Record<CyclePhase, number> = {
      menstrual: 0,
      follicular: 0,
      ovulatory: 0,
      luteal: 0
    };

    Object.keys(phaseData).forEach(phase => {
      const phaseEntries = phaseData[phase as CyclePhase];
      const oilyDays = phaseEntries.filter(e => {
        const conditions = e.skinConditions || (e.skinCondition ? [e.skinCondition] : []);
        return conditions.includes("oily");
      }).length;
      oilyByPhase[phase as CyclePhase] = oilyDays;
    });

    const maxOily = Math.max(...Object.values(oilyByPhase));
    const phaseWithMostOil = Object.keys(oilyByPhase).find(
      p => oilyByPhase[p as CyclePhase] === maxOily
    ) as CyclePhase;

    if (maxOily >= 2) {
      const phaseName = phaseWithMostOil === "menstrual" ? "Reboot" :
                        phaseWithMostOil === "follicular" ? "Reset" :
                        phaseWithMostOil === "ovulatory" ? "Radiance" : "Rescue";

      discovered.push({
        id: "oily-phase",
        type: "observation",
        title: `More oil production during ${phaseName} phase`,
        description: `Your skin tends to be oilier during ${phaseWithMostOil} phase. This is typically due to progesterone levels.`,
        icon: "water",
        color: "#3b82f6",
        confidence: maxOily >= 3 ? "high" : "medium"
      });
    }

    return discovered.slice(0, 4); // Show top 4 insights
  }, [entries, lastPeriodDate, averageCycleLength]);

  const getConfidenceBadge = (confidence: string) => {
    if (confidence === "high") return { label: "High confidence", color: "#16a34a" };
    if (confidence === "medium") return { label: "Medium confidence", color: "#f59e0b" };
    return { label: "Low confidence", color: "#6b7280" };
  };

  if (insights.length === 0) {
    return (
      <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
        <View className="flex-row items-center mb-4">
          <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-3">
            <Ionicons name="analytics" size={20} color="#013220" />
          </View>
          <Text className="text-xl font-semibold text-black flex-1">
            Your Skin Insights
          </Text>
        </View>

        <View className="rounded-xl p-6 items-center" style={{ backgroundColor: '#FFFFF7' }}>
          <Ionicons name="time" size={40} color="#b8b5b0" />
          <Text className="text-base text-black/60 text-center mt-4 mb-2">
            Not enough data yet
          </Text>
          <Text className="text-sm text-black/40 text-center">
            Track your skin for at least 7 days to discover personalized patterns and correlations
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
          <Ionicons name="analytics" size={20} color="#013220" />
        </View>
        <View className="flex-1">
          <Text className="text-xl font-semibold text-black">
            Your Skin Insights
          </Text>
          <Text className="text-xs text-black/60">
            Based on {entries.length} tracked days
          </Text>
        </View>
      </View>

      {/* Insights List */}
      <View className="space-y-3">
        {insights.map((insight, index) => {
          const badge = getConfidenceBadge(insight.confidence);

          return (
            <View
              key={insight.id}
              className="rounded-xl p-4"
              style={{ backgroundColor: '#FFFFF7' }}
            >
              <View className="flex-row items-start mb-2">
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mr-3"
                  style={{ backgroundColor: `${insight.color}15` }}
                >
                  <Ionicons name={insight.icon} size={16} color={insight.color} />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-black mb-1">
                    {insight.title}
                  </Text>
                  <Text className="text-xs text-black/70 leading-5 mb-2">
                    {insight.description}
                  </Text>
                  <View className="flex-row items-center">
                    <View
                      className="rounded-full px-2 py-1"
                      style={{ backgroundColor: `${badge.color}15` }}
                    >
                      <Text className="text-xs font-medium" style={{ color: badge.color }}>
                        {badge.label}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* Info Footer */}
      <View className="mt-4 rounded-xl p-4" style={{ backgroundColor: 'rgba(1, 50, 32, 0.05)' }}>
        <Text className="text-xs text-black/60 text-center">
          These insights are personalized based on your tracking data. Keep tracking daily for more accurate patterns.
        </Text>
      </View>
    </View>
  );
}
