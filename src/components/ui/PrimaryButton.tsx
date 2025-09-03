import React from "react";
import { Text, Pressable, ViewStyle } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  className?: string;
  style?: ViewStyle;
}

export function PrimaryButton({ 
  title, 
  onPress, 
  disabled = false, 
  className = "",
  style 
}: PrimaryButtonProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withTiming(0.98, { duration: 100 });
    opacity.value = withTiming(0.94, { duration: 100 }); // 6% overlay = 94% opacity
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 100 });
    opacity.value = withTiming(1, { duration: 100 });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        {
          height: 44,
          borderRadius: 24,
          backgroundColor: disabled ? "#e7e5e4" : "#F8D9E1", // blush-100 or disabled gray
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        },
        animatedStyle,
        style,
      ]}
      className={className}
    >
      <Text 
        style={{
          fontSize: 16,
          fontWeight: "500",
          color: disabled ? "#78716c" : "#292524", // stone-500 or stone-800
        }}
      >
        {title}
      </Text>
    </AnimatedPressable>
  );
}