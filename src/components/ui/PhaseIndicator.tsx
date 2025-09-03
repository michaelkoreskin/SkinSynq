import React from "react";
import { View, Text } from "react-native";
import { cn } from "../../utils/cn";
import { DropletIcon } from "./DropletIcon";

export type CyclePhase = "menstrual" | "follicular" | "ovulatory" | "luteal";

interface PhaseIndicatorProps {
  phase: CyclePhase;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const phaseLabels = {
  menstrual: "Menstrual",
  follicular: "Follicular", 
  ovulatory: "Ovulatory",
  luteal: "Luteal",
};

const phaseDescriptions = {
  menstrual: "Days 1-5",
  follicular: "Days 6-13",
  ovulatory: "Days 14-16", 
  luteal: "Days 17-28",
};

export function PhaseIndicator({ 
  phase, 
  size = "md", 
  showLabel = true, 
  className 
}: PhaseIndicatorProps) {
  const containerSizeClasses = {
    sm: "gap-1",
    md: "gap-2",
    lg: "gap-3",
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm", 
    lg: "text-base",
  };

  return (
    <View className={cn("flex-row items-center", containerSizeClasses[size], className)}>
      <DropletIcon size={size} color="phase" phase={phase} />
      {showLabel && (
        <View>
          <Text className={cn("font-bold text-warm-800", textSizeClasses[size])}>
            {phaseLabels[phase]}
          </Text>
          <Text className={cn("text-warm-600 font-medium", textSizeClasses[size])}>
            {phaseDescriptions[phase]}
          </Text>
        </View>
      )}
    </View>
  );
}