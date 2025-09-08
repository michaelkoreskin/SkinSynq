import React from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { AuraBackground } from "./AuraBackground";

interface OnboardingLayoutProps {
  children: React.ReactNode;
  currentStep: number;
  totalSteps: number;
  showSkip?: boolean;
  onSkip?: () => void;
  skipText?: string;
}

export function OnboardingLayout({ 
  children, 
  currentStep, 
  totalSteps, 
  showSkip = true,
  onSkip,
  skipText = "Skip"
}: OnboardingLayoutProps) {
  const navigation = useNavigation();

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else {
      // Default skip behavior - navigate to main app
      (navigation as any).reset({
        index: 0,
        routes: [{ name: 'Main' }],
      });
    }
  };

  const renderProgressDots = () => {
    return Array.from({ length: totalSteps }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i < currentStep ? "bg-white" : "bg-white/40"
        }`}
      />
    ));
  };

  return (
    <AuraBackground variant="onboarding">
      <SafeAreaView className="flex-1">
        {/* Skip button in top right corner */}
        {showSkip && (
          <View className="absolute top-12 right-6 z-10">
            <Pressable onPress={handleSkip} className="px-4 py-2">
              <Text className="text-white/80 font-medium text-base">
                {skipText}
              </Text>
            </Pressable>
          </View>
        )}

        {/* Main content */}
        <View className="flex-1 px-6">
          {children}
        </View>

        {/* Progress dots at bottom */}
        <View className="pb-8 pt-4">
          <View className="flex-row justify-center">
            {renderProgressDots()}
          </View>
        </View>
      </SafeAreaView>
    </AuraBackground>
  );
}