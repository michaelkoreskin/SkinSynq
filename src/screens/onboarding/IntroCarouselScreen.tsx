import React, { useState, useRef } from "react";
import { View, Text, Pressable, Dimensions, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  interpolate
} from "react-native-reanimated";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

interface IntroScreen {
  id: number;
  component: React.ReactNode;
}

export default function IntroCarouselScreen() {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const screens: IntroScreen[] = [
    {
      id: 1,
      component: <BrandWelcomeScreen onNext={() => handleNext()} />
    },
    {
      id: 2,
      component: <ProblemScreen onNext={() => handleNext()} />
    },
    // Additional screens will be added here
  ];

  const handleNext = () => {
    if (currentIndex < screens.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({
        x: nextIndex * screenWidth,
        animated: true
      });
    } else {
      // Navigate to actual onboarding
      navigation.navigate("SkinConcerns" as never);
    }
  };

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const index = Math.round(contentOffset.x / screenWidth);
    setCurrentIndex(index);
  };

  return (
    <View className="flex-1">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
      >
        {screens.map((screen) => (
          <View key={screen.id} style={{ width: screenWidth, height: screenHeight }}>
            {screen.component}
          </View>
        ))}
      </ScrollView>

      {/* Progress Indicators */}
      <View className="absolute bottom-20 left-0 right-0 flex-row justify-center space-x-2">
        {screens.map((_, index) => (
          <View
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentIndex ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </View>
    </View>
  );
}

// Screen 1: Brand Welcome
function BrandWelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <LinearGradient
      colors={["#fce7f3", "#e9d5ff", "#d8b4fe"]}
      locations={[0, 0.6, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-16">
            <Text className="aura-title-large text-center mb-6">
              Welcome to Köre SkinSync
            </Text>
          </View>

          {/* Center Visual */}
          <View className="flex-1 items-center justify-center">
            <GlowingDroplet />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle-large text-center mb-12 leading-8">
              Your personalized skincare companion. Here, your cycle and your skin finally sync — so you can unlock your best skin yet.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-white/95 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-mystic-800">
                Begin My Journey →
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

// Screen 2: The Problem
function ProblemScreen({ onNext }: { onNext: () => void }) {
  const revealAnimation = useSharedValue(0);
  const [hasRevealed, setHasRevealed] = React.useState(false);

  React.useEffect(() => {
    // Auto-reveal animation after a delay
    const timer = setTimeout(() => {
      revealAnimation.value = withTiming(1, { duration: 2000 });
      setHasRevealed(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleTapToReveal = () => {
    if (!hasRevealed) {
      revealAnimation.value = withTiming(1, { duration: 1500 });
      setHasRevealed(true);
    }
  };

  return (
    <View className="flex-1">
      {/* Split Background */}
      <View className="flex-1 flex-row">
        {/* Left Side - Muted Gray */}
        <LinearGradient
          colors={["#f5f5f4", "#e7e5e4", "#d6d3d1"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1 }}
        />
        
        {/* Right Side - Peach Glow */}
        <LinearGradient
          colors={["#fed7aa", "#fdba74", "#fb923c"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1 }}
        />
      </View>

      <SafeAreaView className="absolute inset-0">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-8">
            <Text className="aura-title text-center mb-6">
              Your Skin Changes. Your Routine Doesn't.
            </Text>
          </View>

          {/* Center Visual */}
          <Pressable 
            onPress={handleTapToReveal}
            className="flex-1 items-center justify-center"
          >
            <SkinTransformationVisual revealProgress={revealAnimation} />
            {!hasRevealed && (
              <View className="absolute -bottom-12 bg-white/90 rounded-full px-4 py-2 shadow-md">
                <Text className="aura-caption text-mystic-600">Tap to reveal</Text>
              </View>
            )}
          </Pressable>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle text-center mb-12 leading-7 px-4">
              Hormones shift every cycle. That's why your skin breaks out, feels dry, or loses its glow. Most routines ignore this — and keep you stuck.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-white/95 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-mystic-800">
                Break Free →
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Skin Transformation Visual Component
function SkinTransformationVisual({ revealProgress }: { revealProgress: any }) {
  const revealStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      revealProgress.value,
      [0, 1],
      [0, 150],
      "clamp"
    );

    return {
      transform: [{ translateX }],
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      revealProgress.value,
      [0, 0.5, 1],
      [0, 0.3, 0.8],
      "clamp"
    );

    return {
      opacity,
    };
  });

  return (
    <View className="items-center justify-center">
      {/* Face Container */}
      <View className="w-48 h-64 relative overflow-hidden rounded-full">
        {/* Problem Skin Side (Left) */}
        <View className="absolute inset-0 items-center justify-center">
          <View className="w-44 h-60 rounded-full bg-stone-300 items-center justify-center">
            {/* Dull skin representation */}
            <View className="w-32 h-48 rounded-full bg-stone-400/60 items-center justify-center">
              <View className="w-20 h-36 rounded-full bg-stone-500/40" />
              {/* Problem indicators */}
              <View className="absolute top-12 left-8 w-3 h-3 rounded-full bg-red-400/60" />
              <View className="absolute top-20 right-6 w-2 h-2 rounded-full bg-red-300/60" />
              <View className="absolute bottom-16 left-12 w-2 h-2 rounded-full bg-red-400/60" />
            </View>
          </View>
        </View>

        {/* Glowing Skin Side (Right) - Revealed with animation */}
        <Animated.View 
          style={[revealStyle]}
          className="absolute inset-0 items-center justify-center"
        >
          <LinearGradient
            colors={["#fef3c7", "#fde68a", "#fbbf24"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ width: 176, height: 240, borderRadius: 120 }}
            className="items-center justify-center"
          >
            {/* Glowing skin representation */}
            <LinearGradient
              colors={["#fef9c3", "#fef08a", "#facc15"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 128, height: 192, borderRadius: 64 }}
              className="items-center justify-center"
            >
              <LinearGradient
                colors={["#fffbeb", "#fef3c7", "#fde047"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ width: 80, height: 144, borderRadius: 40 }}
              />
            </LinearGradient>
          </LinearGradient>
        </Animated.View>

        {/* Glow Effect */}
        <Animated.View
          style={[glowStyle]}
          className="absolute -inset-4 rounded-full bg-yellow-300/20"
        />
      </View>

      {/* Transformation Arrow */}
      <Animated.View
        style={[revealStyle]}
        className="absolute -bottom-8 items-center"
      >
        <View className="bg-white/90 rounded-full px-4 py-2 shadow-md">
          <Text className="aura-caption text-mystic-700">Transform</Text>
        </View>
      </Animated.View>
    </View>
  );
}

// Glowing Droplet Animation Component
function GlowingDroplet() {
  const glowAnimation = useSharedValue(0);
  const pulseAnimation = useSharedValue(1);

  React.useEffect(() => {
    // Continuous glow animation
    glowAnimation.value = withRepeat(
      withTiming(1, { duration: 2000 }),
      -1,
      true
    );

    // Subtle pulse animation
    pulseAnimation.value = withRepeat(
      withTiming(1.1, { duration: 3000 }),
      -1,
      true
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      glowAnimation.value,
      [0, 1],
      [0.6, 1],
      "clamp"
    );

    return {
      opacity,
    };
  });

  const pulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseAnimation.value }],
    };
  });

  return (
    <View className="items-center justify-center">
      {/* Outer Glow */}
      <Animated.View
        style={[glowStyle]}
        className="absolute w-32 h-32 rounded-full bg-aura-300/30"
      />
      
      {/* Middle Glow */}
      <Animated.View
        style={[glowStyle]}
        className="absolute w-24 h-24 rounded-full bg-aura-400/40"
      />
      
      {/* Inner Droplet */}
      <Animated.View
        style={[pulseStyle]}
        className="w-16 h-16 rounded-full bg-white/90 shadow-lg items-center justify-center"
      >
        <LinearGradient
          colors={["#f9a8d4", "#c084fc"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ width: 48, height: 48, borderRadius: 24 }}
        />
      </Animated.View>
    </View>
  );
}