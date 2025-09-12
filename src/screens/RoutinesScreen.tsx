import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { useRoutineStore } from "../state/routineStore";
import { useShelfStore } from "../state/shelfStore";
import { ProductIcon, RoutineAnalyticsCard, PhaseKitBuilder, ProductCompatibilityCard, AuraBackground, HormonalEducationHub, PhaseProductRecommendations, PhaseProductsCarousel } from "../components/ui";
import { calculateCycleInfo, PHASE_NAMES } from "../utils/cycleCalculations";

export default function RoutinesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const profile = useUserStore((state) => state.profile);
  const { getRoutineForPhase, toggleStepCompletion } = useRoutineStore();

  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const morningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "morning") : null;
  const eveningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "evening") : null;

  const handleStepToggle = (routineId: string, stepId: string) => {
    toggleStepCompletion(routineId, stepId);
  };

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
      <ScrollView className="flex-1" style={{ paddingTop: insets.top }}>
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
              <Ionicons name="reorder-two-outline" size={24} color="#78716c" />
            </Pressable>
          </View>
          <Text className="aura-body">
            Your personalized skincare routines for each cycle phase
          </Text>
        </View>

        {/* Routine Analysis */}
        {cycleInfo && (
          <View className="px-6 mb-8">
            <View className="bg-blush-50 rounded-2xl p-6 border border-blush-100">
              <View className="flex-row items-center mb-4">
                <Ionicons name="analytics-outline" size={24} color="#e07a5f" />
                <Text className="aura-subtitle ml-3">
                  {PHASE_NAMES[cycleInfo.phase]} Phase
                </Text>
              </View>
              
              <View className="mb-4">
                <Text className="text-black leading-6 mb-3">
                  Your routines are optimized for the {PHASE_NAMES[cycleInfo.phase]} phase
                </Text>
                
                {/* Completion Stats */}
                <View className="bg-white rounded-xl p-4">
                  <View className="flex-row justify-between items-center mb-2">
                    <Text className="aura-body-small">This Week's Completion</Text>
                    <Text className="aura-body-small font-semibold text-black">85%</Text>
                  </View>
                  <View className="w-full bg-stone-200 rounded-full h-2">
                    <View className="bg-terracotta-400 h-2 rounded-full" style={{ width: '85%' }} />
                  </View>
                </View>
              </View>

              {/* Phase Recommendations */}
              <View className="bg-white rounded-xl p-4">
                <Text className="aura-body-small font-semibold mb-2">
                  Routine Analytics
                </Text>
                <Text className="aura-body-small leading-5">
                  Track your consistency and see how your skin responds to different phases.
                </Text>
                <Text className="text-sm text-black leading-5 italic">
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
          </View>
        )}

        {/* Today's Routines - Moved Up */}
        <View className="px-6 mb-8">
          <View className="bg-blush-50 rounded-2xl p-6">
            <Text className="aura-title-small mb-6">
              Today's Routines
            </Text>
            
            <View className="flex-row">
              {/* Morning Column */}
              <View className="flex-1 pr-4">
                <Text className="aura-subtitle mb-4">Morning</Text>
                {morningRoutine?.steps.map((step) => (
                  <Pressable 
                    key={step.id} 
                    onPress={() => handleStepToggle(morningRoutine.id, step.id)}
                    className="flex-row items-center mb-3"
                  >
                    <View className={`w-4 h-4 rounded-full border mr-3 ${
                      step.completed ? 'bg-terracotta-400 border-terracotta-400' : 'border-stone-400'
                    }`}>
                      {step.completed && (
                        <View className="w-2 h-2 bg-white rounded-full self-center mt-0.5" />
                      )}
                    </View>
                    <ProductIcon 
                      category={step.product.category} 
                      size={18} 
                      color="#d4c4b0" 
                    />
                    <View className="ml-3 flex-1">
                      <Text className={`text-sm font-medium ${
                        step.completed ? 'text-black line-through' : 'text-black'
                      }`}>
                        {step.product.brand}
                      </Text>
                      <Text className={`text-sm ${
                        step.completed ? 'text-black line-through' : 'text-black'
                      }`}>
                        {step.product.name}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
              
              {/* Night Column */}
              <View className="flex-1 pl-4">
                <Text className="aura-subtitle mb-4">Night</Text>
                {eveningRoutine?.steps.map((step) => (
                  <Pressable 
                    key={step.id} 
                    onPress={() => handleStepToggle(eveningRoutine.id, step.id)}
                    className="flex-row items-center mb-3"
                  >
                    <View className={`w-4 h-4 rounded-full border mr-3 ${
                      step.completed ? 'bg-terracotta-400 border-terracotta-400' : 'border-stone-400'
                    }`}>
                      {step.completed && (
                        <View className="w-2 h-2 bg-white rounded-full self-center mt-0.5" />
                      )}
                    </View>
                    <ProductIcon 
                      category={step.product.category} 
                      size={18} 
                      color="#d4c4b0" 
                    />
                    <View className="ml-3 flex-1">
                      <Text className={`text-sm font-medium ${
                        step.completed ? 'text-black line-through' : 'text-black'
                      }`}>
                        {step.product.brand}
                      </Text>
                      <Text className={`text-sm ${
                        step.completed ? 'text-black line-through' : 'text-black'
                      }`}>
                        {step.product.name}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
            
            {/* Rationale */}
            {morningRoutine && (
              <View className="mt-6 pt-6 border-t border-stone-200">
                <Text className="aura-body-small leading-6">
                  Complete your routines to track your skin's response to each cycle phase.
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Product Analysis - Moved Up */}
        <View className="px-6 mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold text-black">
              Product Analysis
            </Text>
            <Pressable
              onPress={() => (navigation as any).navigate("Products")}
              className="bg-terracotta-400 rounded-lg px-4 py-2"
            >
              <Text className="text-black font-medium text-sm">
                Manage Products
              </Text>
            </Pressable>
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
              <Pressable
                onPress={() => (navigation as any).navigate("Products")}
                className="bg-aura-500 rounded-lg px-4 py-2"
              >
                <Text className="text-white font-medium text-sm">
                  Shop Products
                </Text>
              </Pressable>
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
          <Pressable className="bg-sand-200 rounded-xl py-3 items-center">
            <Text className="text-black font-medium">
              Reset Daily Progress
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
    </AuraBackground>
  );
}