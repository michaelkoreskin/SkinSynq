import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";

const birthControlMethods = [
  { id: "none", name: "None", icon: "close-circle-outline" },
  { id: "pill", name: "Birth Control Pill", icon: "medical-outline" },
  { id: "iud", name: "IUD", icon: "shield-outline" },
  { id: "implant", name: "Implant", icon: "remove-circle-outline" },
  { id: "patch", name: "Patch", icon: "bandage-outline" },
  { id: "ring", name: "Ring", icon: "ellipse-outline" },
  { id: "injection", name: "Injection", icon: "fitness-outline" },
  { id: "other", name: "Other", icon: "apps-outline" },
];

export default function BirthControlScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();
  
  const [selectedMethod, setSelectedMethod] = useState<string>("none");

  const handleSelectMethod = (methodId: string) => {
    setSelectedMethod(methodId);
    Alert.alert("Success", "Birth control method updated");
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
          <View className="bg-aura-50 border border-aura-100 rounded-xl p-4 mb-6">
            <View className="flex-row items-start">
              <Ionicons name="information-circle-outline" size={20} color="#a855f7" className="mr-2" />
              <Text className="text-sm text-aura-900 flex-1 ml-2">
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
                selectedMethod === method.id ? "border-aura-400" : "border-transparent"
              }`}
            >
              <View className="flex-row items-center flex-1">
                <View className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
                  selectedMethod === method.id ? "bg-aura-100" : "bg-stone-100"
                }`}>
                  <Ionicons 
                    name={method.icon as any} 
                    size={20} 
                    color={selectedMethod === method.id ? "#a855f7" : "#78716c"} 
                  />
                </View>
                <Text className={`text-base font-medium ${
                  selectedMethod === method.id ? "text-aura-900" : "text-black"
                }`}>
                  {method.name}
                </Text>
              </View>
              {selectedMethod === method.id && (
                <Ionicons name="checkmark-circle" size={24} color="#a855f7" />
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
