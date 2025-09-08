import React from "react";
import { View, Text, Pressable, Linking, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RecommendedProduct } from "../../types";

interface ProductRecommendationCardProps {
  product: RecommendedProduct;
  onAddToShelf?: (product: RecommendedProduct) => void;
  showWhyRecommended?: boolean;
}

export function ProductRecommendationCard({ 
  product, 
  onAddToShelf,
  showWhyRecommended = true 
}: ProductRecommendationCardProps) {
  
  const handlePurchasePress = (retailer: string, url: string) => {
    Alert.alert(
      `Shop at ${retailer}`,
      `This will open ${retailer} in your browser to purchase ${product.name}.`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Continue", 
          onPress: () => Linking.openURL(url).catch(() => {
            Alert.alert("Error", "Could not open the shopping link.");
          })
        }
      ]
    );
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={12} color="#f59e0b" />
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={12} color="#f59e0b" />
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={12} color="#d1d5db" />
      );
    }
    
    return stars;
  };

  const getBestPrice = () => {
    const inStockLinks = product.purchaseLinks.filter(link => link.inStock);
    if (inStockLinks.length === 0) return product.price.amount;
    
    return Math.min(...inStockLinks.map(link => link.price));
  };

  const getBestRetailer = () => {
    const inStockLinks = product.purchaseLinks.filter(link => link.inStock);
    if (inStockLinks.length === 0) return product.purchaseLinks[0];
    
    return inStockLinks.reduce((best, current) => 
      current.price < best.price ? current : best
    );
  };

  return (
    <View className="bg-white rounded-2xl p-4 mb-4 shadow-md border border-stone-200">
      {/* Header */}
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1 mr-3">
          <Text className="text-lg font-bold text-black mb-1">
            {product.name}
          </Text>
          <Text className="text-base font-medium text-stone-600">
            {product.brand}
          </Text>
        </View>
        
        {/* Price */}
        <View className="items-end">
          <Text className="text-xl font-bold text-aura-600">
            ${getBestPrice().toFixed(2)}
          </Text>
          <Text className="text-sm text-stone-500 capitalize">
            {product.category}
          </Text>
        </View>
      </View>

      {/* Rating */}
      <View className="flex-row items-center mb-3">
        <View className="flex-row mr-2">
          {renderStars(product.rating)}
        </View>
        <Text className="text-sm text-stone-600">
          {product.rating} ({product.reviewCount.toLocaleString()} reviews)
        </Text>
      </View>

      {/* Description */}
      <Text className="text-sm text-black leading-5 mb-3">
        {product.description}
      </Text>

      {/* Key Ingredients */}
      <View className="flex-row flex-wrap mb-3">
        {product.keyIngredients.slice(0, 3).map((ingredient) => (
          <View key={ingredient} className="bg-aura-100 rounded-full px-2 py-1 mr-2 mb-1">
            <Text className="text-xs font-medium text-aura-700 capitalize">
              {ingredient.replace('_', ' ')}
            </Text>
          </View>
        ))}
      </View>

      {/* Product Benefits */}
      <View className="flex-row flex-wrap mb-3">
        {product.isFragranceFree && (
          <View className="bg-green-100 rounded-full px-2 py-1 mr-2 mb-1">
            <Text className="text-xs font-medium text-green-700">
              Fragrance-Free
            </Text>
          </View>
        )}
        {product.isNonComedogenic && (
          <View className="bg-blue-100 rounded-full px-2 py-1 mr-2 mb-1">
            <Text className="text-xs font-medium text-blue-700">
              Non-Comedogenic
            </Text>
          </View>
        )}
        {product.isPregnancySafe && (
          <View className="bg-purple-100 rounded-full px-2 py-1 mr-2 mb-1">
            <Text className="text-xs font-medium text-purple-700">
              Pregnancy-Safe
            </Text>
          </View>
        )}
      </View>

      {/* Why Recommended */}
      {showWhyRecommended && product.whyRecommended.length > 0 && (
        <View className="bg-aura-50 rounded-xl p-3 mb-3">
          <Text className="text-sm font-semibold text-aura-700 mb-2">
            Why we recommend this:
          </Text>
          {product.whyRecommended.slice(0, 2).map((reason, index) => (
            <View key={index} className="flex-row items-start mb-1">
              <Text className="text-aura-600 mr-2">•</Text>
              <Text className="text-sm text-aura-700 flex-1">
                {reason}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Action Buttons */}
      <View className="flex-row space-x-3">
        {/* Purchase Button */}
        <Pressable
          onPress={() => {
            const bestRetailer = getBestRetailer();
            handlePurchasePress(bestRetailer.retailer, bestRetailer.url);
          }}
          className="flex-1 bg-aura-500 rounded-xl py-3 px-4 flex-row items-center justify-center"
        >
          <Ionicons name="storefront" size={16} color="white" className="mr-2" />
          <Text className="text-white font-semibold">
            Shop Now
          </Text>
        </Pressable>

        {/* Add to Shelf Button */}
        {onAddToShelf && (
          <Pressable
            onPress={() => onAddToShelf(product)}
            className="bg-white border-2 border-aura-500 rounded-xl py-3 px-4 flex-row items-center justify-center"
          >
            <Ionicons name="add" size={16} color="#ec4899" />
            <Text className="text-aura-500 font-semibold ml-1">
              Add to Shelf
            </Text>
          </Pressable>
        )}
      </View>

      {/* Purchase Options */}
      {product.purchaseLinks.length > 1 && (
        <View className="mt-3 pt-3 border-t border-stone-200">
          <Text className="text-sm font-medium text-stone-700 mb-2">
            More purchase options:
          </Text>
          <View className="flex-row flex-wrap">
            {product.purchaseLinks.slice(1).map((link, index) => (
              <Pressable
                key={index}
                onPress={() => handlePurchasePress(link.retailer, link.url)}
                disabled={!link.inStock}
                className={`mr-3 mb-2 px-3 py-1 rounded-full border ${
                  link.inStock 
                    ? "border-stone-300 bg-white" 
                    : "border-stone-200 bg-stone-100"
                }`}
              >
                <Text className={`text-sm ${
                  link.inStock ? "text-stone-700" : "text-stone-400"
                }`}>
                  {link.retailer} ${link.price.toFixed(2)}
                  {!link.inStock && " (Out of Stock)"}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}