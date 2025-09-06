import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { useRoutineStore } from "../state/routineStore";
import { CycleDial, ProductIcon } from "../components/ui";
import { calculateCycleInfo } from "../utils/cycleCalculations";
import LearnScreen from "./LearnScreen";

export default function HomeScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [showLearnModal, setShowLearnModal] = useState(false);
  const profile = useUserStore((state) => state.profile);
  const { getRoutineForPhase } = useRoutineStore();

  // Calculate current cycle info
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  // Get today's routines
  const morningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "morning") : null;
  const eveningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "evening") : null;

  return (
    <SafeAreaView className="flex-1 bg-ivory">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header with Menu */}
        <View className="px-6 pt-2 pb-3 flex-row items-center justify-between">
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
        <View className="items-center mb-6">
          <Text className="text-base text-stone-600 mb-2">
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </Text>
          <Text className="text-4xl font-light text-stone-800 tracking-wide">
            köre
          </Text>
        </View>
        
        {/* Cycle Dial */}
        {cycleInfo && (
          <View className="items-center mb-6">
            <CycleDial
              phase={cycleInfo.phase}
              day={cycleInfo.day}
              progress={cycleInfo.phaseProgress}
              size={120}
              showDescription={false}
            />
          </View>
        )}

        {/* Today's Skincare Routine */}
        <View className="px-6 mb-8">
          <View className="bg-sand-50 rounded-2xl p-6">
            <Text className="text-xl font-medium text-stone-800 mb-6">
              Today's Skincare Routine
            </Text>
            
            <View className="flex-row">
              {/* Morning Column */}
              <View className="flex-1 pr-4">
                <Text className="text-lg font-medium text-stone-800 mb-4">Morning</Text>
                {morningRoutine?.steps.map((step) => (
                  <View key={step.id} className="flex-row items-center mb-3">
                    <ProductIcon 
                      category={step.product.category} 
                      size={20} 
                      color="#d4c4b0" 
                    />
                    <View className="ml-3 flex-1">
                      <Text className="text-sm font-medium text-stone-800">
                        {step.product.brand}
                      </Text>
                      <Text className="text-sm text-stone-600">
                        {step.product.name}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
              
              {/* Night Column */}
              <View className="flex-1 pl-4">
                <Text className="text-lg font-medium text-stone-800 mb-4">Night</Text>
                {eveningRoutine?.steps.map((step) => (
                  <View key={step.id} className="flex-row items-center mb-3">
                    <ProductIcon 
                      category={step.product.category} 
                      size={20} 
                      color="#d4c4b0" 
                    />
                    <View className="ml-3 flex-1">
                      <Text className="text-sm font-medium text-stone-800">
                        {step.product.brand}
                      </Text>
                      <Text className="text-sm text-stone-600">
                        {step.product.name}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
            
            {/* Mark as Complete Button */}
            <Pressable className="bg-sand-200 rounded-xl py-3 mt-6 items-center">
              <Text className="text-stone-800 font-medium">
                Mark as Complete
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Skin Focus Section */}
        <View className="px-6 mb-8">
          <Text className="text-xl font-medium text-stone-800 mb-4">
            Skin Focus
          </Text>
          <View className="flex-row items-start">
            <View className="w-6 h-6 rounded-full bg-sand-200 items-center justify-center mr-3 mt-1">
              <Ionicons name="bulb-outline" size={14} color="#78716c" />
            </View>
            <Text className="text-base text-stone-600 flex-1 leading-6">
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

        {/* Products Linked Section */}
        <View className="px-6 mb-8">
          <Text className="text-xl font-medium text-stone-800 mb-6">
            Products Linked
          </Text>
          <View className="flex-row justify-between">
            <View className="items-center">
              <ProductIcon category="treatment" size={32} color="#d4c4b0" />
              <Text className="text-xs text-stone-600 mt-2 text-center max-w-[60px]">
                Glycolic Acid
              </Text>
            </View>
            <View className="items-center">
              <ProductIcon category="serum" size={32} color="#d4c4b0" />
              <Text className="text-xs text-stone-600 mt-2 text-center max-w-[60px]">
                Vitamin C Serum
              </Text>
            </View>
            <View className="items-center">
              <ProductIcon category="moisturizer" size={32} color="#d4c4b0" />
              <Text className="text-xs text-stone-600 mt-2 text-center max-w-[60px]">
                Lightweight moisturizers
              </Text>
            </View>
          </View>
        </View>

        <LearnScreen 
          visible={showLearnModal} 
          onClose={() => setShowLearnModal(false)} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}