import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ShelfProduct, SkinConcern } from "../../types";
import { analyzeRoutineEffectiveness, getProductRecommendations } from "../../utils/productCompatibility";

interface RoutineAnalyticsCardProps {
  products: ShelfProduct[];
  skinConcerns: SkinConcern[];
  skinType: string;
  className?: string;
}

export function RoutineAnalyticsCard({ 
  products, 
  skinConcerns, 
  skinType, 
  className = "" 
}: RoutineAnalyticsCardProps) {
  const analysis = analyzeRoutineEffectiveness(products, skinConcerns);
  const recommendations = getProductRecommendations(skinConcerns, skinType, products);

  const getEffectivenessColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getEffectivenessBackground = (score: number) => {
    if (score >= 80) return "bg-green-50";
    if (score >= 60) return "bg-yellow-50";
    return "bg-red-50";
  };

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 ${className}`}>
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center">
          <Ionicons name="analytics-outline" size={24} color="#e07a5f" />
          <Text className="text-xl font-semibold text-stone-800 ml-3">
            Routine Analysis
          </Text>
        </View>
        <View className={`px-3 py-1 rounded-full ${getEffectivenessBackground(analysis.effectiveness)}`}>
          <Text className={`font-bold ${getEffectivenessColor(analysis.effectiveness)}`}>
            {Math.round(analysis.effectiveness)}%
          </Text>
        </View>
      </View>

      {/* Strengths */}
      {analysis.strengths.length > 0 && (
        <View className="mb-4">
          <Text className="font-semibold text-stone-800 mb-3 flex-row items-center">
            <Ionicons name="checkmark-circle" size={16} color="#10b981" />
            <Text className="ml-2">Strengths</Text>
          </Text>
          {analysis.strengths.map((strength, index) => (
            <View key={index} className="flex-row items-center mb-2">
              <View className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3" />
              <Text className="text-stone-700 text-sm flex-1">
                {strength}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Gaps */}
      {analysis.gaps.length > 0 && (
        <View className="mb-4">
          <Text className="font-semibold text-stone-800 mb-3 flex-row items-center">
            <Ionicons name="alert-circle" size={16} color="#f59e0b" />
            <Text className="ml-2">Areas for Improvement</Text>
          </Text>
          {analysis.gaps.map((gap, index) => (
            <View key={index} className="flex-row items-center mb-2">
              <View className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3" />
              <Text className="text-stone-700 text-sm flex-1">
                {gap}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Missing Products */}
      {recommendations.missing.length > 0 && (
        <View className="bg-white rounded-xl p-4">
          <Text className="font-semibold text-stone-800 mb-3">
            Consider Adding:
          </Text>
          {recommendations.missing.map((missing, index) => (
            <View key={index} className="flex-row items-center mb-2">
              <Ionicons name="add-circle-outline" size={16} color="#6b7280" />
              <Text className="text-stone-700 text-sm ml-2 flex-1">
                {missing}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}