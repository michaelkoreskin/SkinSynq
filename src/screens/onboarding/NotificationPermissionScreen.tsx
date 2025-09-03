import React, { useState } from "react";
import { View, Text, Pressable, Alert, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationPermissionScreen() {
  const navigation = useNavigation();
  const [isRequesting, setIsRequesting] = useState(false);

  const requestPermissions = async () => {
    setIsRequesting(true);
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      
      if (status === "granted") {
        // Set up notification channels for Android
        if (Platform.OS === "android") {
          await Notifications.setNotificationChannelAsync("routine-reminders", {
            name: "Routine Reminders",
            importance: Notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: "#f472b6",
          });
          
          await Notifications.setNotificationChannelAsync("phase-changes", {
            name: "Phase Changes",
            importance: Notifications.AndroidImportance.DEFAULT,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: "#f472b6",
          });
        }
        
        navigation.navigate("CompleteProfile" as never);
      } else {
        Alert.alert(
          "Notifications Disabled",
          "You can still use Köre without notifications, but you'll miss out on helpful reminders. You can enable them later in Settings.",
          [
            { text: "Continue Anyway", onPress: () => navigation.navigate("CompleteProfile" as never) },
            { text: "Try Again", onPress: requestPermissions },
          ]
        );
      }
    } catch (error) {
      console.error("Error requesting notification permissions:", error);
      Alert.alert(
        "Error",
        "There was an issue setting up notifications. You can continue and enable them later in Settings.",
        [{ text: "Continue", onPress: () => navigation.navigate("CompleteProfile" as never) }]
      );
    } finally {
      setIsRequesting(false);
    }
  };

  const skipNotifications = () => {
    navigation.navigate("CompleteProfile" as never);
  };

  return (
    <SafeAreaView className="flex-1 bg-pearl-50">
      <View className="flex-1 px-6 justify-center">
        {/* Icon */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 bg-blush-100 rounded-full items-center justify-center mb-6">
            <Ionicons name="notifications" size={48} color="#f472b6" />
          </View>
          
          <Text className="text-3xl font-bold text-pearl-800 mb-4 text-center">
            Stay on track with reminders
          </Text>
          <Text className="text-base text-pearl-600 text-center leading-6">
            Get gentle reminders for your morning and evening routines, 
            plus notifications when your cycle phase changes.
          </Text>
        </View>

        {/* Benefits */}
        <View className="mb-8">
          <View className="flex-row items-center mb-4">
            <View className="w-8 h-8 bg-blush-100 rounded-full items-center justify-center mr-4">
              <Ionicons name="time" size={16} color="#f472b6" />
            </View>
            <Text className="text-pearl-700 flex-1">
              Never miss your skincare routine
            </Text>
          </View>
          
          <View className="flex-row items-center mb-4">
            <View className="w-8 h-8 bg-blush-100 rounded-full items-center justify-center mr-4">
              <Ionicons name="refresh" size={16} color="#f472b6" />
            </View>
            <Text className="text-pearl-700 flex-1">
              Know when your cycle phase changes
            </Text>
          </View>
          
          <View className="flex-row items-center mb-4">
            <View className="w-8 h-8 bg-blush-100 rounded-full items-center justify-center mr-4">
              <Ionicons name="trending-up" size={16} color="#f472b6" />
            </View>
            <Text className="text-pearl-700 flex-1">
              Build consistent skincare habits
            </Text>
          </View>
        </View>

        {/* Privacy Note */}
        <View className="bg-pearl-100 rounded-2xl p-4 mb-8">
          <Text className="text-pearl-700 text-sm text-center">
            Your data stays private on your device. We only send helpful reminders 
            based on your preferences.
          </Text>
        </View>

        {/* Progress Indicator */}
        <View className="flex-row justify-center mb-8">
          <View className="w-2 h-2 bg-blush-400 rounded-full mx-1" />
          <View className="w-2 h-2 bg-blush-400 rounded-full mx-1" />
          <View className="w-2 h-2 bg-blush-400 rounded-full mx-1" />
          <View className="w-2 h-2 bg-pearl-300 rounded-full mx-1" />
        </View>

        {/* Buttons */}
        <View className="space-y-4">
          <Pressable
            onPress={requestPermissions}
            disabled={isRequesting}
            className={`rounded-full px-8 py-4 w-full items-center ${
              isRequesting ? "bg-pearl-300" : "bg-blush-400 active:bg-blush-500"
            }`}
          >
            <Text className={`font-semibold text-lg ${
              isRequesting ? "text-pearl-500" : "text-white"
            }`}>
              {isRequesting ? "Setting up..." : "Enable Notifications"}
            </Text>
          </Pressable>

          <Pressable
            onPress={skipNotifications}
            disabled={isRequesting}
            className="rounded-full px-8 py-4 w-full items-center"
          >
            <Text className="text-pearl-600 font-medium">
              Skip for now
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}