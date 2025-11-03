import React from "react";
import { View, Text, ScrollView, Pressable, Image, Linking } from "react-native";

export interface CarouselProduct {
  id: string;
  name: string;
  brand: string;
  price: string;
  imageUrl: string;
  productUrl: string;
  isSoldOut?: boolean;
}

interface ProductCarouselProps {
  title: string;
  products: CarouselProduct[];
}

export function ProductCarousel({ title, products }: ProductCarouselProps) {
  const handleProductPress = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <View className="mb-8">
      {/* Section Header */}
      <View className="flex-row items-center justify-between px-6 mb-4">
        <Text className="text-xl font-medium text-black">{title}</Text>
        <Pressable>
          <Text className="text-sm text-black/60">View All</Text>
        </Pressable>
      </View>

      {/* Horizontal Scrolling Carousel */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 24, paddingRight: 24 }}
        className="flex-row"
      >
        {products.map((product, index) => (
          <Pressable
            key={product.id}
            onPress={() => handleProductPress(product.productUrl)}
            style={{ width: 280, marginRight: 16 }}
          >
            <View className="rounded-2xl overflow-hidden shadow-card" style={{ backgroundColor: '#FFFFF7' }}>
              {/* Product Image */}
              <View className="relative" style={{ backgroundColor: '#f5f5f5', height: 280 }}>
                {product.imageUrl ? (
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                ) : (
                  <View className="w-full h-full items-center justify-center" style={{ backgroundColor: '#e5e5e5' }}>
                    <Text className="text-black/40 text-sm">No Image</Text>
                  </View>
                )}

                {/* Sold Out Badge */}
                {product.isSoldOut && (
                  <View className="absolute top-3 left-3 bg-black/80 px-3 py-1 rounded-full">
                    <Text className="text-white text-xs font-semibold">Sold Out</Text>
                  </View>
                )}
              </View>

              {/* Product Info */}
              <View className="p-4">
                <Text className="text-base font-bold text-black mb-1" numberOfLines={2}>
                  {product.name}
                </Text>
                <Text className="text-sm text-black/60 mb-2">{product.brand}</Text>
                <View className="flex-row items-center justify-between">
                  <Text className="text-base font-semibold text-black">{product.price}</Text>
                  <Pressable
                    className="rounded-full px-4 py-2"
                    style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}
                  >
                    <Text className="text-xs font-semibold text-black">View</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
