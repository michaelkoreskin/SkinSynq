import React from "react";
import { View, ViewStyle } from "react-native";
import { cn } from "../../utils/cn";

interface AuraBackgroundProps {
  children?: React.ReactNode;
  variant?: "main" | "soft" | "vibrant" | "subtle" | "onboarding";
  className?: string;
  style?: ViewStyle;
}

// Minimal flat backgrounds - no gradients for high-end wellness aesthetic
const backgroundColors = {
  main: "#faf8f6",      // Off-white cream
  soft: "#fdfcfb",      // Cream white
  vibrant: "#f5f3f0",   // Light cream
  subtle: "#faf8f6",    // Off-white cream
  onboarding: "#fdfcfb", // Cream white
};

export function AuraBackground({
  children,
  variant = "main",
  className,
  style
}: AuraBackgroundProps) {
  const backgroundColor = backgroundColors[variant];

  return (
    <View
      style={[{ flex: 1, backgroundColor }, style]}
      className={cn("flex-1", className)}
    >
      {children}
    </View>
  );
}