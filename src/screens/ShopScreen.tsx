import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, Pressable, TextInput } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AuraBackground, ProductRecommendationCard } from "../components/ui";
import { useUserStore } from "../state/userStore";
import { useShelfStore } from "../state/shelfStore";
import { mockRecommendedProducts, getRecommendationsForUser, analyzeRoutineGaps } from "../data/mockProductRecommendations";
import { RecommendedProduct, ProductStep } from "../types";

export default function ShopScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const profile = useUserStore((state) => state.profile);
  const { products: shelfProducts, addProduct } = useShelfStore();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductStep | "all">("all");
  const [showOnlyRecommended, setShowOnlyRecommended] = useState(true);

  const categories = [
    { id: "all" as const, label: "All", icon: "grid" },
    { id: "cleanser" as const, label: "Cleanser", icon: "water" },
    { id: "treatment" as const, label: "Treatment", icon: "medical" },
    { id: "moisturizer" as const, label: "Moisturizer", icon: "heart" },
    { id: "spf" as const, label: "SPF", icon: "sunny" },
  ];

  // Get personalized recommendations
  const personalizedProducts = useMemo(() => {
    return getRecommendationsForUser(profile);
  }, [profile]);

  // Get routine gaps
  const routineGaps = useMemo(() => {
    return analyzeRoutineGaps(shelfProducts, profile);
  }, [shelfProducts, profile]);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    let products = showOnlyRecommended ? personalizedProducts : mockRecommendedProducts;
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      products = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.keyIngredients.some(ingredient => 
          ingredient.toLowerCase().includes(query)
        )
      );
    }
    
    // Filter by category
    if (selectedCategory !== "all") {
      products = products.filter(product => product.category === selectedCategory);
    }
    
    return products;
  }, [personalizedProducts, searchQuery, selectedCategory, showOnlyRecommended]);

  const handleAddToShelf = (product: RecommendedProduct) => {
    addProduct({
      brand: product.brand,
      name: product.name,
      step: product.category,
      actives: product.keyIngredients,
      fragranceFree: product.isFragranceFree,
      nonComedogenic: product.isNonComedogenic,
      pregnancySafe: product.isPregnancySafe,
      notes: `Added from recommendations. ${product.whyRecommended[0] || ""}`
    });
    
    // Show success feedback (you could add a toast notification here)
    console.log(`Added ${product.name} to shelf`);
  };

  const renderRoutineGaps = () => {
    if (routineGaps.length === 0) return null;
    
    return (
      <View className="mb-6">
        <Text className="text-xl font-bold text-black mb-3">
          Complete Your Routine
        </Text>
        <Text className="text-base text-black/80 mb-4">
          We noticed some gaps in your current routine. Here are our recommendations:
        </Text>
        
        {routineGaps.map((gap, index) => (
          <View key={index} className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-3">
            <View className="flex-row items-center mb-2">
              <View className={`w-3 h-3 rounded-full mr-2 ${
                gap.priority === "high" ? "bg-red-500" : 
                gap.priority === "medium" ? "bg-amber-500" : "bg-[#013220]/100"
              }`} />
              <Text className="text-lg font-semibold text-amber-800 capitalize">
                Missing: {gap.step}
              </Text>
            </View>
            <Text className="text-sm text-amber-700 mb-3">
              {gap.reason}
            </Text>
            <Pressable
              onPress={() => setSelectedCategory(gap.step)}
              className="bg-amber-200 rounded-lg px-3 py-2 self-start"
            >
              <Text className="text-amber-800 font-medium text-sm">
                Shop {gap.step}s →
              </Text>
            </Pressable>
          </View>
        ))}
      </View>
    );
  };

  const renderCategoryTabs = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
      <View className="flex-row space-x-2 px-6">
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <Pressable
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              className={`flex-row items-center px-4 py-2 rounded-full ${
                isSelected ? "bg-aura-500" : "bg-white/80 border border-stone-300"
              }`}
            >
              <Ionicons 
                name={category.icon as any} 
                size={16} 
                color={isSelected ? "white" : "#6b7280"} 
                style={{ marginRight: 6 }}
              />
              <Text className={`text-sm font-medium ${
                isSelected ? "text-white" : "text-stone-600"
              }`}>
                {category.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        <ScrollView 
          className="flex-1" 
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="px-6 py-6">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-1">
                <Text className="text-3xl font-bold text-black">
                  Shop Skincare
                </Text>
              </View>
              <Pressable 
                onPress={() => (navigation as any).navigate("ProfileMenu")}
                className="p-2"
              >
                <Ionicons name="reorder-two-outline" size={24} color="#013220" />
              </Pressable>
            </View>
            <Text className="text-base text-black/80">
              Discover products perfect for your skin and routine
            </Text>
          </View>

          {/* Search Bar */}
          <View className="px-6 mb-4">
            <View className="bg-white rounded-xl p-4 flex-row items-center border border-stone-200">
              <Ionicons name="search" size={20} color="#9ca3af" />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search products, brands, or ingredients..."
                placeholderTextColor="#9ca3af"
                className="flex-1 ml-3 text-black text-base"
              />
              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery("")}>
                  <Ionicons name="close-circle" size={20} color="#9ca3af" />
                </Pressable>
              )}
            </View>
          </View>

          {/* Filter Toggle */}
          <View className="px-6 mb-4">
            <Pressable
              onPress={() => setShowOnlyRecommended(!showOnlyRecommended)}
              className="flex-row items-center"
            >
              <View className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center ${
                showOnlyRecommended ? "bg-aura-500 border-aura-500" : "border-stone-400"
              }`}>
                {showOnlyRecommended && (
                  <Ionicons name="checkmark" size={12} color="white" />
                )}
              </View>
              <Text className="text-base text-black">
                Show only personalized recommendations
              </Text>
            </Pressable>
          </View>

          {/* Category Tabs */}
          {renderCategoryTabs()}

          <View className="px-6">
            {/* Routine Gaps */}
            {renderRoutineGaps()}

            {/* Products Header */}
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-xl font-bold text-black">
                {showOnlyRecommended ? "Recommended for You" : "All Products"}
              </Text>
              <Text className="text-sm text-stone-600">
                {filteredProducts.length} products
              </Text>
            </View>

            {/* Products List */}
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductRecommendationCard
                  key={product.id}
                  product={product}
                  onAddToShelf={handleAddToShelf}
                  showWhyRecommended={showOnlyRecommended}
                />
              ))
            ) : (
              <View className="bg-white rounded-2xl p-8 items-center">
                <Ionicons name="search" size={48} color="#d1d5db" />
                <Text className="text-lg font-medium text-stone-600 mt-4 mb-2">
                  No products found
                </Text>
                <Text className="text-sm text-stone-500 text-center">
                  Try adjusting your search or filters to find more products.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </AuraBackground>
  );
}