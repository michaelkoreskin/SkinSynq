import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { SkinType } from "../../types";
import { useUserStore } from "../../state/userStore";

const skinTypes: { id: SkinType; label: string; description: string }[] = [
  { id: "dry", label: "Dry", description: "Feels tight, flaky, or rough. Rarely gets oily." },
  { id: "normal", label: "Normal", description: "Balanced, not too oily or dry. Few imperfections." },
  { id: "combination", label: "Combination", description: "Oily T-zone, normal to dry cheeks." },
  { id: "oily", label: "Oily", description: "Shiny, enlarged pores, prone to breakouts." },
  { id: "sensitive", label: "Sensitive", description: "Easily irritated, reactive to products." },
];

export default function SkinTypeScreen() {
  const navigation = useNavigation();
  const [selectedType, setSelectedType] = useState<SkinType | null>(null);
  const setSkinType = useUserStore((state) => state.setSkinType);

  const handleContinue = () => {
    if (selectedType) {
      setSkinType(selectedType);
      navigation.navigate("CycleBasics" as never);
    }
  };

  const getProgressDots = () => {
    return Array.from({ length: 7 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 1 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            What's your skin type?
          </Text>
          <Text className="text-base text-stone-600 mb-8">
            This helps us recommend the right products for you
          </Text>

          {/* Skin Types */}
          <View className="space-y-3 mb-8">
            {skinTypes.map((type) => {
              const isSelected = selectedType === type.id;
              
              return (
                <Pressable
                  key={type.id}
                  onPress={() => setSelectedType(type.id)}
                  className={`p-5 rounded-2xl border ${
                    isSelected
                      ? "border-terracotta-400 bg-terracotta-50"
                      : "border-stone-300 bg-white"
                  }`}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text
                        className={`text-lg font-medium ${
                          isSelected ? "text-terracotta-600" : "text-stone-800"
                        }`}
                      >
                        {type.label}
                      </Text>
                      <Text
                        className={`text-sm mt-1 ${
                          isSelected ? "text-terracotta-500" : "text-stone-600"
                        }`}
                      >
                        {type.description}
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

          {/* Help Text */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-2">
              Not sure? Here's a quick test:
            </Text>
            <Text className="text-sand-700 text-sm leading-6">
              Wash your face and wait 30 minutes. If it feels tight, you're likely dry. 
              If your T-zone is shiny but cheeks are normal, you're combination. 
              If your whole face is shiny, you're oily.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={!selectedType}
            className={`rounded-xl px-8 py-4 w-full items-center ${
              selectedType
                ? "bg-terracotta-400 active:bg-terracotta-500"
                : "bg-stone-300"
            }`}
          >
            <Text
              className={`font-medium text-lg ${
                selectedType ? "text-white" : "text-stone-500"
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