import React from "react";
import { View, Text, Pressable, Modal, ScrollView, Linking, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { RecommendedProduct } from "../../types";

interface ProductDetailModalProps {
  product: RecommendedProduct | null;
  visible: boolean;
  onClose: () => void;
  onAddToShelf?: (product: RecommendedProduct) => void;
}

export function ProductDetailModal({ 
  product, 
  visible, 
  onClose, 
  onAddToShelf 
}: ProductDetailModalProps) {
  if (!product) return null;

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
        <Ionicons key={i} name="star" size={16} color="#f59e0b" />
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color="#f59e0b" />
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={16} color="#d1d5db" />
      );
    }
    
    return stars;
  };

  const getBestPrice = () => {
    const inStockLinks = product.purchaseLinks.filter(link => link.inStock);
    if (inStockLinks.length === 0) return product.price.amount;
    
    return Math.min(...inStockLinks.map(link => link.price));
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center justify-between p-4 border-b border-stone-200">
          <Text className="text-xl font-bold text-black">Product Details</Text>
          <Pressable onPress={onClose} className="p-2">
            <Ionicons name="close" size={24} color="#6b7280" />
          </Pressable>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="p-6">
            {/* Product Header */}
            <View className="mb-6">
              <Text className="text-2xl font-bold text-black mb-2">
                {product.name}
              </Text>
              <Text className="text-xl font-semibold text-stone-600 mb-4">
                {product.brand}
              </Text>
              
              {/* Price and Rating */}
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-3xl font-bold text-aura-600">
                  ${getBestPrice().toFixed(2)}
                </Text>
                <View className="flex-row items-center">
                  <View className="flex-row mr-2">
                    {renderStars(product.rating)}
                  </View>
                  <Text className="text-sm text-stone-600">
                    ({product.reviewCount.toLocaleString()})
                  </Text>
                </View>
              </View>
            </View>

            {/* Description */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-black mb-3">
                About This Product
              </Text>
              <Text className="text-base text-black leading-6">
                {product.description}
              </Text>
            </View>

            {/* Key Ingredients */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-black mb-3">
                Key Ingredients
              </Text>
              <View className="flex-row flex-wrap">
                {product.keyIngredients.map((ingredient) => (
                  <View key={ingredient} className="bg-aura-100 rounded-full px-3 py-2 mr-2 mb-2">
                    <Text className="text-sm font-medium text-aura-700 capitalize">
                      {ingredient.replace('_', ' ')}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Product Benefits */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-black mb-3">
                Product Benefits
              </Text>
              <View className="flex-row flex-wrap">
                {product.isFragranceFree && (
                  <View className="bg-green-100 rounded-full px-3 py-2 mr-2 mb-2">
                    <Text className="text-sm font-medium text-[#013220]">
                      Fragrance-Free
                    </Text>
                  </View>
                )}
                {product.isNonComedogenic && (
                  <View className="bg-blue-100 rounded-full px-3 py-2 mr-2 mb-2">
                    <Text className="text-sm font-medium text-blue-700">
                      Non-Comedogenic
                    </Text>
                  </View>
                )}
                {product.isPregnancySafe && (
                  <View className="bg-purple-100 rounded-full px-3 py-2 mr-2 mb-2">
                    <Text className="text-sm font-medium text-purple-700">
                      Pregnancy-Safe
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {/* Why Recommended */}
            {product.whyRecommended.length > 0 && (
              <View className="mb-6">
                <Text className="text-lg font-semibold text-black mb-3">
                  Why We Recommend This
                </Text>
                <View className="bg-aura-50 rounded-xl p-4">
                  {product.whyRecommended.map((reason, index) => (
                    <View key={index} className="flex-row items-start mb-2 last:mb-0">
                      <Text className="text-aura-600 mr-2 text-lg">•</Text>
                      <Text className="text-base text-aura-700 flex-1">
                        {reason}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Suitable For */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-black mb-3">
                Suitable For
              </Text>
              <View className="space-y-2">
                <View className="flex-row items-center">
                  <Ionicons name="person" size={16} color="#6b7280" />
                  <Text className="text-base text-black ml-2">
                    Skin Types: {product.skinTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(", ")}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="medical" size={16} color="#6b7280" />
                  <Text className="text-base text-black ml-2">
                    Concerns: {product.skinConcerns.map(concern => concern.charAt(0).toUpperCase() + concern.slice(1)).join(", ")}
                  </Text>
                </View>
                {product.cyclePhases && product.cyclePhases.length > 0 && (
                  <View className="flex-row items-center">
                    <Ionicons name="calendar" size={16} color="#6b7280" />
                    <Text className="text-base text-black ml-2">
                      Best for: {product.cyclePhases.map(phase => phase.charAt(0).toUpperCase() + phase.slice(1)).join(", ")} phases
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {/* Purchase Options */}
            <View className="mb-8">
              <Text className="text-lg font-semibold text-black mb-4">
                Where to Buy
              </Text>
              <View className="space-y-3">
                {product.purchaseLinks.map((link, index) => (
                  <Pressable
                    key={index}
                    onPress={() => handlePurchasePress(link.retailer, link.url)}
                    disabled={!link.inStock}
                    className={`flex-row items-center justify-between p-4 rounded-xl border ${
                      link.inStock 
                        ? "border-stone-300 bg-white" 
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <View className="flex-row items-center flex-1">
                      <Ionicons 
                        name="storefront" 
                        size={20} 
                        color={link.inStock ? "#6b7280" : "#9ca3af"} 
                      />
                      <Text className={`text-base font-medium ml-3 ${
                        link.inStock ? "text-black" : "text-stone-400"
                      }`}>
                        {link.retailer}
                      </Text>
                      {!link.inStock && (
                        <Text className="text-sm text-red-500 ml-2">
                          (Out of Stock)
                        </Text>
                      )}
                    </View>
                    <Text className={`text-lg font-bold ${
                      link.inStock ? "text-aura-600" : "text-stone-400"
                    }`}>
                      ${link.price.toFixed(2)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Actions */}
        <View className="p-4 border-t border-stone-200">
          <View className="flex-row space-x-3">
            {onAddToShelf && (
              <Pressable
                onPress={() => {
                  onAddToShelf(product);
                  onClose();
                }}
                className="flex-1 bg-white border-2 border-aura-500 rounded-xl py-4 flex-row items-center justify-center"
              >
                <Ionicons name="add" size={20} color="#ec4899" />
                <Text className="text-aura-500 font-bold text-lg ml-2">
                  Add to Shelf
                </Text>
              </Pressable>
            )}
            <Pressable
              onPress={() => {
                const bestRetailer = product.purchaseLinks.find(link => link.inStock) || product.purchaseLinks[0];
                handlePurchasePress(bestRetailer.retailer, bestRetailer.url);
              }}
              className="flex-1 bg-aura-500 rounded-xl py-4 flex-row items-center justify-center"
            >
              <Ionicons name="storefront" size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">
                Shop Now
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}