import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput, Switch, Alert, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useShelfStore } from "../state/shelfStore";
import { ProductStep, ActiveIngredient, ShelfProduct } from "../types";
import { AuraBackground } from "../components/ui";

const PRODUCT_STEPS: { id: ProductStep; label: string; icon: string }[] = [
  { id: "cleanser", label: "Cleanser", icon: "water" },
  { id: "treatment", label: "Treatment", icon: "medical" },
  { id: "moisturizer", label: "Moisturizer", icon: "heart" },
  { id: "spf", label: "SPF", icon: "sunny" },
];

const ACTIVE_INGREDIENTS: { id: ActiveIngredient; label: string }[] = [
  { id: "retinoid", label: "Retinoid" },
  { id: "aha", label: "AHA" },
  { id: "bha", label: "BHA" },
  { id: "azelaic", label: "Azelaic Acid" },
  { id: "niacinamide", label: "Niacinamide" },
  { id: "bpo", label: "Benzoyl Peroxide" },
  { id: "sulfur", label: "Sulfur" },
  { id: "vitc", label: "Vitamin C" },
  { id: "peptides", label: "Peptides" },
  { id: "ceramides", label: "Ceramides" },
  { id: "squalane", label: "Squalane" },
  { id: "zinc_pca", label: "Zinc PCA" },
  { id: "licorice", label: "Licorice Root" },
];

interface AddProductScreenProps {
  route?: {
    params?: {
      product?: ShelfProduct;
    };
  };
}

