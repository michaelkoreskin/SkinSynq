import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { HormoneContext } from "../types";

const birthControlMethods = [
  { id: "none", name: "None", icon: "close-circle-outline", hormoneContext: "none" as HormoneContext },
  { id: "pill", name: "Birth Control Pill", icon: "medical-outline", hormoneContext: "pill_patch_ring" as HormoneContext },
  { id: "iud", name: "IUD", icon: "shield-outline", hormoneContext: "hormonal_iud" as HormoneContext },
  { id: "implant", name: "Implant", icon: "remove-circle-outline", hormoneContext: "implant_shot" as HormoneContext },
  { id: "patch", name: "Patch", icon: "bandage-outline", hormoneContext: "pill_patch_ring" as HormoneContext },
  { id: "ring", name: "Ring", icon: "ellipse-outline", hormoneContext: "pill_patch_ring" as HormoneContext },
  { id: "injection", name: "Injection", icon: "fitness-outline", hormoneContext: "implant_shot" as HormoneContext },
  { id: "other", name: "Other", icon: "apps-outline", hormoneContext: "none" as HormoneContext },
];

export default function BirthControlScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();

  // Initialize selected method from profile's hormoneContext
  const [selectedMethod, setSelectedMethod] = useState<string>(() => {
    if (!profile?.hormoneContext) return "none";

    // Find the method that matches the current hormoneContext
    const method = birthControlMethods.find(m => m.hormoneContext === profile.hormoneContext);
    return method?.id || "none";
  });

  // Update selected method when profile changes
  useEffect(() => {
    if (profile?.hormoneContext) {
      const method = birthControlMethods.find(m => m.hormoneContext === profile.hormoneContext);
      if (method) {
        setSelectedMethod(method.id);
      }
    }
  }, [profile?.hormoneContext]);

  const handleSelectMethod = (methodId: string) => {
    setSelectedMethod(methodId);

    // Find the method and get its hormoneContext
    const method = birthControlMethods.find(m => m.id === methodId);
    if (method) {
      // Save to profile immediately
      updateProfile({ hormoneContext: method.hormoneContext });
      Alert.alert("Success", "Birth control method updated");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Birth Control</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Info Card */}
          <View className="bg-[#013220]/10 border border-[#013220] rounded-xl p-4 mb-6">
            <View className="flex-row items-start">
              <Ionicons name="information-circle-outline" size={20} color="#013220" className="mr-2" />
              <Text className="text-sm text-[#013220] flex-1 ml-2">
                Hormonal birth control can affect your skin and cycle. Let us know what you're using to get better recommendations.
              </Text>
            </View>
          </View>

          {/* Method Selection */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Current Method
          </Text>

          {birthControlMethods.map((method) => (
            <Pressable
              key={method.id}
              onPress={() => handleSelectMethod(method.id)}
              className={`bg-white rounded-xl p-4 mb-3 flex-row items-center justify-between border-2 ${
                selectedMethod === method.id ? "border-[#013220]" : "border-transparent"
              }`}
            >
              <View className="flex-row items-center flex-1">
                <View className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
                  selectedMethod === method.id ? "bg-[#013220]/10" : "bg-stone-100"
                }`}>
                  <Ionicons
                    name={method.icon as any}
                    size={20}
                    color={selectedMethod === method.id ? "#013220" : "#78716c"}
                  />
                </View>
                <Text className={`text-base font-medium ${
                  selectedMethod === method.id ? "text-[#013220]" : "text-black"
                }`}>
                  {method.name}
                </Text>
              </View>
              {selectedMethod === method.id && (
                <Ionicons name="checkmark-circle" size={24} color="#013220" />
              )}
            </Pressable>
          ))}

          {/* Additional Info */}
          {selectedMethod !== "none" && (
            <View className="bg-white rounded-xl p-4 mt-6">
              <Text className="text-sm font-semibold text-black mb-3">Important Notes</Text>
              <Text className="text-sm text-stone-600 leading-6">
                • Hormonal birth control may affect your cycle regularity
              </Text>
              <Text className="text-sm text-stone-600 leading-6">
                • Some methods can influence skin conditions
              </Text>
              <Text className="text-sm text-stone-600 leading-6">
                • We'll adjust recommendations based on your method
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
