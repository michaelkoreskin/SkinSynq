import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Switch, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { useSettingsStore } from "../../state/settingsStore";

export default function NotificationSetupScreen() {
  const navigation = useNavigation();
  const [morningTime, setMorningTime] = useState(new Date(2024, 0, 1, 8, 0)); // 8:00 AM
  const [eveningTime, setEveningTime] = useState(new Date(2024, 0, 1, 21, 0)); // 9:00 PM
  const [phaseChangeEnabled, setPhaseChangeEnabled] = useState(true);
  const [showMorningPicker, setShowMorningPicker] = useState(false);
  const [showEveningPicker, setShowEveningPicker] = useState(false);
  
  const { updateNotificationSettings } = useSettingsStore();

  const handleContinue = async () => {
    const morningTimeString = `${morningTime.getHours().toString().padStart(2, '0')}:${morningTime.getMinutes().toString().padStart(2, '0')}`;
    const eveningTimeString = `${eveningTime.getHours().toString().padStart(2, '0')}:${eveningTime.getMinutes().toString().padStart(2, '0')}`;
    
    await updateNotificationSettings({
      morningRoutineEnabled: true,
      morningRoutineTime: morningTimeString,
      eveningRoutineEnabled: true,
      eveningRoutineTime: eveningTimeString,
      phaseChangeEnabled,
    });
    
    navigation.navigate("CompleteProfile" as never);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const onMorningTimeChange = (_: any, selectedTime?: Date) => {
    setShowMorningPicker(Platform.OS === 'ios');
    if (selectedTime) {
      setMorningTime(selectedTime);
    }
  };

  const onEveningTimeChange = (_: any, selectedTime?: Date) => {
    setShowEveningPicker(Platform.OS === 'ios');
    if (selectedTime) {
      setEveningTime(selectedTime);
    }
  };

  const getProgressDots = () => {
    return Array.from({ length: 13 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 11 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            Set up notifications
          </Text>
          <Text className="text-base text-stone-600 mb-8">
            Get gentle reminders to stay consistent with your routine
          </Text>

          {/* Morning Routine Time */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Morning routine reminder
            </Text>
            <Pressable
              onPress={() => setShowMorningPicker(true)}
              className="bg-white border border-stone-300 rounded-xl p-4 flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-sand-200 rounded-xl items-center justify-center mr-3">
                  <Ionicons name="sunny" size={18} color="#78716c" />
                </View>
                <View>
                  <Text className="text-stone-800 font-medium">Morning</Text>
                  <Text className="text-stone-600 text-sm">Daily reminder</Text>
                </View>
              </View>
              <Text className="text-stone-800 font-medium text-lg">
                {formatTime(morningTime)}
              </Text>
            </Pressable>
            
            {showMorningPicker && (
              <DateTimePicker
                value={morningTime}
                mode="time"
                display="default"
                onChange={onMorningTimeChange}
              />
            )}
          </View>

          {/* Evening Routine Time */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Evening routine reminder
            </Text>
            <Pressable
              onPress={() => setShowEveningPicker(true)}
              className="bg-white border border-stone-300 rounded-xl p-4 flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-sand-200 rounded-xl items-center justify-center mr-3">
                  <Ionicons name="moon" size={18} color="#78716c" />
                </View>
                <View>
                  <Text className="text-stone-800 font-medium">Evening</Text>
                  <Text className="text-stone-600 text-sm">Daily reminder</Text>
                </View>
              </View>
              <Text className="text-stone-800 font-medium text-lg">
                {formatTime(eveningTime)}
              </Text>
            </Pressable>
            
            {showEveningPicker && (
              <DateTimePicker
                value={eveningTime}
                mode="time"
                display="default"
                onChange={onEveningTimeChange}
              />
            )}
          </View>

          {/* Phase Change Alerts */}
          <View className="mb-8">
            <View className="bg-sand-50 rounded-2xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Phase change alerts</Text>
                  <Text className="text-stone-600 text-sm">
                    Get notified when your cycle phase changes
                  </Text>
                </View>
                <Switch
                  value={phaseChangeEnabled}
                  onValueChange={setPhaseChangeEnabled}
                  trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                  thumbColor={phaseChangeEnabled ? "#e07a5f" : "#a8a29e"}
                />
              </View>
            </View>
          </View>

          {/* Benefits */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-3">
              Why notifications help:
            </Text>
            <View className="space-y-2">
              <View className="flex-row items-center">
                <View className="w-2 h-2 bg-terracotta-400 rounded-full mr-3" />
                <Text className="text-sand-700 text-sm flex-1">
                  Build consistent skincare habits
                </Text>
              </View>
              <View className="flex-row items-center">
                <View className="w-2 h-2 bg-terracotta-400 rounded-full mr-3" />
                <Text className="text-sand-700 text-sm flex-1">
                  Never miss your optimal routine timing
                </Text>
              </View>
              <View className="flex-row items-center">
                <View className="w-2 h-2 bg-terracotta-400 rounded-full mr-3" />
                <Text className="text-sand-700 text-sm flex-1">
                  Stay in sync with your cycle changes
                </Text>
              </View>
            </View>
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

          {/* Skip Option */}
          <Pressable
            onPress={() => navigation.navigate("CompleteProfile" as never)}
            className="py-4 items-center"
          >
            <Text className="text-stone-600 font-medium">
              Skip notifications
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}