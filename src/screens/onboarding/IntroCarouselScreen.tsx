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
              <Text className="aura-subtitle text-center text-mystic-800">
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
          <Text className="aura-caption text-mystic-800 font-bold">CYCLE</Text>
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
      <Text className="aura-caption text-mystic-700 font-semibold">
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
          <Text className="aura-caption text-mystic-700">Transform</Text>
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
      <LinearGradient
        colors={["#fed7aa", "#fecaca", "#fbb6ce", "#f9a8d4"]}
        locations={[0, 0.3, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      />
      
      {/* Subtle Sparkle Overlay */}
      <View className="absolute inset-0">
        <SparkleOverlay />
      </View>

      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-8">
            <Text className="aura-title text-center mb-6 text-mystic-900">
              Total Control. Total Confidence.
            </Text>
          </View>

          {/* Center Visual - Animated Checklist */}
          <View className="flex-1 items-center justify-center">
            <SkincareChecklist />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle text-center mb-12 leading-7 px-2 text-mystic-800">
              With daily guidance, tailored routines, and products backed by science, you'll finally feel in control — and see your best skin ever.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-white/95 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
            >
              <Text className="aura-subtitle text-center text-mystic-800">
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
          <Text className="aura-subtitle text-mystic-900 font-semibold">
            {item.label}
          </Text>
          <Text className="aura-caption text-mystic-600 mt-1">
            {item.description}
          </Text>
        </View>

        {/* Checkmark */}
        <Animated.View style={[checkStyle]} className="ml-3">
          <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center shadow-md">
            <Text className="text-white font-bold text-lg">✓</Text>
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
      {/* Clean gradient background */}
      <LinearGradient
        colors={["#f8fafc", "#e2e8f0", "#cbd5e1", "#94a3b8"]}
        locations={[0, 0.4, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      />

      <SafeAreaView className="flex-1">
        <View className="flex-1 px-8 justify-between py-12">
          {/* Header */}
          <View className="items-center mt-8">
            <Text className="aura-title text-center mb-6 text-slate-900">
              Built for You. Backed by Science.
            </Text>
          </View>

          {/* Center Visual - Science & AI Visualization */}
          <View className="flex-1 items-center justify-center">
            <ScienceVisualization />
          </View>

          {/* Bottom Content */}
          <View className="items-center">
            <Text className="aura-subtitle text-center mb-12 leading-7 px-2 text-slate-700">
              Köre SkinSync combines medical research and AI personalization to make your skin journey smarter, easier, and more effective.
            </Text>
            
            <Pressable
              onPress={onNext}
              className="bg-slate-900 rounded-full px-8 py-4 shadow-lg min-w-[280px]"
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

// Science & AI Visualization Component
function ScienceVisualization() {
  const pulseAnimation = useSharedValue(0);
  const orbitAnimation = useSharedValue(0);
  
  const trustElements = [
    { icon: "🔬", label: "Medical Research", angle: 0, color: "#3b82f6" },
    { icon: "🤖", label: "AI Personalization", angle: 120, color: "#8b5cf6" },
    { icon: "📊", label: "Data Science", angle: 240, color: "#06b6d4" }
  ];

  React.useEffect(() => {
    // Continuous pulse animation for center
    pulseAnimation.value = withRepeat(
      withTiming(1, { duration: 2000 }),
      -1,
      true
    );

    // Slow orbit animation
    orbitAnimation.value = withRepeat(
      withTiming(360, { duration: 15000 }),
      -1,
      false
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      pulseAnimation.value,
      [0, 1],
      [1, 1.1],
      "clamp"
    );

    return {
      transform: [{ scale }],
    };
  });

  const orbitStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${orbitAnimation.value}deg` }],
    };
  });

  return (
    <View className="items-center justify-center">
      {/* Central Trust Badge */}
      <Animated.View style={[pulseStyle]} className="items-center justify-center z-10">
        <LinearGradient
          colors={["#ffffff", "#f1f5f9", "#e2e8f0"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ width: 120, height: 120, borderRadius: 60 }}
          className="items-center justify-center shadow-2xl border-2 border-slate-200"
        >
          <Text className="text-slate-800 text-lg font-bold">KÖRE</Text>
          <Text className="text-slate-600 text-xs">SCIENCE</Text>
        </LinearGradient>
      </Animated.View>

      {/* Orbiting Trust Elements */}
      <Animated.View 
        style={[orbitStyle]}
        className="absolute w-80 h-80 items-center justify-center"
      >
        {trustElements.map((element, index) => (
          <TrustElement
            key={index}
            element={element}
            index={index}
          />
        ))}
      </Animated.View>

      {/* Connecting Lines */}
      <View className="absolute inset-0 items-center justify-center">
        <ConnectionLines />
      </View>
    </View>
  );
}

// Individual Trust Element Component
function TrustElement({ element, index }: { element: any; index: number }) {
  const elementAnimation = useSharedValue(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      elementAnimation.value = withRepeat(
        withTiming(1, { duration: 1500 }),
        -1,
        true
      );
    }, index * 500);

    return () => clearTimeout(timer);
  }, []);

  const elementStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      elementAnimation.value,
      [0, 1],
      [1, 1.1],
      "clamp"
    );

    const opacity = interpolate(
      elementAnimation.value,
      [0, 1],
      [0.8, 1],
      "clamp"
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const getPositionStyle = (angle: number) => {
    const radius = 140;
    const radian = (angle * Math.PI) / 180;
    const x = Math.cos(radian) * radius;
    const y = Math.sin(radian) * radius;

    return {
      position: 'absolute' as const,
      left: x + 160 - 40,
      top: y + 160 - 40,
    };
  };

  return (
    <Animated.View
      style={[getPositionStyle(element.angle), elementStyle]}
      className="items-center"
    >
      <View 
        className="w-16 h-16 rounded-full items-center justify-center mb-2 shadow-lg bg-white border-2"
        style={{ borderColor: element.color }}
      >
        <Text style={{ fontSize: 24 }}>{element.icon}</Text>
      </View>
      <View className="bg-white/95 rounded-full px-3 py-1 shadow-sm border border-slate-200">
        <Text className="aura-caption text-slate-700 font-semibold text-center">
          {element.label}
        </Text>
      </View>
    </Animated.View>
  );
}

// Connection Lines Component
function ConnectionLines() {
  const lineAnimation = useSharedValue(0);

  React.useEffect(() => {
    lineAnimation.value = withRepeat(
      withTiming(1, { duration: 3000 }),
      -1,
      true
    );
  }, []);

  const lineStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      lineAnimation.value,
      [0, 0.5, 1],
      [0.2, 0.6, 0.2],
      "clamp"
    );

    return {
      opacity,
    };
  });

  return (
    <Animated.View style={[lineStyle]} className="absolute inset-0">
      {/* Connecting lines between center and elements */}
      <View className="absolute inset-0 items-center justify-center">
        {/* Line 1 - to top right */}
        <View 
          className="absolute w-32 h-0.5 bg-slate-300"
          style={{
            transform: [{ rotate: '30deg' }],
            top: '35%',
            right: '25%',
          }}
        />
        {/* Line 2 - to bottom */}
        <View 
          className="absolute w-32 h-0.5 bg-slate-300"
          style={{
            transform: [{ rotate: '90deg' }],
            bottom: '25%',
            left: '42%',
          }}
        />
        {/* Line 3 - to top left */}
        <View 
          className="absolute w-32 h-0.5 bg-slate-300"
          style={{
            transform: [{ rotate: '150deg' }],
            top: '35%',
            left: '25%',
          }}
        />
      </View>
    </Animated.View>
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