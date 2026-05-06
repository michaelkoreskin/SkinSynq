import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { BudgetLane } from "../../types";
import { useUserStore } from "../../state/userStore";

const budgetOptions: { id: BudgetLane; label: string; description: string; priceRange: string }[] = [
  { id: "drugstore", label: "Drugstore", description: "Accessible, effective basics", priceRange: "$5-25" },
  { id: "mid", label: "Mid-range", description: "Quality formulations, good value", priceRange: "$25-75" },
  { id: "luxe", label: "Luxury", description: "Premium ingredients, elegant packaging", priceRange: "$75+" },
];

export default function PreferencesScreen() {
  const navigation = useNavigation();
  const [selectedBudget, setSelectedBudget] = useState<BudgetLane | null>(null);
  const [veganOnly, setVeganOnly] = useState(false);
  const [nonComedogenicOnly, setNonComedogenicOnly] = useState(false);
  const { updateProfile } = useUserStore();

  const handleContinue = () => {
    updateProfile({ 
      budgetLane: selectedBudget || undefined,
      veganOnly,
      nonComedogenicOnly
    });
    navigation.navigate("PrivacyConsent" as never);
  };

  const handleSkip = () => {
    navigation.navigate("PrivacyConsent" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 13 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 10 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text className="text-3xl font-light text-black mb-2">
                Preferences
              </Text>
              <Text className="text-base text-black">
                Customize your recommendations (optional)
              </Text>
            </View>
            <Pressable
              onPress={handleSkip}
              className="px-4 py-2 rounded-xl bg-stone-200"
            >
              <Text className="text-black font-medium">Skip</Text>
            </Pressable>
          </View>

          {/* Budget Lane */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Budget preference
            </Text>
            <Text className="text-sm text-black mb-4">
              We'll prioritize recommendations in your preferred price range
            </Text>
            
            <View className="space-y-3">
              {budgetOptions.map((option) => {
                const isSelected = selectedBudget === option.id;
                
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => setSelectedBudget(option.id)}
                    className={`p-4 rounded-2xl border ${
                      isSelected
                        ? "border-terracotta-400 bg-terracotta-50"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    <View className="flex-row items-center">
                      <View
                        className={`w-10 h-10 rounded-xl items-center justify-center mr-4 ${
                          isSelected ? "bg-terracotta-400" : "bg-sand-200"
                        }`}
                      >
                        <Text
                          className={`font-bold text-sm ${
                            isSelected ? "text-black" : "text-black"
                          }`}
                        >
                          {option.priceRange}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text
                          className={`text-base font-medium ${
                            isSelected ? "text-black" : "text-black"
                          }`}
                        >
                          {option.label}
                        </Text>
                        <Text
                          className={`text-sm mt-1 ${
                            isSelected ? "text-black" : "text-black"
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

          {/* Product Preferences */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-4">
              Product requirements
            </Text>
            
            <View className="space-y-4">
              <View className="bg-sand-50 rounded-2xl p-4">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-black font-medium">Vegan products only</Text>
                    <Text className="text-black text-sm">
                      No animal-derived ingredients
                    </Text>
                  </View>
                  <Switch
                    value={veganOnly}
                    onValueChange={setVeganOnly}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={veganOnly ? "#e07a5f" : "#a8a29e"}
                  />
                </View>
              </View>

              <View className="bg-sand-50 rounded-2xl p-4">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-black font-medium">Non-comedogenic only</Text>
                    <Text className="text-black text-sm">
                      Won't clog pores or cause breakouts
                    </Text>
                  </View>
                  <Switch
                    value={nonComedogenicOnly}
                    onValueChange={setNonComedogenicOnly}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={nonComedogenicOnly ? "#e07a5f" : "#a8a29e"}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Info Box */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-black font-medium mb-2">
              Flexible recommendations
            </Text>
            <Text className="text-black text-sm leading-6">
              These preferences help us filter recommendations, but we'll always 
              prioritize effectiveness and safety for your specific skin needs.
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
            <Text className="text-black font-medium text-lg">
              Continue
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}