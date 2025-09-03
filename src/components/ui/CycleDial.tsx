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
  cycleLength?: number; // Total cycle length for positioning
}

export function CycleDial({ day, size = 320, showDescription = true }: CycleDialProps) {
  const center = size / 2;
  const radius = size / 2 - 50;
  const strokeWidth = 24;
  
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

  // Phase durations (approximate days for each phase)
  const phaseDurations = {
    menstrual: 5,    // Days 1-5
    follicular: 9,   // Days 6-14  
    ovulatory: 5,    // Days 15-19
    luteal: 9        // Days 20-28
  };

  // Calculate which phase the current day falls into and progress within that phase
  const getCurrentPhaseInfo = () => {
    let currentPhase: CyclePhase = "menstrual";
    let phaseProgress = 0;
    let dayInPhase = day;

    if (day <= 5) {
      currentPhase = "menstrual";
      phaseProgress = (day - 1) / (phaseDurations.menstrual - 1);
      dayInPhase = day;
    } else if (day <= 14) {
      currentPhase = "follicular";
      phaseProgress = (day - 6) / (phaseDurations.follicular - 1);
      dayInPhase = day - 5;
    } else if (day <= 19) {
      currentPhase = "ovulatory";
      phaseProgress = (day - 15) / (phaseDurations.ovulatory - 1);
      dayInPhase = day - 14;
    } else {
      currentPhase = "luteal";
      phaseProgress = (day - 20) / (phaseDurations.luteal - 1);
      dayInPhase = day - 19;
    }

    return { currentPhase, phaseProgress: Math.min(phaseProgress, 1), dayInPhase };
  };

  const { currentPhase, phaseProgress } = getCurrentPhaseInfo();
  
  // Create arc path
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
  
  // Phase arcs with proper positioning to match inspiration
  const arcs = [
    { phase: "menstrual", startAngle: 270, endAngle: 360, labelAngle: 315, labelRadius: radius + 35 }, // Top-left
    { phase: "follicular", startAngle: 0, endAngle: 90, labelAngle: 45, labelRadius: radius + 35 },     // Top-right  
    { phase: "ovulatory", startAngle: 90, endAngle: 180, labelAngle: 135, labelRadius: radius + 35 },   // Bottom-right
    { phase: "luteal", startAngle: 180, endAngle: 270, labelAngle: 225, labelRadius: radius + 35 }      // Bottom-left
  ];
  
  // Calculate progress mark position within current phase
  const getProgressMarkPosition = () => {
    const currentArc = arcs.find(arc => arc.phase === currentPhase);
    if (!currentArc) return { x: center, y: center };
    
    const phaseAngleRange = currentArc.endAngle - currentArc.startAngle;
    const progressAngle = currentArc.startAngle + (phaseProgress * phaseAngleRange);
    const markAngleRad = (progressAngle - 90) * Math.PI / 180;
    const markRadius = radius;
    
    return {
      x: center + markRadius * Math.cos(markAngleRad),
      y: center + markRadius * Math.sin(markAngleRad)
    };
  };
  

  
  return (
    <View className="items-center justify-center mb-8" style={{ width: size + 100, height: size + 100 }}>
      <Svg width={size + 100} height={size + 100} className="absolute">
        <Defs>
          <LinearGradient id="blushGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#F1A8C0" />
            <Stop offset="50%" stopColor="#F8D9E1" />
            <Stop offset="100%" stopColor="#FCEEEE" />
          </LinearGradient>
          <LinearGradient id="lightBlushGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#F5E6EA" />
            <Stop offset="100%" stopColor="#FCEEEE" />
          </LinearGradient>
        </Defs>
        
        {/* Render each arc */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === currentPhase;
          const arcPath = createArcPath(arc.startAngle, arc.endAngle);
          
          return (
            <Path
              key={arc.phase}
              d={arcPath}
              stroke={isCurrentPhase ? "url(#blushGradient)" : "url(#lightBlushGradient)"}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="transparent"
            />
          );
        })}
        
        {/* Progress mark within current phase */}
        {(() => {
          const markPos = getProgressMarkPosition();
          return (
            <Circle
              cx={markPos.x}
              cy={markPos.y}
              r={8}
              fill="#E7A8B6"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
          );
        })()}
      </Svg>
      
      {/* Phase Labels - Curved along the dial */}
      {arcs.map((arc) => {
        const isCurrentPhase = arc.phase === currentPhase;
        const labelAngle = arc.labelAngle;
        const labelRadius = radius + 45;
        
        // Calculate position for curved text
        const angleRad = (labelAngle - 90) * Math.PI / 180;
        const x = center + 50 + labelRadius * Math.cos(angleRad);
        const y = center + 50 + labelRadius * Math.sin(angleRad);
        
        // Calculate rotation for text to follow curve
        const rotation = labelAngle > 90 && labelAngle < 270 ? labelAngle + 180 : labelAngle;
        
        return (
          <View
            key={arc.phase}
            className="absolute"
            style={{
              left: x - 35,
              top: y - 10,
              width: 70,
              transform: [{ rotate: `${rotation - 90}deg` }],
            }}
          >
            <Text 
              className={`text-sm font-medium text-center ${
                isCurrentPhase ? 'text-stone-800' : 'text-stone-500'
              }`}
              style={{
                transform: labelAngle > 90 && labelAngle < 270 ? [{ rotate: '180deg' }] : [],
              }}
            >
              {phaseLabels[arc.phase as CyclePhase]}
            </Text>
          </View>
        );
      })}
      
      {/* Center Content - Larger area */}
      <View className="items-center justify-center px-12" style={{ maxWidth: radius * 1.4 }}>
        <Text className="text-xl font-medium text-stone-800 mb-3 text-center">
          {phaseLabels[currentPhase]} Phase – Day {day}
        </Text>
        
        {showDescription && (
          <Text className="text-base text-stone-600 text-center leading-6">
            {phaseDescriptions[currentPhase]}
          </Text>
        )}
      </View>
    </View>
  );
}