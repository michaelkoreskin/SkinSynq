import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase } from "../../types";

interface SkincareInsightsCardProps {
  phase: CyclePhase;
  className?: string;
}

export function SkincareInsightsCard({ phase, className = "" }: SkincareInsightsCardProps) {
  
  const getPhaseInsights = (currentPhase: CyclePhase) => {
    switch (currentPhase) {
      case "menstrual":
        return {
          title: "Reboot Phase Focus",
          description: "Your skin is more sensitive during menstruation. Focus on gentle, soothing care.",
          tips: [
            "Use gentle, fragrance-free cleansers",
            "Apply calming ingredients like chamomile or aloe",
            "Avoid harsh actives and exfoliation",
            "Prioritize hydration and barrier repair"
          ],
          icon: "leaf-outline",
          color: "#e07a5f"
        };
      case "follicular":
        return {
          title: "Reset Phase Focus", 
          description: "Rising estrogen makes your skin more resilient. Perfect time for active treatments.",
          tips: [
            "Introduce or increase active ingredients",
            "Try retinoids, AHA/BHA, or vitamin C",
            "Focus on renewal and brightening",
            "Your skin can handle stronger treatments"
          ],
          icon: "flash-outline",
          color: "#d4c4b0"
        };
      case "ovulatory":
        return {
          title: "Radiance Phase Focus",
          description: "Peak estrogen gives you that natural glow. Maintain and protect your skin's strength.",
          tips: [
            "Continue with effective active routine",
            "Focus on antioxidant protection",
            "Maintain hydration for that glow",
            "Don't change what's working well"
          ],
          icon: "sunny-outline",
          color: "#f2cc8f"
        };
      case "luteal":
        return {
          title: "Rescue Phase Focus",
          description: "Progesterone can increase oil production and sensitivity. Focus on prevention and protection.",
          tips: [
            "Use oil-controlling ingredients like niacinamide",
            "Increase hydration to prevent overproduction",
            "Consider spot treatments for breakouts",
            "Gentle exfoliation to prevent clogged pores"
          ],
          icon: "shield-outline",
          color: "#a8a29e"
        };
    }
  };

  const insights = getPhaseInsights(phase);

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 shadow-elevated ${className}`}>
      <View className="flex-row items-center mb-4">
        <View 
          className="w-10 h-10 rounded-full items-center justify-center mr-3"
          style={{ backgroundColor: `${insights.color}20` }}
        >
          <Ionicons name={insights.icon as any} size={20} color={insights.color} />
        </View>
        <Text className="text-xl font-medium text-stone-800 flex-1">
          Today's Skincare Insights
        </Text>
      </View>
      
      <View className="mb-4">
        <Text className="text-lg font-semibold text-stone-800 mb-2">
          {insights.title}
        </Text>
        <Text className="text-stone-600 leading-6 mb-4">
          {insights.description}
        </Text>
      </View>

      <View className="bg-white rounded-xl p-4">
        <Text className="text-sm font-semibold text-stone-800 mb-3">
          Key Focus Areas:
        </Text>
        <View className="space-y-2">
          {insights.tips.map((tip, index) => (
            <View key={index} className="flex-row items-start">
              <View className="w-1.5 h-1.5 bg-stone-400 rounded-full mt-2 mr-3" />
              <Text className="text-sm text-stone-700 flex-1 leading-5">
                {tip}
              </Text>
            </View>
          ))}
        </View>
        </View>
    </View>
  );
}