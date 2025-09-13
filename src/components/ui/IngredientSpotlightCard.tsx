import React from "react";
import { View, Text } from "react-native";
import { CyclePhase } from "../../types";

interface IngredientSpotlightCardProps {
  phase: CyclePhase;
  className?: string;
}

export function IngredientSpotlightCard({ phase, className = "" }: IngredientSpotlightCardProps) {
  
  const getPhaseIngredients = (currentPhase: CyclePhase) => {
    switch (currentPhase) {
      case "menstrual":
        return {
          title: "Gentle Barrier Support",
          keyIngredient: "Ceramides & Squalane",
          description: "Your skin barrier needs extra support during menstruation. These lipids help restore and maintain skin integrity.",
          benefits: [
            "Strengthens compromised skin barrier",
            "Reduces water loss and dryness",
            "Calms irritation and sensitivity",
            "Provides long-lasting hydration"
          ],
          icon: "🌙",
          color: "#e07a5f"
        };
      case "follicular":
        return {
          title: "Active Renewal Power",
          keyIngredient: "Retinoids & Vitamin C",
          description: "Rising estrogen makes your skin more resilient - perfect time for powerful actives that promote renewal.",
          benefits: [
            "Accelerates cell turnover",
            "Brightens and evens skin tone",
            "Stimulates collagen production",
            "Prevents and treats acne"
          ],
          icon: "🌱",
          color: "#d4c4b0"
        };
      case "ovulatory":
        return {
          title: "Antioxidant Protection",
          keyIngredient: "Vitamin C & Niacinamide",
          description: "Your skin is at its peak - protect this radiance with powerful antioxidants that defend against damage.",
          benefits: [
            "Protects against environmental damage",
            "Maintains natural glow",
            "Supports collagen synthesis",
            "Controls oil without over-drying"
          ],
          icon: "✨",
          color: "#f2cc8f"
        };
      case "luteal":
        return {
          title: "Oil Control & Balance",
          keyIngredient: "Niacinamide & Salicylic Acid",
          description: "Progesterone increases oil production - these ingredients help maintain balance without stripping your skin.",
          benefits: [
            "Regulates sebum production",
            "Prevents clogged pores",
            "Reduces inflammation",
            "Maintains skin barrier function"
          ],
          icon: "🔥",
          color: "#a8a29e"
        };
    }
  };

  const ingredients = getPhaseIngredients(phase);

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 shadow-elevated ${className}`}>
      <View className="flex-row items-center mb-4">
        <View 
          className="w-10 h-10 rounded-full items-center justify-center mr-3"
          style={{ backgroundColor: `${ingredients.color}20` }}
        >
          <Text className="text-xl">{ingredients.icon}</Text>
        </View>
        <Text className="text-xl font-medium text-black flex-1">
          Today's Ingredient Spotlight
        </Text>
      </View>
      
      <View className="mb-4">
        <Text className="text-lg font-semibold text-black mb-2">
          {ingredients.keyIngredient}
        </Text>
        <Text className="text-black leading-6 mb-4">
          {ingredients.description}
        </Text>
      </View>

      <View className="bg-white rounded-xl p-4">
        <Text className="text-sm font-semibold text-black mb-3">
          Key Benefits:
        </Text>
        <View className="space-y-2">
          {ingredients.benefits.map((benefit, index) => (
            <View key={index} className="flex-row items-start">
              <View className="w-1.5 h-1.5 bg-stone-400 rounded-full mt-2 mr-3" />
              <Text className="text-sm text-black flex-1 leading-5">
                {benefit}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}