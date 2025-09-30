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
    {
      id: 3,
      component: <SolutionScreen onNext={() => handleNext()} />
    },
    {
      id: 4,
      component: <TransformationScreen onNext={() => handleNext()} />
    },
    {
      id: 5,
      component: <TrustScreen onNext={() => handleNext()} />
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
      colors={["#8b5cf6", "#a855f7", "#c084fc", "#f472b6"]}
      locations={[0, 0.3, 0.7, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-16">
            <Text className="aura-title-large text-center mb-6 text-white">
              Welcome to Köre SkinSync
            </Text>
          </View>

          {/* Center Visual */}
          <View className="flex-1 items-center justify-center">
            <GlowingDroplet />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle-large text-center mb-12 leading-8 text-black/90">
              Your personalized skincare companion. Here, your cycle and your skin finally sync — so you can unlock your best skin yet.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-white/95 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-aura-600">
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
                <Text className="aura-caption text-black">Tap to reveal</Text>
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
              <Text className="aura-subtitle text-center text-black">
                Break Free →
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Screen 3: The Solution
function SolutionScreen({ onNext }: { onNext: () => void }) {
  return (
    <View className="flex-1">
      {/* Circular Gradient Background */}
      <View className="absolute inset-0 items-center justify-center">
        <View className="w-[120%] h-[120%] rounded-full overflow-hidden">
          <LinearGradient
            colors={["#e9d5ff", "#f3e8ff", "#fce7f3", "#fbcfe8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-8">
            <Text className="aura-title text-center mb-6">
              Skin, in Sync.
            </Text>
          </View>

          {/* Center Visual - Cycle Wheel */}
          <View className="flex-1 items-center justify-center">
            <CycleWheel />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle text-center mb-12 leading-7 px-2">
              Köre SkinSync learns your cycle, analyzes your skin, and builds phase-specific routines. So your skin gets exactly what it needs, when it needs it.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-white/95 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-black">
                Glow Smarter →
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Animated 4-Phase Cycle Wheel Component
function CycleWheel() {
  const rotationAnimation = useSharedValue(0);
  const glowAnimations = {
    menstrual: useSharedValue(0),
    follicular: useSharedValue(0),
    ovulatory: useSharedValue(0),
    luteal: useSharedValue(0),
  };

  const phases = [
    { 
      name: 'menstrual', 
      label: 'Menstrual', 
      color: '#dc2626', 
      icon: '🩸',
      angle: 0 
    },
    { 
      name: 'follicular', 
      label: 'Follicular', 
      color: '#16a34a', 
      icon: '🌱',
      angle: 90 
    },
    { 
      name: 'ovulatory', 
      label: 'Ovulatory', 
      color: '#f59e0b', 
      icon: '✨',
      angle: 180 
    },
    { 
      name: 'luteal', 
      label: 'Luteal', 
      color: '#7c3aed', 
      icon: '🌙',
      angle: 270 
    },
  ];

  React.useEffect(() => {
    // Gentle rotation animation
    rotationAnimation.value = withRepeat(
      withTiming(360, { duration: 20000 }),
      -1,
      false
    );

    // Sequential glow animation
    const startGlowSequence = () => {
      phases.forEach((phase, index) => {
        const delay = index * 1000; // 1 second between each phase
        setTimeout(() => {
          glowAnimations[phase.name as keyof typeof glowAnimations].value = withRepeat(
            withTiming(1, { duration: 800 }),
            2, // Glow twice
            true
          );
        }, delay);
      });
    };

    // Start initial sequence after a delay
    const timer = setTimeout(startGlowSequence, 1000);

    // Repeat the sequence every 8 seconds
    const interval = setInterval(startGlowSequence, 8000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const wheelRotationStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotationAnimation.value}deg` }],
    };
  });

  return (
    <View className="items-center justify-center">
      {/* Outer Glow Ring */}
      <View className="absolute w-72 h-72 rounded-full bg-white/20" />
      
      {/* Main Cycle Wheel */}
      <Animated.View 
        style={[wheelRotationStyle]}
        className="w-64 h-64 rounded-full bg-white/30 items-center justify-center relative"
      >
        {/* Center Circle */}
        <View className="w-24 h-24 rounded-full bg-white/90 items-center justify-center shadow-lg">
          <Text className="aura-caption text-black font-bold">CYCLE</Text>
        </View>

        {/* Phase Indicators */}
        {phases.map((phase) => (
          <PhaseIndicator
            key={phase.name}
            phase={phase}
            glowAnimation={glowAnimations[phase.name as keyof typeof glowAnimations]}
          />
        ))}
      </Animated.View>

      {/* Phase Labels */}
      <View className="absolute inset-0 items-center justify-center">
        {phases.map((phase) => (
          <PhaseLabel
            key={`label-${phase.name}`}
            phase={phase}
            glowAnimation={glowAnimations[phase.name as keyof typeof glowAnimations]}
          />
        ))}
      </View>
    </View>
  );
}

// Individual Phase Indicator Component
function PhaseIndicator({ phase, glowAnimation }: { phase: any; glowAnimation: any }) {
  const glowStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      glowAnimation.value,
      [0, 1],
      [1, 1.3],
      "clamp"
    );

    const opacity = interpolate(
      glowAnimation.value,
      [0, 1],
      [0.7, 1],
      "clamp"
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const getPositionStyle = (angle: number) => {
    const radius = 100; // Distance from center
    const radian = (angle * Math.PI) / 180;
    const x = Math.cos(radian) * radius;
    const y = Math.sin(radian) * radius;

    return {
      position: 'absolute' as const,
      left: x + 128 - 20, // Center offset
      top: y + 128 - 20,  // Center offset
    };
  };

  return (
    <Animated.View
      style={[getPositionStyle(phase.angle), glowStyle]}
      className="w-10 h-10 rounded-full bg-white items-center justify-center shadow-md"
    >
      <Text style={{ fontSize: 20 }}>{phase.icon}</Text>
    </Animated.View>
  );
}

// Phase Label Component
function PhaseLabel({ phase, glowAnimation }: { phase: any; glowAnimation: any }) {
  const labelGlowStyle = useAnimatedStyle(() => {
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

  const getPositionStyle = (angle: number) => {
    const radius = 140; // Distance from center for labels
    const radian = (angle * Math.PI) / 180;
    const x = Math.cos(radian) * radius;
    const y = Math.sin(radian) * radius;

    return {
      position: 'absolute' as const,
      left: x + 128 - 30, // Center offset for text
      top: y + 128 - 10,  // Center offset for text
    };
  };

  return (
    <Animated.View
      style={[getPositionStyle(phase.angle), labelGlowStyle]}
      className="bg-white/90 rounded-full px-3 py-1 shadow-sm"
    >
      <Text className="aura-caption text-black font-semibold">
        {phase.label}
      </Text>
    </Animated.View>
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
          <Text className="aura-caption text-black">Transform</Text>
        </View>
      </Animated.View>
    </View>
  );
}

// Screen 4: The Transformation
function TransformationScreen({ onNext }: { onNext: () => void }) {
  return (
    <View className="flex-1">
      {/* Peach-Pink Gradient Background */}
      <View className="absolute inset-0 items-center justify-center">
        <View className="w-[120%] h-[120%] rounded-full overflow-hidden">
          <LinearGradient
            colors={["#fed7aa", "#fecaca", "#fbb6ce", "#f9a8d4"]}
            locations={[0, 0.3, 0.7, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
          />
        </View>
      </View>
      
      {/* Subtle Sparkle Overlay */}
      <View className="absolute inset-0">
        <SparkleOverlay />
      </View>

      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-8">
            <Text className="aura-title text-center mb-6 text-black">
              Total Control. Total Confidence.
            </Text>
          </View>

          {/* Center Visual - Animated Checklist */}
          <View className="flex-1 items-center justify-center">
            <SkincareChecklist />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle text-center mb-12 leading-7 px-2 text-black">
              With daily guidance, tailored routines, and products backed by science, you'll finally feel in control — and see your best skin ever.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-white/95 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-black">
                Own Your Glow →
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Sparkle Overlay Component
function SparkleOverlay() {
  const sparkles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3000,
    duration: 2000 + Math.random() * 1000,
  }));

  return (
    <View className="flex-1">
      {sparkles.map((sparkle) => (
        <SparkleItem key={sparkle.id} sparkle={sparkle} />
      ))}
    </View>
  );
}

// Individual Sparkle Item
function SparkleItem({ sparkle }: { sparkle: any }) {
  const sparkleAnimation = useSharedValue(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      sparkleAnimation.value = withRepeat(
        withTiming(1, { duration: sparkle.duration }),
        -1,
        true
      );
    }, sparkle.delay);

    return () => clearTimeout(timer);
  }, []);

  const sparkleStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      sparkleAnimation.value,
      [0, 0.5, 1],
      [0, 1, 0],
      "clamp"
    );

    const scale = interpolate(
      sparkleAnimation.value,
      [0, 0.5, 1],
      [0.5, 1, 0.5],
      "clamp"
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return (
    <Animated.View
      style={[
        sparkleStyle,
        {
          position: 'absolute',
          left: `${sparkle.x}%`,
          top: `${sparkle.y}%`,
        },
      ]}
      className="w-2 h-2 bg-white/60 rounded-full"
    />
  );
}

// Skincare Checklist Component
function SkincareChecklist() {
  const checklistItems = [
    { 
      icon: "🧴", 
      label: "Daily Cleanser", 
      description: "Gentle, cycle-aware cleansing",
      delay: 0 
    },
    { 
      icon: "💧", 
      label: "Phase Serum", 
      description: "Targeted active ingredients",
      delay: 800 
    },
    { 
      icon: "🌟", 
      label: "Smart Moisturizer", 
      description: "Adaptive hydration levels",
      delay: 1600 
    },
    { 
      icon: "☀️", 
      label: "Protection SPF", 
      description: "Hormone-friendly sun care",
      delay: 2400 
    }
  ];

  return (
    <View className="w-full max-w-sm">
      {checklistItems.map((item, index) => (
        <ChecklistItem
          key={index}
          item={item}
        />
      ))}
    </View>
  );
}

// Individual Checklist Item Component
function ChecklistItem({ item }: { item: any }) {
  const slideAnimation = useSharedValue(-100);
  const checkAnimation = useSharedValue(0);
  const glowAnimation = useSharedValue(0);

  React.useEffect(() => {
    // Slide in animation
    const slideTimer = setTimeout(() => {
      slideAnimation.value = withTiming(0, { duration: 600 });
    }, item.delay);

    // Check animation after slide completes
    const checkTimer = setTimeout(() => {
      checkAnimation.value = withTiming(1, { duration: 400 });
      glowAnimation.value = withRepeat(
        withTiming(1, { duration: 1000 }),
        3, // Glow 3 times
        true
      );
    }, item.delay + 600);

    return () => {
      clearTimeout(slideTimer);
      clearTimeout(checkTimer);
    };
  }, []);

  const slideStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: slideAnimation.value }],
    };
  });

  const checkStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      checkAnimation.value,
      [0, 0.5, 1],
      [0, 1.2, 1],
      "clamp"
    );

    return {
      transform: [{ scale }],
    };
  });

  const glowStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      glowAnimation.value,
      [0, 1],
      [0.3, 0.8],
      "clamp"
    );

    return {
      opacity,
    };
  });

  return (
    <Animated.View
      style={[slideStyle]}
      className="mb-6 relative"
    >
      {/* Glow Effect */}
      <Animated.View
        style={[glowStyle]}
        className="absolute -inset-2 bg-white/20 rounded-2xl"
      />
      
      {/* Card */}
      <View className="bg-white/90 rounded-2xl p-4 shadow-lg flex-row items-center">
        {/* Icon */}
        <View className="w-12 h-12 bg-white rounded-full items-center justify-center mr-4 shadow-sm">
          <Text style={{ fontSize: 24 }}>{item.icon}</Text>
        </View>

        {/* Content */}
        <View className="flex-1">
          <Text className="aura-subtitle text-black font-semibold">
            {item.label}
          </Text>
          <Text className="aura-caption text-black mt-1">
            {item.description}
          </Text>
        </View>

        {/* Checkmark */}
        <Animated.View style={[checkStyle]} className="ml-3">
          <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center shadow-md">
            <Text className="text-black font-bold text-lg">✓</Text>
          </View>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

// Screen 5: Trust & Credibility
function TrustScreen({ onNext }: { onNext: () => void }) {
  return (
    <View className="flex-1">
      {/* Clean white → lavender gradient */}
      <View className="absolute inset-0 items-center justify-center">
        <View className="w-[120%] h-[120%] rounded-full overflow-hidden">
          <LinearGradient
            colors={["#ffffff", "#faf5ff", "#f3e8ff", "#e9d5ff"]}
            locations={[0, 0.3, 0.7, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-8">
            <Text className="aura-title text-center mb-6 text-violet-900">
              Built for You. Backed by Science.
            </Text>
          </View>

          {/* Center Visual - DNA Helix with Glowing Droplet */}
          <View className="flex-1 items-center justify-center">
            <DNAHelixVisualization />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle text-center mb-12 leading-7 px-2 text-violet-700">
              Köre SkinSync combines medical research and AI personalization to make your skin journey smarter, easier, and more effective.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-violet-900 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-white">
                Start with Köre →
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// DNA Helix with Glowing Droplet Visualization
function DNAHelixVisualization() {
  const helixRotation = useSharedValue(0);
  const dropletGlow = useSharedValue(0);

  React.useEffect(() => {
    // Slow helix rotation
    helixRotation.value = withRepeat(
      withTiming(360, { duration: 20000 }),
      -1,
      false
    );

    // Subtle droplet glow
    dropletGlow.value = withRepeat(
      withTiming(1, { duration: 3000 }),
      -1,
      true
    );
  }, []);

  const helixStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${helixRotation.value}deg` }],
    };
  });

  const dropletStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      dropletGlow.value,
      [0, 1],
      [0.7, 1],
      "clamp"
    );

    const scale = interpolate(
      dropletGlow.value,
      [0, 1],
      [1, 1.05],
      "clamp"
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return (
    <View className="items-center justify-center">
      {/* DNA Helix Structure */}
      <Animated.View style={[helixStyle]} className="items-center justify-center">
        <DNAHelix />
      </Animated.View>

      {/* Central Glowing Droplet */}
      <Animated.View 
        style={[dropletStyle]}
        className="absolute items-center justify-center"
      >
        <View className="w-16 h-16 rounded-full items-center justify-center">
          <LinearGradient
            colors={["#c084fc", "#a855f7", "#9333ea"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ width: 48, height: 48, borderRadius: 24 }}
            className="items-center justify-center shadow-lg"
          >
            <View className="w-8 h-8 rounded-full bg-white/90" />
          </LinearGradient>
        </View>
      </Animated.View>
    </View>
  );
}

// DNA Helix Structure Component
function DNAHelix() {
  const helixPoints = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * 30) % 360; // 30 degrees apart
    const height = (i * 12) - 144; // Vertical spacing
    const radius = 80;
    
    return {
      id: i,
      angle,
      height,
      radius,
      isLeft: i % 2 === 0,
    };
  });

  return (
    <View className="w-64 h-64 items-center justify-center">
      {helixPoints.map((point) => (
        <DNAPoint key={point.id} point={point} />
      ))}
      
      {/* Connecting strands */}
      {helixPoints.slice(0, -1).map((point, index) => (
        <DNAStrand key={`strand-${index}`} point={point} nextPoint={helixPoints[index + 1]} />
      ))}
    </View>
  );
}

// Individual DNA Point Component
function DNAPoint({ point }: { point: any }) {
  const pointAnimation = useSharedValue(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      pointAnimation.value = withRepeat(
        withTiming(1, { duration: 2000 }),
        -1,
        true
      );
    }, point.id * 100);

    return () => clearTimeout(timer);
  }, []);

  const pointStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      pointAnimation.value,
      [0, 1],
      [0.6, 1],
      "clamp"
    );

    return {
      opacity,
    };
  });

  const getPositionStyle = () => {
    const radian = (point.angle * Math.PI) / 180;
    const x = Math.cos(radian) * point.radius;
    const y = Math.sin(radian) * 20 + point.height;

    return {
      position: 'absolute' as const,
      left: x + 128 - 4,
      top: y + 128 - 4,
    };
  };

  return (
    <Animated.View
      style={[getPositionStyle(), pointStyle]}
      className={`w-2 h-2 rounded-full ${
        point.isLeft ? 'bg-violet-400' : 'bg-purple-400'
      }`}
    />
  );
}

