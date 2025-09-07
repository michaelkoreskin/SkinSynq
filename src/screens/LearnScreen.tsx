import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { educationalContent, getContentByCategory } from "../data/educationalContent";
import { LearnCard } from "../types";
import { useUserStore } from "../state/userStore";
import { calculateCycleInfo } from "../utils/cycleCalculations";

interface LearnScreenProps {
  visible?: boolean;
  onClose?: () => void;
}

export default function LearnScreen({ visible, onClose }: LearnScreenProps) {
  const navigation = useNavigation();
  const profile = useUserStore((state) => state.profile);
  const [selectedCard, setSelectedCard] = useState<LearnCard | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Get current cycle info to show relevant content first
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const categories = [
    { id: "all", label: "All", icon: "library" },
    { id: "cycle", label: "Cycle", icon: "calendar" },
    { id: "hormones", label: "Hormones", icon: "medical" },
    { id: "skincare", label: "Skincare", icon: "leaf" },
    { id: "wellness", label: "Wellness", icon: "heart" },
  ];

  const filteredContent = selectedCategory === "all" 
    ? educationalContent 
    : getContentByCategory(selectedCategory as any);

  const renderCategoryTabs = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
      <View className="flex-row space-x-2 px-6">
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <Pressable
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              className={`flex-row items-center px-2 py-0.5 rounded-full ${
                isSelected ? "bg-blush-400" : "bg-white border border-pearl-300"
              }`}
            >
              <Ionicons 
                name={category.icon as any} 
                size={12} 
                color={isSelected ? "white" : "#757575"} 
                style={{ marginRight: 3 }}
              />
              <Text className={`text-xs font-medium ${
                isSelected ? "text-white" : "text-pearl-700"
              }`}>
                {category.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );

  const renderContentCard = (card: LearnCard) => (
    <Pressable
      key={card.id}
      onPress={() => setSelectedCard(card)}
      className="bg-white rounded-3xl p-6 mb-4 mx-6 shadow-soft"
    >
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-pearl-800 mb-2">
            {card.title}
          </Text>
          <Text className="text-pearl-600 text-sm leading-5">
            {card.summary}
          </Text>
        </View>
        <View className="ml-4">
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </View>
      </View>
      
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="bg-blush-100 rounded-full px-3 py-1">
            <Text className="text-blush-600 text-xs font-medium capitalize">
              {card.category}
            </Text>
          </View>
          {card.phase && (
            <View className="bg-pearl-100 rounded-full px-3 py-1 ml-2">
              <Text className="text-pearl-600 text-xs font-medium capitalize">
                {card.phase}
              </Text>
            </View>
          )}
        </View>
        
        <Pressable>
          <Ionicons 
            name={card.isFavorite ? "heart" : "heart-outline"} 
            size={20} 
            color={card.isFavorite ? "#f472b6" : "#9ca3af"} 
          />
        </Pressable>
      </View>
    </Pressable>
  );

  const renderArticleModal = () => (
    <Modal
      visible={!!selectedCard}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row items-center justify-between p-6 border-b border-pearl-200">
          <Pressable onPress={() => setSelectedCard(null)}>
            <Ionicons name="close" size={24} color="#757575" />
          </Pressable>
          <Text className="text-lg font-semibold text-pearl-800">Learn</Text>
          <Pressable>
            <Ionicons name="share" size={24} color="#757575" />
          </Pressable>
        </View>
        
        {selectedCard && (
          <ScrollView className="flex-1 px-6">
            <View className="py-6">
              <Text className="text-2xl font-bold text-pearl-800 mb-4">
                {selectedCard.title}
              </Text>
              
              <View className="flex-row items-center mb-6">
                <View className="bg-blush-100 rounded-full px-3 py-1">
                  <Text className="text-blush-600 text-xs font-medium capitalize">
                    {selectedCard.category}
                  </Text>
                </View>
                {selectedCard.phase && (
                  <View className="bg-pearl-100 rounded-full px-3 py-1 ml-2">
                    <Text className="text-pearl-600 text-xs font-medium capitalize">
                      {selectedCard.phase}
                    </Text>
                  </View>
                )}
              </View>
              
              <Text className="text-pearl-700 leading-7 text-base">
                {selectedCard.content}
              </Text>
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );

  const content = (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between p-6">
        {onClose && (
          <Pressable onPress={onClose}>
            <Ionicons name="close" size={24} color="#757575" />
          </Pressable>
        )}
        <Text className="text-3xl font-bold text-stone-800">Learn</Text>
        {!onClose && (
          <Pressable 
            onPress={() => (navigation as any).navigate("ProfileMenu")}
            className="p-2"
          >
            <Ionicons name="reorder-two-outline" size={24} color="#78716c" />
          </Pressable>
        )}
        {onClose && <View className="w-6" />}
      </View>

      {/* Current Phase Highlight */}
      {cycleInfo && !onClose && (
        <View className="px-6 mb-6">
          <View className="bg-blush-50 rounded-2xl p-6 border border-blush-100">
            <View className="flex-row items-center mb-3">
              <Ionicons name="bulb-outline" size={20} color="#e07a5f" />
              <Text className="text-lg font-semibold text-stone-800 ml-2">
                Your {cycleInfo.phase.charAt(0).toUpperCase() + cycleInfo.phase.slice(1)} Phase
              </Text>
            </View>
            <Text className="text-stone-600 leading-6">
              Learn about what's happening in your body during the {cycleInfo.phase} phase and how to optimize your skincare routine.
            </Text>
          </View>
        </View>
      )}
      
      {renderCategoryTabs()}
      
      <ScrollView className="flex-1">
        {filteredContent.map(renderContentCard)}
      </ScrollView>
      
      {renderArticleModal()}
    </SafeAreaView>
  );

  if (visible !== undefined) {
    return (
      <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
        {content}
      </Modal>
    );
  }

  return content;
}