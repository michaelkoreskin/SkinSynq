import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { CyclePhase } from "../../types";
import { PHASE_NAMES, getPhaseColor } from "../../utils/cycleCalculations";

interface CycleDialProps {
  phase: CyclePhase;
  day: number;
  progress: number; // 0-1
  size?: number;
}

export function CycleDial({ phase, day, progress, size = 200 }: CycleDialProps) {
  const radius = size / 2 - 20;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference * (1 - progress);
  
  const phaseColor = getPhaseColor(phase);
  
  return (
    <View className="items-center justify-center" style={{ width: size, height: size }}>
      {/* Background Circle */}
      <Svg width={size} height={size} className="absolute">
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f5f5f5"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={phaseColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      
      {/* Center Content */}
      <View className="items-center justify-center">
        <Text className="text-5xl font-bold text-warm-800 mb-1">
          {day}
        </Text>
        <Text className="text-sm text-warm-600 mb-3 font-medium">
          Day {day}
        </Text>
        <Text 
          className="text-xl font-bold mb-2"
          style={{ color: phaseColor }}
        >
          {PHASE_NAMES[phase]}
        </Text>
        <Text className="text-xs text-warm-500 text-center font-medium">
          {Math.round(progress * 100)}% complete
        </Text>
      </View>
    </View>
  );
}