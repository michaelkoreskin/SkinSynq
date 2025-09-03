import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { useSettingsStore } from "../state/settingsStore";
import { NotificationService } from "../services/notificationService";

export default function NotificationSettingsScreen() {
  const navigation = useNavigation();
  const { notifications, updateNotificationSettings } = useSettingsStore();
  const [showMorningPicker, setShowMorningPicker] = useState(false);
  const [showEveningPicker, setShowEveningPicker] = useState(false);

  const morningTime = new Date();
  const [morningHours, morningMinutes] = notifications.morningRoutineTime.split(":").map(Number);
  morningTime.setHours(morningHours, morningMinutes, 0, 0);

  const eveningTime = new Date();
  const [eveningHours, eveningMinutes] = notifications.eveningRoutineTime.split(":").map(Number);
  eveningTime.setHours(eveningHours, eveningMinutes, 0, 0);

  const handlePermissionRequest = async () => {
    try {
      const granted = await NotificationService.requestPermissions();
      await updateNotificationSettings({ permissionGranted: granted });
      
      if (granted) {
        Alert.alert("Success", "Notification permissions granted! You can now receive routine reminders.");
      } else {
        Alert.alert("Permission Denied", "Please enable notifications in your device settings to receive reminders.");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to request notification permissions.");
    }
  };

  const onMorningTimeChange = async (_: any, selectedTime?: Date) => {
    setShowMorningPicker(false);
    if (selectedTime) {
      const timeString = `${selectedTime.getHours().toString().padStart(2, '0')}:${selectedTime.getMinutes().toString().padStart(2, '0')}`;
      await updateNotificationSettings({ morningRoutineTime: timeString });
    }
  };

  const onEveningTimeChange = async (_: any, selectedTime?: Date) => {
    setShowEveningPicker(false);
    if (selectedTime) {
      const timeString = `${selectedTime.getHours().toString().padStart(2, '0')}:${selectedTime.getMinutes().toString().padStart(2, '0')}`;
      await updateNotificationSettings({ eveningRoutineTime: timeString });
    }
  };

  const formatTime = (time: Date) => {
    return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <View className="flex-row items-center mb-6">
            <Pressable
              onPress={() => (navigation as any).goBack()}
              className="w-10 h-10 items-center justify-center mr-4"
            >
              <Ionicons name="arrow-back" size={24} color="#78716c" />
            </Pressable>
            <Text className="text-3xl font-light text-stone-800">
              Notifications
            </Text>
          </View>

          {/* Permission Status */}
          {!notifications.permissionGranted && (
            <View className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
              <View className="flex-row items-center mb-3">
                <Ionicons name="warning" size={20} color="#f59e0b" />
                <Text className="text-amber-800 font-medium ml-2">
                  Notifications Disabled
                </Text>
              </View>
              <Text className="text-amber-700 text-sm mb-4">
                Enable notifications to receive routine reminders and phase change alerts.
              </Text>
              <Pressable
                onPress={handlePermissionRequest}
                className="bg-amber-400 rounded-xl py-3 px-4 items-center"
              >
                <Text className="text-white font-medium">Enable Notifications</Text>
              </Pressable>
            </View>
          )}

          {/* Morning Routine */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-4">
              Morning Routine Reminder
            </Text>
            
            <View className="bg-white rounded-2xl border border-stone-300">
              <View className="p-4 border-b border-stone-200">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-stone-800 font-medium">Enable morning reminders</Text>
                    <Text className="text-stone-600 text-sm">
                      Daily reminder for your AM skincare routine
                    </Text>
                  </View>
                  <Switch
                    value={notifications.morningRoutineEnabled}
                    onValueChange={(value) => updateNotificationSettings({ morningRoutineEnabled: value })}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={notifications.morningRoutineEnabled ? "#e07a5f" : "#a8a29e"}
                    disabled={!notifications.permissionGranted}
                  />
                </View>
              </View>
              
              {notifications.morningRoutineEnabled && (
                <Pressable
                  onPress={() => setShowMorningPicker(true)}
                  className="p-4 flex-row items-center justify-between"
                  disabled={!notifications.permissionGranted}
                >
                  <View className="flex-row items-center">
                    <Ionicons name="time" size={20} color="#78716c" />
                    <Text className="text-stone-800 font-medium ml-3">Reminder time</Text>
                  </View>
                  <Text className="text-terracotta-600 font-medium">
                    {formatTime(morningTime)}
                  </Text>
                </Pressable>
              )}
            </View>

            {showMorningPicker && (
              <DateTimePicker
                value={morningTime}
                mode="time"
                display="default"
                onChange={onMorningTimeChange}
              />
            )}
          </View>

          {/* Evening Routine */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-4">
              Evening Routine Reminder
            </Text>
            
            <View className="bg-white rounded-2xl border border-stone-300">
              <View className="p-4 border-b border-stone-200">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-stone-800 font-medium">Enable evening reminders</Text>
                    <Text className="text-stone-600 text-sm">
                      Daily reminder for your PM skincare routine
                    </Text>
                  </View>
                  <Switch
                    value={notifications.eveningRoutineEnabled}
                    onValueChange={(value) => updateNotificationSettings({ eveningRoutineEnabled: value })}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={notifications.eveningRoutineEnabled ? "#e07a5f" : "#a8a29e"}
                    disabled={!notifications.permissionGranted}
                  />
                </View>
              </View>
              
              {notifications.eveningRoutineEnabled && (
                <Pressable
                  onPress={() => setShowEveningPicker(true)}
                  className="p-4 flex-row items-center justify-between"
                  disabled={!notifications.permissionGranted}
                >
                  <View className="flex-row items-center">
                    <Ionicons name="time" size={20} color="#78716c" />
                    <Text className="text-stone-800 font-medium ml-3">Reminder time</Text>
                  </View>
                  <Text className="text-terracotta-600 font-medium">
                    {formatTime(eveningTime)}
                  </Text>
                </Pressable>
              )}
            </View>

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
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-4">
              Phase Change Alerts
            </Text>
            
            <View className="bg-white rounded-2xl p-4 border border-stone-300">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-stone-800 font-medium">Phase change notifications</Text>
                  <Text className="text-stone-600 text-sm">
                    Get notified when your cycle phase changes
                  </Text>
                </View>
                <Switch
                  value={notifications.phaseChangeEnabled}
                  onValueChange={(value) => updateNotificationSettings({ phaseChangeEnabled: value })}
                  trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                  thumbColor={notifications.phaseChangeEnabled ? "#e07a5f" : "#a8a29e"}
                  disabled={!notifications.permissionGranted}
                />
              </View>
            </View>
          </View>

          {/* Info Section */}
          <View className="bg-sand-50 rounded-2xl p-4">
            <Text className="text-sand-800 font-medium mb-3">
              About Notifications
            </Text>
            <View className="space-y-2">
              <View className="flex-row items-start">
                <View className="w-2 h-2 bg-terracotta-400 rounded-full mr-3 mt-2" />
                <Text className="text-sand-700 text-sm flex-1">
                  Routine reminders help you stay consistent with your skincare
                </Text>
              </View>
              <View className="flex-row items-start">
                <View className="w-2 h-2 bg-terracotta-400 rounded-full mr-3 mt-2" />
                <Text className="text-sand-700 text-sm flex-1">
                  Phase alerts notify you when to adjust your routine
                </Text>
              </View>
              <View className="flex-row items-start">
                <View className="w-2 h-2 bg-terracotta-400 rounded-full mr-3 mt-2" />
                <Text className="text-sand-700 text-sm flex-1">
                  Tap notifications to go directly to your routine
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}