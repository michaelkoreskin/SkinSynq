import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { SkinGoal } from "../../types";
import { useUserStore } from "../../state/userStore";
import { OnboardingLayout } from "../../components/ui";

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



  return (
    <OnboardingLayout currentStep={1} totalSteps={7}>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="py-8">
          <Text className="onboarding-headline">
            What are your skin goals?
          </Text>
          <Text className="onboarding-body mb-2">
            Pick up to 2 goals to personalize your routine
          </Text>
          <Text className="onboarding-body-small mb-8">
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
                      ? "border-white/40 bg-white/95 shadow-lg"
                      : isDisabled
                      ? "border-white/20 bg-white/30"
                      : "border-white/30 bg-white/80"
                  }`}
                >
                  <View className="flex-row items-center">
                    <View
                      className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${
                        isSelected
                          ? "bg-aura-500"
                          : isDisabled
                          ? "bg-white/40"
                          : "bg-white/60"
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
                            ? "text-aura-600"
                            : isDisabled
                            ? "text-black"
                            : "text-black"
                        }`}
                      >
                        {goal.label}
                      </Text>
                      <Text
                        className={`text-sm mt-1 ${
                          isSelected
                            ? "text-aura-500"
                            : isDisabled
                            ? "text-black"
                            : "text-black"
                        }`}
                      >
                        {goal.description}
                      </Text>
                    </View>
                    <View
                      className={`w-6 h-6 rounded-full border-2 ${
                        isSelected
                          ? "border-aura-400 bg-aura-400"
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

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={selectedGoals.length === 0}
            className={`onboarding-cta w-full ${
              selectedGoals.length === 0 ? "opacity-50" : ""
            }`}
          >
            <Text className="text-white font-bold text-lg">
              Continue
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </OnboardingLayout>
  );
}