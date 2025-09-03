import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Switch, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { ActiveToAvoid } from "../../types";
import { useUserStore } from "../../state/userStore";

const activesToAvoidOptions: { id: ActiveToAvoid; label: string; description: string }[] = [
  { id: "retinoid", label: "Retinoids", description: "Retinol, tretinoin, adapalene" },
  { id: "aha", label: "AHAs", description: "Glycolic, lactic, mandelic acid" },
  { id: "bha", label: "BHAs", description: "Salicylic acid" },
  { id: "bpo", label: "Benzoyl Peroxide", description: "Acne treatment ingredient" },
  { id: "vitamin_c", label: "Vitamin C", description: "L-ascorbic acid, magnesium ascorbyl phosphate" },
  { id: "hydroquinone", label: "Hydroquinone", description: "Skin lightening ingredient" },
  { id: "tretinoin", label: "Tretinoin", description: "Prescription retinoid" },
];

export default function SensitivitySafetyScreen() {
  const navigation = useNavigation();
  const [fragranceFree, setFragranceFree] = useState(false);
  const [pregnancySafe, setPregnancySafe] = useState(false);
  const [selectedActives, setSelectedActives] = useState<ActiveToAvoid[]>([]);
  const [allergies, setAllergies] = useState("");
  
  const { updateProfile, setActivesToAvoid } = useUserStore();

  const toggleActive = (active: ActiveToAvoid) => {
    setSelectedActives((prev) =>
      prev.includes(active)
        ? prev.filter((a) => a !== active)
        : [...prev, active]
    );
  };

  const handleContinue = () => {
    updateProfile({ 
      fragranceFreePreferred: fragranceFree,
      pregnancySafeMode: pregnancySafe,
      allergies: allergies.trim()
    });
    setActivesToAvoid(selectedActives);
    navigation.navigate("NotificationSetup" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 7 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 4 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            Sensitivity & safety
          </Text>
          <Text className="text-base text-stone-600 mb-8">
            Help us recommend safe products for your needs
          </Text>

          {/* Preference Toggles */}
          <View className="space-y-4 mb-6">
            <View className="bg-sand-50 rounded-2xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Fragrance-free preferred</Text>
                  <Text className="text-stone-600 text-sm">
                    Avoid products with added fragrances
                  </Text>
                </View>
                <Switch
                  value={fragranceFree}
                  onValueChange={setFragranceFree}
                  trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                  thumbColor={fragranceFree ? "#e07a5f" : "#a8a29e"}
                />
              </View>
            </View>

            <View className="bg-sand-50 rounded-2xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Pregnancy-safe mode</Text>
                  <Text className="text-stone-600 text-sm">
                    Only recommend pregnancy-safe ingredients
                  </Text>
                </View>
                <Switch
                  value={pregnancySafe}
                  onValueChange={setPregnancySafe}
                  trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                  thumbColor={pregnancySafe ? "#e07a5f" : "#a8a29e"}
                />
              </View>
            </View>
          </View>

          {/* Actives to Avoid */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Actives to avoid (optional)
            </Text>
            <Text className="text-sm text-stone-600 mb-4">
              Select any ingredients you want to avoid in recommendations
            </Text>
            
            <View className="space-y-2">
              {activesToAvoidOptions.map((active) => {
                const isSelected = selectedActives.includes(active.id);
                
                return (
                  <Pressable
                    key={active.id}
                    onPress={() => toggleActive(active.id)}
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
                          {active.label}
                        </Text>
                        <Text
                          className={`text-sm ${
                            isSelected ? "text-terracotta-500" : "text-stone-600"
                          }`}
                        >
                          {active.description}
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

          {/* Allergies */}
          <View className="mb-8">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Known allergies (optional)
            </Text>
            <TextInput
              value={allergies}
              onChangeText={setAllergies}
              placeholder="e.g., nuts, latex, specific ingredients..."
              placeholderTextColor="#a8a29e"
              multiline
              numberOfLines={3}
              className="bg-white rounded-xl p-4 text-stone-800 border border-stone-300"
              textAlignVertical="top"
            />
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            className="bg-terracotta-400 rounded-xl px-8 py-4 w-full items-center active:bg-terracotta-500"
          >
            <Text className="text-white font-medium text-lg">
              Continue
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}