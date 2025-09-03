import React from "react";
import { View, Text, ScrollView, Pressable, Image } from "react-native";
import Svg, { Path } from "react-native-svg";
import { CyclePhase, ShelfProduct } from "../../types";
import { useShelfStore } from "../../state/shelfStore";

interface PhaseProductsCarouselProps {
  phase: CyclePhase;
  className?: string;
}

// Default product thumbnail icon
const ProductThumbnail = ({ size = 32 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 32 32">
    <Path
      d="M8 6h16v2c0 1 1 2 2 3v16c0 2-2 4-4 4H10c-2 0-4-2-4-4V11c1-1 2-2 2-3V6z"
      fill="#F8D9E1"
      stroke="#E7A8B6"
      strokeWidth="1"
    />
    <Path
      d="M10 4h12v2H10V4z"
      fill="#E7A8B6"
    />
  </Svg>
);

// Phase-specific product recommendations
const getPhaseProducts = (phase: CyclePhase): Array<{ name: string; description: string; type: string }> => {
  switch (phase) {
    case "menstrual":
      return [
        { name: "Gentle Cleanser", description: "Soothing foam cleanser", type: "cleanser" },
        { name: "Ceramide Cream", description: "Barrier repair moisturizer", type: "moisturizer" },
        { name: "Calming Serum", description: "Niacinamide + centella", type: "treatment" },
        { name: "Mineral SPF", description: "Zinc oxide sunscreen", type: "spf" }
      ];
    case "follicular":
      return [
        { name: "Vitamin C Serum", description: "Brightening antioxidant", type: "treatment" },
        { name: "Glycolic Acid", description: "Gentle exfoliating toner", type: "treatment" },
        { name: "Lightweight Gel", description: "Oil-free moisturizer", type: "moisturizer" },
        { name: "Broad Spectrum SPF", description: "Chemical sunscreen", type: "spf" }
      ];
    case "ovulatory":
      return [
        { name: "Retinol Serum", description: "Anti-aging treatment", type: "treatment" },
        { name: "Hyaluronic Acid", description: "Plumping hydrator", type: "treatment" },
        { name: "Rich Moisturizer", description: "Nourishing night cream", type: "moisturizer" },
        { name: "Peptide Complex", description: "Firming serum", type: "treatment" }
      ];
    case "luteal":
      return [
        { name: "BHA Exfoliant", description: "Salicylic acid treatment", type: "treatment" },
        { name: "Oil Control Gel", description: "Mattifying moisturizer", type: "moisturizer" },
        { name: "Spot Treatment", description: "Benzoyl peroxide gel", type: "treatment" },
        { name: "Clay Cleanser", description: "Deep pore cleanser", type: "cleanser" }
      ];
    default:
      return [];
  }
};

export function PhaseProductsCarousel({ phase, className = "" }: PhaseProductsCarouselProps) {
  const products = useShelfStore((state) => state.products);
  
  // Get phase-appropriate products from user's shelf
  const userProducts = products.filter(product => {
    // Simple logic to match products to phases - can be enhanced
    const phaseActives = {
      menstrual: ["ceramides", "niacinamide"],
      follicular: ["vitc", "aha"],
      ovulatory: ["retinoid", "peptides"],
      luteal: ["bha", "bpo"]
    };
    
    return product.actives.some(active => 
      phaseActives[phase]?.includes(active)
    );
  });

  // Combine user products with phase recommendations
  const phaseRecommendations = getPhaseProducts(phase);
  const displayProducts = userProducts.length > 0 
    ? userProducts.slice(0, 6) // Show up to 6 user products
    : phaseRecommendations; // Fall back to recommendations

  const renderProductChip = (item: ShelfProduct | { name: string; description: string; type: string }, index: number) => {
    const isUserProduct = 'id' in item;
    const name = isUserProduct ? item.name : item.name;
    const description = isUserProduct ? `${item.brand} ${item.name}` : item.description;
    
    return (
      <Pressable
        key={isUserProduct ? item.id : `rec-${index}`}
        className="mr-3"
        onPress={() => {
          console.log("Product pressed:", name);
          // TODO: Navigate to product details or add to routine
        }}
      >
        <View className="bg-white rounded-xl p-3 shadow-card" style={{ height: 64, minWidth: 120 }}>
          <View className="flex-row items-center">
            <View className="mr-2">
              {isUserProduct && item.imageUri ? (
                <Image 
                  source={{ uri: item.imageUri }} 
                  style={{ width: 24, height: 24, borderRadius: 4 }}
                />
              ) : (
                <ProductThumbnail size={24} />
              )}
            </View>
            <View className="flex-1">
              <Text className="text-xs font-medium text-stone-800 leading-4" numberOfLines={1}>
                {name}
              </Text>
              <Text className="text-xs text-stone-600 leading-3 mt-0.5" numberOfLines={1}>
                {description}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    );
  };

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <View className={className}>
      <Text className="text-lg font-medium text-stone-800 mb-4 px-6">
        Products for {phase.charAt(0).toUpperCase() + phase.slice(1)} Phase
      </Text>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24 }}
        snapToInterval={123} // 120px width + 3px margin
        decelerationRate="fast"
        snapToAlignment="start"
      >
        {displayProducts.map((item, index) => renderProductChip(item, index))}
      </ScrollView>
    </View>
  );
}