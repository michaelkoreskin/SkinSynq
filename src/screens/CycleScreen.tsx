import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { addMonths, subMonths, format } from "date-fns";
import { useUserStore } from "../state/userStore";
import { CycleCalendar } from "../components/ui/CycleCalendar";
import { PhaseIndicator } from "../components/ui/PhaseIndicator";
import { calculateCycleInfo, PHASE_DESCRIPTIONS, getDaysUntilPeriod } from "../utils/cycleCalculations";

export default function CycleScreen() {
  const insets = useSafeAreaInsets();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const profile = useUserStore((state) => state.profile);

  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const daysUntilPeriod = profile?.lastPeriodDate && profile?.averageCycleLength
    ? getDaysUntilPeriod(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const handlePreviousMonth = () => {
    setCurrentMonth(prev => subMonths(prev, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => addMonths(prev, 1));
  };

  const handleDatePress = (date: Date) => {
    // TODO: Navigate to day detail or log entry
    console.log("Date pressed:", date);
  };

  return (
    <SafeAreaView className="flex-1 bg-pearl-50">
      <ScrollView className="flex-1 px-6" style={{ paddingTop: insets.top }}>
        <View className="py-6">
          <Text className="text-3xl font-bold text-pearl-800 mb-2">
            Your Cycle
          </Text>
          <Text className="text-base text-pearl-600">
            Track and understand your menstrual cycle
          </Text>
        </View>

        {/* Current Phase Info */}
        {cycleInfo && (
          <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
            <View className="items-center mb-4">
              <PhaseIndicator phase={cycleInfo.phase} size="lg" />
            </View>
            
            <Text className="text-center text-pearl-600 mb-4 leading-6">
              {PHASE_DESCRIPTIONS[cycleInfo.phase]}
            </Text>
            
            <View className="flex-row justify-between items-center bg-pearl-50 rounded-2xl p-4">
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-pearl-800">
                  {cycleInfo.day}
                </Text>
                <Text className="text-xs text-pearl-600 text-center">
                  cycle day
                </Text>
              </View>
              <View className="w-px h-8 bg-pearl-300" />
              <View className="items-center flex-1">
                <Text className="text-2xl font-bold text-pearl-800">
                  {daysUntilPeriod}
                </Text>
                <Text className="text-xs text-pearl-600 text-center">
                  days until period
                </Text>
              </View>
            </View>
          </View>
        )}
        
        {/* Calendar Navigation */}
        <View className="flex-row items-center justify-between mb-4">
          <Pressable
            onPress={handlePreviousMonth}
            className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-soft"
          >
            <Ionicons name="chevron-back" size={20} color="#757575" />
          </Pressable>
          
          <Text className="text-lg font-semibold text-pearl-800">
            {format(currentMonth, "MMMM yyyy")}
          </Text>
          
          <Pressable
            onPress={handleNextMonth}
            className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-soft"
          >
            <Ionicons name="chevron-forward" size={20} color="#757575" />
          </Pressable>
        </View>

        {/* Calendar View */}
        {profile?.lastPeriodDate && profile?.averageCycleLength && (
          <View className="mb-6">
            <CycleCalendar
              currentDate={currentMonth}
              lastPeriodDate={profile.lastPeriodDate}
              cycleLength={profile.averageCycleLength}
              onDatePress={handleDatePress}
            />
          </View>
        )}

        {/* Cycle Insights */}
        <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
          <Text className="text-lg font-semibold text-pearl-800 mb-4">
            Cycle Insights
          </Text>
          
          <View className="space-y-4">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-blush-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="calendar" size={16} color="#f472b6" />
              </View>
              <View className="flex-1">
                <Text className="text-pearl-800 font-medium">Average Cycle</Text>
                <Text className="text-pearl-600 text-sm">
                  {profile?.averageCycleLength || 28} days
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-blush-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="water" size={16} color="#f472b6" />
              </View>
              <View className="flex-1">
                <Text className="text-pearl-800 font-medium">Last Period</Text>
                <Text className="text-pearl-600 text-sm">
                  {profile?.lastPeriodDate 
                    ? format(new Date(profile.lastPeriodDate), "MMM d, yyyy")
                    : "Not set"
                  }
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-blush-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="trending-up" size={16} color="#f472b6" />
              </View>
              <View className="flex-1">
                <Text className="text-pearl-800 font-medium">Phase Progress</Text>
                <Text className="text-pearl-600 text-sm">
                  {cycleInfo ? Math.round(cycleInfo.phaseProgress * 100) : 0}% through current phase
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}