import React from "react";
import { View, Text, Pressable, Dimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { CycleDial } from "./CycleDial";
import { PHASE_NAMES } from "../../utils/cycleCalculations";
import { CyclePhase } from "../../types";

interface TodaysFocusProps {
  phase: CyclePhase;
  cycleDay: number;
  cycleLength: number;
  lastPeriodDate: string;
}

const PHASE_GUIDANCE = {
  menstrual: "Be gentle with your skin today — hydration over actives.",
  follicular: "Your skin is strong — perfect time for treatments.",
  ovulatory: "Protect your glow with SPF and antioxidants.",
  luteal: "Control oil before breakouts start — use BHA tonight."
};

export function TodaysFocus({ phase, cycleDay, cycleLength, lastPeriodDate }: TodaysFocusProps) {
  const navigation = useNavigation();
  const width = Dimensions.get("window").width;
  const dialSize = Math.round(width * 0.65); // Match cycle screen size
  const phaseName = PHASE_NAMES[phase];
  const guidance = PHASE_GUIDANCE[phase];

  return (
    <View className="bg-white rounded-3xl p-6 shadow-card mx-6 mb-6">
      {/* Phase Label */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-black/60 uppercase tracking-wide">
          Today
        </Text>
        <Text className="text-2xl font-bold text-[#013220] mt-1">
          {phaseName} · Day {cycleDay}/{cycleLength}
        </Text>
      </View>

      {/* Cycle Dial - Matching cycle screen */}
      <View className="items-center justify-center my-6" style={{ minHeight: Math.round(width * 0.75) }}>
        <CycleDial
          phase={phase}
          day={cycleDay}
          size={dialSize}
          showDescription={true}
          cycleLength={cycleLength}
          lastPeriodDate={lastPeriodDate}
        />
      </View>

      {/* CTA Button */}
      <Pressable
        onPress={() => (navigation as any).navigate("Routine")}
        className="bg-[#013220] rounded-2xl py-4 px-6 shadow-soft active:opacity-80"
      >
        <Text className="text-white text-center font-semibold text-base">
          Start Routine
        </Text>
      </Pressable>
    </View>
  );
}
