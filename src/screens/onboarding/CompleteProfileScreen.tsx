import React, { useState } from "react";
import { View, Text, Pressable, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../../state/userStore";
import { useCycleStore } from "../../state/cycleStore";
import { useRoutineStore } from "../../state/routineStore";
import { useSettingsStore } from "../../state/settingsStore";
import { Ionicons } from "@expo/vector-icons";
import { generateMockRoutines } from "../../data/mockRoutines";
import { NotificationService } from "../../services/notificationService";
import { AuraBackground } from "../../components/ui";

export default function CompleteProfileScreen() {
  const [isCompleting, setIsCompleting] = useState(false);
  
  const navigation = useNavigation();
  const { profile, updateProfile, completeOnboarding, markFirstLaunchComplete } = useUserStore();
  const { setCycleData } = useCycleStore();
  const { setRoutines } = useRoutineStore();
  const { updateNotificationSettings } = useSettingsStore();

  const calculateCurrentPhase = () => {
    if (!profile?.lastPeriodDate || !profile?.averageCycleLength) {
      return { phase: "menstrual" as const, day: 1 };
    }

    const lastPeriod = new Date(profile.lastPeriodDate);
    const today = new Date();
    const daysSinceLastPeriod = Math.floor(
      (today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24)
    );
    
    const cycleDay = (daysSinceLastPeriod % profile.averageCycleLength) + 1;
    
    // Phase calculation based on typical cycle
    let phase: "menstrual" | "follicular" | "ovulatory" | "luteal";
    if (cycleDay <= 5) {
      phase = "menstrual"; // Reboot
    } else if (cycleDay <= 13) {
      phase = "follicular"; // Reset
    } else if (cycleDay <= 16) {
      phase = "ovulatory"; // Radiance
    } else {
      phase = "luteal"; // Rescue
    }

    return { phase, day: cycleDay };
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    
    try {
      
      // Calculate and set initial cycle data
      const { phase, day } = calculateCurrentPhase();
      const nextPeriodDate = new Date();
      nextPeriodDate.setDate(nextPeriodDate.getDate() + (profile?.averageCycleLength || 28) - day + 1);
      
      setCycleData({
        currentPhase: phase,
        currentDay: day,
        nextPeriodDate: nextPeriodDate.toISOString(),
        cycleHistory: [{
          date: new Date().toISOString(),
          phase,
          day,
        }],
      });

      // Initialize routines
      const routines = generateMockRoutines();
      setRoutines(routines);

      // Complete onboarding
      completeOnboarding();

      // Mark first launch as complete
      markFirstLaunchComplete();

      // Request notification permissions
      try {
        const permissionGranted = await NotificationService.requestPermissions();
        await updateNotificationSettings({ permissionGranted });
        
        if (permissionGranted) {
          // Schedule default evening routine reminder
          await updateNotificationSettings({
            eveningRoutineEnabled: true,
            eveningRoutineTime: "19:30" // 7:30 PM default
          });
        }
      } catch (error) {
        console.error("Error setting up notifications:", error);
      }
      
      // Navigate to main app (Cycle screen)
      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' as never }],
      });
      
    } catch (error) {
      console.error("Error completing profile:", error);
      Alert.alert("Error", "There was an issue setting up your profile. Please try again.");
    } finally {
      setIsCompleting(false);
    }
  };

  return (
    <AuraBackground variant="onboarding">
      <SafeAreaView className="flex-1">
        <View className="flex-1 px-6 justify-center">
        {/* Success Icon */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 bg-blush-100 rounded-full items-center justify-center mb-6">
            <Ionicons name="checkmark-circle" size={48} color="#f472b6" />
          </View>
          
          <Text className="text-3xl font-bold text-black mb-4 text-center">
            Almost ready!
          </Text>
          <Text className="text-base text-black/90 text-center leading-6">
            Your profile is complete. Let's start your hormone-synced skincare journey!
          </Text>
        </View>


        {/* Summary */}
        <View className="bg-white/80 border border-white/30 rounded-2xl p-4 mb-8">
          <Text className="text-aura-600 font-medium mb-2">
            You're all set! 🎉
          </Text>
          <Text className="text-black text-sm mb-2">
            • Skin concerns: {profile?.skinConcerns?.length || 0} selected
          </Text>
          <Text className="text-black text-sm mb-2">
            • Cycle length: {profile?.averageCycleLength || 28} days
          </Text>
          <Text className="text-black text-sm">
            • Ready to start your hormone-synced skincare journey!
          </Text>
        </View>

        {/* Progress Indicator */}
        <View className="flex-row justify-center mb-8">
          {Array.from({ length: 13 }, (_, i) => (
            <View
              key={i}
              className="w-2 h-2 bg-white rounded-full mx-1"
            />
          ))}
        </View>

        {/* Complete Button */}
        <Pressable
          onPress={handleComplete}
          disabled={isCompleting}
          className={`rounded-full px-8 py-4 w-full items-center ${
            isCompleting
              ? "bg-white/40"
              : "bg-white/95 active:bg-white shadow-lg"
          }`}
        >
          <Text className={`font-semibold text-lg ${
            isCompleting ? "text-black/60" : "text-aura-600"
          }`}>
            {isCompleting ? "Setting up..." : "Start Your Journey"}
          </Text>
        </Pressable>
        </View>
      </SafeAreaView>
    </AuraBackground>
  );
}