import React from "react";
import { ScrollView, View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { useUserStore } from "../state/userStore";
import { useTrackingStore } from "../state/trackingStore";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { useAppLogic } from "../hooks/useAppLogic";

import {
  AuraBackground,
  TodaysFocus,
  DoThisToday,
  HeadsUp,
  SkinStory,
  RoutineStreak,
  WhyThisPhaseLink,
  SkinTrendGraph,
  CorrelationInsights,
  HormoneSymptomCorrelations,
  RoutineConsistencyScore,
} from "../components/ui";

import { calculateCycleInfo, getDaysUntilPeriod } from "../utils/cycleCalculations";

export default function NewHomeScreen() {
  const navigation = useNavigation();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const profile = useUserStore((state) => state.profile);
  const trackingEntries = useTrackingStore((state) => state.entries);
  const logic = useAppLogic();

  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const daysUntilPeriod = profile?.lastPeriodDate && profile?.averageCycleLength
    ? getDaysUntilPeriod(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  if (!cycleInfo || !profile) {
    return (
      <AuraBackground variant="soft">
        <SafeAreaView className="flex-1">
          <View className="flex-1 items-center justify-center px-6">
            <Text className="text-center text-black/60 text-base">
              Complete your profile to see personalized insights
            </Text>
          </View>
        </SafeAreaView>
      </AuraBackground>
    );
  }

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="items-center mb-6 px-6">
          <Pressable
            onPress={() => (navigation as any).navigate("ProfileMenu")}
            className="p-2 absolute right-4 top-0"
          >
            <Ionicons name="reorder-two-outline" size={24} color="#013220" />
          </Pressable>
          <Text className="aura-body-small mb-2">
            {format(new Date(), "EEEE, MMMM d")}
          </Text>
          <Text className="brand-logo">
            <Text style={{ fontFamily: 'Butler-Bold' }}>köre </Text>
            <Text style={{ fontFamily: 'Butler-Light' }}>SkinSync</Text>
          </Text>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. Today's Focus - Dial + Guidance + CTA */}
          <TodaysFocus
            phase={cycleInfo.phase}
            cycleDay={cycleInfo.day}
            cycleLength={profile.averageCycleLength || 28}
            lastPeriodDate={profile.lastPeriodDate}
          />

          {/* 2. Do This Today - Max 3 Action Bullets */}
          {logic && (
            <DoThisToday
              phase={cycleInfo.phase}
              shouldUseRetinoid={logic.shouldUseRetinoidToday}
              shouldUseAHA={logic.shouldUseAHAToday}
              shouldUseBHA={logic.shouldUseBHAToday}
            />
          )}

          {/* 3. Heads-Up - What's Coming */}
          {daysUntilPeriod !== null && (
            <HeadsUp
              currentPhase={cycleInfo.phase}
              nextPhase={cycleInfo.nextPhase}
              daysUntilNextPhase={cycleInfo.daysUntilNextPhase}
              daysUntilPeriod={daysUntilPeriod}
            />
          )}

          {/* 4. Skin Score Over Time */}
          <View className="px-6 mb-6">
            <SkinTrendGraph entries={trackingEntries} />
          </View>

          {/* 5. Your Skin Insights */}
          <View className="px-6 mb-6">
            <CorrelationInsights
              entries={trackingEntries}
              lastPeriodDate={profile?.lastPeriodDate}
              averageCycleLength={profile?.averageCycleLength}
            />
          </View>

          {/* 6. Hormone Connections */}
          <View className="px-6 mb-6">
            <HormoneSymptomCorrelations
              entries={trackingEntries}
              lastPeriodDate={profile?.lastPeriodDate}
              averageCycleLength={profile?.averageCycleLength}
            />
          </View>

          {/* 7. Routine Consistency */}
          <View className="px-6 mb-6">
            <RoutineConsistencyScore />
          </View>

          {/* 8. Optional: Learn Link */}
          <WhyThisPhaseLink phase={cycleInfo.phase} />
        </ScrollView>
      </SafeAreaView>
    </AuraBackground>
  );
}
