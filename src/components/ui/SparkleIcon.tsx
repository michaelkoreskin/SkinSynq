import React from "react";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface SparkleIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export function SparkleIcon({ 
  size = 16, 
  color = "#a855f7", 
  className 
}: SparkleIconProps) {
  return (
    <View className={className}>
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
          d="M12 0L14.09 8.26L22 9L14.09 9.74L12 18L9.91 9.74L2 9L9.91 8.26L12 0Z"
          fill={color}
        />
        <Path
          d="M19 3L20.09 6.26L23 7L20.09 7.74L19 11L17.91 7.74L15 7L17.91 6.26L19 3Z"
          fill={color}
          opacity={0.6}
        />
        <Path
          d="M5 13L6.09 16.26L9 17L6.09 17.74L5 21L3.91 17.74L1 17L3.91 16.26L5 13Z"
          fill={color}
          opacity={0.4}
        />
      </Svg>
    </View>
  );
}