import React, { useMemo } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase, ProductStep } from "../../types";
import { useUserStore } from "../../state/userStore";
import { useShelfStore } from "../../state/shelfStore";
import { buildPhaseKit, PhaseKitRecommendation, SuggestedProduct } from "../../utils/phaseKitBuilder";

const STEP_ICONS: Record<ProductStep, string> = {
  cleanser: "water",
  treatment: "medical",
  moisturizer: "heart",
  spf: "sunny",
};

const STEP_LABELS: Record<ProductStep, string> = {
  cleanser: "Cleanser",
  treatment: "Treatment", 
  moisturizer: "Moisturizer",
  spf: "SPF",
};

const PHASE_COLORS = {
  menstrual: "bg-red-50 border-red-200",
  follicular: "bg-[#013220]/10 border-green-200", 
  ovulatory: "bg-yellow-50 border-yellow-200",
  luteal: "bg-purple-50 border-purple-200",
};

interface PhaseKitBuilderProps {
  phase: CyclePhase;
  onProductSelect?: (productId: string) => void;
}

export function PhaseKitBuilder({ phase, onProductSelect }: PhaseKitBuilderProps) {
  const profile = useUserStore((state) => state.profile);
  const products = useShelfStore((state) => state.products);
  
  const phaseKit = useMemo(() => {
    if (!profile) return null;
    return buildPhaseKit(products, phase, profile);
  }, [products, phase, profile]);

  if (!phaseKit) return null;

  const getFitScoreColor = (score: number) => {
    if (score >= 1.5) return "text-[#013220]";
    if (score >= 1.0) return "text-yellow-600";
    return "text-red-600";
  };

  const getFitScoreLabel = (score: number) => {
    if (score >= 1.5) return "Great fit";
    if (score >= 1.0) return "Good fit";
    if (score > 0) return "Poor fit";
    return "No product";
  };

  const renderRecommendation = (rec: PhaseKitRecommendation) => (
    <View key={rec.step} className="bg-white rounded-2xl p-4 mb-4 border border-stone-200">
      {/* Step Header */}
      <View className="flex-row items-center mb-3">
        <View className="w-10 h-10 bg-sand-200 rounded-xl items-center justify-center mr-3">
          <Ionicons name={STEP_ICONS[rec.step] as any} size={20} color="#78716c" />
        </View>
        <View className="flex-1">
          <Text className="text-lg font-medium text-black">
            {STEP_LABELS[rec.step]}
          </Text>
          <Text className={`text-sm font-medium ${getFitScoreColor(rec.fitScore)}`}>
            {getFitScoreLabel(rec.fitScore)}
          </Text>
        </View>
      </View>

      {/* Owned Product */}
      {rec.ownedProduct ? (
        <View className="bg-terracotta-50 rounded-xl p-3 mb-3 border border-terracotta-200">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-black font-medium">
                {rec.ownedProduct.name}
              </Text>
              <Text className="text-black text-sm">
                {rec.ownedProduct.brand}
              </Text>
              {rec.ownedProduct.actives.length > 0 && (
                <View className="flex-row flex-wrap mt-2">
                  {rec.ownedProduct.actives.slice(0, 3).map((active) => (
                    <View key={active} className="bg-terracotta-200 rounded-full px-2 py-1 mr-1 mb-1">
                      <Text className="text-black text-xs">
                        {active.replace("_", " ")}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
            <View className="w-6 h-6 bg-terracotta-400 rounded-full items-center justify-center">
              <Ionicons name="checkmark" size={12} color="white" />
            </View>
          </View>
        </View>
      ) : (
        <View className="bg-stone-100 rounded-xl p-3 mb-3 border border-stone-300">
          <Text className="text-black text-center">
            No {rec.step} in your shelf
          </Text>
        </View>
      )}

      {/* Suggested Products */}
      {rec.suggestedProducts.length > 0 && (
        <View>
          <Text className="text-black font-medium mb-2">
            {rec.ownedProduct ? "Alternative suggestions:" : "Recommended products:"}
          </Text>
          {rec.suggestedProducts.map((product) => (
            <SuggestedProductCard 
              key={product.id} 
              product={product} 
              onSelect={onProductSelect}
            />
          ))}
        </View>
      )}
    </View>
  );

  return (
    <View className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)', borderWidth: 1, borderColor: 'rgba(1, 50, 32, 0.2)' }}>
      <View className="flex-row items-center justify-between mb-6">
        <Text className="aura-title-small flex-1 mr-4">
          Your {phase} phase kit
        </Text>
        <View className="bg-white rounded-full px-4 py-2 border border-stone-300">
          <Text className="text-black text-sm font-medium">
            {Math.round(phaseKit.overallScore * 100)}% fit
          </Text>
        </View>
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {phaseKit.recommendations.map(renderRecommendation)}
      </ScrollView>
    </View>
  );
}

interface SuggestedProductCardProps {
  product: SuggestedProduct;
  onSelect?: (productId: string) => void;
}

function SuggestedProductCard({ product, onSelect }: SuggestedProductCardProps) {
  return (
    <Pressable
      onPress={() => onSelect?.(product.id)}
      className="bg-sand-50 rounded-xl p-3 mb-2 border border-sand-200 active:bg-sand-100"
    >
      <View className="flex-row items-start">
        <View className="flex-1">
          <Text className="text-black font-medium">
            {product.name}
          </Text>
          <Text className="text-black text-sm mb-1">
            {product.brand}
          </Text>
          <Text className="text-black text-xs leading-4">
            {product.rationale}
          </Text>
          
          {/* Product flags */}
          <View className="flex-row flex-wrap mt-2">
            {product.pregnancySafe && (
              <View className="bg-green-100 rounded-full px-2 py-1 mr-1 mb-1">
                <Text className="text-[#013220] text-xs">Pregnancy-safe</Text>
              </View>
            )}
            {product.fragranceFree && (
              <View className="bg-blue-100 rounded-full px-2 py-1 mr-1 mb-1">
                <Text className="text-blue-700 text-xs">Fragrance-free</Text>
              </View>
            )}
            {product.nonComedogenic && (
              <View className="bg-purple-100 rounded-full px-2 py-1 mr-1 mb-1">
                <Text className="text-purple-700 text-xs">Non-comedogenic</Text>
              </View>
            )}
          </View>
        </View>
        
        <Ionicons name="chevron-forward" size={16} color="#78716c" />
      </View>
    </Pressable>
  );
}