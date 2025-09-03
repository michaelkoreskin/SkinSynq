import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { SkinGoal } from "../../types";
import { useUserStore } from "../../state/userStore";

const skinGoals: { id: SkinGoal; label: string; description: string; icon: string }[] = [
  { id: "clear_breakouts", label: "Clear breakouts", description: "Reduce acne and prevent future breakouts", icon: "medical" },
  { id: "calm_redness", label: "Calm redness", description: "Soothe irritation and reduce inflammation", icon: "heart" },
  { id: "more_glow", label: "More glow", description: "Enhance radiance and skin luminosity", icon: "sunny" },
  { id: "even_tone", label: "Even tone", description: "Reduce dark spots and hyperpigmentation", icon: "contrast" },
  { id: "hydrate_barrier", label: "Hydrate barrier", description: "Strengthen and moisturize skin barrier", icon: "water" },
  { id: "oil_control", label: "Oil control", description: "Manage excess sebum and shine", icon: "leaf" },
];

export default function GoalsScreen() {
  const navigation = useNavigation();
  const [selectedGoals, setSelectedGoals] = useState<SkinGoal[]>([]);
  const setSkinGoals = useUserStore((state) => state.setSkinGoals);

  const toggleGoal = (goal: SkinGoal) => {
    setSelectedGoals((prev) => {
      if (prev.includes(goal)) {
        return prev.filter((g) => g !== goal);
      } else if (prev.length < 2) {
        return [...prev, goal];
      } else {
        // Replace the first selected goal if already at limit
        return [prev[1], goal];
      }
    });
  };

  const handleContinue = () => {
    setSkinGoals(selectedGoals);
    navigation.navigate("SkinType" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 7 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i === 0 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            What are your skin goals?
          </Text>
          <Text className="text-base text-stone-600 mb-2">
            Pick up to 2 goals to personalize your routine
          </Text>
          <Text className="text-sm text-stone-500 mb-8">
            {selectedGoals.length}/2 selected
          </Text>

          {/* Goals Grid */}
          <View className="space-y-3 mb-8">
            {skinGoals.map((goal) => {
              const isSelected = selectedGoals.includes(goal.id);
              const isDisabled = !isSelected && selectedGoals.length >= 2;
              
              return (
                <Pressable
                  key={goal.id}
                  onPress={() => !isDisabled && toggleGoal(goal.id)}
                  disabled={isDisabled}
                  className={`p-5 rounded-2xl border ${
                    isSelected
                      ? "border-terracotta-400 bg-terracotta-50"
                      : isDisabled
                      ? "border-stone-200 bg-stone-100"
                      : "border-stone-300 bg-white"
                  }`}
                >
                  <View className="flex-row items-center">
                    <View
                      className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${
                        isSelected
                          ? "bg-terracotta-400"
                          : isDisabled
                          ? "bg-stone-300"
                          : "bg-sand-200"
                      }`}
                    >
                      <Ionicons 
                        name={goal.icon as any} 
                        size={20} 
                        color={isSelected ? "white" : isDisabled ? "#a8a29e" : "#78716c"} 
                      />
                    </View>
                    <View className="flex-1">
                      <Text
                        className={`text-lg font-medium ${
                          isSelected
                            ? "text-terracotta-600"
                            : isDisabled
                            ? "text-stone-400"
                            : "text-stone-800"
                        }`}
                      >
                        {goal.label}
                      </Text>
                      <Text
                        className={`text-sm mt-1 ${
                          isSelected
                            ? "text-terracotta-500"
                            : isDisabled
                            ? "text-stone-400"
                            : "text-stone-600"
                        }`}
                      >
                        {goal.description}
                      </Text>
                    </View>
                    <View
                      className={`w-6 h-6 rounded-full border-2 ${
                        isSelected
                          ? "border-terracotta-400 bg-terracotta-400"
                          : "border-stone-400"
                      } items-center justify-center`}
                    >
                      {isSelected && (
                        <Ionicons name="checkmark" size={12} color="white" />
                      )}
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={selectedGoals.length === 0}
            className={`rounded-xl px-8 py-4 w-full items-center ${
              selectedGoals.length > 0
                ? "bg-terracotta-400 active:bg-terracotta-500"
                : "bg-stone-300"
            }`}
          >
            <Text
              className={`font-medium text-lg ${
                selectedGoals.length > 0 ? "text-white" : "text-stone-500"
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