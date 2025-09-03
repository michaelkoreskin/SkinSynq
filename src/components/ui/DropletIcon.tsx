import React from "react";
import { View } from "react-native";
import { cn } from "../../utils/cn";

interface DropletIconProps {
  size?: "sm" | "md" | "lg";
  color?: "blush" | "pearl" | "phase";
  phase?: "menstrual" | "follicular" | "ovulatory" | "luteal";
  className?: string;
}

export function DropletIcon({ 
  size = "md", 
  color = "blush", 
  phase,
  className 
}: DropletIconProps) {
  const sizeClasses = {
    sm: "w-3 h-4",
    md: "w-4 h-5", 
    lg: "w-6 h-8",
  };

  const colorClasses = {
    blush: "bg-blush-400",
    pearl: "bg-pearl-300",
    phase: phase ? {
      menstrual: "bg-menstrual",
      follicular: "bg-follicular", 
      ovulatory: "bg-ovulatory",
      luteal: "bg-luteal",
    }[phase] : "bg-blush-400",
  };

  const dropletShape = "rounded-full rounded-tl-none";
  const finalColorClass = color === "phase" && phase ? colorClasses.phase : colorClasses[color];

  return (
    <View 
      className={cn(
        sizeClasses[size],
        finalColorClass,
        dropletShape,
        "rotate-45",
        className
      )} 
    />
  );
}