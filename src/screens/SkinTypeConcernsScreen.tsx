import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { SkinType } from "../types";

const skinTypes: Array<{ id: SkinType; name: string; description: string }> = [
  { id: "dry", name: "Dry", description: "Flaky, tight feeling" },
  { id: "oily", name: "Oily", description: "Shiny, enlarged pores" },
  { id: "combination", name: "Combination", description: "Mix of dry and oily" },
  { id: "normal", name: "Normal", description: "Balanced, minimal issues" },
  { id: "sensitive", name: "Sensitive", description: "Easily irritated" },
];

const skinConcerns = [
  { id: "acne", name: "Acne", icon: "alert-circle-outline" },
  { id: "dryness", name: "Dryness", icon: "water-outline" },
  { id: "redness", name: "Redness", icon: "flame-outline" },
  { id: "dark_spots", name: "Dark Spots", icon: "contrast-outline" },
  { id: "fine_lines", name: "Fine Lines", icon: "resize-outline" },
  { id: "large_pores", name: "Large Pores", icon: "radio-button-on-outline" },
  { id: "uneven_texture", name: "Uneven Texture", icon: "layers-outline" },
  { id: "sensitivity", name: "Sensitivity", icon: "shield-outline" },
];

export default function SkinTypeConcernsScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();
  
  const [selectedType, setSelectedType] = useState(profile?.skinType || "normal");
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>(
    profile?.skinConcerns || []
  );

  const toggleConcern = (concernId: string) => {
    setSelectedConcerns(prev =>
      prev.includes(concernId)
        ? prev.filter(id => id !== concernId)
        : [...prev, concernId]
    );
  };

  const handleSave = () => {
    updateProfile({
      skinType: selectedType as any,
      skinConcerns: selectedConcerns as any
    });
    Alert.alert("Success", "Your skin profile has been updated");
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
          <Text className="text-lg font-semibold text-black">Skin Type & Concerns</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Skin Type */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Skin Type
          </Text>

          {skinTypes.map((type) => (
            <Pressable
              key={type.id}
              onPress={() => setSelectedType(type.id)}
              className={`bg-white rounded-xl p-4 mb-3 border-2 ${
                selectedType === type.id ? "border-emerald-600" : "border-transparent"
              }`}
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className={`text-base font-semibold ${
                    selectedType === type.id ? "text-emerald-700" : "text-black"
                  }`}>
                    {type.name}
                  </Text>
                  <Text className="text-sm text-stone-600 mt-1">{type.description}</Text>
                </View>
                {selectedType === type.id && (
                  <Ionicons name="checkmark-circle" size={24} color="#059669" />
                )}
              </View>
            </Pressable>
          ))}

          {/* Skin Concerns */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mt-6 mb-4">
            Skin Concerns (Select all that apply)
          </Text>

          <View className="flex-row flex-wrap gap-3">
            {skinConcerns.map((concern) => (
              <Pressable
                key={concern.id}
                onPress={() => toggleConcern(concern.id)}
                className={`rounded-full px-4 py-3 flex-row items-center border-2 ${
                  selectedConcerns.includes(concern.id)
                    ? "bg-green-50 border-green-500"
                    : "bg-stone-100 border-stone-300"
                }`}
              >
                <Ionicons
                  name={concern.icon as any}
                  size={16}
                  color={selectedConcerns.includes(concern.id) ? "#059669" : "#78716c"}
                  className="mr-2"
                />
                <Text className={`text-sm font-medium ml-2 ${
                  selectedConcerns.includes(concern.id) ? "text-green-700" : "text-stone-500"
                }`}>
                  {concern.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Fixed Save Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-4"
        style={{ paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={handleSave}
          className="bg-emerald-600 rounded-full py-4 items-center shadow-lg"
        >
          <Text className="font-semibold text-black text-base">Save Changes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
