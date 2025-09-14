import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Modal, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { educationalContent, getContentByCategory } from "../data/educationalContent";
import { LearnCard } from "../types";
import { useUserStore } from "../state/userStore";
import { calculateCycleInfo } from "../utils/cycleCalculations";
import { AuraBackground } from "../components/ui";

interface LearnScreenProps {
  visible?: boolean;
  onClose?: () => void;
}

export default function LearnScreen({ visible, onClose }: LearnScreenProps) {
  const navigation = useNavigation();
  const profile = useUserStore((state) => state.profile);
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const [selectedCard, setSelectedCard] = useState<LearnCard | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.95));

  // Get current cycle info to show relevant content first
  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  // Animation on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Phase-specific data
  const getPhaseData = (phase: string) => {
    const phaseData = {
      menstrual: {
        emoji: "🌙",
        gradient: ["#fef7f3", "#fce7f3"],
        title: "Reboot & Restore",
        subtitle: "Gentle care for your sensitive skin",
        color: "#dc2626"
      },
      follicular: {
        emoji: "🌱",
        gradient: ["#f0fdf4", "#dcfce7"],
        title: "Reset & Renew",
        subtitle: "Perfect time for active ingredients",
        color: "#16a34a"
      },
      ovulatory: {
        emoji: "✨",
        gradient: ["#fffbeb", "#fef3c7"],
        title: "Radiance & Glow",
        subtitle: "Maintain your natural luminosity",
        color: "#f59e0b"
      },
      luteal: {
        emoji: "🔥",
        gradient: ["#faf5ff", "#f3e8ff"],
        title: "Rescue & Control",
        subtitle: "Manage oil and prevent breakouts",
        color: "#7c3aed"
      }
    };
    return phaseData[phase as keyof typeof phaseData] || phaseData.follicular;
  };

  const categories = [
    { 
      id: "all", 
      label: "All Topics", 
      emoji: "📚", 
      gradient: ["#fdf2f8", "#faf5ff"],
      description: "Everything you need to know"
    },
    { 
      id: "cycle", 
      label: "Your Cycle", 
      emoji: "🩸", 
      gradient: ["#fef7f3", "#fce7f3"],
      description: "Understanding your phases"
    },
    { 
      id: "hormones", 
      label: "Hormones", 
      emoji: "🧬", 
      gradient: ["#f0fdf4", "#dcfce7"],
      description: "The science behind changes"
    },
    { 
      id: "skincare", 
      label: "Skincare", 
      emoji: "🧴", 
      gradient: ["#fffbeb", "#fef3c7"],
      description: "Phase-specific routines"
    },
    { 
      id: "wellness", 
      label: "Wellness", 
      emoji: "💆‍♀️", 
      gradient: ["#faf5ff", "#f3e8ff"],
      description: "Holistic health tips"
    },
  ];

  const filteredContent = selectedCategory === "all" 
    ? educationalContent 
    : getContentByCategory(selectedCategory as any);

  // Sort content to show phase-relevant content first
  const sortedContent = [...filteredContent].sort((a, b) => {
    if (cycleInfo?.phase) {
      const aRelevant = a.phase === cycleInfo.phase;
      const bRelevant = b.phase === cycleInfo.phase;
      if (aRelevant && !bRelevant) return -1;
      if (!aRelevant && bRelevant) return 1;
    }
    return 0;
  });

  const renderHeroSection = () => {
    if (!cycleInfo) return null;
    const phaseData = getPhaseData(cycleInfo.phase);
    
    return (
      <Animated.View 
        style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
        className="mx-6 mb-8"
      >
        <LinearGradient
          colors={phaseData.gradient as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="rounded-3xl p-6 shadow-soft"
        >
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <View className="flex-row items-center mb-2">
                <Text className="text-4xl mr-3">{phaseData.emoji}</Text>
                <View>
                  <Text className="text-xs font-medium text-black/60 uppercase tracking-wide">
                    Your {cycleInfo.phase} Phase
                  </Text>
                  <Text className="aura-title-small" style={{ color: phaseData.color }}>
                    {phaseData.title}
                  </Text>
                </View>
              </View>
              <Text className="aura-body text-black/80">
                {phaseData.subtitle}
              </Text>
            </View>
            <View className="w-16 h-16 bg-white/30 rounded-2xl items-center justify-center">
              <Text className="text-2xl">{phaseData.emoji}</Text>
            </View>
          </View>
          
          <Pressable 
            onPress={() => setSelectedCategory(cycleInfo.phase)}
            className="bg-white/90 rounded-2xl py-3 px-4 flex-row items-center justify-between shadow-card"
          >
            <Text className="font-semibold text-black">
              Learn about your {cycleInfo.phase} phase
            </Text>
            <Ionicons name="arrow-forward" size={16} color="#000" />
          </Pressable>
        </LinearGradient>
      </Animated.View>
    );
  };

  const renderCategoryGrid = () => (
    <View className="px-6 mb-8">
      <Text className="aura-title-small mb-6">Explore Topics</Text>
      <View className="flex-row flex-wrap justify-between">
        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <Pressable
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              className="w-[48%] mb-4 learn-category-card"
            >
              <LinearGradient
                colors={isSelected ? ["#f472b6", "#c084fc"] : category.gradient as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className={`rounded-2xl p-4 shadow-card ${isSelected ? 'shadow-floating' : ''}`}
              >
                <View className="items-center">
                  <Text className="text-3xl mb-2">{category.emoji}</Text>
                  <Text className={`font-bold text-center mb-1 ${
                    isSelected ? 'text-white' : 'text-black'
                  }`}>
                    {category.label}
                  </Text>
                  <Text className={`text-xs text-center ${
                    isSelected ? 'text-white/80' : 'text-black/60'
                  }`}>
                    {category.description}
                  </Text>
                </View>
              </LinearGradient>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const getContentEmoji = (card: LearnCard) => {
    const emojiMap = {
      cycle: card.phase === "menstrual" ? "🌙" : card.phase === "follicular" ? "🌱" : card.phase === "ovulatory" ? "✨" : "🔥",
      hormones: "🧬",
      skincare: "🧴",
      wellness: "💆‍♀️"
    };
    return emojiMap[card.category as keyof typeof emojiMap] || "📖";
  };

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  };

  const renderFeaturedCard = (card: LearnCard, index: number) => {
    if (index !== 0) return null;
    
    return (
      <Pressable
        key={`featured-${card.id}`}
        onPress={() => setSelectedCard(card)}
        className="mx-6 mb-6"
      >
        <LinearGradient
          colors={["#fdf2f8", "#faf5ff", "#f3e8ff"] as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="rounded-3xl p-6 shadow-floating"
        >
          <View className="flex-row items-start justify-between mb-4">
            <View className="flex-1">
              <View className="flex-row items-center mb-3">
                <Text className="text-3xl mr-3">{getContentEmoji(card)}</Text>
                <View className="bg-white/60 rounded-full px-3 py-1">
                  <Text className="text-xs font-bold text-aura-600 uppercase tracking-wide">
                    Featured
                  </Text>
                </View>
              </View>
              <Text className="aura-title-small mb-3 text-black">
                {card.title}
              </Text>
              <Text className="aura-body text-black/70 mb-4">
                {card.summary}
              </Text>
              <View className="flex-row items-center">
                <View className="bg-white/80 rounded-full px-3 py-1 mr-2">
                  <Text className="text-xs font-medium text-black capitalize">
                    {card.category}
                  </Text>
                </View>
                <Text className="text-xs text-black/60">
                  📖 {getReadingTime(card.content)}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>
      </Pressable>
    );
  };

  const renderContentCard = (card: LearnCard, index: number) => {
    if (index === 0 && selectedCategory === "all") {
      return renderFeaturedCard(card, index);
    }

    const isPhaseRelevant = cycleInfo?.phase && card.phase === cycleInfo.phase;
    
    return (
      <Pressable
        key={card.id}
        onPress={() => setSelectedCard(card)}
        className="mx-6 mb-4 learn-content-card"
      >
        <View className={`bg-white rounded-2xl p-5 shadow-card ${isPhaseRelevant ? 'border-2 border-aura-200' : ''}`}>
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              <View className="flex-row items-center mb-3">
                <Text className="text-2xl mr-3">{getContentEmoji(card)}</Text>
                <View className="flex-1">
                  <Text className="font-bold text-black text-lg leading-tight mb-1">
                    {card.title}
                  </Text>
                  {isPhaseRelevant && (
                    <View className="bg-aura-100 rounded-full px-2 py-1 self-start">
                      <Text className="text-xs font-bold text-aura-600">
                        Perfect for your {card.phase} phase
                      </Text>
                    </View>
                  )}
                </View>
              </View>
              
              <Text className="aura-body-small text-black/70 mb-4 leading-relaxed">
                {card.summary}
              </Text>
              
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="bg-stone-100 rounded-full px-3 py-1 mr-2">
                    <Text className="text-xs font-medium text-black capitalize">
                      {card.category}
                    </Text>
                  </View>
                  <Text className="text-xs text-black/50">
                    📖 {getReadingTime(card.content)}
                  </Text>
                </View>
                
                <View className="flex-row items-center">
                  <Pressable className="mr-3">
                    <Ionicons 
                      name={card.isFavorite ? "heart" : "heart-outline"} 
                      size={20} 
                      color={card.isFavorite ? "#f472b6" : "#a8a29e"} 
                    />
                  </Pressable>
                  <Ionicons name="chevron-forward" size={16} color="#a8a29e" />
                </View>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
    );
  };

  const renderArticleModal = () => (
    <Modal
      visible={!!selectedCard}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <AuraBackground variant="soft">
        <SafeAreaView className="flex-1">
          {/* Enhanced Header */}
          <View className="flex-row items-center justify-between p-6">
            <Pressable 
              onPress={() => setSelectedCard(null)}
              className="w-10 h-10 bg-white/80 rounded-full items-center justify-center shadow-card"
            >
              <Ionicons name="close" size={20} color="#000" />
            </Pressable>
            <View className="flex-1 items-center">
              <Text className="font-bold text-black">Article</Text>
            </View>
            <Pressable className="w-10 h-10 bg-white/80 rounded-full items-center justify-center shadow-card">
              <Ionicons name="heart-outline" size={20} color="#000" />
            </Pressable>
          </View>
          
          {selectedCard && (
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
        >
              {/* Article Header */}
              <View className="mx-6 mb-6">
                <LinearGradient
                  colors={["#fdf2f8", "#faf5ff"] as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="rounded-3xl p-6 shadow-card"
                >
                  <View className="flex-row items-center mb-4">
                    <Text className="text-4xl mr-4">{getContentEmoji(selectedCard)}</Text>
                    <View className="flex-1">
                      <View className="flex-row items-center mb-2">
                        <View className="bg-white/80 rounded-full px-3 py-1 mr-2">
                          <Text className="text-xs font-bold text-aura-600 capitalize">
                            {selectedCard.category}
                          </Text>
                        </View>
                        {selectedCard.phase && (
                          <View className="bg-white/60 rounded-full px-3 py-1">
                            <Text className="text-xs font-medium text-black capitalize">
                              {selectedCard.phase} phase
                            </Text>
                          </View>
                        )}
                      </View>
                      <Text className="text-xs text-black/60">
                        📖 {getReadingTime(selectedCard.content)}
                      </Text>
                    </View>
                  </View>
                  
                  <Text className="aura-title-small text-black mb-3">
                    {selectedCard.title}
                  </Text>
                  
                  <Text className="aura-body text-black/80">
                    {selectedCard.summary}
                  </Text>
                </LinearGradient>
              </View>
              
              {/* Article Content */}
              <View className="mx-6 mb-8">
                <View className="bg-white rounded-3xl p-6 shadow-card">
                  <Text className="text-black leading-8 text-base">
                    {selectedCard.content}
                  </Text>
                </View>
              </View>
              
              {/* Related Articles */}
              <View className="mx-6 mb-8">
                <Text className="aura-subtitle mb-4">Related Articles</Text>
                <View className="bg-white/60 rounded-2xl p-4">
                  <Text className="text-black/60 text-center">
                    More related content coming soon! 🌟
                  </Text>
                </View>
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
      </AuraBackground>
    </Modal>
  );

  const content = (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4">
          {onClose && (
            <Pressable onPress={onClose}>
              <Ionicons name="close" size={24} color="#7c3aed" />
            </Pressable>
          )}
          <Text className="aura-title">Learn</Text>
          {!onClose && (
            <Pressable 
              onPress={() => (navigation as any).navigate("ProfileMenu")}
              className="p-2"
            >
              <Ionicons name="reorder-two-outline" size={24} color="#7c3aed" />
            </Pressable>
          )}
          {onClose && <View className="w-6" />}
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Floating Decorative Elements */}
          <View className="absolute top-20 right-8 w-4 h-4 bg-aura-200 rounded-full floating-element opacity-30" />
          <View className="absolute top-40 left-12 w-2 h-2 bg-mystic-300 rounded-full floating-element opacity-40" />
          <View className="absolute top-60 right-16 w-3 h-3 bg-blush-200 rounded-full floating-element opacity-25" />
          
          {/* Hero Section */}
          {cycleInfo && !onClose && renderHeroSection()}
          
          {/* Category Grid */}
          {renderCategoryGrid()}
          
          {/* Content Section */}
          <View className="mb-6">
            <View className="flex-row items-center justify-between px-6 mb-4">
              <Text className="aura-title-small">
                {selectedCategory === "all" ? "For You" : categories.find(c => c.id === selectedCategory)?.label}
              </Text>
              <Text className="text-sm text-black/50">
                {sortedContent.length} article{sortedContent.length !== 1 ? 's' : ''}
              </Text>
            </View>
            
            {sortedContent.length > 0 ? (
              sortedContent.map((card, index) => renderContentCard(card, index))
            ) : (
              <View className="mx-6 bg-white rounded-2xl p-8 items-center shadow-card">
                <Text className="text-4xl mb-4">📚</Text>
                <Text className="font-bold text-black text-lg mb-2">No articles found</Text>
                <Text className="text-black/60 text-center">
                  Try selecting a different category to explore more content.
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
        
        {renderArticleModal()}
      </SafeAreaView>
    </AuraBackground>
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