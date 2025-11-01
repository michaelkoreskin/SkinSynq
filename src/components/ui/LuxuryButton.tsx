import React from "react";
import { Text, Pressable, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming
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

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withTiming(0.98, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 150 });
  };

  // Flat, minimal colors - no gradients
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: "#d9cbb9", // Soft champagne
          textColor: "#ffffff",
        };
      case "secondary":
        return {
          backgroundColor: "#ffffff",
          textColor: "#7d7a75", // Charcoal gray
          borderColor: "#ebe8e4",
          borderWidth: 1,
        };
      case "accent":
        return {
          backgroundColor: "#b5c0b8", // Soft sage
          textColor: "#ffffff",
        };
      default:
        return {
          backgroundColor: "#d9cbb9",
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
          borderRadius: 24,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
          backgroundColor: disabled ? "#ebe8e4" : variantStyles.backgroundColor,
          borderWidth: variantStyles.borderWidth || 0,
          borderColor: variantStyles.borderColor,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.04,
          shadowRadius: 8,
          elevation: 2,
        },
        animatedStyle,
        style,
        disabled && { opacity: 0.5 },
      ]}
      className={className}
    >
      <Text
        style={{
          fontSize: 15,
          fontWeight: "500",
          color: disabled ? "#b8b5b0" : variantStyles.textColor,
          letterSpacing: 0.3,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {title}
      </Text>
    </AnimatedPressable>
  );
}