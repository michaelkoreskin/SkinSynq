import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";

export default function HealthProfileScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();
  
  const [cycleLength, setCycleLength] = useState(profile?.averageCycleLength || 28);
  const [periodLength, setPeriodLength] = useState(profile?.averagePeriodLength || 5);

  const handleSave = () => {
    updateProfile({
      averageCycleLength: cycleLength,
      averagePeriodLength: periodLength
    });
    Alert.alert("Success", "Your health profile has been updated");
  };

  const InfoCard = ({ icon, title, value, onPress }: any) => (
    <Pressable 
      onPress={onPress}
      className="bg-white rounded-xl p-4 mb-4 flex-row items-center justify-between"
    >
      <View className="flex-row items-center flex-1">
        <View className="w-10 h-10 rounded-full bg-aura-50 items-center justify-center mr-3">
          <Ionicons name={icon} size={20} color="#a855f7" />
        </View>
        <View className="flex-1">
          <Text className="text-sm text-stone-600 mb-1">{title}</Text>
          <Text className="text-lg font-semibold text-black">{value}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#a8a29e" />
    </Pressable>
  );

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Health Profile</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Cycle Information */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Cycle Information
          </Text>
          
          <InfoCard
            icon="calendar-outline"
            title="Average Cycle Length"
            value={`${cycleLength} days`}
            onPress={() => {}}
          />
          
          <InfoCard
            icon="water-outline"
            title="Average Period Length"
            value={`${periodLength} days`}
            onPress={() => {}}
          />
          
          <InfoCard
            icon="sync-outline"
            title="Cycle Regularity"
            value={profile?.isRegularCycle ? "Regular" : "Irregular"}
            onPress={() => {}}
          />

          {/* Skin Information */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mt-6 mb-4">
            Skin Information
          </Text>
          
          <InfoCard
            icon="body-outline"
            title="Skin Type"
            value={profile?.skinType || "Not set"}
            onPress={() => {}}
          />
          
          <InfoCard
            icon="color-palette-outline"
            title="Fitzpatrick Type"
            value={profile?.fitzpatrickType || "Not set"}
            onPress={() => {}}
          />
          
          <InfoCard
            icon="alert-circle-outline"
            title="Skin Concerns"
            value={`${profile?.skinConcerns?.length || 0} selected`}
            onPress={() => {}}
          />

          {/* Hormone Context */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mt-6 mb-4">
            Hormone Context
          </Text>
          
          <InfoCard
            icon="flask-outline"
            title="Hormone Context"
            value={profile?.hormoneContext || "Natural cycle"}
            onPress={() => {}}
          />
          
          <InfoCard
            icon="fitness-outline"
            title="Steady Hormone Mode"
            value={profile?.steadyHormoneMode ? "Enabled" : "Disabled"}
            onPress={() => {}}
          />

          {/* Save Button */}
          <Pressable
            onPress={handleSave}
            className="bg-aura-600 rounded-full py-4 items-center shadow-lg mt-6"
          >
            <Text className="text-white font-semibold text-base">Save Changes</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
