import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { CyclePhase } from "../../types";
import { useNavigation } from "@react-navigation/native";

interface HormonalEducationHubProps {
  phase: CyclePhase;
  className?: string;
}

export function HormonalEducationHub({ phase, className = "" }: HormonalEducationHubProps) {
  const navigation = useNavigation();
  const [selectedTip, setSelectedTip] = useState(0);

  const getPhaseEducation = (currentPhase: CyclePhase) => {
    const education = {
      menstrual: {
        emoji: "🌙",
        color: "#dc2626",
        gradient: ["#fef2f2", "#fce7f3"],
        didYouKnow: "Your skin's pH is slightly higher during menstruation, making it more sensitive to harsh ingredients.",
        quickTips: [
          "Estrogen and progesterone are at their lowest levels",
          "Your pain tolerance is also lower during this phase",
          "Skin barrier function is compromised - focus on repair",
          "Iron levels may be low - consider iron-rich foods"
        ],
        mythBuster: {
          myth: "You should avoid all skincare during your period",
          truth: "Your skin needs extra gentle care, not complete avoidance of skincare."
        }
      },
      follicular: {
        emoji: "🌱",
        color: "#16a34a",
        gradient: ["#f0fdf4", "#dcfce7"],
        didYouKnow: "Rising estrogen increases collagen production by up to 30%, making this the best time for anti-aging treatments.",
        quickTips: [
          "Estrogen levels are rising, improving skin resilience",
          "Your metabolism is faster during this phase",
          "Skin can handle stronger active ingredients now",
          "Perfect time to start new skincare products"
        ],
        mythBuster: {
          myth: "More actives always means better results",
          truth: "Even during follicular phase, introduce actives gradually to avoid irritation."
        }
      },
      ovulatory: {
        emoji: "✨",
        color: "#f59e0b",
        gradient: ["#fffbeb", "#fef3c7"],
        didYouKnow: "Peak estrogen levels give you that 'ovulation glow' by increasing blood flow to your skin by 25%.",
        quickTips: [
          "Estrogen is at its peak, maximizing skin benefits",
          "Your skin looks its absolute best right now",
          "Increased confidence is hormonally driven",
          "UV sensitivity may be slightly higher"
        ],
        mythBuster: {
          myth: "You don't need skincare when your skin looks good",
          truth: "Consistent care maintains your glow and prevents future issues."
        }
      },
      luteal: {
        emoji: "🔥",
        color: "#7c3aed",
        gradient: ["#faf5ff", "#f3e8ff"],
        didYouKnow: "Progesterone increases sebum production by up to 500%, which is why breakouts are common before your period.",
        quickTips: [
          "Progesterone dominates, increasing oil production",
          "Water retention can affect skin texture",
          "Cravings are hormonally driven - not lack of willpower",
          "Sleep quality may decrease, affecting skin repair"
        ],
        mythBuster: {
          myth: "Oily skin doesn't need moisturizer",
          truth: "Skipping moisturizer can trigger even more oil production as compensation."
        }
      }
    };
    return education[currentPhase];
  };

  const phaseEducation = getPhaseEducation(phase);

  return (
    <View className={className}>
      <LinearGradient
        colors={phaseEducation.gradient as any}
        className="rounded-3xl p-6 shadow-card"
      >
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <View>
              <Text className="text-xl font-bold text-black" style={{ fontFamily: 'HelveticaNeue-Bold' }}>Learn & Understand</Text>
              <Text className="text-sm text-black/70" style={{ fontFamily: 'HelveticaNeue' }}>Hormone science made simple</Text>
            </View>
          </View>
          <Pressable
            onPress={() => (navigation as any).navigate("Learn")}
            className="bg-white/80 rounded-full px-4 py-2"
          >
            <Text className="text-sm font-medium text-black" style={{ fontFamily: 'HelveticaNeue-Medium' }}>More</Text>
          </Pressable>
        </View>

        {/* Did You Know */}
        <View className="bg-white/60 rounded-2xl p-4 mb-6">
          <View className="flex-row items-center mb-3">
            <Text className="font-bold text-black" style={{ fontFamily: 'HelveticaNeue-Bold' }}>Did You Know?</Text>
          </View>
          <Text className="text-sm text-black leading-relaxed" style={{ fontFamily: 'HelveticaNeue' }}>
            {phaseEducation.didYouKnow}
          </Text>
        </View>

        {/* Quick Tips Carousel */}
        <View className="mb-6">
          <Text className="font-bold text-black mb-3">Quick Science Facts</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / 280);
              setSelectedTip(index);
            }}
          >
            {phaseEducation.quickTips.map((tip, index) => (
              <View key={index} className="bg-white/80 rounded-2xl p-4 mr-3" style={{ width: 280 }}>
                <View className="flex-row items-center mb-2">
                  <View 
                    className="w-6 h-6 rounded-full items-center justify-center mr-2"
                    style={{ backgroundColor: phaseEducation.color + "40" }}
                  >
                    <Text className="text-xs font-bold text-white">{index + 1}</Text>
                  </View>
                  <Text className="font-medium text-black flex-1">Science Fact</Text>
                </View>
                <Text className="text-sm text-black leading-relaxed">
                  {tip}
                </Text>
              </View>
            ))}
          </ScrollView>
          
          {/* Dots indicator */}
          <View className="flex-row justify-center mt-3">
            {phaseEducation.quickTips.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${
                  index === selectedTip ? "bg-black/60" : "bg-black/20"
                }`}
              />
            ))}
          </View>
        </View>

        {/* Myth Buster */}
        <View className="bg-red-50 rounded-2xl p-4">
          <View className="flex-row items-center mb-3">
            <Text className="font-bold text-red-800" style={{ fontFamily: 'HelveticaNeue-Bold' }}>Myth Buster</Text>
          </View>
          <View className="mb-3">
            <Text className="text-sm font-medium text-red-700 mb-1" style={{ fontFamily: 'HelveticaNeue-Medium' }}>Myth:</Text>
            <Text className="text-sm text-red-600 italic" style={{ fontFamily: 'HelveticaNeue' }}>
              "{phaseEducation.mythBuster.myth}"
            </Text>
          </View>
          <View>
            <Text className="text-sm font-medium text-green-700 mb-1" style={{ fontFamily: 'HelveticaNeue-Medium' }}>Truth:</Text>
            <Text className="text-sm text-green-600" style={{ fontFamily: 'HelveticaNeue' }}>
              {phaseEducation.mythBuster.truth}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}