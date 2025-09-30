import React from "react";
import { View, Text, ScrollView, Pressable, Linking } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function LegalScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const openPrivacyPolicy = () => {
    Linking.openURL("https://kore.app/privacy");
  };

  const openTerms = () => {
    Linking.openURL("https://kore.app/terms");
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Legal</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Legal Documents */}
          <Pressable
            onPress={openPrivacyPolicy}
            className="bg-white rounded-xl p-4 mb-3 flex-row items-center justify-between"
          >
            <View className="flex-row items-center flex-1">
              <View className="w-10 h-10 rounded-full bg-aura-50 items-center justify-center mr-4">
                <Ionicons name="shield-checkmark-outline" size={20} color="#a855f7" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-black">Privacy Policy</Text>
                <Text className="text-sm text-stone-600 mt-1">
                  How we handle your data
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#a8a29e" />
          </Pressable>

          <Pressable
            onPress={openTerms}
            className="bg-white rounded-xl p-4 mb-3 flex-row items-center justify-between"
          >
            <View className="flex-row items-center flex-1">
              <View className="w-10 h-10 rounded-full bg-aura-50 items-center justify-center mr-4">
                <Ionicons name="document-text-outline" size={20} color="#a855f7" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-black">Terms of Service</Text>
                <Text className="text-sm text-stone-600 mt-1">
                  App usage terms and conditions
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#a8a29e" />
          </Pressable>

          {/* Info */}
          <View className="bg-white rounded-xl p-4 mt-6">
            <Text className="text-sm font-semibold text-black mb-3">Your Data is Safe</Text>
            <Text className="text-sm text-stone-600 leading-6 mb-2">
              • All data is encrypted and stored securely
            </Text>
            <Text className="text-sm text-stone-600 leading-6 mb-2">
              • We never sell your personal information
            </Text>
            <Text className="text-sm text-stone-600 leading-6 mb-2">
              • You can delete your data at any time
            </Text>
            <Text className="text-sm text-stone-600 leading-6">
              • HIPAA compliant health data handling
            </Text>
          </View>

          {/* Copyright */}
          <View className="items-center mt-8">
            <Text className="text-xs text-stone-500">
              © 2025 Köre. All rights reserved.
            </Text>
            <Text className="text-xs text-stone-500 mt-1">
              Version 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
