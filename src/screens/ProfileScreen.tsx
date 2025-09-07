import React from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { useUserStore } from "../state/userStore";
import { useSettingsStore } from "../state/settingsStore";
import { useRoutineStore } from "../state/routineStore";
import { useTrackingStore } from "../state/trackingStore";
import { useCycleStore } from "../state/cycleStore";
import { AuraBackground } from "../components/ui";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const profile = useUserStore((state) => state.profile);
  const { notifications, updateNotificationSettings } = useSettingsStore();
  const { resetRoutines } = useRoutineStore();
  const { resetEntries } = useTrackingStore();
  const { resetCycleData } = useCycleStore();
  const { resetProfile } = useUserStore();

  const handleNotificationToggle = (setting: string, value: boolean) => {
    updateNotificationSettings({ [setting]: value });
  };

  const handleResetData = () => {
    Alert.alert(
      "Reset All Data",
      "This will permanently delete all your data including routines, tracking entries, and cycle information. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            resetRoutines();
            resetEntries();
            resetCycleData();
            resetProfile();
            Alert.alert("Success", "All data has been reset.");
          },
        },
      ]
    );
  };

  const renderProfileSection = () => (
    <View className="bg-sand-50 rounded-2xl p-6 mb-6">
      <Text className="text-xl font-medium text-stone-800 mb-4">
        Your Profile
      </Text>
      
      <View className="space-y-4">
        <View className="flex-row items-center">
          <View className="w-8 h-8 bg-sand-200 rounded-full items-center justify-center mr-4">
            <Ionicons name="person" size={16} color="#78716c" />
          </View>
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Name</Text>
            <Text className="text-stone-600">{profile?.name || "Not set"}</Text>
          </View>
        </View>
        
        <View className="flex-row items-center">
          <View className="w-8 h-8 bg-sand-200 rounded-full items-center justify-center mr-4">
            <Ionicons name="calendar" size={16} color="#78716c" />
          </View>
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Cycle Length</Text>
            <Text className="text-stone-600">{profile?.averageCycleLength || 28} days</Text>
          </View>
        </View>
        
        <View className="flex-row items-center">
          <View className="w-8 h-8 bg-sand-200 rounded-full items-center justify-center mr-4">
            <Ionicons name="water" size={16} color="#78716c" />
          </View>
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Last Period</Text>
            <Text className="text-stone-600">
              {profile?.lastPeriodDate 
                ? format(new Date(profile.lastPeriodDate), "MMM d, yyyy")
                : "Not set"
              }
            </Text>
          </View>
        </View>
        
        <View className="flex-row items-center">
          <View className="w-8 h-8 bg-sand-200 rounded-full items-center justify-center mr-4">
            <Ionicons name="medical" size={16} color="#78716c" />
          </View>
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Skin Concerns</Text>
            <Text className="text-stone-600">
              {profile?.skinConcerns?.length 
                ? `${profile.skinConcerns.length} selected`
                : "None selected"
              }
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderNotificationSettings = () => (
    <View className="bg-sand-50 rounded-2xl p-6 mb-6">
      <Text className="text-xl font-medium text-stone-800 mb-4">
        Notifications
      </Text>
      
      <View className="space-y-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Morning Routine</Text>
            <Text className="text-stone-600 text-sm">
              Daily reminder at {notifications.morningRoutineTime}
            </Text>
          </View>
          <Switch
            value={notifications.morningRoutineEnabled}
            onValueChange={(value) => handleNotificationToggle("morningRoutineEnabled", value)}
            trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
            thumbColor={notifications.morningRoutineEnabled ? "#e07a5f" : "#a8a29e"}
          />
        </View>
        
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Evening Routine</Text>
            <Text className="text-stone-600 text-sm">
              Daily reminder at {notifications.eveningRoutineTime}
            </Text>
          </View>
          <Switch
            value={notifications.eveningRoutineEnabled}
            onValueChange={(value) => handleNotificationToggle("eveningRoutineEnabled", value)}
            trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
            thumbColor={notifications.eveningRoutineEnabled ? "#e07a5f" : "#a8a29e"}
          />
        </View>
        
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-stone-800 font-medium">Phase Changes</Text>
            <Text className="text-stone-600 text-sm">
              Notify when entering a new cycle phase
            </Text>
          </View>
          <Switch
            value={notifications.phaseChangeEnabled}
            onValueChange={(value) => handleNotificationToggle("phaseChangeEnabled", value)}
            trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
            thumbColor={notifications.phaseChangeEnabled ? "#e07a5f" : "#a8a29e"}
          />
        </View>
      </View>
    </View>
  );

  const renderDataSection = () => (
    <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
      <Text className="text-lg font-semibold text-pearl-800 mb-4">
        Data & Privacy
      </Text>
      
      <View className="space-y-4">
        <Pressable className="flex-row items-center p-4 rounded-2xl bg-white">
          <View className="w-10 h-10 bg-blush-100 rounded-full items-center justify-center mr-4">
            <Ionicons name="download" size={20} color="#f472b6" />
          </View>
          <View className="flex-1">
            <Text className="text-pearl-800 font-medium">Export Data</Text>
            <Text className="text-pearl-600 text-sm">Download your data as JSON</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </Pressable>
        
        <Pressable 
          onPress={handleResetData}
          className="flex-row items-center p-4 rounded-2xl bg-red-50"
        >
          <View className="w-10 h-10 bg-red-100 rounded-full items-center justify-center mr-4">
            <Ionicons name="trash" size={20} color="#dc2626" />
          </View>
          <View className="flex-1">
            <Text className="text-red-600 font-medium">Reset All Data</Text>
            <Text className="text-red-500 text-sm">Permanently delete all information</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#dc2626" />
        </Pressable>
      </View>
    </View>
  );

  const renderAboutSection = () => (
    <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
      <Text className="text-lg font-semibold text-pearl-800 mb-4">
        About Köre
      </Text>
      
      <View className="space-y-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-pearl-800 font-medium">Version</Text>
          <Text className="text-pearl-600">1.0.0</Text>
        </View>
        
        <Pressable className="flex-row items-center justify-between">
          <Text className="text-pearl-800 font-medium">Privacy Policy</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </Pressable>
        
        <Pressable className="flex-row items-center justify-between">
          <Text className="text-pearl-800 font-medium">Terms of Service</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </Pressable>
        
        <Pressable className="flex-row items-center justify-between">
          <Text className="text-pearl-800 font-medium">Contact Support</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </Pressable>
      </View>
    </View>
  );

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6" style={{ paddingTop: insets.top }}>
          <View className="py-6">
            <Text className="aura-title text-3xl mb-2">
              Profile
            </Text>
            <Text className="aura-subtitle">
              Manage your settings and preferences
            </Text>
          </View>
          
          {renderProfileSection()}
          {renderNotificationSettings()}
          {renderDataSection()}
          {renderAboutSection()}
        </ScrollView>
      </SafeAreaView>
    </AuraBackground>
  );
}