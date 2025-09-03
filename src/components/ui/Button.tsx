import React from "react";
import { Text, PressableProps } from "react-native";
import { cn } from "../../utils/cn";
import { ScalePress } from "./AnimatedPressable";

interface ButtonProps extends PressableProps {
  variant?: "primary" | "secondary" | "ghost" | "evergreen";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({ 
  variant = "primary", 
  size = "md", 
  className, 
  children, 
  disabled,
  ...props 
}: ButtonProps) {
  const baseClasses = "rounded-xl items-center justify-center transition-all duration-120";
  
  const variantClasses = {
    primary: "bg-blush-400 shadow-card",
    secondary: "bg-pearl-50 border border-pearl-200 shadow-card",
    ghost: "bg-transparent",
    evergreen: "bg-evergreen-500 shadow-card",
  };

  const sizeClasses = {
    sm: "px-4 py-2.5 min-h-[40px]",
    md: "px-6 py-3.5 min-h-[48px]",
    lg: "px-8 py-4 min-h-[56px]",
  };

  const textVariantClasses = {
    primary: "text-white font-semibold",
    secondary: "text-warm-800 font-medium",
    ghost: "text-blush-600 font-medium",
    evergreen: "text-white font-semibold",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const disabledClasses = disabled ? "opacity-40" : "";

  return (
    <ScalePress 
      className={cn(
        baseClasses, 
        variantClasses[variant], 
        sizeClasses[size], 
        disabledClasses,
        className
      )} 
      disabled={disabled}
      {...props}
    >
      <Text className={cn(textVariantClasses[variant], textSizeClasses[size])}>
        {children}
      </Text>
    </ScalePress>
  );
}