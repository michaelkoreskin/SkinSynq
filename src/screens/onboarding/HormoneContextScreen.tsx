import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { HormoneContext } from "../../types";
import { useUserStore } from "../../state/userStore";

const hormoneOptions: { id: HormoneContext; label: string; description: string; icon: string }[] = [
  { id: "none", label: "None", description: "No hormonal birth control or treatments", icon: "remove-circle-outline" },
  { id: "pill_patch_ring", label: "Pill/Patch/Ring", description: "Combined or progestin-only options", icon: "medical" },
  { id: "hormonal_iud", label: "Hormonal IUD", description: "Mirena, Skyla, Liletta, or Kyleena", icon: "shield" },
  { id: "implant_shot", label: "Implant/Shot", description: "Nexplanon or Depo-Provera", icon: "fitness" },
  { id: "postpartum_lactating", label: "Postpartum/Lactating", description: "Currently breastfeeding or recently gave birth", icon: "heart" },
];

export default function HormoneContextScreen() {
  const navigation = useNavigation();
  const [selectedContext, setSelectedContext] = useState<HormoneContext>("none");
  const [steadyHormoneMode, setSteadyHormoneMode] = useState(false);
  const { setHormoneContext, updateProfile } = useUserStore();

  const handleContinue = () => {
    setHormoneContext(selectedContext);
    updateProfile({ steadyHormoneMode });
    navigation.navigate("SensitivitySafety" as never);
  };

  const showSteadyHormoneToggle = selectedContext !== "none";

  const getProgressDots = () => {
    return Array.from({ length: 7 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 3 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            Hormone context
          </Text>
          <Text className="text-base text-stone-600 mb-8">
            This helps us adjust recommendations for your hormonal situation
          </Text>

          {/* Hormone Options */}
          <View className="space-y-3 mb-6">
            {hormoneOptions.map((option) => {
              const isSelected = selectedContext === option.id;
              
              return (
                <Pressable
                  key={option.id}
                  onPress={() => setSelectedContext(option.id)}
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
                      <Ionicons 
                        name={option.icon as any} 
                        size={18} 
                        color={isSelected ? "white" : "#78716c"} 
                      />
                    </View>
                    <View className="flex-1">
                      <Text
                        className={`text-base font-medium ${
                          isSelected ? "text-terracotta-600" : "text-stone-800"
                        }`}
                      >
                        {option.label}
                      </Text>
                      <Text
                        className={`text-sm mt-1 ${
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

          {/* Steady-Hormone Mode Toggle */}
          {showSteadyHormoneToggle && (
            <View className="mb-8">
              <View className="bg-sand-50 rounded-2xl p-4">
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-1">
                    <Text className="text-stone-800 font-medium">Steady-Hormone Mode</Text>
                    <Text className="text-stone-600 text-sm">
                      Softens phase aggressiveness for more stable hormones
                    </Text>
                  </View>
                  <Switch
                    value={steadyHormoneMode}
                    onValueChange={setSteadyHormoneMode}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={steadyHormoneMode ? "#e07a5f" : "#a8a29e"}
                  />
                </View>
                <Text className="text-sand-700 text-sm leading-5">
                  Recommended if you have steady hormone levels from birth control or other treatments. 
                  This will provide gentler routine variations throughout your cycle.
                </Text>
              </View>
            </View>
          )}

          {/* Info Box */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-2">
              Why do we ask this?
            </Text>
            <Text className="text-sand-700 text-sm leading-6">
              Hormonal birth control and other treatments can affect how your skin changes 
              throughout your cycle. We'll adjust our recommendations accordingly.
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