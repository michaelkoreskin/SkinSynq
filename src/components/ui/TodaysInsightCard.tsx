import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase } from "../../types";
import { PHASE_MANTRAS } from "../../utils/cycleCalculations";

interface TodaysInsightCardProps {
  phase: CyclePhase;
  className?: string;
}

export function TodaysInsightCard({ phase, className = "" }: TodaysInsightCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const getPhaseInsights = (currentPhase: CyclePhase) => {
    switch (currentPhase) {
      case "menstrual":
        return {
          title: "Reboot Phase Focus",
          description: "Your skin is more sensitive during menstruation. Focus on gentle, soothing care.",
          insight: "Expected during this phase. Focus on barrier repair with ceramides & gentle oils.",
          tips: [
            "Use gentle, fragrance-free cleansers",
            "Apply calming ingredients like chamomile or aloe",
            "Avoid harsh actives and exfoliation",
            "Prioritize hydration and barrier repair"
          ],
          icon: "",
          color: "#99C99C"
        };
      case "follicular":
        return {
          title: "Reset Phase Focus",
          description: "Rising estrogen makes your skin more resilient. Perfect time for active treatments.",
          insight: "Your skin is resilient now. Embrace potent actives with confidence.",
          tips: [
            "Introduce or increase active ingredients",
            "Try retinoids, AHA/BHA, or vitamin C",
            "Focus on renewal and brightening",
            "Your skin can handle stronger treatments"
          ],
          icon: "",
          color: "#A7D3F2"
        };
      case "ovulatory":
        return {
          title: "Radiance Phase Focus",
          description: "Peak estrogen gives you that natural glow. Maintain and protect your skin's strength.",
          insight: "This is your skin at its absolute best. Protect and celebrate this natural radiance.",
          tips: [
            "Continue with effective active routine",
            "Focus on antioxidant protection",
            "Maintain hydration for that glow",
            "Don't change what's working well"
          ],
          icon: "",
          color: "#1A2A6C"
        };
      case "luteal":
        return {
          title: "Rescue Phase Focus",
          description: "Progesterone can increase oil production and sensitivity. Focus on prevention and protection.",
          insight: "Increased oil production is natural. Focus on balance, not elimination.",
          tips: [
            "Use oil-controlling ingredients like niacinamide",
            "Increase hydration to prevent overproduction",
            "Consider spot treatments for breakouts",
            "Gentle exfoliation to prevent clogged pores"
          ],
          icon: "",
          color: "#013220"
        };
    }
  };

  const insights = getPhaseInsights(phase);

  // Convert hex color to rgba with opacity for background
  const hexToRgba = (hex: string, opacity: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  // Get short preview (first sentence or first 60 characters)
  const getPreview = (text: string) => {
    const firstSentence = text.split('.')[0];
    if (firstSentence.length > 60) {
      return text.substring(0, 60) + '...';
    }
    return firstSentence + '.';
  };

  return (
    <Pressable
      onPress={() => setIsExpanded(!isExpanded)}
      className={`rounded-2xl p-6 shadow-elevated ${className}`}
      style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}
    >
      {/* Header with expand/collapse indicator */}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-lg font-semibold text-black flex-1">
          Why This Phase
        </Text>
        <Ionicons
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color="#013220"
        />
      </View>

      {/* Always show title and preview */}
      <View className="mb-2">
        <Text className="text-base font-medium text-black mb-2">
          {insights.title}
        </Text>

        {!isExpanded && (
          <Text className="text-sm text-black leading-5">
            {getPreview(insights.description)}
          </Text>
        )}
      </View>

      {/* Expanded content */}
      {isExpanded && (
        <>
          {/* Phase Mantra */}
          <View
            className="mb-4 px-4 py-3 rounded-xl"
            style={{ backgroundColor: hexToRgba(insights.color, 0.1) }}
          >
            <Text
              className="mantra-quote text-center"
              style={{
                fontFamily: 'Georgia',
                fontStyle: 'italic',
                fontSize: 16,
                color: 'rgba(0, 0, 0, 0.75)',
                letterSpacing: 0.5
              }}
            >
              "{PHASE_MANTRAS[phase]}"
            </Text>
          </View>

          <Text className="text-black leading-6 mb-4">
            {insights.description}
          </Text>

          <View className="rounded-xl p-4" style={{ backgroundColor: '#FFFFF7' }}>
            <Text className="text-sm font-semibold text-black mb-3">
              Key Focus Areas:
            </Text>
            <View className="space-y-2">
              {insights.tips.map((tip, index) => (
                <View key={index} className="flex-row items-start">
                  <View className="w-1.5 h-1.5 bg-stone-400 rounded-full mt-2 mr-3" />
                  <Text className="text-sm text-black flex-1 leading-5">
                    {tip}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </>
      )}

      {/* Tap to expand hint */}
      {!isExpanded && (
        <Text className="text-xs text-gray-500 mt-2 text-center">
          Tap to read more
        </Text>
      )}
    </Pressable>
  );
}