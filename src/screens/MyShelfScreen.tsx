import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, Pressable, Alert, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";

import { AuraBackground } from "../components/ui";
import { useUserStore } from "../state/userStore";
import { useShelfStore } from "../state/shelfStore";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { useIngredientConflicts } from "../hooks/useAppLogic";
import { ShelfProduct, ProductStep, ActiveIngredient, CyclePhase } from "../types";
import { calculateCycleInfo } from "../utils/cycleCalculations";
import { detectConflicts, getIngredientDisplayName } from "../utils/ingredientConflicts";

const STEP_ICONS: Record<ProductStep, any> = {
  cleanser: "water",
  treatment: "medical",
  moisturizer: "heart-outline",
  spf: "sunny-outline",
};

const STEP_LABELS: Record<ProductStep, string> = {
  cleanser: "Cleansers",
  treatment: "Treatments",
  moisturizer: "Moisturizers",
  spf: "SPF",
};

// Phase-specific mock recommendations (2-4 max)
const PHASE_RECOMMENDATIONS: Record<CyclePhase, Array<{
  brand: string;
  name: string;
  step: ProductStep;
  actives: ActiveIngredient[];
  why: string;
  price: string;
}>> = {
  menstrual: [
    {
      brand: "CeraVe",
      name: "Hydrating Cleanser",
      step: "cleanser",
      actives: ["ceramides"],
      why: "Gentle barrier repair for sensitive Reboot phase",
      price: "$15",
    },
    {
      brand: "La Roche-Posay",
      name: "Cicaplast Baume B5",
      step: "moisturizer",
      actives: ["ceramides"],
      why: "Soothing hydration when skin is most sensitive",
      price: "$18",
    },
  ],
  follicular: [
    {
      brand: "The Ordinary",
      name: "Retinol 0.5%",
      step: "treatment",
      actives: ["retinoid"],
      why: "Your skin is strongest now — perfect for actives",
      price: "$7",
    },
    {
      brand: "Paula's Choice",
      name: "8% AHA Gel",
      step: "treatment",
      actives: ["aha"],
      why: "Exfoliate while skin can handle it",
      price: "$32",
    },
    {
      brand: "Neutrogena",
      name: "Hydro Boost Gel",
      step: "moisturizer",
      actives: ["peptides"],
      why: "Lock in hydration after actives",
      price: "$19",
    },
  ],
  ovulatory: [
    {
      brand: "SkinCeuticals",
      name: "C E Ferulic",
      step: "treatment",
      actives: ["vitc"],
      why: "Protect your natural glow with antioxidants",
      price: "$169",
    },
    {
      brand: "La Roche-Posay",
      name: "Anthelios SPF 50",
      step: "spf",
      actives: [],
      why: "Essential protection during peak radiance",
      price: "$36",
    },
  ],
  luteal: [
    {
      brand: "Paula's Choice",
      name: "2% BHA Liquid",
      step: "treatment",
      actives: ["bha"],
      why: "Control oil before breakouts start",
      price: "$32",
    },
    {
      brand: "CeraVe",
      name: "Foaming Cleanser",
      step: "cleanser",
      actives: ["ceramides"],
      why: "Remove excess oil without stripping",
      price: "$15",
    },
    {
      brand: "Neutrogena",
      name: "Rapid Clear Spot Gel",
      step: "treatment",
      actives: ["bpo"],
      why: "Target early breakouts fast",
      price: "$8",
    },
  ],
};

