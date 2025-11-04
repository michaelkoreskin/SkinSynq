import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { CyclePhase } from "../../types";
import { PHASE_NAMES } from "../../utils/cycleCalculations";

interface WhyThisPhaseLinkProps {
  phase: CyclePhase;
}

export function WhyThisPhaseLink({ phase }: WhyThisPhaseLinkProps) {
  const navigation = useNavigation();
  const phaseName = PHASE_NAMES[phase];

  return (
    <Pressable
      onPress={() => (navigation as any).navigate("Cycle")}
      className="bg-white/50 rounded-3xl p-6 mx-6 mb-6 border border-[#013220]/10 active:opacity-80"
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-8 h-8 bg-[#013220]/10 rounded-full items-center justify-center mr-3">
            <Ionicons name="school-outline" size={18} color="#013220" />
          </View>
          <Text className="text-base font-medium text-[#013220]">
            Why does {phaseName} phase matter?
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#013220" />
      </View>
    </Pressable>
  );
}
