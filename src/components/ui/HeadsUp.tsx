import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase } from "../../types";
import { PHASE_NAMES } from "../../utils/cycleCalculations";

interface HeadsUpProps {
  currentPhase: CyclePhase;
  nextPhase: CyclePhase;
  daysUntilNextPhase: number;
  daysUntilPeriod: number;
}

const PHASE_TRANSITIONS = {
  menstrual: {
    next: "Reset phase starts — your skin will get stronger for actives",
    color: "#16a34a"
  },
  follicular: {
    next: "Radiance phase starts — you'll see your best skin soon",
    color: "#f59e0b"
  },
  ovulatory: {
    next: "Rescue phase starts — oil production increases, prep for breakouts",
    color: "#7c3aed"
  },
  luteal: {
    next: "Period arrives — skin gets sensitive, scale back on actives",
    color: "#dc2626"
  }
};

export function HeadsUp({ currentPhase, nextPhase, daysUntilNextPhase, daysUntilPeriod }: HeadsUpProps) {
  const nextPhaseName = PHASE_NAMES[nextPhase];
  const transition = PHASE_TRANSITIONS[currentPhase];

  // Show period warning if within 3 days
  const showPeriodWarning = daysUntilPeriod <= 3 && daysUntilPeriod > 0;

  return (
    <View className="rounded-2xl p-6 shadow-elevated mx-6 mb-6" style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-8 h-8 bg-[#f59e0b] rounded-full items-center justify-center mr-3">
          <Ionicons name="alert-circle" size={18} color="white" />
        </View>
        <Text className="text-xl font-bold text-[#013220]">
          Heads-Up
        </Text>
      </View>

      {/* Upcoming Changes */}
      <View className="space-y-3">
        {/* Period Warning */}
        {showPeriodWarning && (
          <View className="flex-row items-start mb-2">
            <View className="w-1.5 h-1.5 bg-[#dc2626] rounded-full mt-2 mr-3" />
            <Text className="flex-1 text-base text-black/80 leading-6">
              <Text className="font-semibold">Period in {daysUntilPeriod} days</Text> — stock up on gentle products
            </Text>
          </View>
        )}

        {/* Phase Transition */}
        <View className="flex-row items-start">
          <View className="w-1.5 h-1.5 rounded-full mt-2 mr-3" style={{ backgroundColor: transition.color }} />
          <Text className="flex-1 text-base text-black/80 leading-6">
            <Text className="font-semibold">In {daysUntilNextPhase} days:</Text> {transition.next}
          </Text>
        </View>
      </View>
    </View>
  );
}
