import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { ProductCategory } from "../../types";
import { useUserStore } from "../../state/userStore";

const productCategories: { id: ProductCategory; label: string; description: string; icon: string }[] = [
  { id: "cleanser", label: "Cleanser", description: "Face wash, cleansing balm", icon: "water" },
  { id: "vitamin_c", label: "Vitamin C", description: "L-ascorbic acid, magnesium ascorbyl phosphate", icon: "sunny" },
  { id: "niacinamide", label: "Niacinamide", description: "Vitamin B3, pore-refining serums", icon: "leaf" },
  { id: "aha", label: "AHA", description: "Glycolic, lactic, mandelic acid", icon: "sparkles" },
  { id: "bha", label: "BHA", description: "Salicylic acid", icon: "medical" },
  { id: "bpo", label: "Benzoyl Peroxide", description: "Acne spot treatments", icon: "shield" },
  { id: "retinoid", label: "Retinoid", description: "Retinol, tretinoin, adapalene", icon: "moon" },
  { id: "sulfur", label: "Sulfur", description: "Sulfur masks, spot treatments", icon: "ellipse" },
  { id: "ceramide_moisturizer", label: "Ceramide Moisturizer", description: "Barrier-repairing moisturizers", icon: "heart" },
  { id: "mineral_spf", label: "Mineral SPF", description: "Zinc oxide, titanium dioxide sunscreen", icon: "umbrella" },
];

export default function ShelfIntakeScreen() {
  const navigation = useNavigation();
  const [selectedProducts, setSelectedProducts] = useState<ProductCategory[]>([]);
  const { updateProfile } = useUserStore();

  const toggleProduct = (product: ProductCategory) => {
    setSelectedProducts((prev) =>
      prev.includes(product)
        ? prev.filter((p) => p !== product)
        : [...prev, product]
    );
  };

  const handleAddDetailsNow = () => {
    updateProfile({ ownedProducts: selectedProducts });
    navigation.navigate("NotificationSetup" as never);
  };

  const handleDoLater = () => {
    navigation.navigate("NotificationSetup" as never);
  };

  const getProgressDots = () => {
    return Array.from({ length: 11 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 9 ? "bg-terracotta-400" : "bg-stone-300"
        }`}
      />
    ));
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-stone-800 mb-2">
            Quick shelf intake
          </Text>
          <Text className="text-base text-stone-600 mb-8">
            What do you currently have? (optional)
          </Text>

          {/* Product Categories Grid */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-4">
              Select products you own
            </Text>
            
            <View className="flex-row flex-wrap -mx-1">
              {productCategories.map((product) => {
                const isSelected = selectedProducts.includes(product.id);
                
                return (
                  <View key={product.id} className="w-1/2 px-1 mb-3">
                    <Pressable
                      onPress={() => toggleProduct(product.id)}
                      className={`p-4 rounded-2xl border h-24 ${
                        isSelected
                          ? "border-terracotta-400 bg-terracotta-50"
                          : "border-stone-300 bg-white"
                      }`}
                    >
                      <View className="flex-1">
                        <View className="flex-row items-center mb-2">
                          <View
                            className={`w-6 h-6 rounded items-center justify-center mr-2 ${
                              isSelected ? "bg-terracotta-400" : "bg-sand-200"
                            }`}
                          >
                            <Ionicons 
                              name={product.icon as any} 
                              size={12} 
                              color={isSelected ? "white" : "#78716c"} 
                            />
                          </View>
                          <View
                            className={`w-4 h-4 rounded border-2 ${
                              isSelected
                                ? "border-terracotta-400 bg-terracotta-400"
                                : "border-stone-400"
                            } items-center justify-center`}
                          >
                            {isSelected && (
                              <Ionicons name="checkmark" size={8} color="white" />
                            )}
                          </View>
                        </View>
                        <Text
                          className={`text-sm font-medium ${
                            isSelected ? "text-terracotta-600" : "text-stone-800"
                          }`}
                        >
                          {product.label}
                        </Text>
                        <Text
                          className={`text-xs mt-1 ${
                            isSelected ? "text-terracotta-500" : "text-stone-600"
                          }`}
                          numberOfLines={2}
                        >
                          {product.description}
                        </Text>
                      </View>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Selected Count */}
          {selectedProducts.length > 0 && (
            <View className="bg-terracotta-50 rounded-xl p-3 mb-6">
              <Text className="text-terracotta-700 text-sm text-center">
                {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} selected
              </Text>
            </View>
          )}

          {/* Info Box */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-2">
              Why this helps
            </Text>
            <Text className="text-sand-700 text-sm leading-6">
              Knowing what you already own helps us avoid redundant recommendations 
              and build routines around your existing products.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Action Buttons */}
          <View className="space-y-3">
            <Pressable
              onPress={handleAddDetailsNow}
              className="bg-terracotta-400 rounded-xl px-8 py-4 w-full items-center active:bg-terracotta-500"
            >
              <Text className="text-white font-medium text-lg">
                Add details now
              </Text>
            </Pressable>
            
            <Pressable
              onPress={handleDoLater}
              className="bg-stone-200 rounded-xl px-8 py-4 w-full items-center active:bg-stone-300"
            >
              <Text className="text-stone-700 font-medium text-lg">
                Do later
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}