import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useShelfStore } from "../state/shelfStore";
import { useUserStore } from "../state/userStore";
import { ShelfProduct, ProductStep } from "../types";
import { populateShelfWithMockData } from "../data/mockShelfData";
import { ProductCompatibilityCard, RoutineAnalyticsCard, AuraBackground } from "../components/ui";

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

export default function ShelfScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStep, setSelectedStep] = useState<ProductStep | "all">("all");
  
  const products = useShelfStore((state) => state.products);
  const deleteProduct = useShelfStore((state) => state.deleteProduct);
  const searchProducts = useShelfStore((state) => state.searchProducts);
  const getProductsByStep = useShelfStore((state) => state.getProductsByStep);
  const addProduct = useShelfStore((state) => state.addProduct);

  // Development helper - add mock data if shelf is empty
  React.useEffect(() => {
    if (__DEV__ && products.length === 0) {
      populateShelfWithMockData(addProduct);
    }
  }, [products.length, addProduct]);

  const filteredProducts = React.useMemo(() => {
    let filtered = products;
    
    if (searchQuery.trim()) {
      filtered = searchProducts(searchQuery);
    }
    
    if (selectedStep !== "all") {
      filtered = filtered.filter(product => product.step === selectedStep);
    }
    
    return filtered.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
  }, [products, searchQuery, selectedStep, searchProducts]);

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

  const renderProduct = (product: ShelfProduct) => (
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
            <Text className="aura-subtitle" numberOfLines={1}>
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
          
          {/* Strength */}
          {product.strength && (
            <Text className="text-black text-sm mb-2">
              Strength: {product.strength}
            </Text>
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
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-6">
            <Text className="aura-title">
              My Products
            </Text>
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
        
        {/* Search Bar */}
        <View className="bg-white rounded-xl border border-stone-300 mb-4">
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search products..."
            placeholderTextColor="#a8a29e"
            className="px-4 py-3 text-black"
          />
        </View>
        
        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          <View className="flex-row space-x-3">
            <Pressable
              onPress={() => setSelectedStep("all")}
              className={`px-4 py-2 rounded-full ${
                selectedStep === "all" 
                  ? "bg-terracotta-400" 
                  : "bg-white border border-stone-300"
              }`}
            >
              <Text className={`font-medium ${
                selectedStep === "all" ? "text-black" : "text-black"
              }`}>
                All ({products.length})
              </Text>
            </Pressable>
            
            {(Object.keys(STEP_LABELS) as ProductStep[]).map((step) => {
              const count = getProductsByStep(step).length;
              return (
                <Pressable
                  key={step}
                  onPress={() => setSelectedStep(step)}
                  className={`px-4 py-2 rounded-full ${
                    selectedStep === step 
                      ? "bg-terracotta-400" 
                      : "bg-white border border-stone-300"
                  }`}
                >
                  <Text className={`font-medium ${
                    selectedStep === step ? "text-black" : "text-black"
                  }`}>
                    {STEP_LABELS[step]} ({count})
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </View>
      
      {/* Products List */}
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {filteredProducts.length === 0 ? (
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
                  onPress={() => (navigation as any).navigate("Products")}
                  className="bg-aura-500 rounded-xl px-6 py-3 flex-1"
                >
                  <Text className="text-white font-medium text-center">Discover Products</Text>
                </Pressable>
              </View>
            )}
          </View>
        ) : (
          <View className="pb-6">
            {/* Compatibility Analysis */}
            {!searchQuery && selectedStep === "all" && products.length >= 2 && (
              <ProductCompatibilityCard 
                products={products} 
                className="mb-6" 
              />
            )}
            
            {/* Routine Analytics */}
            {!searchQuery && selectedStep === "all" && products.length >= 1 && (
              <RoutineAnalyticsCard 
                products={products}
                skinConcerns={useUserStore.getState().profile?.skinConcerns || []}
                skinType={useUserStore.getState().profile?.skinType || "normal"}
                className="mb-6"
              />
            )}
            
            {filteredProducts.map(renderProduct)}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
    </AuraBackground>
  );
}