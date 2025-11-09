import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function CustomizeTrackingScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [trackSkin, setTrackSkin] = useState(true);
  const [trackSymptoms, setTrackSymptoms] = useState(true);
  const [trackPeriod, setTrackPeriod] = useState(true);
  const [trackMood, setTrackMood] = useState(true);
  const [trackPain, setTrackPain] = useState(true);
  const [trackDigestion, setTrackDigestion] = useState(true);
  const [dailyReminders, setDailyReminders] = useState(true);

  const handleSave = () => {
    Alert.alert("Success", "Your tracking preferences have been saved");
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
          <Text className="text-lg font-semibold text-black">Customize Tracking</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Info Card */}
          <View className="bg-[#013220]/10 border border-[#013220] rounded-xl p-4 mb-6">
            <View className="flex-row items-start">
              <Ionicons name="information-circle-outline" size={20} color="#013220" />
              <Text className="text-sm text-[#013220] flex-1 ml-2">
                Choose what you want to track daily. You can always change these settings later.
              </Text>
            </View>
          </View>

          {/* Tracking Options */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            What to Track
          </Text>

          <View className="bg-white rounded-xl overflow-hidden mb-6">
            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Skin Conditions
                </Text>
                <Text className="text-sm text-stone-600">
                  Track daily skin status and conditions
                </Text>
              </View>
              <Switch
                value={trackSkin}
                onValueChange={setTrackSkin}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={trackSkin ? "#ffffff" : "#f4f4f5"}
              />
            </View>

            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Physical Symptoms
                </Text>
                <Text className="text-sm text-stone-600">
                  Track cramps, headaches, and other symptoms
                </Text>
              </View>
              <Switch
                value={trackSymptoms}
                onValueChange={setTrackSymptoms}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={trackSymptoms ? "#ffffff" : "#f4f4f5"}
              />
            </View>

            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Period & Flow
                </Text>
                <Text className="text-sm text-stone-600">
                  Track menstrual flow and discharge
                </Text>
              </View>
              <Switch
                value={trackPeriod}
                onValueChange={setTrackPeriod}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={trackPeriod ? "#ffffff" : "#f4f4f5"}
              />
            </View>

            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Mood & Feelings
                </Text>
                <Text className="text-sm text-stone-600">
                  Track emotional wellbeing and energy
                </Text>
              </View>
              <Switch
                value={trackMood}
                onValueChange={setTrackMood}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={trackMood ? "#ffffff" : "#f4f4f5"}
              />
            </View>

            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Pain Levels
                </Text>
                <Text className="text-sm text-stone-600">
                  Track pain intensity and location
                </Text>
              </View>
              <Switch
                value={trackPain}
                onValueChange={setTrackPain}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={trackPain ? "#ffffff" : "#f4f4f5"}
              />
            </View>

            <View className="flex-row items-center justify-between p-4">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Digestion
                </Text>
                <Text className="text-sm text-stone-600">
                  Track digestive symptoms and issues
                </Text>
              </View>
              <Switch
                value={trackDigestion}
                onValueChange={setTrackDigestion}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={trackDigestion ? "#ffffff" : "#f4f4f5"}
              />
            </View>
          </View>

          {/* Reminders */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Reminders
          </Text>

          <View className="bg-white rounded-xl overflow-hidden mb-6">
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Daily Tracking Reminders
                </Text>
                <Text className="text-sm text-stone-600">
                  Get reminded to track your data daily
                </Text>
              </View>
              <Switch
                value={dailyReminders}
                onValueChange={setDailyReminders}
                trackColor={{ false: "#d6d3d1", true: "#013220" }}
                thumbColor={dailyReminders ? "#ffffff" : "#f4f4f5"}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Save Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-4"
        style={{ paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={handleSave}
          className="bg-[#013220] rounded-full py-4 items-center shadow-lg"
        >
          <Text className="font-semibold text-white text-base">Save Preferences</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
