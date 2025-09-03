import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { BreakoutLocation, BreakoutSeverity } from "../../types";
import { useUserStore } from "../../state/userStore";

const breakoutLocations: { id: BreakoutLocation; label: string; description: string; icon: string }[] = [
  { id: "jawline_chin", label: "Jawline & Chin", description: "Hormonal breakouts along jawline and chin area", icon: "ellipse" },
  { id: "t_zone", label: "T-Zone", description: "Forehead, nose, and chin area", icon: "triangle" },
  { id: "cheeks", label: "Cheeks", description: "Side areas of the face", icon: "heart" },
  { id: "rarely", label: "Rarely break out", description: "Occasional or no breakouts", icon: "checkmark-circle" },
];

const severityLevels: { id: BreakoutSeverity; label: string; description: string }[] = [
  { id: "mild", label: "Mild", description: "Few small bumps, minimal inflammation" },
  { id: "moderate", label: "Moderate", description: "Several pimples, some inflammation" },
  { id: "severe", label: "Severe", description: "Many inflamed lesions, cysts, or nodules" },
];

export default function BreakoutPatternScreen() {
  const navigation = useNavigation();
  const [selectedLocation, setSelectedLocation] = useState<BreakoutLocation | null>(null);
  const [selectedSeverity, setSelectedSeverity] = useState<BreakoutSeverity | null>(null);
  const { updateProfile } = useUserStore();

  const handleContinue = () => {
    if (selectedLocation) {
      updateProfile({ 
        breakoutLocation: selectedLocation,
        breakoutSeverity: selectedLocation === "rarely" ? undefined : selectedSeverity || undefined
      });
    }
    navigation.navigate("FitzpatrickType" as never);
  };

  const handleSkip = () => {
    navigation.navigate("FitzpatrickType" as never);
  };

  const showSeveritySelection = selectedLocation && selectedLocation !== "rarely";

  const getProgressDots = () => {
    return Array.from({ length: 13 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 6 ? "bg-terracotta-400" : "bg-stone-300"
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
                Breakout patterns
              </Text>
              <Text className="text-base text-stone-600">
                Help us understand your skin better (optional)
              </Text>
            </View>
            <Pressable
              onPress={handleSkip}
              className="px-4 py-2 rounded-xl bg-stone-200"
            >
              <Text className="text-stone-600 font-medium">Skip</Text>
            </Pressable>
          </View>

          {/* Breakout Location */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Where do you typically break out?
            </Text>
            
            <View className="space-y-3">
              {breakoutLocations.map((location) => {
                const isSelected = selectedLocation === location.id;
                
                return (
                  <Pressable
                    key={location.id}
                    onPress={() => setSelectedLocation(location.id)}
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
                          name={location.icon as any} 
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
                          {location.label}
                        </Text>
                        <Text
                          className={`text-sm mt-1 ${
                            isSelected ? "text-terracotta-500" : "text-stone-600"
                          }`}
                        >
                          {location.description}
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

          {/* Severity Selection */}
          {showSeveritySelection && (
            <View className="mb-6">
              <Text className="text-lg font-medium text-stone-800 mb-3">
                How would you describe the severity?
              </Text>
              
              <View className="space-y-2">
                {severityLevels.map((severity) => {
                  const isSelected = selectedSeverity === severity.id;
                  
                  return (
                    <Pressable
                      key={severity.id}
                      onPress={() => setSelectedSeverity(severity.id)}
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
                            {severity.label}
                          </Text>
                          <Text
                            className={`text-sm ${
                              isSelected ? "text-terracotta-500" : "text-stone-600"
                            }`}
                          >
                            {severity.description}
                          </Text>
                        </View>
                        <View
                          className={`w-5 h-5 rounded border-2 ${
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
            </View>
          )}

          {/* Info Box */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-2">
              Why this helps
            </Text>
            <Text className="text-sand-700 text-sm leading-6">
              Understanding your breakout patterns helps us recommend targeted treatments 
              and predict when your skin might need extra support during your cycle.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={!selectedLocation || (showSeveritySelection && !selectedSeverity)}
            className={`rounded-xl px-8 py-4 w-full items-center ${
              selectedLocation && (!showSeveritySelection || selectedSeverity)
                ? "bg-terracotta-400 active:bg-terracotta-500"
                : "bg-stone-300"
            }`}
          >
            <Text
              className={`font-medium text-lg ${
                selectedLocation && (!showSeveritySelection || selectedSeverity) 
                  ? "text-white" 
                  : "text-stone-500"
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