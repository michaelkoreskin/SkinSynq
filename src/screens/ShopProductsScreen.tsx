import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, Pressable, TextInput, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AuraBackground, ProductRecommendationCard, ProductCompatibilityCard, RoutineAnalyticsCard, ProductCarousel } from "../components/ui";
import { useUserStore } from "../state/userStore";
import { useShelfStore } from "../state/shelfStore";
import { mockRecommendedProducts, getRecommendationsForUser, analyzeRoutineGaps } from "../data/mockProductRecommendations";
import { populateShelfWithMockData } from "../data/mockShelfData";
import { exfoliatorProducts, cleanserProducts, moisturizerProducts, serumProducts } from "../data/shopProducts";
import { RecommendedProduct, ShelfProduct, ProductStep } from "../types";
import { calculateCycleInfo } from "../utils/cycleCalculations";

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

export default function ShopProductsScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const profile = useUserStore((state) => state.profile);
  const { products: shelfProducts, addProduct, deleteProduct, searchProducts, getProductsByStep } = useShelfStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductStep | "all">("all");
  const [viewMode, setViewMode] = useState<"shop" | "discover" | "myProducts">("shop");
  const [showOnlyRecommended, setShowOnlyRecommended] = useState(true);

  // Development helper - add mock data if shelf is empty
  React.useEffect(() => {
    if (__DEV__ && shelfProducts.length === 0) {
      populateShelfWithMockData(addProduct);
    }
  }, [shelfProducts.length, addProduct]);

  const categories = [
    { id: "all" as const, label: "All", icon: "grid" },
    { id: "cleanser" as const, label: "Cleanser", icon: "water" },
    { id: "treatment" as const, label: "Treatment", icon: "medical" },
    { id: "moisturizer" as const, label: "Moisturizer", icon: "heart" },
    { id: "spf" as const, label: "SPF", icon: "sunny" },
  ];

  // Get current cycle info for phase-specific recommendations
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  // Get personalized recommendations
  const personalizedProducts = useMemo(() => {
    return getRecommendationsForUser(profile, cycleInfo?.phase);
  }, [profile, cycleInfo?.phase]);

  // Get routine gaps
  const routineGaps = useMemo(() => {
    return analyzeRoutineGaps(shelfProducts, profile, cycleInfo?.phase);
  }, [shelfProducts, profile, cycleInfo?.phase]);

  // Filter shop products based on search and category
  const filteredShopProducts = useMemo(() => {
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

  // Filter shelf products based on search and category
  const filteredShelfProducts = useMemo(() => {
    let filtered = shelfProducts;
    
    if (searchQuery.trim()) {
      filtered = searchProducts(searchQuery);
    }
    
    if (selectedCategory !== "all") {
      filtered = filtered.filter(product => product.step === selectedCategory);
    }
    
    return filtered.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
  }, [shelfProducts, searchQuery, selectedCategory, searchProducts]);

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
    
    // Show success feedback
    Alert.alert(
      "Product Added!",
      `${product.name} has been added to your shelf. View it in your routine analysis.`,
      [
        { text: "Continue Shopping", style: "cancel" },
        { 
          text: "View Routine", 
          onPress: () => (navigation as any).navigate("Routine")
        }
      ]
    );
  };

  const handleDeleteProduct = (product: ShelfProduct) => {
    Alert.alert(
      "Delete Product",
      `Are you sure you want to remove "${product.name}" from your shelf?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: () => deleteProduct(product.id)
        }
      ]
    );
  };

  const handleEditProduct = (product: ShelfProduct) => {
    (navigation as any).navigate("EditProduct", { product });
  };

  const renderRoutineGaps = () => {
    if (routineGaps.length === 0) return null;
    
    return (
      <View className="mb-6">
        <Text className="text-xl font-bold text-black mb-3">
          Complete Your Routine
        </Text>
        <Text className="text-base text-black/80 mb-4">
          Based on your {cycleInfo?.phase || "current"} phase, here are our recommendations:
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
          const count = viewMode === "myProducts" 
            ? (category.id === "all" ? shelfProducts.length : getProductsByStep(category.id as ProductStep).length)
            : undefined;
          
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
                {category.label}{count !== undefined ? ` (${count})` : ""}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );

  const renderShelfProduct = (product: ShelfProduct) => (
    <View key={product.id} className="bg-white rounded-2xl p-4 mb-3 border border-stone-200">
      <View className="flex-row items-start">
        {/* Product Image or Icon */}
        <View className="w-16 h-16 bg-sand-100 rounded-xl items-center justify-center mr-4">
          {product.imageUri ? (
            <Text className="text-xs text-black">IMG</Text>
          ) : (
            <Ionicons 
              name={STEP_ICONS[product.step] as any} 
              size={24} 
              color="#78716c" 
            />
          )}
        </View>
        
        {/* Product Info */}
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-lg font-semibold text-black" numberOfLines={1}>
              {product.name}
            </Text>
            <View className="flex-row">
              <Pressable
                onPress={() => handleEditProduct(product)}
                className="w-8 h-8 items-center justify-center mr-2"
              >
                <Ionicons name="pencil" size={16} color="#78716c" />
              </Pressable>
              <Pressable
                onPress={() => handleDeleteProduct(product)}
                className="w-8 h-8 items-center justify-center"
              >
                <Ionicons name="trash" size={16} color="#e07a5f" />
              </Pressable>
            </View>
          </View>
          
          <Text className="text-black text-sm mb-2">
            {product.brand} • {STEP_LABELS[product.step]}
          </Text>
          
          {/* Actives */}
          {product.actives.length > 0 && (
            <View className="flex-row flex-wrap mb-2">
              {product.actives.slice(0, 3).map((active) => (
                <View key={active} className="bg-terracotta-100 rounded-full px-2 py-1 mr-2 mb-1">
                  <Text className="text-black text-xs font-medium">
                    {active.replace("_", " ")}
                  </Text>
                </View>
              ))}
              {product.actives.length > 3 && (
                <View className="bg-stone-200 rounded-full px-2 py-1">
                  <Text className="text-black text-xs">
                    +{product.actives.length - 3}
                  </Text>
                </View>
              )}
            </View>
          )}
          
          {/* Flags */}
          <View className="flex-row flex-wrap">
            {product.fragranceFree && (
              <View className="bg-green-100 rounded-full px-2 py-1 mr-2 mb-1">
                <Text className="text-[#013220] text-xs">Fragrance-free</Text>
              </View>
            )}
            {product.nonComedogenic && (
              <View className="bg-blue-100 rounded-full px-2 py-1 mr-2 mb-1">
                <Text className="text-blue-700 text-xs">Non-comedogenic</Text>
              </View>
            )}
            {product.pregnancySafe && (
              <View className="bg-purple-100 rounded-full px-2 py-1 mr-2 mb-1">
                <Text className="text-purple-700 text-xs">Pregnancy-safe</Text>
              </View>
            )}
          </View>
        </View>
      </View>
      
      {/* Notes */}
      {product.notes && (
        <Text className="text-black text-sm mt-3 italic">
          "{product.notes}"
        </Text>
      )}
    </View>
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
                <Text className="aura-title">
                  Products & Shop
                </Text>
              </View>
              <View className="flex-row items-center">
                <Pressable
                  onPress={() => (navigation as any).navigate("AddProduct")}
                  className="w-10 h-10 bg-aura-400 rounded-full items-center justify-center mr-3"
                >
                  <Ionicons name="add" size={24} color="white" />
                </Pressable>
                <Pressable 
                  onPress={() => (navigation as any).navigate("ProfileMenu")}
                  className="p-2"
                >
                  <Ionicons name="reorder-two-outline" size={24} color="#013220" />
                </Pressable>
              </View>
            </View>
            <Text className="text-base text-black/80">
              Manage your products and discover new ones perfect for your skin
            </Text>
          </View>

          {/* View Mode Toggle */}
          <View className="px-6 mb-4">
            <View className="bg-white rounded-xl p-1 flex-row border border-stone-200">
              <Pressable
                onPress={() => setViewMode("shop")}
                className={`flex-1 py-3 rounded-lg items-center ${
                  viewMode === "shop" ? "bg-aura-500" : ""
                }`}
              >
                <Text className={`font-medium ${
                  viewMode === "shop" ? "text-white" : "text-stone-600"
                }`}>
                  Shop
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setViewMode("discover")}
                className={`flex-1 py-3 rounded-lg items-center ${
                  viewMode === "discover" ? "bg-aura-500" : ""
                }`}
              >
                <Text className={`font-medium ${
                  viewMode === "discover" ? "text-white" : "text-stone-600"
                }`}>
                  Discover
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setViewMode("myProducts")}
                className={`flex-1 py-3 rounded-lg items-center ${
                  viewMode === "myProducts" ? "bg-aura-500" : ""
                }`}
              >
                <Text className={`font-medium ${
                  viewMode === "myProducts" ? "text-white" : "text-stone-600"
                }`}>
                  My Shelf ({shelfProducts.length})
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Search Bar */}
          {viewMode !== "shop" && (
            <View className="px-6 mb-4">
              <View className="bg-white rounded-xl p-4 flex-row items-center border border-stone-200">
                <Ionicons name="search" size={20} color="#9ca3af" />
                <TextInput
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder={viewMode === "discover" ? "Search products, brands, or ingredients..." : "Search your products..."}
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
          )}

          {/* Filter Toggle for Discover Mode */}
          {viewMode === "discover" && (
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
          )}

          {/* Category Tabs */}
          {viewMode !== "shop" && renderCategoryTabs()}

          {/* Shop Mode - Product Carousels */}
          {viewMode === "shop" && (
            <View className="mt-4">
              <ProductCarousel title="Cleansers" products={cleanserProducts} />
              <ProductCarousel title="Exfoliators" products={exfoliatorProducts} />
              <ProductCarousel title="Serums" products={serumProducts} />
              <ProductCarousel title="Moisturizers" products={moisturizerProducts} />
            </View>
          )}

          <View className="px-6">
            {/* My Products Analysis - only show in myProducts mode */}
            {viewMode === "myProducts" && !searchQuery && selectedCategory === "all" && shelfProducts.length >= 2 && (
              <ProductCompatibilityCard 
                products={shelfProducts} 
                className="mb-6" 
              />
            )}

            {viewMode === "myProducts" && !searchQuery && selectedCategory === "all" && shelfProducts.length >= 1 && (
              <RoutineAnalyticsCard 
                products={shelfProducts}
                skinConcerns={profile?.skinConcerns || []}
                skinType={profile?.skinType || "normal"}
                className="mb-6"
              />
            )}

            {/* Routine Gaps - only show in discover mode */}
            {viewMode === "discover" && renderRoutineGaps()}

            {/* Products Header */}
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-xl font-bold text-black">
                {viewMode === "discover" 
                  ? (showOnlyRecommended ? "Recommended for You" : "All Products")
                  : "My Products"
                }
              </Text>
              <Text className="text-sm text-stone-600">
                {viewMode === "discover" 
                  ? `${filteredShopProducts.length} products`
                  : `${filteredShelfProducts.length} products`
                }
              </Text>
            </View>

            {/* Products List */}
            {viewMode === "discover" ? (
              filteredShopProducts.length > 0 ? (
                filteredShopProducts.map((product) => (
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
              )
            ) : (
              filteredShelfProducts.length === 0 ? (
                <View className="items-center py-12">
                  <View className="w-20 h-20 bg-stone-200 rounded-full items-center justify-center mb-4">
                    <Ionicons name="cube-outline" size={32} color="#78716c" />
                  </View>
                  <Text className="text-black text-lg font-medium mb-2">
                    {searchQuery ? "No products found" : "Your shelf is empty"}
                  </Text>
                  <Text className="text-black text-center mb-6">
                    {searchQuery 
                      ? "Try adjusting your search or filters"
                      : "Add your first product to get started"
                    }
                  </Text>
                  {!searchQuery && (
                    <View className="flex-row space-x-3">
                      <Pressable
                        onPress={() => (navigation as any).navigate("AddProduct")}
                        className="bg-terracotta-400 rounded-xl px-6 py-3 flex-1"
                      >
                        <Text className="text-black font-medium text-center">Add Product</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => setViewMode("discover")}
                        className="bg-aura-500 rounded-xl px-6 py-3 flex-1"
                      >
                        <Text className="text-white font-medium text-center">Discover Products</Text>
                      </Pressable>
                    </View>
                  )}
                </View>
              ) : (
                <View className="pb-6">
                  {filteredShelfProducts.map(renderShelfProduct)}
                </View>
              )
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </AuraBackground>
  );
}