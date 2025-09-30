import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";

const skincareGoals = [
  { id: "clear_skin", name: "Clear Skin", icon: "sparkles-outline" },
  { id: "hydration", name: "Hydration", icon: "water-outline" },
  { id: "anti_aging", name: "Anti-Aging", icon: "time-outline" },
  { id: "even_tone", name: "Even Skin Tone", icon: "color-palette-outline" },
  { id: "minimize_pores", name: "Minimize Pores", icon: "contract-outline" },
  { id: "reduce_redness", name: "Reduce Redness", icon: "flame-outline" },
];

export default function GoalsPreferencesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();
  
  const [selectedGoals, setSelectedGoals] = useState<string[]>(
    profile?.skinGoals || []
  );
  const [fragranceFree, setFragranceFree] = useState(profile?.fragranceFreePreferred || false);
  const [pregnancySafe, setPregnancySafe] = useState(profile?.pregnancySafeMode || false);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals(prev =>
      prev.includes(goalId)
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleSave = () => {
    updateProfile({
      skinGoals: selectedGoals as any,
      fragranceFreePreferred: fragranceFree,
      pregnancySafeMode: pregnancySafe,
    });
    Alert.alert("Success", "Your preferences have been updated");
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
          <Text className="text-lg font-semibold text-black">Goals & Preferences</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Skincare Goals */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Skincare Goals (Select all that apply)
          </Text>

          <View className="flex-row flex-wrap gap-3 mb-6">
            {skincareGoals.map((goal) => (
              <Pressable
                key={goal.id}
                onPress={() => toggleGoal(goal.id)}
                className={`rounded-full px-4 py-3 flex-row items-center border-2 ${
                  selectedGoals.includes(goal.id)
                    ? "bg-aura-50 border-aura-400"
                    : "bg-white border-stone-200"
                }`}
              >
                <Ionicons
                  name={goal.icon as any}
                  size={16}
                  color={selectedGoals.includes(goal.id) ? "#a855f7" : "#78716c"}
                  className="mr-2"
                />
                <Text className={`text-sm font-medium ml-2 ${
                  selectedGoals.includes(goal.id) ? "text-aura-900" : "text-black"
                }`}>
                  {goal.name}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Product Preferences */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Product Preferences
          </Text>

          <View className="bg-white rounded-xl overflow-hidden">
            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Fragrance-Free Products
                </Text>
                <Text className="text-sm text-stone-600">
                  Prefer products without added fragrance
                </Text>
              </View>
              <Switch
                value={fragranceFree}
                onValueChange={setFragranceFree}
                trackColor={{ false: "#d6d3d1", true: "#e9d5ff" }}
                thumbColor={fragranceFree ? "#a855f7" : "#f4f4f5"}
              />
            </View>

            <View className="flex-row items-center justify-between p-4">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Pregnancy-Safe Mode
                </Text>
                <Text className="text-sm text-stone-600">
                  Only show pregnancy-safe ingredients
                </Text>
              </View>
              <Switch
                value={pregnancySafe}
                onValueChange={setPregnancySafe}
                trackColor={{ false: "#d6d3d1", true: "#e9d5ff" }}
                thumbColor={pregnancySafe ? "#a855f7" : "#f4f4f5"}
              />
            </View>
          </View>

          {/* Info Card */}
          <View className="bg-aura-50 border border-aura-100 rounded-xl p-4 mt-6">
            <View className="flex-row items-start">
              <Ionicons name="information-circle-outline" size={20} color="#a855f7" />
              <Text className="text-sm text-aura-900 flex-1 ml-2">
                Your goals and preferences help us recommend the best products and routines for your unique needs.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Save Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-4"
        style={{ paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={handleSave}
          className="bg-aura-600 rounded-full py-4 items-center shadow-lg"
        >
          <Text className="text-white font-semibold text-base">Save Changes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
