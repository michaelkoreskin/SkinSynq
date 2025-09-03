import React from "react";
import { View, ViewProps } from "react-native";
import { cn } from "../../utils/cn";

interface CardProps extends ViewProps {
  variant?: "default" | "gradient" | "soft";
  children: React.ReactNode;
}

export function Card({ variant = "default", className, children, ...props }: CardProps) {
  const baseClasses = "rounded-3xl p-6 shadow-sm";
  
  const variantClasses = {
    default: "bg-white border border-pearl-200",
    gradient: "bg-blush-pearl",
    soft: "bg-blush-50 border border-blush-100",
  };

  return (
    <View 
      className={cn(baseClasses, variantClasses[variant], className)} 
      {...props}
    >
      {children}
    </View>
  );
}