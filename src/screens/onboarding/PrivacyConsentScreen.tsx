import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useUserStore } from "../../state/userStore";

export default function PrivacyConsentScreen() {
  const navigation = useNavigation();
  const [hasConsented, setHasConsented] = useState(false);
  const { updateProfile } = useUserStore();

  const handleContinue = () => {
    updateProfile({ hasConsentedToData: hasConsented });
    navigation.navigate("NotificationSetup" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 13 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 11 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            Privacy & data
          </Text>
          <Text className="text-base text-stone-600 mb-8">
            Understanding how we use your information
          </Text>

          {/* Educational Disclaimer */}
          <View className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
            <View className="flex-row items-start mb-3">
              <View className="w-6 h-6 bg-amber-400 rounded-full items-center justify-center mr-3 mt-0.5">
                <Ionicons name="information" size={14} color="white" />
              </View>
              <Text className="text-amber-800 font-medium flex-1">
                Educational purposes only
              </Text>
            </View>
            <Text className="text-amber-700 text-sm leading-6">
              This app provides educational information about skincare and menstrual cycles. 
              It is not intended to diagnose, treat, cure, or prevent any medical condition. 
              Always consult with a healthcare professional or dermatologist for personalized 
              medical advice.
            </Text>
          </View>

          {/* Data Usage */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-4">
              How we use your data
            </Text>
            
            <View className="space-y-4">
              <View className="flex-row items-start">
                <View className="w-6 h-6 bg-terracotta-400 rounded-full items-center justify-center mr-3 mt-0.5">
                  <Ionicons name="shield-checkmark" size={12} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Personalization</Text>
                  <Text className="text-stone-600 text-sm">
                    Your profile data helps us provide personalized skincare recommendations
                  </Text>
                </View>
              </View>
              
              <View className="flex-row items-start">
                <View className="w-6 h-6 bg-terracotta-400 rounded-full items-center justify-center mr-3 mt-0.5">
                  <Ionicons name="analytics" size={12} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Cycle tracking</Text>
                  <Text className="text-stone-600 text-sm">
                    Menstrual data stays on your device to predict phases and adjust routines
                  </Text>
                </View>
              </View>
              
              <View className="flex-row items-start">
                <View className="w-6 h-6 bg-terracotta-400 rounded-full items-center justify-center mr-3 mt-0.5">
                  <Ionicons name="lock-closed" size={12} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Local storage</Text>
                  <Text className="text-stone-600 text-sm">
                    All personal data is stored locally on your device, not on external servers
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Data Rights */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-6">
            <Text className="text-sand-800 font-medium mb-3">
              Your data rights
            </Text>
            <Text className="text-sand-700 text-sm leading-6 mb-3">
              You have full control over your data. You can export or delete all your 
              information at any time through the Settings menu.
            </Text>
            <View className="flex-row items-center">
              <Ionicons name="settings" size={16} color="#78716c" />
              <Text className="text-sand-700 text-sm ml-2">
                Settings → Privacy → Export Data / Delete Account
              </Text>
            </View>
          </View>

          {/* Consent Checkbox */}
          <View className="mb-8">
            <Pressable
              onPress={() => setHasConsented(!hasConsented)}
              className="flex-row items-start"
            >
              <View
                className={`w-6 h-6 rounded border-2 mr-3 mt-0.5 items-center justify-center ${
                  hasConsented
                    ? "border-terracotta-400 bg-terracotta-400"
                    : "border-stone-400"
                }`}
              >
                {hasConsented && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </View>
              <Text className="text-stone-700 text-sm leading-6 flex-1">
                I understand this is for educational purposes only and consent to the 
                local storage of my data to personalize my skincare experience.
              </Text>
            </Pressable>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            disabled={!hasConsented}
            className={`rounded-xl px-8 py-4 w-full items-center ${
              hasConsented
                ? "bg-terracotta-400 active:bg-terracotta-500"
                : "bg-stone-300"
            }`}
          >
            <Text
              className={`font-medium text-lg ${
                hasConsented ? "text-white" : "text-stone-500"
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