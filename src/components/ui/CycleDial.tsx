import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { CyclePhase } from "../../types";
import { PHASE_NAMES, getPhaseColor, PHASE_DESCRIPTIONS } from "../../utils/cycleCalculations";

interface CycleDialProps {
  phase: CyclePhase;
  day: number;
  progress: number; // 0-1
  size?: number;
  showDescription?: boolean;
}

export function CycleDial({ phase, day, progress, size = 280, showDescription = true }: CycleDialProps) {
  const radius = size / 2 - 30;
  const strokeWidth = 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference * (1 - progress);
  
  const phaseColor = getPhaseColor(phase);
  
  // Phase positions around the circle (in degrees)
  const phasePositions = {
    menstrual: -90, // top
    follicular: 0, // right
    ovulatory: 90, // bottom
    luteal: 180, // left
  };
  
  const getPhasePosition = (phaseKey: CyclePhase) => {
    const angle = phasePositions[phaseKey];
    const radian = (angle * Math.PI) / 180;
    const labelRadius = radius + 25;
    const x = size / 2 + labelRadius * Math.cos(radian);
    const y = size / 2 + labelRadius * Math.sin(radian);
    return { x, y };
  };
  
  return (
    <View className="items-center justify-center mb-8" style={{ width: size + 60, height: size + 60 }}>
      {/* Background Circle */}
      <Svg width={size + 60} height={size + 60} className="absolute">
        <Circle
          cx={(size + 60) / 2}
          cy={(size + 60) / 2}
          r={radius}
          stroke="#e7e5e4"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Circle */}
        <Circle
          cx={(size + 60) / 2}
          cy={(size + 60) / 2}
          r={radius}
          stroke={phaseColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${(size + 60) / 2} ${(size + 60) / 2})`}
        />
      </Svg>
      
      {/* Phase Labels */}
      {Object.keys(phasePositions).map((phaseKey) => {
        const pos = getPhasePosition(phaseKey as CyclePhase);
        const isCurrentPhase = phaseKey === phase;
        return (
          <View
            key={phaseKey}
            className="absolute items-center"
            style={{
              left: pos.x - 25,
              top: pos.y - 10,
              width: 50,
            }}
          >
            <Text 
              className={`text-xs font-medium text-center ${
                isCurrentPhase ? 'text-stone-800' : 'text-stone-500'
              }`}
              style={isCurrentPhase ? { color: phaseColor } : {}}
            >
              {PHASE_NAMES[phaseKey as CyclePhase]}
            </Text>
          </View>
        );
      })}
      
      {/* Center Content */}
      <View className="items-center justify-center px-8">
        <Text className="text-lg font-medium text-stone-800 mb-2">
          {PHASE_NAMES[phase]} Phase - Day {day}
        </Text>
        
        {showDescription && (
          <Text className="text-base text-stone-600 text-center leading-6 max-w-[200px]">
            {PHASE_DESCRIPTIONS[phase]}
          </Text>
        )}
      </View>
    </View>
  );
}