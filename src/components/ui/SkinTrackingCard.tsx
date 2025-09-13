import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SkinCondition, CyclePhase } from "../../types";
import { useTrackingStore } from "../../state/trackingStore";
import { format } from "date-fns";

interface SkinTrackingCardProps {
  phase: CyclePhase;
  className?: string;
}

export function SkinTrackingCard({ phase, className = "" }: SkinTrackingCardProps) {
  const { logSkinCondition, getEntriesForDate } = useTrackingStore();
  const [selectedCondition, setSelectedCondition] = useState<SkinCondition | null>(null);
  
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayEntry = getEntriesForDate(today)[0];
  const currentCondition = todayEntry?.skinCondition;

  const skinConditions = [
    { 
      id: "clear" as SkinCondition, 
      label: "Clear", 
      emoji: "✨", 
      color: "#10b981",
      description: "Skin looks healthy and radiant"
    },
    { 
      id: "breakout" as SkinCondition, 
      label: "Breakout", 
      emoji: "😔", 
      color: "#ef4444",
      description: "Active blemishes or acne"
    },
    { 
      id: "dry" as SkinCondition, 
      label: "Dry", 
      emoji: "🏜️", 
      color: "#f59e0b",
      description: "Skin feels tight or flaky"
    },
    { 
      id: "oily" as SkinCondition, 
      label: "Oily", 
      emoji: "💧", 
      color: "#3b82f6",
      description: "Excess shine or greasiness"
    },
    { 
      id: "sensitive" as SkinCondition, 
      label: "Sensitive", 
      emoji: "🌸", 
      color: "#ec4899",
      description: "Skin feels reactive or delicate"
    },
    { 
      id: "irritated" as SkinCondition, 
      label: "Irritated", 
      emoji: "🔥", 
      color: "#dc2626",
      description: "Redness, burning, or stinging"
    }
  ];

  const handleConditionSelect = (condition: SkinCondition) => {
    logSkinCondition(today, condition);
    setSelectedCondition(condition);
    
    // Auto-clear selection after animation
    setTimeout(() => setSelectedCondition(null), 1000);
  };

  const getPhaseAdvice = (condition: SkinCondition, currentPhase: CyclePhase) => {
    const advice = {
      menstrual: {
        clear: "Great! Keep using gentle, hydrating products during this sensitive phase.",
        breakout: "This is common during menstruation. Use gentle spot treatments and avoid harsh actives.",
        dry: "Expected during this phase. Focus on barrier repair with ceramides and gentle oils.",
        oily: "Unusual for menstrual phase. Your skin might be overcompensating - add hydration.",
        sensitive: "Very normal! Stick to fragrance-free, gentle products until hormones stabilize.",
        irritated: "Reduce actives immediately. Use soothing ingredients like aloe or chamomile."
      },
      follicular: {
        clear: "Perfect time to maintain or introduce active ingredients while skin is resilient!",
        breakout: "Your skin should be getting clearer. Consider gentle BHA or retinoids.",
        dry: "Rising estrogen should help. Add hyaluronic acid and consider gentle exfoliation.",
        oily: "This might resolve as estrogen rises. Don't over-cleanse - maintain balance.",
        sensitive: "Unusual for this phase. Check if you introduced new products too quickly.",
        irritated: "Scale back actives. Your skin should be more tolerant now - investigate triggers."
      },
      ovulatory: {
        clear: "You're glowing! This is peak skin time - maintain your current routine.",
        breakout: "Unexpected during your glow phase. Check for new triggers or stress factors.",
        dry: "Rare during ovulation. Increase hydration and check if you're over-exfoliating.",
        oily: "Some oil is normal for that healthy glow, but excess might indicate imbalance.",
        sensitive: "Unusual - your skin should be strongest now. Review recent product changes.",
        irritated: "Very unexpected. Stop all actives and focus on gentle, soothing care."
      },
      luteal: {
        clear: "Amazing! You're managing this challenging phase well. Keep it up!",
        breakout: "Common as progesterone rises. Use targeted treatments and oil-control products.",
        dry: "Progesterone can reduce oil production. Balance with lightweight hydration.",
        oily: "Very typical for luteal phase. Use niacinamide and gentle BHA for control.",
        sensitive: "Hormonal sensitivity is normal. Avoid trying new products right now.",
        irritated: "Hormones can trigger this. Simplify routine and use anti-inflammatory ingredients."
      }
    };
    
    return advice[currentPhase][condition];
  };

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 shadow-elevated ${className}`}>
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center">
          <View className="w-12 h-12 bg-aura-100 rounded-2xl items-center justify-center mr-4">
            <Text className="text-2xl">🔍</Text>
          </View>
          <View>
            <Text className="text-xl font-bold text-black">How's Your Skin?</Text>
            <Text className="text-sm text-black/60">Track daily to see patterns</Text>
          </View>
        </View>
        {currentCondition && (
          <View className="bg-aura-50 rounded-full px-3 py-1">
            <Text className="text-xs font-medium text-aura-600">
              Today: {skinConditions.find(c => c.id === currentCondition)?.emoji} {skinConditions.find(c => c.id === currentCondition)?.label}
            </Text>
          </View>
        )}
      </View>

      {/* Quick Log Buttons */}
      <View className="flex-row flex-wrap justify-between mb-6">
        {skinConditions.map((condition) => {
          const isSelected = currentCondition === condition.id;
          const isAnimating = selectedCondition === condition.id;
          
          return (
            <Pressable
              key={condition.id}
              onPress={() => handleConditionSelect(condition.id)}
              className="w-[30%] mb-3"
            >
              <LinearGradient
                colors={isSelected ? [condition.color + "20", condition.color + "10"] : ["#f8f9fa", "#ffffff"]}
                className={`rounded-2xl p-3 items-center border-2 ${
                  isSelected ? "border-opacity-30" : "border-stone-200"
                } ${isAnimating ? "scale-95" : ""}`}
                style={{ borderColor: isSelected ? condition.color : undefined }}
              >
                <Text className="text-2xl mb-1">{condition.emoji}</Text>
                <Text className={`text-xs font-medium text-center ${
                  isSelected ? "text-black" : "text-black/70"
                }`}>
                  {condition.label}
                </Text>
              </LinearGradient>
            </Pressable>
          );
        })}
      </View>

      {/* Today's Advice */}
      {currentCondition && (
        <View className="bg-blush-50 rounded-2xl p-4">
          <View className="flex-row items-center mb-3">
            <Ionicons name="bulb" size={16} color="#e07a5f" />
            <Text className="font-bold text-black ml-2">Today's Insight</Text>
          </View>
          <Text className="text-sm text-black leading-relaxed">
            {getPhaseAdvice(currentCondition, phase)}
          </Text>
        </View>
      )}

      {!currentCondition && (
        <View className="bg-stone-50 rounded-2xl p-4 items-center">
          <Text className="text-sm text-black/60 text-center">
            Tap your skin condition above to get personalized advice for your {phase} phase
          </Text>
        </View>
      )}
    </View>
  );
}