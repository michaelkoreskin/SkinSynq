import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { CyclePhase } from "../../types";
import { useNavigation } from "@react-navigation/native";

interface PredictiveInsightsCardProps {
  currentPhase: CyclePhase;
  daysUntilNextPhase: number;
  nextPhase: CyclePhase;
  className?: string;
}

export function PredictiveInsightsCard({ 
  currentPhase, 
  daysUntilNextPhase, 
  nextPhase, 
  className = "" 
}: PredictiveInsightsCardProps) {
  const navigation = useNavigation();

  const getPhaseData = (phase: CyclePhase) => {
    const phaseData = {
      menstrual: {
        emoji: "🌙",
        name: "Reboot",
        color: "#dc2626",
        gradient: ["#fef2f2", "#fce7f3"]
      },
      follicular: {
        emoji: "🌱", 
        name: "Reset",
        color: "#16a34a",
        gradient: ["#f0fdf4", "#dcfce7"]
      },
      ovulatory: {
        emoji: "✨",
        name: "Radiance", 
        color: "#f59e0b",
        gradient: ["#fffbeb", "#fef3c7"]
      },
      luteal: {
        emoji: "🔥",
        name: "Rescue",
        color: "#7c3aed", 
        gradient: ["#faf5ff", "#f3e8ff"]
      }
    };
    return phaseData[phase];
  };

  const getTransitionAdvice = (from: CyclePhase, to: CyclePhase) => {
    const transitions = {
      "menstrual-follicular": {
        title: "Get Ready to Reset",
        advice: "Your skin will become more resilient. Perfect time to reintroduce active ingredients.",
        preparation: [
          "Gradually reduce heavy moisturizers",
          "Prepare vitamin C or retinoid treatments", 
          "Consider gentle exfoliation",
          "Stock up on active ingredients"
        ]
      },
      "follicular-ovulatory": {
        title: "Maintain Your Progress", 
        advice: "Your skin is about to reach peak radiance. Focus on protection and maintenance.",
        preparation: [
          "Continue current active routine",
          "Increase antioxidant protection",
          "Ensure high SPF coverage",
          "Maintain hydration levels"
        ]
      },
      "ovulatory-luteal": {
        title: "Prepare for Changes",
        advice: "Oil production may increase. Get ready with oil-control strategies.",
        preparation: [
          "Stock up on niacinamide products",
          "Prepare clay masks for weekly use",
          "Switch to lighter moisturizers",
          "Have spot treatments ready"
        ]
      },
      "luteal-menstrual": {
        title: "Gentle Transition Ahead",
        advice: "Your skin will become more sensitive. Prepare gentle, soothing products.",
        preparation: [
          "Reduce active ingredient frequency",
          "Stock up on barrier repair products",
          "Prepare gentle, fragrance-free cleansers",
          "Have calming serums ready"
        ]
      }
    };
    
    const key = `${from}-${to}` as keyof typeof transitions;
    return transitions[key] || transitions["menstrual-follicular"];
  };

  const getPotentialChallenges = (phase: CyclePhase) => {
    const challenges = {
      menstrual: [
        { issue: "Increased sensitivity", solution: "Use fragrance-free products" },
        { issue: "Slower healing", solution: "Avoid picking at skin" },
        { issue: "Dryness", solution: "Layer hydrating products" }
      ],
      follicular: [
        { issue: "Over-enthusiasm with actives", solution: "Introduce gradually" },
        { issue: "Purging from new products", solution: "Be patient, it's normal" },
        { issue: "Forgetting sun protection", solution: "Use high SPF daily" }
      ],
      ovulatory: [
        { issue: "Overconfidence in skin", solution: "Maintain consistent routine" },
        { issue: "Trying too many new products", solution: "Stick to what works" },
        { issue: "Neglecting routine", solution: "Your glow needs maintenance" }
      ],
      luteal: [
        { issue: "Hormonal breakouts", solution: "Use targeted spot treatments" },
        { issue: "Increased oil production", solution: "Adjust to lighter products" },
        { issue: "Mood affecting skincare", solution: "Stick to simple routine" }
      ]
    };
    return challenges[phase];
  };

  const currentPhaseData = getPhaseData(currentPhase);
  const nextPhaseData = getPhaseData(nextPhase);
  const transitionAdvice = getTransitionAdvice(currentPhase, nextPhase);
  const upcomingChallenges = getPotentialChallenges(nextPhase);

  return (
    <View className={`bg-white rounded-3xl p-6 shadow-card ${className}`}>
      <View className="flex-row items-center mb-6">
        <View className="w-12 h-12 bg-purple-100 rounded-2xl items-center justify-center mr-4">
          <Text className="text-2xl">🔮</Text>
        </View>
        <View>
          <Text className="text-xl font-bold text-black">Coming Up</Text>
          <Text className="text-sm text-black/60">Prepare for your next phase</Text>
        </View>
      </View>

      {/* Phase Transition Timeline */}
      <View className="bg-stone-50 rounded-2xl p-4 mb-6">
        <View className="flex-row items-center justify-between">
          <View className="items-center">
            <View 
              className="w-12 h-12 rounded-full items-center justify-center mb-2"
              style={{ backgroundColor: currentPhaseData.color + "20" }}
            >
              <Text className="text-2xl">{currentPhaseData.emoji}</Text>
            </View>
            <Text className="text-sm font-bold text-black">{currentPhaseData.name}</Text>
            <Text className="text-xs text-black/60">Current</Text>
          </View>
          
          <View className="flex-1 mx-4">
            <View className="h-1 bg-stone-200 rounded-full">
              <View 
                className="h-1 bg-aura-400 rounded-full"
                style={{ width: `${Math.max(10, 100 - (daysUntilNextPhase / 7) * 100)}%` }}
              />
            </View>
            <Text className="text-center text-xs text-black/60 mt-1">
              {daysUntilNextPhase} days
            </Text>
          </View>
          
          <View className="items-center">
            <View 
              className="w-12 h-12 rounded-full items-center justify-center mb-2"
              style={{ backgroundColor: nextPhaseData.color + "20" }}
            >
              <Text className="text-2xl">{nextPhaseData.emoji}</Text>
            </View>
            <Text className="text-sm font-bold text-black">{nextPhaseData.name}</Text>
            <Text className="text-xs text-black/60">Next</Text>
          </View>
        </View>
      </View>

      {/* Transition Advice */}
      <LinearGradient
        colors={nextPhaseData.gradient as any}
        className="rounded-2xl p-4 mb-6"
      >
        <Text className="font-bold text-black mb-2">{transitionAdvice.title}</Text>
        <Text className="text-sm text-black/80 mb-4">{transitionAdvice.advice}</Text>
        
        <Text className="font-bold text-black mb-2">Prepare Now:</Text>
        {transitionAdvice.preparation.map((item, index) => (
          <View key={index} className="flex-row items-center mb-1">
            <View className="w-1.5 h-1.5 bg-black/40 rounded-full mr-3" />
            <Text className="text-sm text-black/80 flex-1">{item}</Text>
          </View>
        ))}
      </LinearGradient>

      {/* Potential Challenges */}
      <View className="bg-amber-50 rounded-2xl p-4 mb-6">
        <View className="flex-row items-center mb-3">
          <Ionicons name="warning" size={16} color="#f59e0b" />
          <Text className="font-bold text-black ml-2">Watch Out For</Text>
        </View>
        
        {upcomingChallenges.slice(0, 2).map((challenge, index) => (
          <View key={index} className="mb-3">
            <Text className="text-sm font-medium text-amber-800 mb-1">
              {challenge.issue}
            </Text>
            <Text className="text-xs text-amber-700">
              💡 {challenge.solution}
            </Text>
          </View>
        ))}
      </View>

      {/* Action Buttons */}
      <View className="flex-row space-x-3">
        <Pressable 
          onPress={() => (navigation as any).navigate("Products")}
          className="flex-1 bg-aura-100 rounded-2xl py-3 items-center"
        >
          <Text className="font-medium text-aura-700">Shop for Next Phase</Text>
        </Pressable>
        
        <Pressable 
          onPress={() => (navigation as any).navigate("Learn")}
          className="flex-1 bg-stone-100 rounded-2xl py-3 items-center"
        >
          <Text className="font-medium text-stone-700">Learn More</Text>
        </Pressable>
      </View>
    </View>
  );
}