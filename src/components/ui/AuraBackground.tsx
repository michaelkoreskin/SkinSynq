import React from "react";
import { ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { cn } from "../../utils/cn";

interface AuraBackgroundProps {
  children?: React.ReactNode;
  variant?: "main" | "soft" | "vibrant" | "subtle" | "onboarding";
  className?: string;
  style?: ViewStyle;
}

const gradientConfigs = {
  main: {
    colors: ["#fce7f3", "#e9d5ff", "#d8b4fe"] as const,
    locations: [0, 0.6, 1] as const,
  },
  soft: {
    colors: ["#fdf2f8", "#faf5ff", "#f8fafc"] as const,
    locations: [0, 0.7, 1] as const,
  },
  vibrant: {
    colors: ["#f9a8d4", "#c084fc", "#a855f7"] as const,
    locations: [0, 0.5, 1] as const,
  },
  subtle: {
    colors: ["#fbcfe8", "#e9d5ff", "#f1f5f9"] as const,
    locations: [0, 0.8, 1] as const,
  },
  onboarding: {
    colors: ["#8b5cf6", "#a855f7", "#c084fc", "#f472b6"] as const,
    locations: [0, 0.3, 0.7, 1] as const,
  },
};

export function AuraBackground({ 
  children, 
  variant = "main", 
  className,
  style 
}: AuraBackgroundProps) {
  const config = gradientConfigs[variant];
  
  return (
    <LinearGradient
      colors={config.colors}
      locations={config.locations}
      start={{ x: 0, y: 0 }}
      end={variant === "onboarding" ? { x: 0, y: 1 } : { x: 0.8, y: 1 }}
      style={[{ flex: 1 }, style]}
      className={cn("flex-1", className)}
    >
      {children}
    </LinearGradient>
  );
}