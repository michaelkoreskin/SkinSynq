import React from "react";
import { View, ViewProps } from "react-native";
import { cn } from "../../utils/cn";

interface CardProps extends ViewProps {
  variant?: "default" | "elevated" | "outlined" | "floating" | "gradient" | "soft";
  padding?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Card({ 
  variant = "default", 
  padding = "md",
  className, 
  children, 
  ...props 
}: CardProps) {
  const baseClasses = "rounded-2xl bg-white";
  
  const variantClasses = {
    default: "shadow-card",
    elevated: "shadow-elevated",
    outlined: "border border-pearl-200 shadow-card",
    floating: "shadow-floating",
    gradient: "bg-blush-pearl shadow-card",
    soft: "bg-blush-50 border border-blush-100 shadow-card",
  };

  const paddingClasses = {
    sm: "p-4",
    md: "p-5",
    lg: "p-6",
  };

  return (
    <View 
      className={cn(
        baseClasses, 
        variantClasses[variant], 
        paddingClasses[padding],
        className
      )} 
      {...props}
    >
      {children}
    </View>
  );
}