// DNA Strand Connection Component
function DNAStrand({ point, nextPoint }: { point: any; nextPoint: any }) {
  const strandAnimation = useSharedValue(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      strandAnimation.value = withRepeat(
        withTiming(1, { duration: 3000 }),
        -1,
        true
      );
    }, point.id * 50);

    return () => clearTimeout(timer);
  }, []);

  const strandStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      strandAnimation.value,
      [0, 1],
      [0.3, 0.7],
      "clamp"
    );

    return {
      opacity,
    };
  });

  const getStrandStyle = () => {
    const radian1 = (point.angle * Math.PI) / 180;
    const radian2 = (nextPoint.angle * Math.PI) / 180;
    
    const x1 = Math.cos(radian1) * point.radius;
    const y1 = Math.sin(radian1) * 20 + point.height;
    const x2 = Math.cos(radian2) * nextPoint.radius;
    const y2 = Math.sin(radian2) * 20 + nextPoint.height;

    const centerX = (x1 + x2) / 2;
    const centerY = (y1 + y2) / 2;
    const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

    return {
      position: 'absolute' as const,
      left: centerX + 128 - length / 2,
      top: centerY + 128,
      width: length,
      height: 1,
      transform: [{ rotate: `${angle}deg` }],
    };
  };

  return (
    <Animated.View
      style={[getStrandStyle(), strandStyle]}
      className="bg-violet-300"
    />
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