export default function AddProductScreen({ route }: AddProductScreenProps) {
  const navigation = useNavigation();
  const existingProduct = route?.params?.product;
  const isEditing = !!existingProduct;

  const [brand, setBrand] = useState(existingProduct?.brand || "");
  const [name, setName] = useState(existingProduct?.name || "");
  const [selectedStep, setSelectedStep] = useState<ProductStep>(existingProduct?.step || "cleanser");
  const [selectedActives, setSelectedActives] = useState<ActiveIngredient[]>(existingProduct?.actives || []);
  const [strength, setStrength] = useState(existingProduct?.strength || "");
  const [fragranceFree, setFragranceFree] = useState(existingProduct?.fragranceFree || false);
  const [nonComedogenic, setNonComedogenic] = useState(existingProduct?.nonComedogenic || false);
  const [pregnancySafe, setPregnancySafe] = useState(existingProduct?.pregnancySafe || false);
  const [notes, setNotes] = useState(existingProduct?.notes || "");
  const [imageUri, setImageUri] = useState(existingProduct?.imageUri || "");
  const [showScanner, setShowScanner] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const addProduct = useShelfStore((state) => state.addProduct);
  const updateProduct = useShelfStore((state) => state.updateProduct);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setShowScanner(false);
    Alert.alert(
      "Barcode Scanned",
      `Barcode: ${data}\n\nNote: Product lookup is not yet implemented. Please enter product details manually.`,
      [{ text: "OK" }]
    );
    // TODO: Implement product lookup API using the barcode data
    // For now, just show the barcode and let user enter details manually
  };

  const handleScanBarcode = async () => {
    if (!permission) {
      // Camera permissions are still loading
      return;
    }

    if (!permission.granted) {
      const { granted } = await requestPermission();
      if (!granted) {
        Alert.alert("Permission Denied", "Camera permission is required to scan barcodes.");
        return;
      }
    }

    setShowScanner(true);
  };

  const toggleActive = (active: ActiveIngredient) => {
    setSelectedActives(prev =>
      prev.includes(active)
        ? prev.filter(a => a !== active)
        : [...prev, active]
    );
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant camera roll permissions to add product photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!brand.trim() || !name.trim()) {
      Alert.alert("Missing Information", "Please enter both brand and product name.");
      return;
    }

    const productData = {
      brand: brand.trim(),
      name: name.trim(),
      step: selectedStep,
      actives: selectedActives,
      strength: strength.trim() || undefined,
      fragranceFree,
      nonComedogenic,
      pregnancySafe,
      notes: notes.trim() || undefined,
      imageUri: imageUri || undefined,
    };

    if (isEditing && existingProduct) {
      updateProduct(existingProduct.id, productData);
      Alert.alert("Success", "Product updated successfully!", [
        { text: "OK", onPress: () => (navigation as any).goBack() }
      ]);
    } else {
      addProduct(productData);
      Alert.alert("Success", "Product added to your shelf!", [
        { text: "OK", onPress: () => (navigation as any).goBack() }
      ]);
    }
  };

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <View className="flex-row items-center mb-6">
            <Pressable
              onPress={() => (navigation as any).goBack()}
              className="w-10 h-10 items-center justify-center mr-4"
            >
              <Ionicons name="arrow-back" size={24} color="#78716c" />
            </Pressable>
            <View className="flex-1">
              <Text className="aura-title">
                {isEditing ? "Edit Product" : "Add Product"}
              </Text>
            </View>
          </View>
          <Text className="aura-body mb-8">
            {isEditing ? "Update your product details" : "Add a new product to your shelf"}
          </Text>

          {/* Barcode Scanner Button */}
          <View className="mb-6">
            <Pressable
              onPress={handleScanBarcode}
              className="bg-mystic-100 rounded-xl p-4 flex-row items-center justify-center border-2 border-mystic-300"
            >
              <Ionicons name="barcode-outline" size={24} color="#013220" />
              <Text className="text-black font-medium text-base ml-3">
                Scan Product Barcode
              </Text>
            </Pressable>
            <Text className="text-sm text-black mt-2 text-center">
              Quickly add products by scanning their barcode
            </Text>
          </View>

          {/* Product Image */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Product Photo (Optional)
            </Text>
            <Pressable
              onPress={pickImage}
              className="w-32 h-32 bg-sand-100 rounded-2xl items-center justify-center border-2 border-dashed border-sand-300"
            >
              {imageUri ? (
                <Text className="text-black text-sm">Photo Added</Text>
              ) : (
                <>
                  <Ionicons name="camera" size={32} color="#78716c" />
                  <Text className="text-black text-sm mt-2">Add Photo</Text>
                </>
              )}
            </Pressable>
          </View>

          {/* Brand */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Brand *
            </Text>
            <TextInput
              value={brand}
              onChangeText={setBrand}
              placeholder="e.g., CeraVe, The Ordinary, Neutrogena"
              placeholderTextColor="#a8a29e"
              className="bg-white rounded-xl p-4 text-black border border-stone-300"
            />
          </View>

          {/* Product Name */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Product Name *
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g., Foaming Facial Cleanser, Retinol Serum"
              placeholderTextColor="#a8a29e"
              className="bg-white rounded-xl p-4 text-black border border-stone-300"
            />
          </View>

          {/* Step */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Step in Routine
            </Text>
            <View className="flex-row flex-wrap -mx-1">
              {PRODUCT_STEPS.map((step) => (
                <Pressable
                  key={step.id}
                  onPress={() => setSelectedStep(step.id)}
                  className={`w-1/2 px-1 mb-2`}
                >
                  <View className={`p-4 rounded-xl border ${
                    selectedStep === step.id
                      ? "border-terracotta-400 bg-terracotta-50"
                      : "border-stone-300 bg-white"
                  }`}>
                    <View className="flex-row items-center">
                      <Ionicons 
                        name={step.icon as any} 
                        size={20} 
                        color={selectedStep === step.id ? "#e07a5f" : "#78716c"} 
                      />
                      <Text className={`ml-3 font-medium ${
                        selectedStep === step.id ? "text-black" : "text-black"
                      }`}>
                        {step.label}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Active Ingredients */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Active Ingredients
            </Text>
            <Text className="text-sm text-black mb-4">
              Select all that apply
            </Text>
            <View className="flex-row flex-wrap -mx-1">
              {ACTIVE_INGREDIENTS.map((active) => {
                const isSelected = selectedActives.includes(active.id);
                return (
                  <Pressable
                    key={active.id}
                    onPress={() => toggleActive(active.id)}
                    className="px-1 mb-2"
                  >
                    <View className={`px-3 py-2 rounded-full border ${
                      isSelected
                        ? "border-terracotta-400 bg-terracotta-50"
                        : "border-stone-300 bg-white"
                    }`}>
                      <Text className={`text-sm font-medium ${
                        isSelected ? "text-black" : "text-black"
                      }`}>
                        {active.label}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Strength */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-3">
              Strength/Concentration (Optional)
            </Text>
            <TextInput
              value={strength}
              onChangeText={setStrength}
              placeholder="e.g., 0.5%, 10mg, 2% Salicylic Acid"
              placeholderTextColor="#a8a29e"
              className="bg-white rounded-xl p-4 text-black border border-stone-300"
            />
          </View>

          {/* Flags */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-black mb-4">
              Product Properties
            </Text>
            
            <View className="space-y-4">
              <View className="bg-white rounded-xl p-4 border border-stone-300">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-black font-medium">Fragrance-free</Text>
                    <Text className="text-black text-sm">No added fragrances</Text>
                  </View>
                  <Switch
                    value={fragranceFree}
                    onValueChange={setFragranceFree}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={fragranceFree ? "#e07a5f" : "#a8a29e"}
                  />
                </View>
              </View>

              <View className="bg-white rounded-xl p-4 border border-stone-300">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-black font-medium">Non-comedogenic</Text>
                    <Text className="text-black text-sm">Won't clog pores</Text>
                  </View>
                  <Switch
                    value={nonComedogenic}
                    onValueChange={setNonComedogenic}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={nonComedogenic ? "#e07a5f" : "#a8a29e"}
                  />
                </View>
              </View>

              <View className="bg-white rounded-xl p-4 border border-stone-300">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-black font-medium">Pregnancy-safe</Text>
                    <Text className="text-black text-sm">Safe during pregnancy</Text>
                  </View>
                  <Switch
                    value={pregnancySafe}
                    onValueChange={setPregnancySafe}
                    trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                    thumbColor={pregnancySafe ? "#e07a5f" : "#a8a29e"}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Notes */}
          <View className="mb-8">
            <Text className="text-lg font-medium text-black mb-3">
              Notes (Optional)
            </Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Personal notes, reactions, how you use it..."
              placeholderTextColor="#a8a29e"
              multiline
              numberOfLines={4}
              className="bg-white rounded-xl p-4 text-black border border-stone-300"
              textAlignVertical="top"
            />
          </View>

          {/* Save Button */}
          <Pressable
            onPress={handleSave}
            className="bg-terracotta-400 rounded-xl px-8 py-4 w-full items-center active:bg-terracotta-500 mb-6"
          >
            <Text className="text-black font-medium text-lg">
              {isEditing ? "Update Product" : "Add to Shelf"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Barcode Scanner Modal */}
      <Modal
        visible={showScanner}
        animationType="slide"
        onRequestClose={() => setShowScanner(false)}
      >
        <View className="flex-1 bg-black">
          <SafeAreaView className="flex-1">
            <View className="flex-1">
              <CameraView
                style={{ flex: 1 }}
                facing="back"
                barcodeScannerSettings={{
                  barcodeTypes: ["qr", "ean13", "ean8", "upc_a", "upc_e", "code128", "code39"],
                }}
                onBarcodeScanned={handleBarCodeScanned}
              />
              <View className="absolute top-4 left-0 right-0 px-6">
                <View className="bg-white rounded-xl p-4">
                  <Text className="text-black font-medium text-center">
                    Point camera at product barcode
                  </Text>
                </View>
              </View>
              <View className="absolute bottom-8 left-0 right-0 px-6">
                <Pressable
                  onPress={() => setShowScanner(false)}
                  className="bg-white rounded-xl px-8 py-4 items-center"
                >
                  <Text className="text-black font-medium text-lg">
                    Cancel
                  </Text>
                </Pressable>
              </View>
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaView>
    </AuraBackground>
  );
}