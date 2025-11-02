import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { CyclePhase, ShelfProduct, ProductStep, ActiveIngredient } from "../../types";
import { useNavigation } from "@react-navigation/native";

interface PhaseProductRecommendationsProps {
  phase: CyclePhase;
  userProducts: ShelfProduct[];
  className?: string;
}

export function PhaseProductRecommendations({ 
  phase, 
  userProducts, 
  className = "" 
}: PhaseProductRecommendationsProps) {
  const navigation = useNavigation();

  const getPhaseOptimalProducts = (currentPhase: CyclePhase) => {
    const phaseProducts = {
      menstrual: {
        optimal: ["ceramides", "niacinamide", "squalane"] as ActiveIngredient[],
        avoid: ["retinoid", "aha", "bha"] as ActiveIngredient[],
        color: "#dc2626",
        gradient: ["#fef2f2", "#fce7f3"]
      },
      follicular: {
        optimal: ["retinoid", "vitc", "aha", "bha", "peptides"] as ActiveIngredient[],
        avoid: [] as ActiveIngredient[],
        color: "#16a34a", 
        gradient: ["#f0fdf4", "#dcfce7"]
      },
      ovulatory: {
        optimal: ["vitc", "peptides", "ceramides", "squalane"] as ActiveIngredient[],
        avoid: [] as ActiveIngredient[],
        color: "#f59e0b",
        gradient: ["#fffbeb", "#fef3c7"]
      },
      luteal: {
        optimal: ["niacinamide", "bha", "zinc_pca"] as ActiveIngredient[],
        avoid: [] as ActiveIngredient[],
        color: "#7c3aed",
        gradient: ["#faf5ff", "#f3e8ff"]
      }
    };
    return phaseProducts[currentPhase];
  };

  const categorizeUserProducts = (products: ShelfProduct[], currentPhase: CyclePhase) => {
    const phaseData = getPhaseOptimalProducts(currentPhase);
    
    const optimal: ShelfProduct[] = [];
    const caution: ShelfProduct[] = [];
    const avoid: ShelfProduct[] = [];
    const missing: ProductStep[] = [];

    // Check what user has
    const userSteps = new Set(products.map(p => p.step));
    const allSteps: ProductStep[] = ["cleanser", "treatment", "moisturizer", "spf"];
    
    // Find missing steps
    allSteps.forEach(step => {
      if (!userSteps.has(step)) {
        missing.push(step);
      }
    });

    // Categorize existing products
    products.forEach(product => {
      const hasOptimalIngredient = product.actives.some(active => 
        phaseData.optimal.includes(active as ActiveIngredient)
      );
      const hasAvoidIngredient = product.actives.some(active => 
        phaseData.avoid.includes(active as ActiveIngredient)
      );

      if (hasAvoidIngredient) {
        avoid.push(product);
      } else if (hasOptimalIngredient) {
        optimal.push(product);
      } else {
        caution.push(product);
      }
    });

    return { optimal, caution, avoid, missing };
  };



  const getMissingProductAdvice = (step: ProductStep, currentPhase: CyclePhase) => {
    const advice = {
      menstrual: {
        cleanser: "Look for gentle, cream-based cleansers",
        treatment: "Consider a barrier repair serum with ceramides",
        moisturizer: "Choose a rich, nourishing moisturizer", 
        spf: "Use a gentle, mineral sunscreen"
      },
      follicular: {
        cleanser: "A gentle foaming cleanser works well",
        treatment: "Perfect time for vitamin C or retinoid",
        moisturizer: "Lightweight, hydrating moisturizer",
        spf: "Broad-spectrum SPF 30+ is essential"
      },
      ovulatory: {
        cleanser: "Maintain your current gentle cleanser",
        treatment: "Continue with antioxidant serums",
        moisturizer: "Hydrating but not heavy moisturizer",
        spf: "High SPF to protect your glow"
      },
      luteal: {
        cleanser: "Oil-control or foaming cleanser",
        treatment: "Niacinamide or BHA for oil control",
        moisturizer: "Lightweight, non-comedogenic moisturizer",
        spf: "Non-comedogenic, mattifying SPF"
      }
    };
    return advice[currentPhase][step];
  };

  const phaseData = getPhaseOptimalProducts(phase);
  const categorizedProducts = categorizeUserProducts(userProducts, phase);

  return (
    <View className={className}>
      <View className="rounded-3xl p-8 shadow-card" style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
        <View className="flex-row items-center justify-between mb-8 px-2">
          <View className="flex-row items-center flex-1 mr-4">
            <View className="flex-1">
              <Text className="aura-title-small mb-3">Your Products</Text>
              <Text className="text-sm text-black/70" style={{ fontFamily: 'HelveticaNeue' }}>Optimized for {phase} phase</Text>
            </View>
          </View>
          <Pressable
            onPress={() => (navigation as any).navigate("Products")}
            className="rounded-full px-5 py-2.5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
          >
            <Text className="text-sm font-medium text-black" style={{ fontFamily: 'HelveticaNeue-Medium' }}>Manage</Text>
          </Pressable>
        </View>

        {/* Optimal Products */}
        {categorizedProducts.optimal.length > 0 && (
          <View className="mb-6">
            <View className="flex-row items-center mb-4 px-1">
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text className="font-bold text-black ml-3">Perfect for Now ({categorizedProducts.optimal.length})</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row space-x-3">
                {categorizedProducts.optimal.map(product => (
                  <View key={product.id} className="rounded-2xl p-5 min-w-[160px]" style={{ backgroundColor: 'rgba(1, 50, 32, 0.08)' }}>
                    <Text className="font-medium text-black text-sm mb-2" numberOfLines={1}>
                      {product.name}
                    </Text>
                    <Text className="text-xs text-black/60 mb-3">{product.brand}</Text>
                    <View className="flex-row flex-wrap">
                      {product.actives.slice(0, 2).map(active => (
                        <View key={active} className="bg-green-100 rounded-full px-2 py-1 mr-1 mb-1">
                          <Text className="text-xs text-green-700">
                            {active.replace('_', ' ')}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        )}

        {/* Products to Use with Caution */}
        {categorizedProducts.avoid.length > 0 && (
          <View className="mb-6">
            <View className="flex-row items-center mb-4 px-1">
              <Ionicons name="warning" size={20} color="#f59e0b" />
              <Text className="font-bold text-black ml-3">Use Carefully ({categorizedProducts.avoid.length})</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row space-x-3">
                {categorizedProducts.avoid.map(product => (
                  <View key={product.id} className="rounded-2xl p-5 min-w-[160px]" style={{ backgroundColor: 'rgba(1, 50, 32, 0.08)' }}>
                    <Text className="font-medium text-black text-sm mb-2" numberOfLines={1}>
                      {product.name}
                    </Text>
                    <Text className="text-xs text-black/60 mb-3">{product.brand}</Text>
                    <Text className="text-xs text-amber-700">
                      Consider reducing frequency
                    </Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        )}

        {/* Missing Products */}
        {categorizedProducts.missing.length > 0 && (
          <View className="rounded-2xl p-5" style={{ backgroundColor: 'rgba(1, 50, 32, 0.08)' }}>
            <View className="flex-row items-center mb-4">
              <Ionicons name="add-circle" size={20} color={phaseData.color} />
              <Text className="font-bold text-black ml-3">Consider Adding</Text>
            </View>
            {categorizedProducts.missing.map(step => (
              <View key={step} className="mb-4">
                <Text className="font-medium text-black capitalize mb-2">{step}</Text>
                <Text className="text-sm text-black/70 mb-3">
                  {getMissingProductAdvice(step, phase)}
                </Text>
                <Pressable
                  onPress={() => (navigation as any).navigate("Products")}
                  className="bg-white rounded-full px-4 py-2 self-start"
                >
                  <Text className="text-xs font-medium" style={{ color: phaseData.color }}>
                    Shop {step}s →
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {/* All products are optimal */}
        {categorizedProducts.optimal.length === userProducts.length &&
         categorizedProducts.missing.length === 0 && (
          <View className="rounded-2xl p-5 items-center" style={{ backgroundColor: 'rgba(1, 50, 32, 0.08)' }}>
            <Text className="font-bold text-black mb-2" style={{ fontFamily: 'HelveticaNeue-Bold' }}>Perfect Routine!</Text>
            <Text className="text-sm text-black/70 text-center" style={{ fontFamily: 'HelveticaNeue' }}>
              Your products are perfectly suited for your {phase} phase.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}