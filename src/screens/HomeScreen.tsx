import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { useUserStore } from "../state/userStore";
import { useRoutineStore } from "../state/routineStore";
import { CycleDial } from "../components/ui/CycleDial";
import { calculateCycleInfo, PHASE_DESCRIPTIONS, getDaysUntilPeriod } from "../utils/cycleCalculations";
import LearnScreen from "./LearnScreen";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [showLearnModal, setShowLearnModal] = useState(false);
  const profile = useUserStore((state) => state.profile);
  const { getRoutineForPhase, getCompletionRate } = useRoutineStore();

  // Calculate current cycle info
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const daysUntilPeriod = profile?.lastPeriodDate && profile?.averageCycleLength
    ? getDaysUntilPeriod(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  // Get today's routines
  const morningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "morning") : null;
  const eveningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "evening") : null;
  
  const morningCompletion = morningRoutine ? getCompletionRate(morningRoutine.id) : 0;
  const eveningCompletion = eveningRoutine ? getCompletionRate(eveningRoutine.id) : 0;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <SafeAreaView className="flex-1 bg-pearl-50">
      <ScrollView className="flex-1 px-6" style={{ paddingTop: insets.top }}>
        <View className="py-6">
          <Text className="text-4xl font-bold text-warm-800 mb-2">
            {greeting()}{profile?.name ? `, ${profile.name}` : ""}
          </Text>
          <Text className="text-lg text-warm-600 font-medium">
            {format(new Date(), "EEEE, MMMM d")}
          </Text>
        </View>
        
        {/* Cycle Overview Card */}
        {cycleInfo && (
          <View className="bg-white rounded-2xl p-6 mb-6 shadow-card">
            <View className="items-center mb-6">
              <CycleDial
                phase={cycleInfo.phase}
                day={cycleInfo.day}
                progress={cycleInfo.phaseProgress}
                size={180}
              />
            </View>
            
            <Text className="text-center text-warm-600 mb-6 leading-6 font-medium">
              {PHASE_DESCRIPTIONS[cycleInfo.phase]}
            </Text>
            
            <View className="flex-row justify-between items-center bg-pearl-50 rounded-xl p-5">
              <View className="items-center flex-1">
                <Text className="text-3xl font-bold text-warm-800">
                  {cycleInfo.daysUntilNextPhase}
                </Text>
                <Text className="text-sm text-warm-600 text-center font-medium mt-1">
                  days until {cycleInfo.nextPhase}
                </Text>
              </View>
              <View className="w-px h-10 bg-pearl-300" />
              <View className="items-center flex-1">
                <Text className="text-3xl font-bold text-warm-800">
                  {daysUntilPeriod}
                </Text>
                <Text className="text-sm text-warm-600 text-center font-medium mt-1">
                  days until period
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Today's Routine Preview */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-card">
          <View className="flex-row items-center justify-between mb-5">
            <Text className="text-xl font-bold text-warm-800">
              Today's Routine
            </Text>
            <Pressable className="flex-row items-center">
              <Text className="text-blush-500 font-semibold mr-1">View All</Text>
              <Ionicons name="chevron-forward" size={16} color="#f472b6" />
            </Pressable>
          </View>
          
          <View className="space-y-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-blush-100 rounded-xl items-center justify-center mr-4">
                <Ionicons name="sunny" size={20} color="#f472b6" />
              </View>
              <View className="flex-1">
                <Text className="text-warm-800 font-bold">Morning Routine</Text>
                <Text className="text-warm-600 text-sm font-medium">
                  {morningRoutine?.steps.length || 0} steps • {morningCompletion}% complete
                </Text>
              </View>
              <View className={`w-7 h-7 rounded-full border-2 ${
                morningCompletion === 100 
                  ? "bg-blush-400 border-blush-400" 
                  : "border-pearl-300"
              } items-center justify-center`}>
                {morningCompletion === 100 && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-blush-100 rounded-xl items-center justify-center mr-4">
                <Ionicons name="moon" size={20} color="#f472b6" />
              </View>
              <View className="flex-1">
                <Text className="text-warm-800 font-bold">Evening Routine</Text>
                <Text className="text-warm-600 text-sm font-medium">
                  {eveningRoutine?.steps.length || 0} steps • {eveningCompletion}% complete
                </Text>
              </View>
              <View className={`w-7 h-7 rounded-full border-2 ${
                eveningCompletion === 100 
                  ? "bg-blush-400 border-blush-400" 
                  : "border-pearl-300"
              } items-center justify-center`}>
                {eveningCompletion === 100 && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-card">
          <Text className="text-xl font-bold text-warm-800 mb-5">
            Quick Log
          </Text>
          
          <View className="flex-row space-x-4">
            <Pressable className="flex-1 bg-pearl-50 rounded-xl p-5 items-center min-h-[80px] justify-center">
              <View className="w-12 h-12 bg-clear rounded-xl items-center justify-center mb-3">
                <Ionicons name="happy-outline" size={24} color="white" />
              </View>
              <Text className="text-warm-700 font-bold text-sm">Skin</Text>
            </Pressable>
            
            <Pressable className="flex-1 bg-pearl-50 rounded-xl p-5 items-center min-h-[80px] justify-center">
              <View className="w-12 h-12 bg-blush-400 rounded-xl items-center justify-center mb-3">
                <Ionicons name="heart-outline" size={24} color="white" />
              </View>
              <Text className="text-warm-700 font-bold text-sm">Mood</Text>
            </Pressable>
            
            <Pressable className="flex-1 bg-pearl-50 rounded-xl p-5 items-center min-h-[80px] justify-center">
              <View className="w-12 h-12 bg-menstrual rounded-xl items-center justify-center mb-3">
                <Ionicons name="water-outline" size={24} color="white" />
              </View>
              <Text className="text-warm-700 font-bold text-sm">Flow</Text>
            </Pressable>
          </View>
        </View>

        {/* Learn More Section */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-card">
          <Text className="text-xl font-bold text-warm-800 mb-4">
            Learn About Your Cycle
          </Text>
          <Text className="text-warm-600 mb-6 leading-6 font-medium">
            Understand how your hormones affect your skin and discover tips for each phase.
          </Text>
          <Pressable
            onPress={() => setShowLearnModal(true)}
            className="bg-evergreen-500 rounded-xl px-6 py-4 items-center active:bg-evergreen-600 shadow-card"
          >
            <Text className="text-white font-bold">
              Explore Learning Center
            </Text>
          </Pressable>
        </View>

        <LearnScreen 
          visible={showLearnModal} 
          onClose={() => setShowLearnModal(false)} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}