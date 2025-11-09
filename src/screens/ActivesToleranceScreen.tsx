import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";

const activeIngredients = [
  { id: "retinoids", name: "Retinoids", description: "Vitamin A derivatives" },
  { id: "ahas", name: "AHAs", description: "Glycolic, Lactic acid" },
  { id: "bhas", name: "BHAs", description: "Salicylic acid" },
  { id: "vitamin_c", name: "Vitamin C", description: "L-Ascorbic acid" },
  { id: "niacinamide", name: "Niacinamide", description: "Vitamin B3" },
  { id: "benzoyl_peroxide", name: "Benzoyl Peroxide", description: "Acne treatment" },
];

const toleranceLevels = [
  { id: "none", name: "Never Used", color: "stone" },
  { id: "low", name: "New to This", color: "blue" },
  { id: "medium", name: "Some Experience", color: "yellow" },
  { id: "high", name: "Experienced", color: "green" },
];

export default function ActivesToleranceScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();
  
  const [activesToAvoid, setActivesToAvoid] = useState<string[]>(
    profile?.activesToAvoid || []
  );
  const [allergies, setAllergies] = useState(profile?.allergies || "");

  const toggleActive = (activeId: string) => {
    setActivesToAvoid(prev =>
      prev.includes(activeId)
        ? prev.filter(id => id !== activeId)
        : [...prev, activeId]
    );
  };

  const handleSave = () => {
    updateProfile({
      activesToAvoid: activesToAvoid as any,
      allergies: allergies
    });
    Alert.alert("Success", "Your tolerance settings have been updated");
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Actives & Tolerance</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Info Card */}
          <View className="bg-[#013220]/10 border border-[#013220] rounded-xl p-4 mb-6">
            <View className="flex-row items-start">
              <Ionicons name="warning-outline" size={20} color="#013220" />
              <Text className="text-sm text-[#013220] flex-1 ml-2">
                Active ingredients can be powerful but may cause irritation. Let us know what to avoid.
              </Text>
            </View>
          </View>

          {/* Actives to Avoid */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Ingredients to Avoid
          </Text>

          {activeIngredients.map((active) => (
            <Pressable
              key={active.id}
              onPress={() => toggleActive(active.id)}
              className={`bg-white rounded-xl p-4 mb-3 border-2 ${
                activesToAvoid.includes(active.id) ? "border-red-400" : "border-transparent"
              }`}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className={`text-base font-semibold ${
                    activesToAvoid.includes(active.id) ? "text-red-900" : "text-black"
                  }`}>
                    {active.name}
                  </Text>
                  <Text className="text-sm text-stone-600 mt-1">{active.description}</Text>
                </View>
                <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                  activesToAvoid.includes(active.id) 
                    ? "border-red-400 bg-red-50" 
                    : "border-stone-300"
                }`}>
                  {activesToAvoid.includes(active.id) && (
                    <Ionicons name="close" size={14} color="#dc2626" />
                  )}
                </View>
              </View>
            </Pressable>
          ))}

          {/* Allergies */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mt-6 mb-4">
            Known Allergies
          </Text>

          <TextInput
            value={allergies}
            onChangeText={setAllergies}
            placeholder="e.g., Fragrances, sulfates, parabens..."
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            className="bg-white border border-stone-200 rounded-xl px-4 py-3 text-base text-black"
          />

          <Text className="text-xs text-stone-500 mt-2 px-1">
            List any ingredients you're allergic to or react badly to
          </Text>
        </View>
      </ScrollView>

      {/* Fixed Save Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-4"
        style={{ paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={handleSave}
          className="bg-[#013220] rounded-full py-4 items-center shadow-lg"
        >
          <Text className="font-semibold text-white text-base">Save Changes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
