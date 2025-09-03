import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { FitzpatrickType } from "../../types";
import { useUserStore } from "../../state/userStore";

const fitzpatrickTypes: { id: FitzpatrickType; label: string; description: string; sunResponse: string }[] = [
  { 
    id: "I", 
    label: "Type I", 
    description: "Very fair, pale white", 
    sunResponse: "Always burns, never tans" 
  },
  { 
    id: "II", 
    label: "Type II", 
    description: "Fair, white", 
    sunResponse: "Usually burns, tans minimally" 
  },
  { 
    id: "III", 
    label: "Type III", 
    description: "Medium, white to olive", 
    sunResponse: "Sometimes burns, tans gradually" 
  },
  { 
    id: "IV", 
    label: "Type IV", 
    description: "Olive, moderate brown", 
    sunResponse: "Burns minimally, tans easily" 
  },
  { 
    id: "V", 
    label: "Type V", 
    description: "Brown, dark brown", 
    sunResponse: "Rarely burns, tans darkly" 
  },
  { 
    id: "VI", 
    label: "Type VI", 
    description: "Very dark brown to black", 
    sunResponse: "Never burns, always tans darkly" 
  },
];

export default function FitzpatrickTypeScreen() {
  const navigation = useNavigation();
  const [selectedType, setSelectedType] = useState<FitzpatrickType | null>(null);
  const { updateProfile } = useUserStore();

  const handleContinue = () => {
    if (selectedType) {
      updateProfile({ fitzpatrickType: selectedType });
    }
    navigation.navigate("NotificationSetup" as never);
  };

  const handleSkip = () => {
    navigation.navigate("NotificationSetup" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 9 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 7 ? "bg-terracotta-400" : "bg-stone-300"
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
                Skin tone
              </Text>
              <Text className="text-base text-stone-600">
                Help us recommend sun protection (optional)
              </Text>
            </View>
            <Pressable
              onPress={handleSkip}
              className="px-4 py-2 rounded-xl bg-stone-200"
            >
              <Text className="text-stone-600 font-medium">Skip</Text>
            </Pressable>
          </View>

          {/* Fitzpatrick Types */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              What's your skin's response to sun exposure?
            </Text>
            
            <View className="space-y-3">
              {fitzpatrickTypes.map((type) => {
                const isSelected = selectedType === type.id;
                
                return (
                  <Pressable
                    key={type.id}
                    onPress={() => setSelectedType(type.id)}
                    className={`p-4 rounded-2xl border ${
                      isSelected
                        ? "border-terracotta-400 bg-terracotta-50"
                        : "border-stone-300 bg-white"
                    }`}
                  >
                    <View className="flex-row items-center">
                      <View
                        className={`w-12 h-12 rounded-xl items-center justify-center mr-4 ${
                          isSelected ? "bg-terracotta-400" : "bg-sand-200"
                        }`}
                      >
                        <Text
                          className={`font-bold text-lg ${
                            isSelected ? "text-white" : "text-stone-700"
                          }`}
                        >
                          {type.id}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text
                          className={`text-base font-medium ${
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
                        <Text
                          className={`text-xs mt-1 ${
                            isSelected ? "text-terracotta-400" : "text-stone-500"
                          }`}
                        >
                          {type.sunResponse}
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
              Fitzpatrick Scale
            </Text>
            <Text className="text-sand-700 text-sm leading-6 mb-3">
              This dermatological classification helps us recommend appropriate sun protection 
              and understand how your skin might react to certain treatments.
            </Text>
            <View className="flex-row items-center">
              <Ionicons name="sunny" size={16} color="#78716c" />
              <Text className="text-sand-700 text-sm ml-2">
                Based on your natural skin color and sun sensitivity
              </Text>
            </View>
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