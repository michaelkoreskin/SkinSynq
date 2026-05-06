import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSettingsStore } from "../state/settingsStore";

export default function SettingsScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { notifications, updateNotificationSettings } = useSettingsStore();
  
  const [darkMode, setDarkMode] = useState(false);
  const [analytics, setAnalytics] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      "Clear App Data",
      "This will clear all app data except your profile. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => Alert.alert("Success", "App data cleared")
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Settings</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Appearance */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Appearance
          </Text>
          <View className="bg-white rounded-xl overflow-hidden mb-6">
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Dark Mode
                </Text>
                <Text className="text-sm text-stone-600">
                  Coming soon
                </Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                disabled
                trackColor={{ false: "#d6d3d1", true: "#e9d5ff" }}
                thumbColor={darkMode ? "#a855f7" : "#f4f4f5"}
              />
            </View>
          </View>

          {/* Privacy */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Privacy & Data
          </Text>
          <View className="bg-white rounded-xl overflow-hidden mb-6">
            <View className="flex-row items-center justify-between p-4 border-b border-stone-100">
              <View className="flex-1 mr-4">
                <Text className="text-base font-medium text-black mb-1">
                  Analytics & Usage Data
                </Text>
                <Text className="text-sm text-stone-600">
                  Help us improve the app
                </Text>
              </View>
              <Switch
                value={analytics}
                onValueChange={setAnalytics}
                trackColor={{ false: "#d6d3d1", true: "#e9d5ff" }}
                thumbColor={analytics ? "#a855f7" : "#f4f4f5"}
              />
            </View>

            <Pressable 
              onPress={() => Alert.alert("Export Data", "Your data will be exported as a JSON file")}
              className="p-4 border-b border-stone-100"
            >
              <Text className="text-base font-medium text-black">Export My Data</Text>
            </Pressable>

            <Pressable 
              onPress={handleClearData}
              className="p-4"
            >
              <Text className="text-base font-medium text-red-600">Clear App Data</Text>
            </Pressable>
          </View>

          {/* App Info */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            About
          </Text>
          <View className="bg-white rounded-xl overflow-hidden">
            <View className="flex-row justify-between p-4 border-b border-stone-100">
              <Text className="text-sm text-stone-600">Version</Text>
              <Text className="text-sm text-black font-medium">1.0.0</Text>
            </View>
            <View className="flex-row justify-between p-4 border-b border-stone-100">
              <Text className="text-sm text-stone-600">Build</Text>
              <Text className="text-sm text-black font-medium">2025.01.15</Text>
            </View>
            <Pressable 
              onPress={() => Alert.alert("Check for Updates", "You're running the latest version")}
              className="p-4"
            >
              <Text className="text-base font-medium text-aura-600">Check for Updates</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
