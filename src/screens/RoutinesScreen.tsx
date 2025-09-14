import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";

import { useShelfStore } from "../state/shelfStore";
import { RoutineAnalyticsCard, PhaseKitBuilder, ProductCompatibilityCard, AuraBackground, HormonalEducationHub, PhaseProductRecommendations, PhaseProductsCarousel, TodaysRoutineCard, LuxuryButton, CuratedEditButton } from "../components/ui";
import { calculateCycleInfo, PHASE_NAMES } from "../utils/cycleCalculations";

export default function RoutinesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const profile = useUserStore((state) => state.profile);
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
      <ScrollView 
        className="flex-1" 
        style={{ paddingTop: insets.top }}
        contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
      >
        {/* Header */}
        <View className="px-6 py-6">
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-1">
              <Text className="aura-title">
                Routines
              </Text>
            </View>
            <Pressable 
              onPress={() => (navigation as any).navigate("ProfileMenu")}
              className="p-2"
            >
              <Ionicons name="reorder-two-outline" size={24} color="#7c3aed" />
            </Pressable>
          </View>
          <Text className="aura-body">
            Your personalized skincare routines for each cycle phase
          </Text>
        </View>

        {/* Routine Analysis */}
        {cycleInfo && (
          <View className="px-6 mb-8">
            <View className="bg-white rounded-2xl p-6 shadow-elevated">
              <View className="flex-row items-center mb-4">
                <Ionicons name="analytics-outline" size={24} color="#7c3aed" />
                <Text className="aura-subtitle ml-3">
                  {PHASE_NAMES[cycleInfo.phase]} Phase
                </Text>
              </View>
              
              <View className="mb-4">
                <Text className="text-black leading-6 mb-3">
                  Your routines are optimized for the {PHASE_NAMES[cycleInfo.phase]} phase
                </Text>
                
                {/* Completion Stats */}
                <View className="bg-blush-50 rounded-xl p-4">
                  <View className="flex-row justify-between items-center mb-2">
                    <Text className="aura-body-small">This Week's Completion</Text>
                    <Text className="aura-body-small font-semibold text-black">85%</Text>
                  </View>
                  <View className="w-full bg-blush-200 rounded-full h-2">
                    <View className="bg-mystic-500 h-2 rounded-full" style={{ width: '85%' }} />
                  </View>
                </View>
              </View>

              {/* Phase Recommendations */}
              <View className="bg-sage-50 rounded-xl p-4">
                <Text className="aura-body-small font-semibold mb-2">
                  Routine Analytics
                </Text>
                <Text className="aura-body-small leading-5">
                  Track your consistency and see how your skin responds to different phases.
                </Text>
                <Text className="text-sm text-black leading-5 italic" style={{ fontFamily: 'Georgia' }}>
                  {cycleInfo.phase === "menstrual" 
                    ? "This is a time for indulgence in barrier care—think ceramides, chamomile, and nourishing oils."
                    : cycleInfo.phase === "follicular"
                    ? "Your skin is primed for transformation. Embrace potent actives with confidence."
                    : cycleInfo.phase === "ovulatory"
                    ? "Your skin is glowing from within—focus on protection and gentle maintenance."
                    : "Your skin is preparing for renewal. Gentle oil control with thoughtful prevention."
                  }
                </Text>
              </View>
            </View>
            
            {/* Curated Shopping Integration */}
            <CuratedEditButton phase={cycleInfo.phase} />
          </View>
        )}

        {/* Today's Routines - Using TodaysRoutineCard */}
        <View className="px-6 mb-8">
          <TodaysRoutineCard />
        </View>

        {/* Product Analysis - Moved Up */}
        <View className="px-6 mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-black">
              Product Analysis
            </Text>
            <LuxuryButton
              title="Manage Products"
              onPress={() => (navigation as any).navigate("Products")}
              variant="primary"
            />
          </View>
          <ProductCompatibilityCard 
            products={useShelfStore.getState().products || []}
            className="mb-6"
          />
        </View>

        {/* Hormonal Education Hub - Ingredient Guide */}
        {cycleInfo && (
          <View className="px-6 mb-8">
            <HormonalEducationHub phase={cycleInfo.phase} />
          </View>
        )}

        {/* Phase Product Recommendations - Recommended Routine */}
        {cycleInfo && useShelfStore.getState().products && useShelfStore.getState().products.length > 0 && (
          <View className="px-6 mb-8">
            <PhaseProductRecommendations 
              phase={cycleInfo.phase}
              userProducts={useShelfStore.getState().products}
            />
          </View>
        )}

        {/* Your Products - Phase-appropriate products from shelf */}
        {cycleInfo && (
          <View className="px-6 mb-8">
            <PhaseProductsCarousel phase={cycleInfo.phase} />
          </View>
        )}
        
        {/* Enhanced Routine Analytics */}
        <View className="px-6 mb-8">
          <RoutineAnalyticsCard 
            products={useShelfStore.getState().products || []}
            skinConcerns={profile?.skinConcerns || []}
            skinType={profile?.skinType || "normal"}
            className="mb-6"
          />
        </View>

        {/* Phase Kit Builder */}
        {cycleInfo && (
          <View className="px-6 mb-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-xl font-bold text-black">
                Your {cycleInfo.phase.charAt(0).toUpperCase() + cycleInfo.phase.slice(1)} Phase Kit
              </Text>
              <LuxuryButton
                title="Shop Products"
                onPress={() => (navigation as any).navigate("Products")}
                variant="secondary"
              />
            </View>
            <PhaseKitBuilder 
              phase={cycleInfo.phase}
              onProductSelect={(productId) => {
                console.log("Selected product:", productId);
                (navigation as any).navigate("Products");
              }}
            />
          </View>
        )}

        {/* Reset Progress Button */}
        <View className="px-6 mb-8">
          <LuxuryButton
            title="Reset Daily Progress"
            onPress={() => console.log("Reset progress")}
            variant="accent"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
    </AuraBackground>
  );
}