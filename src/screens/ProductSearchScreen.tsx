import React, { useState, useMemo } from "react";
import { View, Text, TextInput, ScrollView, Pressable, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";

import { AuraBackground } from "../components/ui";
import { useShelfStore } from "../state/shelfStore";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { searchProducts, ProductDatabaseEntry } from "../data/productDatabase";
import { getIngredientDisplayName } from "../utils/ingredientConflicts";
import { ProductStep } from "../types";

const STEP_ICONS: Record<ProductStep, any> = {
  cleanser: "water",
  treatment: "medical",
  moisturizer: "heart-outline",
  spf: "sunny-outline",
};

const STEP_LABELS: Record<ProductStep, string> = {
  cleanser: "Cleanser",
  treatment: "Treatment",
  moisturizer: "Moisturizer",
  spf: "SPF",
};

export default function ProductSearchScreen() {
  const navigation = useNavigation();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const { addProduct } = useShelfStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductDatabaseEntry | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Search results
  const searchResults = useMemo(() => {
    return searchProducts(searchQuery);
  }, [searchQuery]);

  const handleProductPress = (product: ProductDatabaseEntry) => {
    setSelectedProduct(product);
    setShowDetailsModal(true);
  };

  const handleAddManually = () => {
    (navigation as any).navigate("AddProduct");
  };

  const handleAddToShelf = () => {
    if (!selectedProduct) return;

    const newProduct = {
      brand: selectedProduct.brand,
      name: selectedProduct.name,
      step: selectedProduct.category,
      actives: selectedProduct.actives,
      fragranceFree: selectedProduct.fragranceFree,
      nonComedogenic: selectedProduct.nonComedogenic,
      pregnancySafe: selectedProduct.pregnancySafe,
      notes: selectedProduct.description,
    };

    addProduct(newProduct);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowDetailsModal(false);
    setSelectedProduct(null);

    // Navigate back to shelf
    (navigation as any).navigate("ProductsMain");
  };

  const renderProductCard = (product: ProductDatabaseEntry) => (
    <Pressable
      key={product.id}
      onPress={() => handleProductPress(product)}
      className="bg-white rounded-xl p-4 mb-3 shadow-card"
    >
      <View className="flex-row items-start">
        <View className="w-12 h-12 bg-[#F0FDF4] rounded-xl items-center justify-center mr-3">
          <Ionicons name={STEP_ICONS[product.category]} size={24} color="#16a34a" />
        </View>

        <View className="flex-1">
          <Text className="text-sm font-medium text-black/60 mb-1">{product.brand}</Text>
          <Text className="text-base font-bold text-black mb-2">{product.name}</Text>

          {/* Category Badge */}
          <View className="flex-row items-center mb-2">
            <View className="bg-black/5 rounded-full px-2 py-1">
              <Text className="text-xs text-black/60">{STEP_LABELS[product.category]}</Text>
            </View>
            <Text className="text-sm font-semibold text-black ml-auto">{product.price}</Text>
          </View>

          {/* Active Ingredients */}
          {product.actives.length > 0 && (
            <View className="flex-row flex-wrap">
              {product.actives.slice(0, 3).map((active, idx) => (
                <View key={idx} className="bg-[#F0FDF4] rounded-full px-2 py-1 mr-2 mb-1">
                  <Text className="text-xs text-[#16a34a]">
                    {getIngredientDisplayName(active)}
                  </Text>
                </View>
              ))}
              {product.actives.length > 3 && (
                <View className="bg-black/5 rounded-full px-2 py-1 mb-1">
                  <Text className="text-xs text-black/60">+{product.actives.length - 3}</Text>
                </View>
              )}
            </View>
          )}
        </View>

        <Ionicons name="chevron-forward" size={20} color="#b8b5b0" />
      </View>
    </Pressable>
  );

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="px-6 py-4">
          <View className="flex-row items-center mb-4">
            <Pressable onPress={() => navigation.goBack()} className="mr-3 p-2">
              <Ionicons name="arrow-back" size={24} color="#013220" />
            </Pressable>
            <Text className="text-2xl font-bold text-[#013220] flex-1">
              Search Products
            </Text>
          </View>

          {/* Search Bar */}
          <View className="bg-white rounded-2xl p-4 shadow-card flex-row items-center">
            <Ionicons name="search" size={20} color="#b8b5b0" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by name, brand, or ingredient..."
              placeholderTextColor="#b8b5b0"
              className="flex-1 ml-3 text-base text-black"
              autoFocus
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery("")} className="p-1">
                <Ionicons name="close-circle" size={20} color="#b8b5b0" />
              </Pressable>
            )}
          </View>
        </View>

        {/* Search Results */}
        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
          showsVerticalScrollIndicator={false}
        >
          {searchQuery.length === 0 ? (
            <View className="bg-white rounded-2xl p-8 items-center shadow-card mt-4">
              <View className="w-20 h-20 bg-[#F0FDF4] rounded-full items-center justify-center mb-4">
                <Ionicons name="search" size={40} color="#16a34a" />
              </View>
              <Text className="text-center font-semibold text-black mb-2 text-lg">
                Find Your Products
              </Text>
              <Text className="text-center text-black/60 leading-5">
                Search for skincare products by name, brand, or active ingredient
              </Text>
            </View>
          ) : searchResults.length === 0 ? (
            <View className="bg-white rounded-2xl p-8 items-center shadow-card mt-4">
              <Ionicons name="sad-outline" size={48} color="#b8b5b0" />
              <Text className="text-center font-semibold text-black mt-4 mb-2 text-lg">
                No products found
              </Text>
              <Text className="text-center text-black/60 mb-6">
                We couldn't find any products matching "{searchQuery}"
              </Text>

              {/* Add Manually Button */}
              <Pressable
                onPress={handleAddManually}
                className="bg-[#013220] rounded-xl py-4 px-6 flex-row items-center"
              >
                <Ionicons name="add-circle-outline" size={24} color="white" />
                <Text className="text-white font-bold ml-2 text-base">
                  Add Product Manually
                </Text>
              </Pressable>

              <Text className="text-center text-black/50 mt-4 text-sm">
                Can't find your product? Add it manually with custom details
              </Text>
            </View>
          ) : (
            <>
              <Text className="text-sm text-black/60 mb-4">
                {searchResults.length} {searchResults.length === 1 ? "product" : "products"} found
              </Text>
              {searchResults.map(renderProductCard)}
            </>
          )}
        </ScrollView>
      </SafeAreaView>

      {/* Product Details Modal */}
      <Modal
        visible={showDetailsModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowDetailsModal(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl max-h-[85%]">
            <ScrollView
              className="p-6"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
            >
              {selectedProduct && (
                <>
                  {/* Product Header */}
                  <View className="flex-row items-start mb-6">
                    <View className="w-16 h-16 bg-[#F0FDF4] rounded-2xl items-center justify-center mr-4">
                      <Ionicons
                        name={STEP_ICONS[selectedProduct.category]}
                        size={32}
                        color="#16a34a"
                      />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium text-black/60 uppercase tracking-wide mb-1">
                        {selectedProduct.brand}
                      </Text>
                      <Text className="text-xl font-bold text-black mb-2">
                        {selectedProduct.name}
                      </Text>
                      <Text className="text-lg font-semibold text-[#013220]">
                        {selectedProduct.price}
                      </Text>
                    </View>
                  </View>

                  {/* Category Badge */}
                  <View className="flex-row items-center mb-6">
                    <View className="bg-[#F0FDF4] rounded-xl px-4 py-2">
                      <Text className="text-sm font-semibold text-[#013220]">
                        {STEP_LABELS[selectedProduct.category]}
                      </Text>
                    </View>
                  </View>

                  {/* Description */}
                  <View className="mb-6">
                    <Text className="text-sm font-semibold text-black mb-2">Description</Text>
                    <Text className="text-sm text-black/70 leading-6">
                      {selectedProduct.description}
                    </Text>
                  </View>

                  {/* Active Ingredients */}
                  {selectedProduct.actives.length > 0 && (
                    <View className="mb-6">
                      <Text className="text-sm font-semibold text-black mb-3">
                        Active Ingredients
                      </Text>
                      <View className="flex-row flex-wrap">
                        {selectedProduct.actives.map((active, idx) => (
                          <View
                            key={idx}
                            className="bg-[#F0FDF4] rounded-full px-4 py-2 mr-2 mb-2"
                          >
                            <Text className="text-sm font-medium text-[#16a34a]">
                              {getIngredientDisplayName(active)}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}

                  {/* Key Benefits */}
                  {selectedProduct.keyBenefits.length > 0 && (
                    <View className="mb-6">
                      <Text className="text-sm font-semibold text-black mb-3">Key Benefits</Text>
                      {selectedProduct.keyBenefits.map((benefit, idx) => (
                        <View key={idx} className="flex-row items-start mb-2">
                          <Ionicons name="checkmark-circle" size={20} color="#16a34a" />
                          <Text className="text-sm text-black/70 ml-2 flex-1">{benefit}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {/* Product Attributes */}
                  <View className="bg-[#F0FDF4] rounded-2xl p-4 mb-6">
                    <Text className="text-sm font-semibold text-black mb-3">
                      Product Attributes
                    </Text>
                    <View className="space-y-2">
                      {selectedProduct.fragranceFree && (
                        <View className="flex-row items-center mb-2">
                          <Ionicons name="leaf-outline" size={18} color="#16a34a" />
                          <Text className="text-sm text-black/70 ml-2">Fragrance-Free</Text>
                        </View>
                      )}
                      {selectedProduct.nonComedogenic && (
                        <View className="flex-row items-center mb-2">
                          <Ionicons name="water-outline" size={18} color="#16a34a" />
                          <Text className="text-sm text-black/70 ml-2">Non-Comedogenic</Text>
                        </View>
                      )}
                      {selectedProduct.pregnancySafe && (
                        <View className="flex-row items-center">
                          <Ionicons name="heart-outline" size={18} color="#16a34a" />
                          <Text className="text-sm text-black/70 ml-2">Pregnancy-Safe</Text>
                        </View>
                      )}
                    </View>
                  </View>

                  {/* Action Buttons */}
                  <Pressable
                    onPress={handleAddToShelf}
                    className="bg-[#013220] rounded-2xl py-4 mb-3"
                  >
                    <Text className="text-white font-bold text-center text-base">
                      Add to My Shelf
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      setShowDetailsModal(false);
                      setSelectedProduct(null);
                    }}
                    className="py-3"
                  >
                    <Text className="text-black/60 font-medium text-center">Close</Text>
                  </Pressable>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </AuraBackground>
  );
}
