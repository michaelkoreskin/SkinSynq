import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ShelfProduct } from "../../types";
import { checkProductCompatibility } from "../../utils/productCompatibility";

interface ProductCompatibilityCardProps {
  products: ShelfProduct[];
  className?: string;
}

export function ProductCompatibilityCard({ products, className = "" }: ProductCompatibilityCardProps) {
  const compatibility = checkProductCompatibility(products);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBackground = (score: number) => {
    if (score >= 80) return "bg-green-50";
    if (score >= 60) return "bg-yellow-50";
    return "bg-red-50";
  };

  const getInteractionIcon = (type: string) => {
    switch (type) {
      case 'avoid': return 'close-circle';
      case 'caution': return 'warning';
      case 'synergy': return 'checkmark-circle';
      default: return 'information-circle';
    }
  };

  const getInteractionColor = (type: string) => {
    switch (type) {
      case 'avoid': return '#ef4444';
      case 'caution': return '#f59e0b';
      case 'synergy': return '#10b981';
      default: return '#6b7280';
    }
  };

  if (products.length < 2) {
    return (
      <View className={`bg-blush-50 rounded-2xl p-6 ${className}`}>
        <View className="flex-row items-center mb-4">
          <Ionicons name="flask-outline" size={24} color="#e07a5f" />
          <Text className="text-xl font-semibold text-stone-800 ml-3">
            Product Compatibility
          </Text>
        </View>
        <Text className="text-stone-600">
          Add more products to analyze compatibility and interactions.
        </Text>
      </View>
    );
  }

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 ${className}`}>
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center">
          <Ionicons name="flask-outline" size={24} color="#e07a5f" />
          <Text className="text-xl font-semibold text-stone-800 ml-3">
            Compatibility Analysis
          </Text>
        </View>
        <View className={`px-3 py-1 rounded-full ${getScoreBackground(compatibility.score)}`}>
          <Text className={`font-bold ${getScoreColor(compatibility.score)}`}>
            {compatibility.score}/100
          </Text>
        </View>
      </View>

      {/* Overall Status */}
      <View className="bg-white rounded-xl p-4 mb-4">
        <View className="flex-row items-center mb-2">
          <Ionicons 
            name={compatibility.compatible ? "checkmark-circle" : "warning"} 
            size={20} 
            color={compatibility.compatible ? "#10b981" : "#f59e0b"} 
          />
          <Text className="font-semibold text-stone-800 ml-2">
            {compatibility.compatible ? "Generally Compatible" : "Needs Attention"}
          </Text>
        </View>
        <Text className="text-stone-600 text-sm">
          {compatibility.compatible 
            ? "Your products work well together with minor considerations."
            : "Some products may conflict. Review recommendations below."
          }
        </Text>
      </View>

      {/* Interactions */}
      {compatibility.interactions.length > 0 && (
        <View className="mb-4">
          <Text className="font-semibold text-stone-800 mb-3">Ingredient Interactions:</Text>
          <ScrollView className="max-h-32">
            {compatibility.interactions.map((interaction, index) => (
              <View key={index} className="bg-white rounded-xl p-3 mb-2">
                <View className="flex-row items-start">
                  <Ionicons 
                    name={getInteractionIcon(interaction.type) as any} 
                    size={16} 
                    color={getInteractionColor(interaction.type)}
                    style={{ marginTop: 2 }}
                  />
                  <View className="flex-1 ml-3">
                    <Text className="font-medium text-stone-800 text-sm">
                      {interaction.ingredient1.replace('_', ' ')} + {interaction.ingredient2.replace('_', ' ')}
                    </Text>
                    <Text className="text-stone-600 text-xs mt-1">
                      {interaction.reason}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Recommendations */}
      {compatibility.recommendations.length > 0 && (
        <View>
          <Text className="font-semibold text-stone-800 mb-3">Recommendations:</Text>
          {compatibility.recommendations.map((rec, index) => (
            <View key={index} className="flex-row items-start mb-2">
              <View className="w-1.5 h-1.5 bg-blush-400 rounded-full mt-2 mr-3" />
              <Text className="text-stone-700 text-sm flex-1">
                {rec}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}