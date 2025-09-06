import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Dimensions } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { addMonths, subMonths, format } from "date-fns";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { CycleCalendar, PhaseKitBuilder, CycleDial, TodaysRoutineCard, PhaseProductsCarousel } from "../components/ui";

import { calculateCycleInfo, PHASE_DESCRIPTIONS, getDaysUntilPeriod } from "../utils/cycleCalculations";

export default function CycleScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const width = Dimensions.get("window").width;
  const dialSize = Math.round(width * 0.5);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(false);
  const profile = useUserStore((state) => state.profile);

  // Show welcome message for new users who just completed onboarding
  useEffect(() => {
    if (profile?.hasCompletedOnboarding) {
      setShowWelcomeMessage(true);
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        setShowWelcomeMessage(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [profile?.hasCompletedOnboarding]);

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
    <SafeAreaView className="flex-1 bg-ivory">
      <ScrollView className="flex-1" style={{ paddingTop: insets.top }}>
        {/* Header with Menu */}
        <View className="flex-row items-center justify-between px-6 py-2">
          <View className="flex-1" />
          <View className="flex-1 items-end">
            <Pressable 
              onPress={() => (navigation as any).navigate("ProfileMenu")}
              className="p-2"
            >
              <Ionicons name="menu" size={24} color="#78716c" />
            </Pressable>
          </View>
        </View>

        {/* Date and Brand Logo */}
        <View className="items-center mb-6 px-6">
          <Text className="text-base text-stone-600 mb-2">
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </Text>
          <Text 
            style={{
              fontFamily: 'serif',
              fontSize: 28,
              letterSpacing: -0.5,
              color: '#292524',
              textAlign: 'center'
            }}
          >
            köre
          </Text>
        </View>

        {/* Cycle Dial - Scaled down and centered (50% width) */}
        {cycleInfo && (
          <View className="items-center justify-center mb-6" style={{ minHeight: Math.round(width * 0.7) }}>
            <CycleDial
              phase={cycleInfo.phase}
              day={cycleInfo.day}
              size={dialSize}
              showDescription={false}
              cycleLength={profile?.averageCycleLength || 28}
            />
          </View>
        )}

        {/* Today's Skincare Routine */}
        <View className="px-6 mb-6">
          <TodaysRoutineCard />
        </View>

        {/* Phase Products Carousel */}
        {cycleInfo && (
          <PhaseProductsCarousel 
            phase={cycleInfo.phase}
            className="mb-6"
          />
        )}

        {/* Welcome Message */}
        {showWelcomeMessage && (
          <View className="bg-terracotta-50 border border-terracotta-200 rounded-2xl p-4 mb-6">
            <View className="flex-row items-center mb-2">
              <View className="w-8 h-8 bg-terracotta-400 rounded-full items-center justify-center mr-3">
                <Ionicons name="checkmark" size={16} color="white" />
              </View>
              <Text className="text-terracotta-800 font-medium text-lg">
                Your phase kit is ready! 🎉
              </Text>
            </View>
            <Text className="text-terracotta-700 text-sm leading-5">
              Welcome to your personalized cycle tracking. Your skincare routine will now adapt to your hormonal phases.
            </Text>
          </View>
        )}

        {/* Current Phase Info */}
        {cycleInfo && (
          <View className="bg-sand-50 rounded-2xl p-6 mb-6">
            <Text className="text-center text-stone-600 mb-4 leading-6">
              {PHASE_DESCRIPTIONS[cycleInfo.phase]}
            </Text>
            
            <View className="flex-row justify-between items-center bg-white rounded-xl p-4">
              <View className="items-center flex-1">
                <Text className="text-2xl font-medium text-stone-800">
                  {cycleInfo.day}
                </Text>
                <Text className="text-xs text-stone-600 text-center">
                  cycle day
                </Text>
              </View>
              <View className="w-px h-8 bg-stone-300" />
              <View className="items-center flex-1">
                <Text className="text-2xl font-medium text-stone-800">
                  {daysUntilPeriod}
                </Text>
                <Text className="text-xs text-stone-600 text-center">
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

        {/* Phase Kit Builder */}
        {cycleInfo && (
          <View className="mb-6">
            <PhaseKitBuilder 
              phase={cycleInfo.phase}
              onProductSelect={(productId) => {
                console.log("Selected product:", productId);
                // TODO: Navigate to product details or add to shelf
              }}
            />
          </View>
        )}

        {/* Cycle Insights */}
        <View className="bg-sand-50 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-medium text-stone-800 mb-4">
            Cycle Insights
          </Text>
          
          <View className="space-y-4">
            <View className="flex-row items-center">
              <View className="w-6 h-6 bg-sand-200 rounded-full items-center justify-center mr-3">
                <Ionicons name="calendar" size={12} color="#78716c" />
              </View>
              <View className="flex-1">
                <Text className="text-stone-800 font-medium">Average Cycle</Text>
                <Text className="text-stone-600 text-sm">
                  {profile?.averageCycleLength || 28} days
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-6 h-6 bg-sand-200 rounded-full items-center justify-center mr-3">
                <Ionicons name="water" size={12} color="#78716c" />
              </View>
              <View className="flex-1">
                <Text className="text-stone-800 font-medium">Last Period</Text>
                <Text className="text-stone-600 text-sm">
                  {profile?.lastPeriodDate 
                    ? format(new Date(profile.lastPeriodDate), "MMM d, yyyy")
                    : "Not set"
                  }
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-6 h-6 bg-sand-200 rounded-full items-center justify-center mr-3">
                <Ionicons name="trending-up" size={12} color="#78716c" />
              </View>
              <View className="flex-1">
                <Text className="text-stone-800 font-medium">Phase Progress</Text>
                <Text className="text-stone-600 text-sm">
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