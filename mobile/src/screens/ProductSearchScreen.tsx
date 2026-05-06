import React, { useState, useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { CameraView, useCameraPermissions } from "expo-camera";

import { AuraBackground } from "../components/ui";
import { useShelfStore } from "../state/shelfStore";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { PRODUCT_DATABASE, ProductDatabaseEntry } from "../data/productDatabase";
import { productEnrichmentService } from "../services/productEnrichmentService";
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

const DEBOUNCE_MS = 250;

interface EnrichedProduct extends ProductDatabaseEntry {
  barcode?: string;
  source?: "local" | "open_beauty_facts" | "manual";
}

export default function ProductSearchScreen() {
  const navigation = useNavigation();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const { addProduct } = useShelfStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchResults, setSearchResults] = useState<EnrichedProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isEnriching, setIsEnriching] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<EnrichedProduct | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);
  const [searchStartTime, setSearchStartTime] = useState<number>(0);
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced search
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchQuery]);

  // Perform search when debounced query changes
  useEffect(() => {
    performSearch(debouncedQuery);
  }, [debouncedQuery]);

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const startTime = Date.now();
    setSearchStartTime(startTime);
    setIsLoading(true);

    try {
      // Multi-source search with enrichment
      const results = await productEnrichmentService.search(query, PRODUCT_DATABASE);

      setSearchResults(results);

      // If no results, trigger background enrichment
      if (results.length === 0) {
        setIsEnriching(true);
        // Enrichment happens automatically in the service
        setTimeout(() => setIsEnriching(false), 3000);
      }

      // Performance logging
      const duration = Date.now() - startTime;
      console.log(`Search completed in ${duration}ms`);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductPress = (product: EnrichedProduct) => {
    setSelectedProduct(product);
    setShowDetailsModal(true);
  };

  const handleAddManually = () => {
    (navigation as any).navigate("AddProduct");
  };

  const handleScanBarcode = async () => {
    if (!permission) {
      Alert.alert("Permission Required", "Requesting camera permission...");
      return;
    }

    if (!permission.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert(
          "Permission Denied",
          "Camera permission is required to scan barcodes. Please enable it in settings.",
          [{ text: "OK" }]
        );
        return;
      }
    }

    setScannedBarcode(null);
    setIsScanning(true);
    setShowBarcodeScanner(true);
  };

  const handleBarcodeScan = async (result: any) => {
    if (!result?.data || !isScanning) return;

    // Prevent multiple scans
    if (scannedBarcode === result.data) return;

    setIsScanning(false);
    setScannedBarcode(result.data);

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    console.log(`[Scanner] Scanned barcode: ${result.data}`);

    // Brief delay to show feedback
    await new Promise(resolve => setTimeout(resolve, 500));

    setShowBarcodeScanner(false);
    setIsLoading(true);

    try {
      const product = await productEnrichmentService.searchByBarcode(result.data);

      if (product) {
        // Success - show product details with option to add to shelf AND routine
        setSelectedProduct(product);
        setShowDetailsModal(true);
      } else {
        Alert.alert(
          "Product Not Found",
          `No product found for barcode ${result.data}.\n\nThis barcode might not be in our database yet. Would you like to add it manually?`,
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Add Manually",
              onPress: () => {
                // Pre-fill barcode in manual entry if possible
                handleAddManually();
              }
            },
            {
              text: "Try Again",
              onPress: () => {
                setScannedBarcode(null);
                setIsScanning(true);
                setShowBarcodeScanner(true);
              }
            }
          ]
        );
      }
    } catch (error) {
      console.error("Barcode scan error:", error);
      Alert.alert(
        "Lookup Error",
        "Failed to lookup barcode. Please check your internet connection and try again.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Try Again",
            onPress: () => {
              setScannedBarcode(null);
              setIsScanning(true);
              setShowBarcodeScanner(true);
            }
          }
        ]
      );
    } finally {
      setIsLoading(false);
    }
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

    // Show confirmation with option to add to routine
    Alert.alert(
      "Added to Shelf! ✓",
      `${selectedProduct.brand} ${selectedProduct.name} has been added to your shelf.\n\nWould you like to add it to your daily routine?`,
      [
        {
          text: "Not Now",
          style: "cancel",
          onPress: () => {
            setShowDetailsModal(false);
            setSelectedProduct(null);
            (navigation as any).navigate("ProductsMain");
          }
        },
        {
          text: "Add to Routine",
          onPress: () => {
            setShowDetailsModal(false);
            setSelectedProduct(null);
            // Navigate back to products main first, then to routine tab
            (navigation as any).navigate("ProductsMain");
            // Use parent navigation to navigate to Routine tab
            const parentNav = (navigation as any).getParent();
            if (parentNav) {
              parentNav.navigate("Routine");
            }
          }
        }
      ]
    );
  };

  const renderSkeletonCard = () => (
    <View className="bg-white rounded-xl p-4 mb-3 shadow-card">
      <View className="flex-row items-start">
        <View className="w-12 h-12 bg-gray-200 rounded-xl mr-3 animate-pulse" />
        <View className="flex-1">
          <View className="h-3 bg-gray-200 rounded w-20 mb-2 animate-pulse" />
          <View className="h-4 bg-gray-200 rounded w-full mb-2 animate-pulse" />
          <View className="h-3 bg-gray-200 rounded w-24 animate-pulse" />
        </View>
      </View>
    </View>
  );

  const renderProductCard = (product: EnrichedProduct) => (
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
          <View className="flex-row items-center mb-1">
            <Text className="text-sm font-medium text-black/60 mr-2">{product.brand}</Text>
            {product.source && product.source !== "local" && (
              <View className="bg-blue-100 rounded px-2 py-0.5">
                <Text className="text-xs text-blue-600">External</Text>
              </View>
            )}
          </View>
          <Text className="text-base font-bold text-black mb-2">{product.name}</Text>

          {/* Category Badge */}
          <View className="flex-row items-center mb-2">
            <View className="bg-black/5 rounded-full px-2 py-1">
              <Text className="text-xs text-black/60">{STEP_LABELS[product.category]}</Text>
            </View>
            {product.price && (
              <Text className="text-sm font-semibold text-black ml-auto">{product.price}</Text>
            )}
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
            <Text className="text-2xl font-bold text-[#013220] flex-1">Search Products</Text>
            <Pressable onPress={handleScanBarcode} className="p-2">
              <Ionicons name="barcode-outline" size={24} color="#013220" />
            </Pressable>
          </View>

          {/* Search Bar */}
          <View className="bg-white rounded-2xl p-4 shadow-card flex-row items-center">
            <Ionicons name="search" size={20} color="#b8b5b0" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Brand, product, or barcode..."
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

          {/* Search Status */}
          {isEnriching && (
            <View className="bg-blue-50 rounded-xl p-3 mt-3 flex-row items-center">
              <ActivityIndicator size="small" color="#2563eb" />
              <Text className="text-sm text-blue-600 ml-2">
                Searching external databases...
              </Text>
            </View>
          )}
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
              <Text className="text-center text-black/60 leading-5 mb-4">
                Search by brand, product name, ingredient, or scan a barcode
              </Text>

              {/* Quick Actions */}
              <View className="w-full mt-4">
                <Pressable
                  onPress={handleScanBarcode}
                  className="bg-[#F0FDF4] rounded-xl py-3 px-4 flex-row items-center justify-center mb-3"
                >
                  <Ionicons name="barcode-outline" size={20} color="#16a34a" />
                  <Text className="text-[#16a34a] font-semibold ml-2">Scan Barcode</Text>
                </Pressable>
              </View>
            </View>
          ) : isLoading ? (
            <>
              {renderSkeletonCard()}
              {renderSkeletonCard()}
              {renderSkeletonCard()}
            </>
          ) : searchResults.length === 0 ? (
            <View className="bg-white rounded-2xl p-8 items-center shadow-card mt-4">
              <Ionicons name="sad-outline" size={48} color="#b8b5b0" />
              <Text className="text-center font-semibold text-black mt-4 mb-2 text-lg">
                Not seeing it?
              </Text>
              <Text className="text-center text-black/60 mb-6">
                We couldn't find any products matching "{searchQuery}"
              </Text>

              {/* Action Buttons */}
              <View className="w-full space-y-3">
                <Pressable
                  onPress={handleAddManually}
                  className="bg-[#013220] rounded-xl py-4 px-6 flex-row items-center justify-center mb-3"
                >
                  <Ionicons name="add-circle-outline" size={24} color="white" />
                  <Text className="text-white font-bold ml-2 text-base">Add Manually</Text>
                </Pressable>

                <Pressable
                  onPress={handleScanBarcode}
                  className="bg-[#F0FDF4] rounded-xl py-4 px-6 flex-row items-center justify-center mb-3"
                >
                  <Ionicons name="barcode-outline" size={24} color="#16a34a" />
                  <Text className="text-[#16a34a] font-bold ml-2 text-base">Scan Barcode</Text>
                </Pressable>

                <Pressable
                  onPress={() => performSearch(searchQuery)}
                  className="border border-black/20 rounded-xl py-4 px-6 flex-row items-center justify-center"
                >
                  <Ionicons name="refresh-outline" size={24} color="#013220" />
                  <Text className="text-[#013220] font-bold ml-2 text-base">Check Again</Text>
                </Pressable>
              </View>

              <Text className="text-center text-black/50 mt-6 text-sm">
                Try searching by brand name or scanning the product barcode
              </Text>
            </View>
          ) : (
            <>
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-sm text-black/60">
                  {searchResults.length} {searchResults.length === 1 ? "product" : "products"}{" "}
                  found
                </Text>
                {searchStartTime > 0 && (
                  <Text className="text-xs text-black/40">
                    {Date.now() - searchStartTime}ms
                  </Text>
                )}
              </View>
              {searchResults.map(renderProductCard)}
            </>
          )}
        </ScrollView>
      </SafeAreaView>

      {/* Barcode Scanner Modal */}
      <Modal
        visible={showBarcodeScanner}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setShowBarcodeScanner(false);
          setScannedBarcode(null);
          setIsScanning(true);
        }}
      >
        <View className="flex-1 bg-black">
          <CameraView
            style={{ flex: 1 }}
            facing="back"
            barcodeScannerSettings={{
              barcodeTypes: ["qr", "ean13", "ean8", "upc_a", "upc_e", "code128", "code39"],
            }}
            onBarcodeScanned={isScanning ? handleBarcodeScan : undefined}
          />

          {/* Scanning Overlay */}
          <View className="absolute inset-0" pointerEvents="none">
            {/* Dark overlay with transparent center */}
            <View className="flex-1">
              {/* Top overlay */}
              <View className="flex-1 bg-black/60" />

              {/* Center scanning area */}
              <View className="flex-row h-48">
                <View className="flex-1 bg-black/60" />

                {/* Transparent scanning window */}
                <View className="w-72 border-2 border-white rounded-2xl">
                  {/* Corner guides */}
                  <View className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-400 rounded-tl-2xl" />
                  <View className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-400 rounded-tr-2xl" />
                  <View className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-400 rounded-bl-2xl" />
                  <View className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-400 rounded-br-2xl" />

                  {/* Scanning line animation indicator */}
                  {isScanning && (
                    <View className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-400 opacity-70" />
                  )}

                  {/* Success indicator */}
                  {scannedBarcode && (
                    <View className="absolute inset-0 bg-green-400/20 items-center justify-center">
                      <View className="w-16 h-16 bg-green-400 rounded-full items-center justify-center">
                        <Ionicons name="checkmark" size={32} color="white" />
                      </View>
                    </View>
                  )}
                </View>

                <View className="flex-1 bg-black/60" />
              </View>

              {/* Bottom overlay */}
              <View className="flex-1 bg-black/60" />
            </View>
          </View>

          <SafeAreaView className="absolute top-0 left-0 right-0">
            <View className="px-6 py-4">
              <Pressable
                onPress={() => {
                  setShowBarcodeScanner(false);
                  setScannedBarcode(null);
                  setIsScanning(true);
                }}
                className="self-end bg-white/20 rounded-full p-3"
              >
                <Ionicons name="close" size={24} color="white" />
              </Pressable>
            </View>
            <View className="items-center mt-4">
              <Text className="text-white text-xl font-bold mb-2">
                {isScanning ? "Scan Product Barcode" : "Processing..."}
              </Text>
              <Text className="text-white/80 text-center px-6 leading-6">
                {isScanning
                  ? "Position the barcode within the frame\nSupports UPC, EAN, and QR codes"
                  : "Looking up product..."}
              </Text>
              {scannedBarcode && (
                <View className="mt-4 bg-white/10 rounded-xl px-4 py-2">
                  <Text className="text-white/80 text-sm">Code: {scannedBarcode}</Text>
                </View>
              )}
            </View>
          </SafeAreaView>

          {/* Bottom tips */}
          <View className="absolute bottom-0 left-0 right-0 pb-12">
            <View className="bg-black/40 mx-6 rounded-2xl p-4">
              <View className="flex-row items-start mb-2">
                <Ionicons name="bulb-outline" size={18} color="#fbbf24" />
                <Text className="text-yellow-300 text-sm font-semibold ml-2">Scanning Tips:</Text>
              </View>
              <Text className="text-white/80 text-xs ml-7 leading-5">
                • Hold steady and ensure good lighting{"\n"}
                • Keep barcode flat and in focus{"\n"}
                • Try different angles if not scanning
              </Text>
            </View>
          </View>
        </View>
      </Modal>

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
                      <View className="flex-row items-center mb-1">
                        <Text className="text-sm font-medium text-black/60 uppercase tracking-wide">
                          {selectedProduct.brand}
                        </Text>
                        {selectedProduct.source && selectedProduct.source !== "local" && (
                          <View className="bg-blue-100 rounded px-2 py-1 ml-2">
                            <Text className="text-xs text-blue-600">
                              {selectedProduct.source === "open_beauty_facts"
                                ? "Open Beauty Facts"
                                : "External"}
                            </Text>
                          </View>
                        )}
                      </View>
                      <Text className="text-xl font-bold text-black mb-2">
                        {selectedProduct.name}
                      </Text>
                      <Text className="text-lg font-semibold text-[#013220]">
                        {selectedProduct.price}
                      </Text>
                    </View>
                  </View>

                  {/* Barcode */}
                  {selectedProduct.barcode && (
                    <View className="bg-gray-50 rounded-xl p-3 mb-4 flex-row items-center">
                      <Ionicons name="barcode-outline" size={18} color="#666" />
                      <Text className="text-sm text-gray-600 ml-2">
                        UPC/EAN: {selectedProduct.barcode}
                      </Text>
                    </View>
                  )}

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
