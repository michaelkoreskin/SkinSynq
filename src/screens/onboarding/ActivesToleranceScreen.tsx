import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { RetinoidTolerance, AcidFrequency } from "../../types";
import { useUserStore } from "../../state/userStore";

const retinoidOptions: { id: RetinoidTolerance; label: string; description: string }[] = [
  { id: "new", label: "New to retinoids", description: "Never used or just starting" },
  { id: "tolerant", label: "Tolerant", description: "Use regularly without irritation" },
  { id: "irritated", label: "Gets irritated", description: "Causes redness, peeling, or sensitivity" },
];

const acidOptions: { id: AcidFrequency; label: string; description: string }[] = [
  { id: "new", label: "New to acids", description: "Never used AHA/BHA or just starting" },
  { id: "1_2_weekly", label: "1-2× per week", description: "Light, occasional use" },
  { id: "3_4_weekly", label: "3-4× per week", description: "Regular, frequent use" },
];

export default function ActivesToleranceScreen() {
  const navigation = useNavigation();
  const [retinoidTolerance, setRetinoidTolerance] = useState<RetinoidTolerance | null>(null);
  const [acidFrequency, setAcidFrequency] = useState<AcidFrequency | null>(null);
  const { updateProfile } = useUserStore();

  const handleContinue = () => {
    updateProfile({ 
      retinoidTolerance: retinoidTolerance || undefined,
      acidFrequency: acidFrequency || undefined
    });
    navigation.navigate("ShelfIntake" as never);
  };

  const handleSkip = () => {
    navigation.navigate("ShelfIntake" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 11 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 8 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text className="text-3xl font-light text-stone-800 mb-2">
                Actives tolerance
              </Text>
              <Text className="text-base text-stone-600">
                Help us recommend the right strength (optional)
              </Text>
            </View>
            <Pressable
              onPress={handleSkip}
              className="px-4 py-2 rounded-xl bg-stone-200"
            >
              <Text className="text-stone-600 font-medium">Skip</Text>
            </Pressable>
          </View>

          {/* Retinoid Tolerance */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Retinoid tolerance
            </Text>
            <Text className="text-sm text-stone-600 mb-4">
              Retinol, tretinoin, adapalene, and similar ingredients
            </Text>
            
            <View className="space-y-2">
              {retinoidOptions.map((option) => {
                const isSelected = retinoidTolerance === option.id;
                
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => setRetinoidTolerance(option.id)}
                    className={`p-3 rounded-xl border ${
                      isSelected
                        ? "border-terracotta-400 bg-terracotta-50"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-1">
                        <Text
                          className={`text-base font-medium ${
                            isSelected ? "text-terracotta-600" : "text-stone-800"
                          }`}
                        >
                          {option.label}
                        </Text>
                        <Text
                          className={`text-sm ${
                            isSelected ? "text-terracotta-500" : "text-stone-600"
                          }`}
                        >
                          {option.description}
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
                          <View className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Acid Frequency */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Acid usage frequency
            </Text>
            <Text className="text-sm text-stone-600 mb-4">
              AHA (glycolic, lactic) and BHA (salicylic acid)
            </Text>
            
            <View className="space-y-2">
              {acidOptions.map((option) => {
                const isSelected = acidFrequency === option.id;
                
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => setAcidFrequency(option.id)}
                    className={`p-3 rounded-xl border ${
                      isSelected
                        ? "border-terracotta-400 bg-terracotta-50"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-1">
                        <Text
                          className={`text-base font-medium ${
                            isSelected ? "text-terracotta-600" : "text-stone-800"
                          }`}
                        >
                          {option.label}
                        </Text>
                        <Text
                          className={`text-sm ${
                            isSelected ? "text-terracotta-500" : "text-stone-600"
                          }`}
                        >
                          {option.description}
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
                          <View className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Info Box */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-2">
              Why tolerance matters
            </Text>
            <Text className="text-sand-700 text-sm leading-6">
              Understanding your current tolerance helps us recommend appropriate 
              concentrations and frequencies to avoid irritation while maximizing benefits.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            className="bg-terracotta-400 rounded-xl px-8 py-4 w-full items-center active:bg-terracotta-500"
          >
            <Text className="text-white font-medium text-lg">
              Continue
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}