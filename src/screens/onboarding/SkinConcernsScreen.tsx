import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { SkinConcern } from "../../types";
import { useUserStore } from "../../state/userStore";

const skinConcerns: { id: SkinConcern; label: string; description: string }[] = [
  { id: "acne", label: "Acne", description: "Breakouts, blackheads, whiteheads" },
  { id: "dryness", label: "Dryness", description: "Tight, flaky, or rough skin" },
  { id: "sensitivity", label: "Sensitivity", description: "Easily irritated or reactive skin" },
  { id: "aging", label: "Aging", description: "Fine lines, wrinkles, loss of firmness" },
  { id: "hyperpigmentation", label: "Dark Spots", description: "Uneven skin tone, melasma" },
  { id: "oiliness", label: "Oiliness", description: "Excess sebum, shiny T-zone" },
  { id: "rosacea", label: "Rosacea", description: "Persistent redness, visible blood vessels" },
];

export default function SkinConcernsScreen() {
  const navigation = useNavigation();
  const [selectedConcerns, setSelectedConcerns] = useState<SkinConcern[]>([]);
  const setSkinConcerns = useUserStore((state) => state.setSkinConcerns);

  const toggleConcern = (concern: SkinConcern) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern)
        ? prev.filter((c) => c !== concern)
        : [...prev, concern]
    );
  };

  const handleContinue = () => {
    setSkinConcerns(selectedConcerns);
    navigation.navigate("PeriodSetup" as never);
  };

  return (
    <SafeAreaView className="flex-1 bg-pearl-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-bold text-pearl-800 mb-2">
            What are your skin concerns?
          </Text>
          <Text className="text-base text-pearl-600 mb-8">
            Select all that apply. This helps us personalize your routines.
          </Text>

          {/* Skin Concerns Grid */}
          <View className="space-y-3 mb-8">
            {skinConcerns.map((concern) => {
              const isSelected = selectedConcerns.includes(concern.id);
              return (
                <Pressable
                  key={concern.id}
                  onPress={() => toggleConcern(concern.id)}
                  className={`p-4 rounded-2xl border-2 ${
                    isSelected
                      ? "border-blush-400 bg-blush-50"
                      : "border-pearl-300 bg-white"
                  }`}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text
                        className={`text-lg font-semibold ${
                          isSelected ? "text-blush-600" : "text-pearl-800"
                        }`}
                      >
                        {concern.label}
                      </Text>
                      <Text className="text-pearl-600 text-sm mt-1">
                        {concern.description}
                      </Text>
                    </View>
                    <View
                      className={`w-6 h-6 rounded-full border-2 ${
                        isSelected
                          ? "border-blush-400 bg-blush-400"
                          : "border-pearl-400"
                      } items-center justify-center`}
                    >
                      {isSelected && (
                        <Text className="text-white text-xs font-bold">✓</Text>
                      )}
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            <View className="w-2 h-2 bg-blush-400 rounded-full mx-1" />
            <View className="w-2 h-2 bg-pearl-300 rounded-full mx-1" />
            <View className="w-2 h-2 bg-pearl-300 rounded-full mx-1" />
            <View className="w-2 h-2 bg-pearl-300 rounded-full mx-1" />
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={selectedConcerns.length === 0}
            className={`rounded-full px-8 py-4 w-full items-center ${
              selectedConcerns.length > 0
                ? "bg-blush-400 active:bg-blush-500"
                : "bg-pearl-300"
            }`}
          >
            <Text
              className={`font-semibold text-lg ${
                selectedConcerns.length > 0 ? "text-white" : "text-pearl-500"
              }`}
            >
              Continue
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}