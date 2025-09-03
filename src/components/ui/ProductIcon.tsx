import React from "react";
import { View } from "react-native";
import Svg, { Path, Rect, Circle, Ellipse } from "react-native-svg";

interface ProductIconProps {
  category: "cleanser" | "moisturizer" | "serum" | "sunscreen" | "treatment";
  size?: number;
  color?: string;
}

export function ProductIcon({ category, size = 24, color = "#d4c4b0" }: ProductIconProps) {
  const getProductShape = () => {
    switch (category) {
      case "cleanser":
        // Pump bottle shape
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="8" y="6" width="8" height="16" rx="1" fill={color} opacity="0.8" />
            <Rect x="10" y="2" width="4" height="4" rx="0.5" fill={color} />
            <Circle cx="12" cy="4" r="1" fill={color} opacity="0.6" />
          </Svg>
        );
      
      case "serum":
        // Dropper bottle shape
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="9" y="8" width="6" height="12" rx="1" fill={color} opacity="0.8" />
            <Rect x="10" y="4" width="4" height="4" rx="0.5" fill={color} />
            <Path d="M12 4 L12 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          </Svg>
        );
      
      case "moisturizer":
        // Jar shape
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Ellipse cx="12" cy="16" rx="6" ry="5" fill={color} opacity="0.8" />
            <Ellipse cx="12" cy="11" rx="6" ry="1" fill={color} />
            <Rect x="10" y="9" width="4" height="2" rx="0.5" fill={color} opacity="0.6" />
          </Svg>
        );
      
      case "sunscreen":
        // Tube shape
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="8" y="4" width="8" height="16" rx="4" fill={color} opacity="0.8" />
            <Rect x="10" y="2" width="4" height="2" rx="1" fill={color} />
          </Svg>
        );
      
      case "treatment":
        // Small bottle shape
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="9" y="7" width="6" height="13" rx="1" fill={color} opacity="0.8" />
            <Rect x="10" y="4" width="4" height="3" rx="0.5" fill={color} />
            <Circle cx="12" cy="5.5" r="0.5" fill={color} opacity="0.6" />
          </Svg>
        );
      
      default:
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="9" y="6" width="6" height="12" rx="1" fill={color} opacity="0.8" />
          </Svg>
        );
    }
  };

  return (
    <View className="items-center justify-center" style={{ width: size, height: size }}>
      {getProductShape()}
    </View>
  );
}