import React, { useMemo } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { TrackingEntry, CyclePhase } from "../../types";
import { calculateCycleInfo } from "../../utils/cycleCalculations";

interface SkinStoryProps {
  entries: TrackingEntry[];
  lastPeriodDate?: string;
  cycleLength?: number;
}

export function SkinStory({ entries, lastPeriodDate, cycleLength }: SkinStoryProps) {
  const navigation = useNavigation();

  const insight = useMemo(() => {
    if (!entries || entries.length < 5 || !lastPeriodDate || !cycleLength) {
      return "Track for 5+ days to see your patterns";
    }

    // Count skin conditions by phase
    const phaseConditions: Record<CyclePhase, Record<string, number>> = {
      menstrual: {},
      follicular: {},
      ovulatory: {},
      luteal: {}
    };

    entries.forEach(entry => {
      const cycleInfo = calculateCycleInfo(lastPeriodDate, cycleLength);
      const phase = cycleInfo.phase;
      const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : []);

      conditions.forEach(condition => {
        if (!phaseConditions[phase][condition]) {
          phaseConditions[phase][condition] = 0;
        }
        phaseConditions[phase][condition]++;
      });
    });

    // Find the most common issue
    let maxCount = 0;
    let mainIssue = "";
    let mainPhase: CyclePhase = "menstrual";

    (Object.keys(phaseConditions) as CyclePhase[]).forEach(phase => {
      Object.entries(phaseConditions[phase]).forEach(([condition, count]) => {
        if (condition !== "clear" && count > maxCount) {
          maxCount = count;
          mainIssue = condition;
          mainPhase = phase;
        }
      });
    });

    if (maxCount >= 2) {
      const phaseNames = {
        menstrual: "Reboot",
        follicular: "Reset",
        ovulatory: "Radiance",
        luteal: "Rescue"
      };

      const issueNames: Record<string, string> = {
        breakout: "breakouts",
        dry: "dryness",
        oily: "oiliness",
        sensitive: "sensitivity",
        irritated: "irritation"
      };

      return `Your ${issueNames[mainIssue] || mainIssue} peaks during ${phaseNames[mainPhase]} phase`;
    }

    return "No clear patterns yet — keep tracking";
  }, [entries, lastPeriodDate, cycleLength]);

  return (
    <View className="bg-[#F0FDF4] rounded-3xl p-6 shadow-card mx-6 mb-6">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center flex-1">
          <View className="w-8 h-8 bg-[#16a34a] rounded-full items-center justify-center mr-3">
            <Ionicons name="analytics" size={18} color="white" />
          </View>
          <Text className="text-xl font-bold text-[#013220]">
            Your Skin Story
          </Text>
        </View>
        <Pressable
          onPress={() => (navigation as any).navigate("Cycle")}
          className="ml-2"
        >
          <Ionicons name="chevron-forward" size={20} color="#013220" />
        </Pressable>
      </View>

      {/* Simple Insight Sentence */}
      <Text className="text-base text-black/80 leading-6">
        {insight}
      </Text>
    </View>
  );
}
