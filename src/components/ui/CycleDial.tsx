import React from "react";
import { View, Text } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from "react-native-svg";
import { CyclePhase } from "../../types";

interface CycleDialProps {
  phase: CyclePhase;
  day: number;
  progress?: number; // 0-1 (optional, not used in this design)
  size?: number;
  showDescription?: boolean;
  cycleLength?: number; // Total cycle length for tick positioning
}

export function CycleDial({ phase, day, size = 280, showDescription = true, cycleLength = 28 }: CycleDialProps) {
  const center = size / 2;
  const radius = size / 2 - 40;
  const strokeWidth = 16;
  
  // Phase labels mapping to the new names
  const phaseLabels = {
    menstrual: "Reboot",
    follicular: "Reset", 
    ovulatory: "Radiance",
    luteal: "Rescue"
  };

  // Phase descriptions for skin-focused content
  const phaseDescriptions = {
    menstrual: "Your skin is sensitive & needs gentle care 🌙",
    follicular: "Your skin is bright, resilient & ready for actives ✨",
    ovulatory: "Your skin is glowing & at its strongest 💫",
    luteal: "Your skin needs extra hydration & protection 🛡️"
  };
  
  // Create 4 equal arcs (90 degrees each)
  const createArcPath = (startAngle: number, endAngle: number) => {
    const startAngleRad = (startAngle - 90) * Math.PI / 180;
    const endAngleRad = (endAngle - 90) * Math.PI / 180;
    
    const x1 = center + radius * Math.cos(startAngleRad);
    const y1 = center + radius * Math.sin(startAngleRad);
    const x2 = center + radius * Math.cos(endAngleRad);
    const y2 = center + radius * Math.sin(endAngleRad);
    
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };
  
  // Phase arcs - each 90 degrees
  const arcs = [
    { phase: "menstrual", startAngle: 0, endAngle: 90 },
    { phase: "follicular", startAngle: 90, endAngle: 180 },
    { phase: "ovulatory", startAngle: 180, endAngle: 270 },
    { phase: "luteal", startAngle: 270, endAngle: 360 }
  ];
  
  // Calculate tick position based on current day
  const getTickPosition = () => {
    const dayAngle = (day / cycleLength) * 360;
    const tickAngleRad = (dayAngle - 90) * Math.PI / 180;
    const tickRadius = radius + strokeWidth / 2 + 8;
    
    return {
      x: center + tickRadius * Math.cos(tickAngleRad),
      y: center + tickRadius * Math.sin(tickAngleRad)
    };
  };
  
  // Get label position for each phase
  const getLabelPosition = (startAngle: number, endAngle: number) => {
    const midAngle = (startAngle + endAngle) / 2;
    const labelRadius = radius + 35;
    const angleRad = (midAngle - 90) * Math.PI / 180;
    
    return {
      x: center + labelRadius * Math.cos(angleRad),
      y: center + labelRadius * Math.sin(angleRad)
    };
  };
  
  return (
    <View className="items-center justify-center mb-8" style={{ width: size + 80, height: size + 80 }}>
      <Svg width={size + 80} height={size + 80} className="absolute">
        <Defs>
          <LinearGradient id="blushGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#F8D9E1" />
            <Stop offset="100%" stopColor="#FCEEEE" />
          </LinearGradient>
        </Defs>
        
        {/* Render each arc */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === phase;
          const arcPath = createArcPath(arc.startAngle, arc.endAngle);
          
          return (
            <Path
              key={arc.phase}
              d={arcPath}
              stroke={isCurrentPhase ? "url(#blushGradient)" : "#F5E6EA"}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="transparent"
            />
          );
        })}
        
        {/* Current day tick */}
        {(() => {
          const tickPos = getTickPosition();
          return (
            <Circle
              cx={tickPos.x}
              cy={tickPos.y}
              r={4}
              fill="#292524"
            />
          );
        })()}
      </Svg>
      
      {/* Phase Labels */}
      {arcs.map((arc) => {
        const pos = getLabelPosition(arc.startAngle, arc.endAngle);
        const isCurrentPhase = arc.phase === phase;
        
        return (
          <View
            key={arc.phase}
            className="absolute items-center"
            style={{
              left: pos.x - 30,
              top: pos.y - 10,
              width: 60,
            }}
          >
            <Text 
              className={`text-sm font-medium text-center ${
                isCurrentPhase ? 'text-stone-800' : 'text-stone-500'
              }`}
            >
              {phaseLabels[arc.phase as CyclePhase]}
            </Text>
          </View>
        );
      })}
      
      {/* Center Content */}
      <View className="items-center justify-center px-8">
        <Text className="text-lg font-medium text-stone-800 mb-2">
          {phaseLabels[phase]} Phase – Day {day}
        </Text>
        
        {showDescription && (
          <Text className="text-base text-stone-600 text-center leading-6 max-w-[200px]">
            {phaseDescriptions[phase]}
          </Text>
        )}
      </View>
    </View>
  );
}