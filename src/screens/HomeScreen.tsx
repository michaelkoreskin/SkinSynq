import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Dimensions } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { useRoutineStore } from "../state/routineStore";
import { useTrackingStore } from "../state/trackingStore";
import { 
  CycleDial, 
  ProductIcon, 
  AuraBackground, 
  SparkleIcon,
  CycleFlowTimeline,
  SkinAnalyticsCard,
  TodaysInsightCard
} from "../components/ui";
import { calculateCycleInfo } from "../utils/cycleCalculations";
import LearnScreen from "./InsightsScreen";

function HomeScreen() {
  const navigation = useNavigation();
  const width = Dimensions.get("window").width;
  const dialSize = Math.round(width * 0.65); // Increased to 65% for better text fit
  const insets = useSafeAreaInsets();
  const [showLearnModal, setShowLearnModal] = useState(false);
  const profile = useUserStore((state) => state.profile);
  const { getRoutineForPhase } = useRoutineStore();
  const trackingEntries = useTrackingStore((state) => state.entries);

  console.log("[HomeScreen] UPDATED VERSION - Dial size:", dialSize, "Width:", width);

  // Calculate current cycle info
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  // Get today's routines
  const morningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "morning") : null;
  const eveningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "evening") : null;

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
              <Ionicons name="reorder-two-outline" size={24} color="#013220" />
            </Pressable>
            <Text className="aura-body-small mb-2">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </Text>
            <Text className="brand-logo">
              köre SkinSync
            </Text>
          </View>
        
        {/* Cycle Dial - Large format matching cycle page */}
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

        {/* Cycle Flow Timeline */}
        {profile?.lastPeriodDate && profile?.averageCycleLength && (
          <View className="mb-6">
            <CycleFlowTimeline
              lastPeriodDate={profile.lastPeriodDate}
              cycleLength={profile.averageCycleLength}
            />
          </View>
        )}

        {/* Today's Skincare Routine */}
        <View className="px-6 mb-8">
          <View className="aura-card">
            <Text className="aura-title-small mb-6">
              Today's Skincare Routine
            </Text>
            
            <View className="flex-row">
              {/* Morning Column */}
              <View className="flex-1 pr-4">
                <Text className="aura-subtitle mb-4">Morning</Text>
                {morningRoutine?.steps.map((step) => (
                  <View key={step.id} className="flex-row items-center mb-3">
                    <ProductIcon 
                      category={step.product.category} 
                      size={20} 
                      color="#a855f7" 
                    />
                    <View className="ml-3 flex-1">
                      <Text className="aura-body-small font-medium">
                        {step.product.brand}
                      </Text>
                      <Text className="aura-body-small">
                        {step.product.name}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
              
              {/* Night Column */}
              <View className="flex-1 pl-4">
                <Text className="aura-subtitle mb-4">Night</Text>
                {eveningRoutine?.steps.map((step) => (
                  <View key={step.id} className="flex-row items-center mb-3">
                    <ProductIcon 
                      category={step.product.category} 
                      size={20} 
                      color="#a855f7" 
                    />
                    <View className="ml-3 flex-1">
                      <Text className="aura-body-small font-medium">
                        {step.product.brand}
                      </Text>
                      <Text className="aura-body-small">
                        {step.product.name}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
            
            {/* Mark as Complete Button */}
            <Pressable className="aura-button mt-6 items-center">
              <Text className="text-black font-medium">
                Mark as Complete
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Skin Focus Section */}
        <View className="px-6 mb-8">
          <View className="aura-card">
            <Text className="aura-title-small mb-4">
              Skin Focus
            </Text>
            <View className="flex-row items-start">
              <View className="w-6 h-6 rounded-full bg-aura-200 items-center justify-center mr-3 mt-1">
                <SparkleIcon size={14} color="#a855f7" />
              </View>
              <Text className="aura-body flex-1">
                {cycleInfo?.phase === "follicular" 
                  ? "Reduce inflammation — strengthen the barrier"
                  : cycleInfo?.phase === "ovulatory"
                  ? "Maintain your glow — protect and hydrate"
                  : cycleInfo?.phase === "luteal"
                  ? "Control oil production — prevent breakouts"
                  : "Gentle care — soothe and repair"
                }
              </Text>
            </View>
          </View>
        </View>

        {/* Skin Analytics Card */}
        {cycleInfo && trackingEntries.length > 0 && (
          <View className="px-6 mb-6">
            <SkinAnalyticsCard 
              entries={trackingEntries}
              currentPhase={cycleInfo.phase}
            />
          </View>
        )}

        {/* Products Linked Section */}
        <View className="px-6 mb-8">
          <View className="aura-card">
            <Text className="aura-title-small mb-6">
              Products Linked
            </Text>
            <View className="flex-row justify-between">
              <View className="items-center">
                <ProductIcon category="treatment" size={32} color="#a855f7" />
                <Text className="aura-body-small mt-2 text-center max-w-[60px]">
                  Glycolic Acid
                </Text>
              </View>
              <View className="items-center">
                <ProductIcon category="serum" size={32} color="#a855f7" />
                <Text className="aura-body-small mt-2 text-center max-w-[60px]">
                  Vitamin C Serum
                </Text>
              </View>
              <View className="items-center">
                <ProductIcon category="moisturizer" size={32} color="#a855f7" />
                <Text className="aura-body-small mt-2 text-center max-w-[60px]">
                  Lightweight moisturizers
                </Text>
              </View>
            </View>
          </View>
        </View>

        <LearnScreen 
          visible={showLearnModal} 
          onClose={() => setShowLearnModal(false)} 
        />
      </ScrollView>
    </SafeAreaView>
    </AuraBackground>
  );
}

export default HomeScreen;