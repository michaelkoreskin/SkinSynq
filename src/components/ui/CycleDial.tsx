import React from "react";
import { View, Text, Dimensions } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop, Circle, Text as SvgText, TextPath } from "react-native-svg";
import { CyclePhase } from "../../types";

interface CycleDialProps {
  phase: CyclePhase;
  day: number;
  progress?: number; // 0-1 (optional, not used in this design)
  size?: number;
  showDescription?: boolean;
  cycleLength?: number; // Total cycle length for positioning
}

export function CycleDial({ day, size = 420, showDescription = true }: CycleDialProps) {
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const dialSize = Math.min(size, screenWidth - 10, screenHeight * 0.55); // Maximize screen usage
  const svgSize = dialSize + 80; // Minimal extra space
  const center = svgSize / 2;
  const radius = dialSize / 2;
  const strokeWidth = 26;
  
  // Phase labels mapping to the new names
  const phaseLabels = {
    menstrual: "Reboot",
    follicular: "Reset", 
    ovulatory: "Radiance",
    luteal: "Rescue"
  };

  // Phase descriptions for skin-focused content
  const phaseDescriptions = {
    menstrual: "Your skin needs gentle care & soothing 🌙",
    follicular: "Perfect time for active treatments & renewal ✨",
    ovulatory: "Maintain your glow with protection & hydration 💫",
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
    { phase: "menstrual", startAngle: 270, endAngle: 360, labelAngle: 315 }, // Top-left
    { phase: "follicular", startAngle: 0, endAngle: 90, labelAngle: 45 },     // Top-right  
    { phase: "ovulatory", startAngle: 90, endAngle: 180, labelAngle: 135 },   // Bottom-right
    { phase: "luteal", startAngle: 180, endAngle: 270, labelAngle: 225 }      // Bottom-left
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
  

  
  // Create curved text paths for each phase label - ensuring readability
  const createCurvedTextPath = (startAngle: number, endAngle: number, phaseName: string) => {
    const textRadius = radius + 35; // Increased from 30 to 35 for more consistent spacing
    const midAngle = (startAngle + endAngle) / 2;
    
    // For bottom labels (Rescue and Radiance), reverse the path to keep text readable
    const isBottomLabel = phaseName === "luteal" || phaseName === "ovulatory";
    
    if (isBottomLabel) {
      // Create reversed arc for bottom text to remain upright
      const textStartAngle = midAngle + 25;
      const textEndAngle = midAngle - 25;
      
      const startAngleRad = (textStartAngle - 90) * Math.PI / 180;
      const endAngleRad = (textEndAngle - 90) * Math.PI / 180;
      
      const x1 = center + textRadius * Math.cos(startAngleRad);
      const y1 = center + textRadius * Math.sin(startAngleRad);
      const x2 = center + textRadius * Math.cos(endAngleRad);
      const y2 = center + textRadius * Math.sin(endAngleRad);
      
      return `M ${x1} ${y1} A ${textRadius} ${textRadius} 0 0 0 ${x2} ${y2}`;
    } else {
      // Normal arc for top text
      const textStartAngle = midAngle - 25;
      const textEndAngle = midAngle + 25;
      
      const startAngleRad = (textStartAngle - 90) * Math.PI / 180;
      const endAngleRad = (textEndAngle - 90) * Math.PI / 180;
      
      const x1 = center + textRadius * Math.cos(startAngleRad);
      const y1 = center + textRadius * Math.sin(startAngleRad);
      const x2 = center + textRadius * Math.cos(endAngleRad);
      const y2 = center + textRadius * Math.sin(endAngleRad);
      
      return `M ${x1} ${y1} A ${textRadius} ${textRadius} 0 0 1 ${x2} ${y2}`;
    }
  };

  return (
    <View className="items-center justify-center" style={{ width: svgSize, height: svgSize }}>
      <Svg width={svgSize} height={svgSize}>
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
          
          {/* Define curved paths for text */}
          {arcs.map((arc) => (
            <Path
              key={`textPath-${arc.phase}`}
              id={`textPath-${arc.phase}`}
              d={createCurvedTextPath(arc.startAngle, arc.endAngle, arc.phase)}
              fill="transparent"
            />
          ))}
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
        
        {/* Curved text labels */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === currentPhase;
          
          return (
            <SvgText
              key={`label-${arc.phase}`}
              fontSize="16"
              fontWeight="500"
              fill={isCurrentPhase ? "#292524" : "#78716c"}
              textAnchor="middle"
            >
              <TextPath href={`#textPath-${arc.phase}`} startOffset="50%">
                {phaseLabels[arc.phase as CyclePhase]}
              </TextPath>
            </SvgText>
          );
        })}
        
        {/* Progress mark within current phase */}
        {(() => {
          const markPos = getProgressMarkPosition();
          return (
            <Circle
              cx={markPos.x}
              cy={markPos.y}
              r={6}
              fill="#E7A8B6"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          );
        })()}
      </Svg>
      
      {/* Center Content */}
      <View 
        className="absolute items-center justify-center px-8" 
        style={{ 
          left: center - radius * 0.8,
          top: center - radius * 0.6,
          width: radius * 1.6,
          height: radius * 1.2
        }}
      >
        <Text className="text-3xl font-semibold text-stone-800 mb-2 text-center">
          {phaseLabels[currentPhase]} Phase
        </Text>
        <Text className="text-xl font-medium text-stone-700 mb-4 text-center">
          Day {day}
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