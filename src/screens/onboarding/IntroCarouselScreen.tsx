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