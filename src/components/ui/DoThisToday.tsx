import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase } from "../../types";

interface DoThisTodayProps {
  phase: CyclePhase;
  shouldUseRetinoid: boolean;
  shouldUseAHA: boolean;
  shouldUseBHA: boolean;
}

const PHASE_ACTIONS = {
  menstrual: [
    "Skip actives tonight — use gentle cleanser + moisturizer only",
    "Double up on hydration (add hyaluronic acid or ceramide serum)",
    "SPF 30+ even if staying indoors"
  ],
  follicular: [
    "Use your strongest actives tonight (retinoid or AHA)",
    "Exfoliate 2x this week — skin can handle it now",
    "Great time to try a new product if you've been waiting"
  ],
  ovulatory: [
    "Layer vitamin C under SPF this morning",
    "Keep using actives but watch for any sensitivity",
    "Focus on protection: antioxidants + SPF 50"
  ],
  luteal: [
    "Use BHA tonight to prevent breakouts before they start",
    "Lightweight moisturizer (skip heavy creams to avoid clogged pores)",
    "Spot-treat any early bumps with benzoyl peroxide"
  ]
};

export function DoThisToday({ phase, shouldUseRetinoid, shouldUseAHA, shouldUseBHA }: DoThisTodayProps) {
  const actions = PHASE_ACTIONS[phase];

  // Take max 3 actions
  const topActions = actions.slice(0, 3);

  return (
    <View className="rounded-2xl p-6 shadow-elevated mx-6 mb-6" style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-8 h-8 bg-[#013220] rounded-full items-center justify-center mr-3">
          <Ionicons name="checkmark-circle" size={18} color="white" />
        </View>
        <Text className="text-xl font-bold text-[#013220]">
          Do This Today
        </Text>
      </View>

      {/* Action Bullets */}
      <View className="space-y-3">
        {topActions.map((action, index) => (
          <View key={index} className="flex-row items-start">
            <View className="w-1.5 h-1.5 bg-[#013220] rounded-full mt-2 mr-3" />
            <Text className="flex-1 text-base text-black/80 leading-6">
              {action}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
