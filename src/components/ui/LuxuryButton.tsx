import React, { useEffect } from "react";
import { Text, Pressable, ViewStyle } from "react-native";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat,
  withSequence,
  interpolate,
  Easing
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface LuxuryButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "accent";
  disabled?: boolean;
  className?: string;
  style?: ViewStyle;
}

export function LuxuryButton({ 
  title, 
  onPress, 
  variant = "primary",
  disabled = false, 
  className = "",
  style 
}: LuxuryButtonProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const sheenProgress = useSharedValue(0);

  // Start sheen animation
  useEffect(() => {
    sheenProgress.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
        withTiming(1, { duration: 2000 }) // Hold at end
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const sheenAnimatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      sheenProgress.value,
      [0, 1],
      [-100, 100]
    );
    
    return {
      transform: [{ translateX }],
      opacity: interpolate(
        sheenProgress.value,
        [0, 0.3, 0.7, 1],
        [0, 0.6, 0.6, 0]
      ),
    };
  });

  const handlePressIn = () => {
    scale.value = withTiming(0.98, { duration: 100 });
    opacity.value = withTiming(0.94, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
    opacity.value = withTiming(1, { duration: 100 });
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          background: "linear-gradient(135deg, #a855f7, #7c3aed, #6b21a8)",
          textColor: "#ffffff",
        };
      case "secondary":
        return {
          background: "linear-gradient(135deg, #ddb39c, #c8967a, #b07d5f)",
          textColor: "#ffffff",
        };
      case "accent":
        return {
          background: "linear-gradient(135deg, #7a9584, #5f7a68, #4f6356)",
          textColor: "#ffffff",
        };
      default:
        return {
          background: "linear-gradient(135deg, #a855f7, #7c3aed, #6b21a8)",
          textColor: "#ffffff",
        };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        {
          height: 48,
          borderRadius: 999, // Pill shape
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
          overflow: "hidden",
          position: "relative",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 4,
        },
        animatedStyle,
        style,
        disabled && { opacity: 0.5 },
      ]}
      className={className}
    >
      {/* Gradient Background */}
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 999,
          backgroundColor: disabled ? "#e7e5e4" : "#a855f7", // Fallback color
        }}
      />
      
      {/* Gradient Background (using inline styles for React Native compatibility) */}
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 999,
          backgroundColor: disabled ? "#e7e5e4" : 
            variant === "primary" ? "#a855f7" :
            variant === "secondary" ? "#ddb39c" :
            "#7a9584",
        }}
      />

      {/* Sheen Effect */}
      {!disabled && (
        <Animated.View
          style={[
            {
              position: "absolute",
              top: 0,
              left: -50,
              right: -50,
              bottom: 0,
              backgroundColor: "rgba(255, 255, 255, 0.3)",
              borderRadius: 999,
            },
            sheenAnimatedStyle,
          ]}
        />
      )}

      <Text 
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: disabled ? "#78716c" : variantStyles.textColor,
          letterSpacing: 0.5,
        }}
      >
        {title}
      </Text>
    </AnimatedPressable>
  );
}