import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase } from "../../types";

interface IngredientSpotlightCardProps {
  phase: CyclePhase;
  className?: string;
}

export function IngredientSpotlightCard({ phase, className = "" }: IngredientSpotlightCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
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
          icon: "",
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
          icon: "",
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
          icon: "",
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
          icon: "",
          color: "#a8a29e"
        };
    }
  };

  const ingredients = getPhaseIngredients(phase);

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
          Ingredient Spotlight
        </Text>
        <Ionicons
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color="#013220"
        />
      </View>

      {/* Always show ingredient name and preview */}
      <View className="mb-2">
        <Text className="text-base font-medium text-black mb-2">
          {ingredients.keyIngredient}
        </Text>

        {!isExpanded && (
          <Text className="text-sm text-black leading-5">
            {getPreview(ingredients.description)}
          </Text>
        )}
      </View>

      {/* Expanded content */}
      {isExpanded && (
        <>
          <Text className="text-black leading-6 mb-4">
            {ingredients.description}
          </Text>

          <View className="rounded-xl p-4" style={{ backgroundColor: '#FFFFF7' }}>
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