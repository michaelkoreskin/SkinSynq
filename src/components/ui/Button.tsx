import React from "react";
import { Pressable, Text, PressableProps } from "react-native";
import { cn } from "../../utils/cn";

interface ButtonProps extends PressableProps {
  variant?: "primary" | "secondary" | "ghost";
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
  const baseClasses = "rounded-2xl items-center justify-center";
  
  const variantClasses = {
    primary: "bg-blush-400 active:bg-blush-500",
    secondary: "bg-pearl-100 border border-pearl-200 active:bg-pearl-200",
    ghost: "active:bg-blush-50",
  };

  const sizeClasses = {
    sm: "px-4 py-2 min-h-[36px]",
    md: "px-6 py-3 min-h-[44px]",
    lg: "px-8 py-4 min-h-[52px]",
  };

  const textVariantClasses = {
    primary: "text-white font-semibold",
    secondary: "text-pearl-800 font-medium",
    ghost: "text-blush-600 font-medium",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const disabledClasses = disabled ? "opacity-50" : "";

  return (
    <Pressable 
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
    </Pressable>
  );
}