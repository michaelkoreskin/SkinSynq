import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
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
  TodaysInsightCard,
  IngredientSpotlightCard,
  DaysUntilPeriodCard,
  SkinAnalyticsCard,
  PredictiveInsightsCard,
  DayDetailModal,
  SkinTrendGraph,
  CorrelationInsights,
  HormoneSymptomCorrelations,
  RoutineConsistencyScore,
  ProductImpact,
} from "../components/ui";

import { calculateCycleInfo, getDaysUntilPeriod } from "../utils/cycleCalculations";
import { Dimensions } from "react-native";

export default function HomeScreen() {
  const navigation = useNavigation();
  const width = Dimensions.get("window").width;
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const dialSize = Math.round(width * 0.65);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showDayModal, setShowDayModal] = useState(false);

  const profile = useUserStore((state) => state.profile);
  const trackingEntries = useTrackingStore((state) => state.entries);
  const shelfProducts = useShelfStore((state) => state.products);

  // Show welcome message for new users who just completed onboarding
  useEffect(() => {
    if (profile?.hasCompletedOnboarding) {
      setShowWelcomeMessage(true);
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
    setSelectedDate(date);
    setShowDayModal(true);
  };

  const handleCloseModal = () => {
    setShowDayModal(false);
    setSelectedDate(null);
  };

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}>
          {/* Date and Brand Logo with Menu */}
          <View className="items-center mb-6 px-6">
            <Pressable
              onPress={() => (navigation as any).navigate("ProfileMenu")}
              className="p-2 absolute right-4 top-0"
            >
              <Ionicons name="reorder-two-outline" size={24} color="#013220" />
            </Pressable>
            <Text className="aura-body-small mb-2">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </Text>
            <Text className="brand-logo">
              köre SkinSync
            </Text>
          </View>

          {/* ======================================== */}
          {/* CYCLE CONTENT SECTION (from CycleScreen) */}
          {/* ======================================== */}

          {/* Cycle Dial */}
          {cycleInfo && (
            <View className="items-center justify-center mb-6" style={{ minHeight: Math.round(width * 0.75) }}>
              <CycleDial
                phase={cycleInfo.phase}
                day={cycleInfo.day}
                size={dialSize}
                showDescription={true}
                cycleLength={profile?.averageCycleLength || 28}
                lastPeriodDate={profile?.lastPeriodDate}
              />
            </View>
          )}

          {/* Today's Insight Editorial Card */}
          {cycleInfo && (
            <View className="px-6 mb-6">
              <TodaysInsightCard phase={cycleInfo.phase} />
            </View>
          )}

          {/* Ingredient Spotlight */}
          {cycleInfo && (
            <View className="px-6 mb-6">
              <IngredientSpotlightCard phase={cycleInfo.phase} />
            </View>
          )}

          {/* Days Until Period Tracker */}
          {cycleInfo && daysUntilPeriod !== null && (
            <View className="px-6 mb-6">
              <DaysUntilPeriodCard daysUntilPeriod={daysUntilPeriod} />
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
                  Welcome to köre
                </Text>
              </View>
              <Text className="text-black text-sm leading-5">
                Your personalized cycle tracking is ready. Track your phases and understand your hormonal patterns.
              </Text>
            </View>
          )}

          {/* Calendar Navigation */}
          <View className="px-6">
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
          </View>

          {/* Coming Up Card */}
          {cycleInfo && (
            <View className="px-6 mb-6">
              <PredictiveInsightsCard
                currentPhase={cycleInfo.phase}
                daysUntilNextPhase={cycleInfo.daysUntilNextPhase}
                nextPhase={cycleInfo.nextPhase}
              />
            </View>
          )}

          {/* Skin Analytics Card */}
          {cycleInfo && trackingEntries.length > 0 && (
            <View className="px-6 mb-6">
              <SkinAnalyticsCard
                entries={trackingEntries}
                currentPhase={cycleInfo.phase}
              />
            </View>
          )}

          {/* ======================================== */}
          {/* INSIGHTS CONTENT SECTION (from InsightsScreen) */}
          {/* ======================================== */}

          {/* Section Divider - Insights Start */}
          <View className="px-6 mb-6 mt-4">
            <View className="flex-row items-center">
              <View className="flex-1 h-px bg-black/10" />
              <Text className="mx-4 text-sm font-medium text-black/60 uppercase tracking-wide">
                Your Insights
              </Text>
              <View className="flex-1 h-px bg-black/10" />
            </View>
          </View>

          {/* Skin Trend Graph - First insight element */}
          <View className="px-6 mb-6">
            <SkinTrendGraph entries={trackingEntries} />
          </View>

          {/* Correlation Insights - Second insight element */}
          <View className="px-6 mb-6">
            <CorrelationInsights
              entries={trackingEntries}
              lastPeriodDate={profile?.lastPeriodDate}
              averageCycleLength={profile?.averageCycleLength}
            />
          </View>

          {/* Hormone Symptom Correlations - Third insight element */}
          <View className="px-6 mb-6">
            <HormoneSymptomCorrelations
              entries={trackingEntries}
              lastPeriodDate={profile?.lastPeriodDate}
              averageCycleLength={profile?.averageCycleLength}
            />
          </View>

          {/* Routine Consistency Score - Fourth insight element */}
          <View className="px-6 mb-6">
            <RoutineConsistencyScore />
          </View>

          {/* Product Impact - Fifth insight element */}
          <View className="px-6 mb-6">
            <ProductImpact entries={trackingEntries} products={shelfProducts} />
          </View>

        </ScrollView>

        {/* Day Detail Modal */}
        <DayDetailModal
          date={selectedDate}
          visible={showDayModal}
          onClose={handleCloseModal}
        />
      </SafeAreaView>
    </AuraBackground>
  );
}
