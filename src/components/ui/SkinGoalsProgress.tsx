import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SkinGoal, TrackingEntry, CyclePhase } from "../../types";
import { format, subDays } from "date-fns";

interface SkinGoalsProgressProps {
  skinGoals: SkinGoal[];
  trackingEntries: TrackingEntry[];
  currentPhase: CyclePhase;
  className?: string;
}

export function SkinGoalsProgress({ 
  skinGoals, 
  trackingEntries, 
  currentPhase, 
  className = "" 
}: SkinGoalsProgressProps) {

  const getGoalData = (goal: SkinGoal) => {
    const goalData = {
      clear_breakouts: {
        emoji: "✨",
        title: "Clear Breakouts",
        color: "#013220",
        gradient: ["#f0fdf4", "#dcfce7"],
        metric: "Clear skin days"
      },
      calm_redness: {
        emoji: "🌸",
        title: "Calm Redness", 
        color: "#ec4899",
        gradient: ["#fdf2f8", "#fce7f3"],
        metric: "Calm skin days"
      },
      more_glow: {
        emoji: "✨",
        title: "More Glow",
        color: "#f59e0b", 
        gradient: ["#fffbeb", "#fef3c7"],
        metric: "Radiant skin days"
      },
      even_tone: {
        emoji: "🎯",
        title: "Even Tone",
        color: "#8b5cf6",
        gradient: ["#faf5ff", "#f3e8ff"],
        metric: "Even tone progress"
      },
      hydrate_barrier: {
        emoji: "💧",
        title: "Hydrate Barrier",
        color: "#06b6d4",
        gradient: ["#f0f9ff", "#e0f2fe"],
        metric: "Hydration level"
      },
      oil_control: {
        emoji: "🛡️",
        title: "Oil Control",
        color: "#84cc16",
        gradient: ["#f7fee7", "#ecfccb"],
        metric: "Balanced oil days"
      }
    };
    return goalData[goal];
  };

  const calculateGoalProgress = (goal: SkinGoal, entries: TrackingEntry[]) => {
    if (entries.length === 0) return { progress: 0, trend: "neutral", daysTracked: 0 };

    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = subDays(new Date(), 29 - i);
      return format(date, 'yyyy-MM-dd');
    });

    const relevantEntries = entries.filter(entry => 
      last30Days.includes(entry.date) && (entry.skinCondition || (entry.skinConditions && entry.skinConditions.length > 0))
    );

    if (relevantEntries.length === 0) return { progress: 0, trend: "neutral", daysTracked: 0 };

    let successfulDays = 0;
    
    // Calculate success based on goal type
    relevantEntries.forEach(entry => {
      // Support both old and new format
      const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : []);
      
      switch (goal) {
        case 'clear_breakouts':
          if (conditions.includes('clear')) successfulDays++;
          break;
        case 'calm_redness':
          if (!conditions.includes('irritated') && !conditions.includes('sensitive')) successfulDays++;
          break;
        case 'more_glow':
          if (conditions.includes('clear')) successfulDays++;
          break;
        case 'even_tone':
          if (conditions.includes('clear')) successfulDays++;
          break;
        case 'hydrate_barrier':
          if (!conditions.includes('dry')) successfulDays++;
          break;
        case 'oil_control':
          if (!conditions.includes('oily')) successfulDays++;
          break;
      }
    });

    const progress = Math.round((successfulDays / relevantEntries.length) * 100);
    
    // Calculate trend (comparing first half vs second half of period)
    const midPoint = Math.floor(relevantEntries.length / 2);
    const firstHalf = relevantEntries.slice(0, midPoint);
    const secondHalf = relevantEntries.slice(midPoint);
    
    const firstHalfSuccess = firstHalf.filter(entry => {
      switch (goal) {
        case 'clear_breakouts':
        case 'more_glow':
        case 'even_tone':
          return entry.skinCondition === 'clear';
        case 'calm_redness':
          return entry.skinCondition !== 'irritated' && entry.skinCondition !== 'sensitive';
        case 'hydrate_barrier':
          return entry.skinCondition !== 'dry';
        case 'oil_control':
          return entry.skinCondition !== 'oily';
        default:
          return false;
      }
    }).length;
    
    const secondHalfSuccess = secondHalf.filter(entry => {
      switch (goal) {
        case 'clear_breakouts':
        case 'more_glow':
        case 'even_tone':
          return entry.skinCondition === 'clear';
        case 'calm_redness':
          return entry.skinCondition !== 'irritated' && entry.skinCondition !== 'sensitive';
        case 'hydrate_barrier':
          return entry.skinCondition !== 'dry';
        case 'oil_control':
          return entry.skinCondition !== 'oily';
        default:
          return false;
      }
    }).length;

    const firstHalfRate = firstHalf.length > 0 ? firstHalfSuccess / firstHalf.length : 0;
    const secondHalfRate = secondHalf.length > 0 ? secondHalfSuccess / secondHalf.length : 0;
    
    let trend: "improving" | "declining" | "neutral" = "neutral";
    if (secondHalfRate > firstHalfRate + 0.1) trend = "improving";
    else if (firstHalfRate > secondHalfRate + 0.1) trend = "declining";

    return { progress, trend, daysTracked: relevantEntries.length };
  };

  const getPhaseSpecificTip = (goal: SkinGoal, phase: CyclePhase) => {
    const tips: Record<SkinGoal, Record<CyclePhase, string>> = {
      clear_breakouts: {
        menstrual: "Gentle care prevents irritation that can lead to breakouts",
        follicular: "Perfect time for targeted acne treatments",
        ovulatory: "Maintain clear skin with consistent routine",
        luteal: "Focus on prevention - oil control is key"
      },
      more_glow: {
        menstrual: "Hydration is the foundation of healthy glow",
        follicular: "Vitamin C and exfoliation boost radiance",
        ovulatory: "Your natural glow is at its peak!",
        luteal: "Combat dullness with hydrating masks"
      },
      oil_control: {
        menstrual: "Oil production is naturally lower now",
        follicular: "Prepare for increased oil with gentle BHA",
        ovulatory: "Some oil contributes to healthy glow",
        luteal: "Peak oil control time - use niacinamide"
      },
      calm_redness: {
        menstrual: "Use anti-inflammatory ingredients to calm sensitivity",
        follicular: "Gentle actives can help without irritation",
        ovulatory: "Maintain calm with consistent gentle routine",
        luteal: "Hormones may increase sensitivity - use soothing products"
      },
      even_tone: {
        menstrual: "Focus on healing and preventing new dark spots",
        follicular: "Great time for vitamin C and gentle brightening",
        ovulatory: "Protect your progress with high SPF",
        luteal: "Prevent new pigmentation from breakouts"
      },
      hydrate_barrier: {
        menstrual: "Perfect time for intensive barrier repair",
        follicular: "Build strong foundation before actives",
        ovulatory: "Maintain healthy barrier with consistent hydration",
        luteal: "Support barrier against hormonal stress"
      }
    };
    return tips[goal]?.[phase] || "Stay consistent with your routine";
  };

  if (skinGoals.length === 0) {
    return (
      <View className={`bg-blush-50 rounded-2xl p-6 shadow-elevated ${className}`}>
        <View className="items-center py-8">
          <Text className="text-4xl mb-4">🎯</Text>
          <Text className="text-xl font-bold text-black mb-2">Set Your Skin Goals</Text>
          <Text className="text-sm text-black/60 text-center mb-4">
            Track your progress toward clearer, healthier skin
          </Text>
          <Pressable className="bg-aura-500 rounded-2xl px-6 py-3">
            <Text className="text-white font-medium">Set Goals</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View className={className}>
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center">
          <View className="w-12 h-12 bg-purple-100 rounded-2xl items-center justify-center mr-4">
            <Text className="text-2xl">🎯</Text>
          </View>
          <View>
            <Text className="text-xl font-bold text-black">Your Goals</Text>
            <Text className="text-sm text-black/60">Track your skin progress</Text>
          </View>
        </View>
      </View>

      <View className="space-y-4">
        {skinGoals.map(goal => {
          const goalData = getGoalData(goal);
          const progress = calculateGoalProgress(goal, trackingEntries);
          const phaseTip = getPhaseSpecificTip(goal, currentPhase);

          return (
            <LinearGradient
              key={goal}
              colors={goalData.gradient as any}
              className="rounded-2xl p-5 shadow-elevated"
            >
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <Text className="text-3xl mr-3">{goalData.emoji}</Text>
                  <View>
                    <Text className="text-lg font-bold text-black">{goalData.title}</Text>
                    <Text className="text-sm text-black/60">
                      {progress.daysTracked} days tracked
                    </Text>
                  </View>
                </View>
                <View className="items-end">
                  <Text className="text-2xl font-bold" style={{ color: goalData.color }}>
                    {progress.progress}%
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons 
                      name={
                        progress.trend === "improving" ? "trending-up" : 
                        progress.trend === "declining" ? "trending-down" : "remove"
                      } 
                      size={14} 
                      color={
                        progress.trend === "improving" ? "#013220" : 
                        progress.trend === "declining" ? "#ef4444" : "#6b7280"
                      } 
                    />
                    <Text className="text-xs text-black/60 ml-1">
                      {progress.trend === "improving" ? "Improving" : 
                       progress.trend === "declining" ? "Needs attention" : "Stable"}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Progress Bar */}
              <View className="bg-white/60 rounded-full h-3 mb-4">
                <View 
                  className="h-3 rounded-full"
                  style={{ 
                    width: `${progress.progress}%`,
                    backgroundColor: goalData.color
                  }}
                />
              </View>

              {/* Phase-specific tip */}
              <View className="bg-white/60 rounded-2xl p-3">
                <Text className="text-sm font-medium text-black mb-1">
                  {currentPhase.charAt(0).toUpperCase() + currentPhase.slice(1)} Phase Tip:
                </Text>
                <Text className="text-sm text-black/80">
                  {phaseTip}
                </Text>
              </View>
            </LinearGradient>
          );
        })}
      </View>

      {/* Overall Progress Summary */}
      <View className="bg-white rounded-xl p-4 mt-4">
        <Text className="text-lg font-bold text-black mb-4">Overall Progress</Text>
        <View className="flex-row justify-between">
          <View className="items-center">
            <Text className="text-2xl font-bold text-[#013220]">
              {Math.round(skinGoals.reduce((acc, goal) => 
                acc + calculateGoalProgress(goal, trackingEntries).progress, 0) / skinGoals.length)}%
            </Text>
            <Text className="text-sm text-black/60">Average</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-blue-600">
              {skinGoals.filter(goal => 
                calculateGoalProgress(goal, trackingEntries).trend === "improving"
              ).length}
            </Text>
            <Text className="text-sm text-black/60">Improving</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-purple-600">
              {trackingEntries.length}
            </Text>
            <Text className="text-sm text-black/60">Days tracked</Text>
          </View>
        </View>
      </View>
    </View>
  );
}