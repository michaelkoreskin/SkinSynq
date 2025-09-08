import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Dimensions } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { addMonths, subMonths, format } from "date-fns";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { useTrackingStore } from "../state/trackingStore";
import { useShelfStore } from "../state/shelfStore";
import { 
  CycleCalendar, 
  CycleDial, 
  AuraBackground,
  SkinTrackingCard,
  EnhancedSkincareInsights,
  SkinAnalyticsCard,
  PredictiveInsightsCard,
  PhaseProductRecommendations,
  SkinGoalsProgress,
  HormonalEducationHub
} from "../components/ui";

import { calculateCycleInfo, getDaysUntilPeriod } from "../utils/cycleCalculations";

export default function CycleScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const width = Dimensions.get("window").width;
  const dialSize = Math.round(width * 0.65); // Increased to 65% for better text fit
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(false);
  const profile = useUserStore((state) => state.profile);
  const trackingEntries = useTrackingStore((state) => state.entries);
  const shelfProducts = useShelfStore((state) => state.products);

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
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          {/* Date and Brand Logo with Menu */}
          <View className="items-center mb-6 px-6">
            <Pressable 
              onPress={() => (navigation as any).navigate("ProfileMenu")}
              className="p-2 absolute right-4 top-0"
            >
              <Ionicons name="reorder-two-outline" size={24} color="#7c3aed" />
            </Pressable>
            <Text className="aura-body-small mb-2">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </Text>
            <Text className="brand-logo">
              köre
            </Text>
          </View>

        {/* Cycle Dial - Optimized size for text readability */}
        {cycleInfo && (
          <View className="items-center justify-center mb-6" style={{ minHeight: Math.round(width * 0.75) }}>
            <CycleDial
              phase={cycleInfo.phase}
              day={cycleInfo.day}
              size={dialSize}
              showDescription={true}
              cycleLength={profile?.averageCycleLength || 28}
            />
          </View>
        )}

        {/* Skin Tracking */}
        {cycleInfo && (
          <View className="px-6 mb-6">
            <SkinTrackingCard phase={cycleInfo.phase} />
          </View>
        )}

        {/* Enhanced Skincare Insights */}
        {cycleInfo && (
          <View className="px-6 mb-6">
            <EnhancedSkincareInsights 
              phase={cycleInfo.phase}
              skinType={profile?.skinType}
              skinGoals={profile?.skinGoals || []}
            />
          </View>
        )}

        {/* Skin Analytics */}
        {cycleInfo && trackingEntries.length > 0 && (
          <View className="px-6 mb-6">
            <SkinAnalyticsCard 
              entries={trackingEntries}
              currentPhase={cycleInfo.phase}
            />
          </View>
        )}

        {/* Phase-Specific Product Recommendations */}
        {cycleInfo && shelfProducts.length > 0 && (
          <View className="px-6 mb-6">
            <PhaseProductRecommendations 
              phase={cycleInfo.phase}
              userProducts={shelfProducts}
            />
          </View>
        )}

        {/* Skin Goals Progress */}
        {cycleInfo && profile?.skinGoals && profile.skinGoals.length > 0 && (
          <View className="px-6 mb-6">
            <SkinGoalsProgress 
              skinGoals={profile.skinGoals}
              trackingEntries={trackingEntries}
              currentPhase={cycleInfo.phase}
            />
          </View>
        )}

        {/* Hormonal Education Hub */}
        {cycleInfo && (
          <View className="px-6 mb-6">
            <HormonalEducationHub phase={cycleInfo.phase} />
          </View>
        )}

        {/* Predictive Insights */}
        {cycleInfo && (
          <View className="px-6 mb-6">
            <PredictiveInsightsCard 
              currentPhase={cycleInfo.phase}
              daysUntilNextPhase={cycleInfo.daysUntilNextPhase}
              nextPhase={cycleInfo.nextPhase}
            />
          </View>
        )}

        {/* Welcome Message */}
        {showWelcomeMessage && (
          <View className="bg-terracotta-50 border border-terracotta-200 rounded-2xl p-4 mb-6 mx-6">
            <View className="flex-row items-center mb-2">
              <View className="w-8 h-8 bg-terracotta-400 rounded-full items-center justify-center mr-3">
                <Ionicons name="checkmark" size={16} color="white" />
              </View>
              <Text className="text-black font-medium text-lg">
                Welcome to köre! 🎉
              </Text>
            </View>
            <Text className="text-black text-sm leading-5">
              Your personalized cycle tracking is ready. Track your phases and understand your hormonal patterns.
            </Text>
          </View>
        )}

        {/* Quick Stats */}
        {cycleInfo && daysUntilPeriod !== null && (
          <View className="px-6 mb-6">
            <View className="bg-blush-50 rounded-2xl p-4">
              <View className="flex-row justify-center items-center">
                <View className="items-center">
                  <Text className="text-2xl font-medium text-black">
                    {daysUntilPeriod}
                  </Text>
                  <Text className="text-sm text-black text-center">
                    days until period
                  </Text>
                </View>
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
          
          <Text className="text-lg font-semibold text-black">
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
        <View className="bg-sand-50 rounded-2xl p-6 mb-6">
          <Text className="text-xl font-medium text-black mb-4">
            Cycle Insights
          </Text>
          
          <View className="space-y-4">
            <View className="flex-row items-center">
              <View className="w-6 h-6 bg-sand-200 rounded-full items-center justify-center mr-3">
                <Ionicons name="calendar" size={12} color="#78716c" />
              </View>
              <View className="flex-1">
                <Text className="text-black font-medium">Average Cycle</Text>
                <Text className="text-black text-sm">
                  {profile?.averageCycleLength || 28} days
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-6 h-6 bg-sand-200 rounded-full items-center justify-center mr-3">
                <Ionicons name="water" size={12} color="#78716c" />
              </View>
              <View className="flex-1">
                <Text className="text-black font-medium">Last Period</Text>
                <Text className="text-black text-sm">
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
                <Text className="text-black font-medium">Phase Progress</Text>
                <Text className="text-black text-sm">
                  {cycleInfo ? Math.round(cycleInfo.phaseProgress * 100) : 0}% through current phase
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
    </AuraBackground>
  );
}