export default function MyShelfScreen() {
  const navigation = useNavigation();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const profile = useUserStore((state) => state.profile);
  const { products, addProduct, deleteProduct } = useShelfStore();
  const conflicts = useIngredientConflicts();

  const [activeTab, setActiveTab] = useState<"shelf" | "discover">("shelf");
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [pendingProduct, setPendingProduct] = useState<ShelfProduct | null>(null);
  const [detectedConflicts, setDetectedConflicts] = useState<Array<any>>([]);

  // Get current phase for recommendations
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const currentPhase = cycleInfo?.phase || "follicular";
  const recommendations = PHASE_RECOMMENDATIONS[currentPhase].slice(0, 3); // Max 3

  // Group products by category
  const groupedProducts = useMemo(() => {
    const groups: Record<ProductStep, ShelfProduct[]> = {
      cleanser: [],
      treatment: [],
      moisturizer: [],
      spf: [],
    };

    products.forEach((product) => {
      if (groups[product.step]) {
        groups[product.step].push(product);
      }
    });

    return groups;
  }, [products]);

  const handleAddProduct = () => {
    (navigation as any).navigate("AddProduct");
  };

  const handleSearchProducts = () => {
    (navigation as any).navigate("ProductSearch");
  };

  const handleDeleteProduct = (product: ShelfProduct) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "Remove Product",
      `Remove "${product.brand} ${product.name}" from your shelf?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            deleteProduct(product.id);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ]
    );
  };

  const handleEditProduct = (product: ShelfProduct) => {
    (navigation as any).navigate("EditProduct", { product });
  };

  const checkForConflicts = (newProduct: Omit<ShelfProduct, "id" | "dateAdded">) => {
    // Get all actives including the new product
    const allActives = [
      ...products.flatMap((p) => p.actives),
      ...newProduct.actives,
    ];

    // Remove duplicates
    const uniqueActives = Array.from(new Set(allActives));

    // Detect conflicts
    const foundConflicts = detectConflicts(uniqueActives as ActiveIngredient[]);

    return foundConflicts;
  };

  const handleAddRecommendation = (rec: typeof recommendations[0]) => {
    const newProduct = {
      brand: rec.brand,
      name: rec.name,
      step: rec.step,
      actives: rec.actives,
      fragranceFree: false,
      nonComedogenic: true,
      pregnancySafe: false,
    };

    // Check for conflicts
    const foundConflicts = checkForConflicts(newProduct);

    if (foundConflicts.length > 0) {
      // Show conflict modal
      setPendingProduct(newProduct as ShelfProduct);
      setDetectedConflicts(foundConflicts);
      setShowConflictModal(true);
    } else {
      // Add directly
      addProduct(newProduct);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleAutoSeparate = () => {
    if (pendingProduct) {
      addProduct(pendingProduct);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setShowConflictModal(false);
      setPendingProduct(null);
      setDetectedConflicts([]);

      Alert.alert(
        "Product Added",
        "Your routine has been auto-organized into AM/PM to avoid conflicts.",
        [{ text: "Got it" }]
      );
    }
  };

  const renderProductCard = (product: ShelfProduct) => (
    <Pressable
      key={product.id}
      onPress={() => handleEditProduct(product)}
      className="bg-white rounded-xl p-4 mb-3 shadow-card flex-row items-center"
    >
      <View className="flex-1">
        <Text className="text-sm font-medium text-black/60 mb-1">{product.brand}</Text>
        <Text className="text-base font-semibold text-black mb-2">{product.name}</Text>
        {product.actives.length > 0 && (
          <View className="flex-row flex-wrap">
            {product.actives.slice(0, 2).map((active, idx) => (
              <View
                key={idx}
                className="bg-[#F0FDF4] rounded-full px-2 py-1 mr-2 mb-1"
              >
                <Text className="text-xs text-[#16a34a]">
                  {getIngredientDisplayName(active)}
                </Text>
              </View>
            ))}
            {product.actives.length > 2 && (
              <View className="bg-black/5 rounded-full px-2 py-1 mb-1">
                <Text className="text-xs text-black/60">
                  +{product.actives.length - 2} more
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          handleDeleteProduct(product);
        }}
        className="ml-3 p-2"
      >
        <Ionicons name="trash-outline" size={20} color="#dc2626" />
      </Pressable>
    </Pressable>
  );

  const renderMyShelf = () => (
    <View>
      {/* Conflict Warning Banner (if conflicts exist) */}
      {conflicts?.hasConflicts && (
        <View className="mb-6 bg-[#FEF7F3] border border-[#f59e0b] rounded-2xl p-4">
          <View className="flex-row items-start">
            <Ionicons name="alert-circle" size={20} color="#f59e0b" />
            <View className="flex-1 ml-3">
              <Text className="text-sm font-semibold text-[#013220] mb-1">
                ⚠️ {getIngredientDisplayName(conflicts.conflicts[0].ingredient1)} +{" "}
                {getIngredientDisplayName(conflicts.conflicts[0].ingredient2)} = irritation
              </Text>
              <Text className="text-sm text-black/70 mb-3 leading-5">
                {conflicts.conflicts[0].reason}
              </Text>
              <Pressable
                onPress={() => {
                  Alert.alert(
                    "Auto-Separated",
                    "Your routine is already organized into AM/PM to avoid conflicts. Check the Routine page to see the separation.",
                    [{ text: "View Routine", onPress: () => (navigation as any).navigate("Routine") }]
                  );
                }}
                className="bg-[#f59e0b] rounded-xl px-4 py-2 self-start"
              >
                <Text className="text-white font-semibold text-sm">
                  View AM/PM Separation
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}

      {/* Products by Category */}
      {products.length === 0 ? (
        <View className="bg-white rounded-2xl p-8 items-center shadow-card">
          <Ionicons name="cube-outline" size={48} color="#b8b5b0" />
          <Text className="text-center font-semibold text-black mt-4 mb-2">
            Your shelf is empty
          </Text>
          <Text className="text-center text-black/60 mb-4">
            Add products to build your personalized routine
          </Text>
          <Pressable
            onPress={handleAddProduct}
            className="bg-[#013220] rounded-xl py-3 px-6"
          >
            <Text className="text-white font-semibold">Add Product</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {(Object.keys(groupedProducts) as ProductStep[]).map((step) => {
            const categoryProducts = groupedProducts[step];
            if (categoryProducts.length === 0) return null;

            return (
              <View key={step} className="mb-6">
                <View className="flex-row items-center mb-3">
                  <Ionicons name={STEP_ICONS[step]} size={20} color="#013220" />
                  <Text className="text-lg font-bold text-black ml-2">
                    {STEP_LABELS[step]}
                  </Text>
                  <Text className="text-sm text-black/40 ml-2">
                    ({categoryProducts.length})
                  </Text>
                </View>
                {categoryProducts.map(renderProductCard)}
              </View>
            );
          })}
        </>
      )}

      {/* Add Product Button */}
      <Pressable
        onPress={handleSearchProducts}
        className="bg-white rounded-2xl p-6 items-center mb-3 shadow-card"
      >
        <Ionicons name="search-circle-outline" size={32} color="#013220" />
        <Text className="text-base font-semibold text-[#013220] mt-2">
          Search Products
        </Text>
        <Text className="text-sm text-black/60 mt-1">
          Find products by name, brand, or ingredient
        </Text>
      </Pressable>

      <Pressable
        onPress={handleAddProduct}
        className="bg-white border-2 border-dashed border-black/20 rounded-2xl p-6 items-center mb-6"
      >
        <Ionicons name="add-circle-outline" size={32} color="#013220" />
        <Text className="text-base font-semibold text-[#013220] mt-2">
          Add Product Manually
        </Text>
      </Pressable>
    </View>
  );

  const renderDiscover = () => (
    <View>
      {/* Phase Banner */}
      <View className="bg-[#F0FDF4] rounded-2xl p-4 mb-6">
        <Text className="text-sm font-medium text-black/60 uppercase tracking-wide mb-1">
          Perfect for your {currentPhase} phase
        </Text>
        <Text className="text-lg font-semibold text-[#013220]">
          Recommended for You
        </Text>
      </View>

      {/* Recommendations (Max 3) */}
      {recommendations.map((rec, index) => (
        <View key={index} className="bg-white rounded-2xl p-5 mb-4 shadow-card">
          <View className="flex-row items-start mb-3">
            <View className="flex-1">
              <Text className="text-sm font-medium text-black/60 mb-1">
                {rec.brand}
              </Text>
              <Text className="text-lg font-bold text-black mb-2">
                {rec.name}
              </Text>
              <Text className="text-sm text-black/70 leading-5 mb-3">
                {rec.why}
              </Text>
              {rec.actives.length > 0 && (
                <View className="flex-row flex-wrap mb-3">
                  {rec.actives.map((active, idx) => (
                    <View
                      key={idx}
                      className="bg-[#F0FDF4] rounded-full px-3 py-1 mr-2 mb-1"
                    >
                      <Text className="text-xs font-medium text-[#16a34a]">
                        {getIngredientDisplayName(active)}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
            <Text className="text-base font-semibold text-black ml-3">
              {rec.price}
            </Text>
          </View>

          <Pressable
            onPress={() => handleAddRecommendation(rec)}
            className="bg-[#013220] rounded-xl py-3 px-4"
          >
            <Text className="text-white font-semibold text-center">
              Add to Shelf
            </Text>
          </Pressable>
        </View>
      ))}

      {/* Note */}
      <View className="bg-black/5 rounded-xl p-4">
        <Text className="text-sm text-black/60 text-center leading-5">
          Recommendations update based on your cycle phase and current routine
        </Text>
      </View>
    </View>
  );

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-3xl font-bold text-[#013220]">Shelf</Text>
            <View className="flex-row items-center">
              <Pressable
                onPress={handleSearchProducts}
                className="p-2 mr-2"
              >
                <Ionicons name="search" size={24} color="#013220" />
              </Pressable>
              <Pressable
                onPress={() => (navigation as any).navigate("ProfileMenu")}
                className="p-2"
              >
                <Ionicons name="reorder-two-outline" size={24} color="#013220" />
              </Pressable>
            </View>
          </View>

          {/* Tab Toggle */}
          <View className="flex-row bg-white rounded-2xl p-1 shadow-card">
            <Pressable
              onPress={() => setActiveTab("shelf")}
              className={`flex-1 py-3 rounded-xl ${
                activeTab === "shelf" ? "bg-[#013220]" : ""
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  activeTab === "shelf" ? "text-white" : "text-black/60"
                }`}
              >
                My Shelf
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setActiveTab("discover")}
              className={`flex-1 py-3 rounded-xl ${
                activeTab === "discover" ? "bg-[#013220]" : ""
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  activeTab === "discover" ? "text-white" : "text-black/60"
                }`}
              >
                Discover
              </Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === "shelf" ? renderMyShelf() : renderDiscover()}
        </ScrollView>
      </SafeAreaView>

      {/* Conflict Detection Modal */}
      <Modal
        visible={showConflictModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowConflictModal(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="items-center mb-6">
              <View className="w-16 h-16 bg-[#FEF7F3] rounded-full items-center justify-center mb-3">
                <Ionicons name="alert-circle" size={32} color="#f59e0b" />
              </View>
              <Text className="text-xl font-bold text-black mb-2">
                Ingredient Conflict Detected
              </Text>
              {detectedConflicts[0] && (
                <Text className="text-base text-center text-black/70 leading-6">
                  ⚠️ {getIngredientDisplayName(detectedConflicts[0].ingredient1)} +{" "}
                  {getIngredientDisplayName(detectedConflicts[0].ingredient2)} = irritation
                </Text>
              )}
            </View>

            {detectedConflicts[0] && (
              <View className="bg-[#FEF7F3] rounded-xl p-4 mb-6">
                <Text className="text-sm text-black/80 leading-5 mb-3">
                  {detectedConflicts[0].reason}
                </Text>
                <Text className="text-sm font-medium text-[#013220]">
                  💡 {detectedConflicts[0].recommendation}
                </Text>
              </View>
            )}

            <Pressable
              onPress={handleAutoSeparate}
              className="bg-[#013220] rounded-2xl py-4 mb-3"
            >
              <Text className="text-white font-bold text-center text-base">
                Auto-Separate into AM/PM
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setShowConflictModal(false);
                setPendingProduct(null);
                setDetectedConflicts([]);
              }}
              className="py-3"
            >
              <Text className="text-black/60 font-medium text-center">
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </AuraBackground>
  );
}
