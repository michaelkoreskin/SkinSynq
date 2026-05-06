import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { CyclePhase } from "../../types";
import { PHASE_NAMES } from "../../utils/cycleCalculations";
import { LuxuryButton } from "./LuxuryButton";

interface CuratedEditButtonProps {
  phase: CyclePhase;
  className?: string;
}

export function CuratedEditButton({ phase, className = "" }: CuratedEditButtonProps) {
  const navigation = useNavigation();

  const handleShopCuratedEdit = () => {
    // Navigate to shop with phase filter
    (navigation as any).navigate("Shop", { 
      curatedPhase: phase,
      title: `Curated for ${PHASE_NAMES[phase]} Phase`
    });
  };

  return (
    <View className={`mt-4 ${className}`}>
      <View className="bg-sage-50 rounded-xl p-4 border border-sage-100">
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center">
            <View className="w-8 h-8 bg-sage-200 rounded-full items-center justify-center mr-3">
              <Ionicons name="sparkles" size={16} color="#5f7a68" />
            </View>
            <Text 
              className="text-base font-semibold text-black"
              style={{ fontFamily: 'Georgia' }}
            >
              Curated for You
            </Text>
          </View>
        </View>
        
        <Text className="text-sm text-black/70 mb-4 leading-5">
          Discover products perfectly matched to your {PHASE_NAMES[phase]} phase needs
        </Text>
        
        <LuxuryButton
          title="Shop Curated Edit"
          onPress={handleShopCuratedEdit}
          variant="accent"
        />
      </View>
    </View>
  );
}