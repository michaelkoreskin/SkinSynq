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
    colors: ["#fdf8f6", "#f7ede8", "#f2ebe2"] as const,
    locations: [0, 0.6, 1] as const,
  },
  soft: {
    colors: ["#fdfcfa", "#f9f6f1", "#f7ede8"] as const,
    locations: [0, 0.7, 1] as const,
  },
  vibrant: {
    colors: ["#ddb39c", "#edc968", "#c8967a"] as const,
    locations: [0, 0.5, 1] as const,
  },
  subtle: {
    colors: ["#f7ede8", "#f2ebe2", "#fdfcfa"] as const,
    locations: [0, 0.8, 1] as const,
  },
  onboarding: {
    colors: ["#7a8b7e", "#ddb39c", "#edc968", "#f2ebe2"] as const,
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