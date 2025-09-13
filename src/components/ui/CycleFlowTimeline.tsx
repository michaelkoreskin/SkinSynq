import React from "react";
import { View, Text } from "react-native";
import { CyclePhase } from "../../types";
import { calculateCycleInfo, getPhaseColor, PHASE_NAMES } from "../../utils/cycleCalculations";

interface CycleFlowTimelineProps {
  lastPeriodDate: string;
  cycleLength: number;
}

export function CycleFlowTimeline({ lastPeriodDate, cycleLength }: CycleFlowTimelineProps) {
  const cycleInfo = calculateCycleInfo(lastPeriodDate, cycleLength);
  
  // Calculate phase segments based on cycle length
  const phaseSegments = [
    { phase: "menstrual" as CyclePhase, start: 0, duration: 5 },
    { phase: "follicular" as CyclePhase, start: 5, duration: Math.round(cycleLength * 0.3) - 5 },
    { phase: "ovulatory" as CyclePhase, start: Math.round(cycleLength * 0.5) - 1, duration: 3 },
    { phase: "luteal" as CyclePhase, start: Math.round(cycleLength * 0.5) + 2, duration: cycleLength - Math.round(cycleLength * 0.5) - 2 }
  ];
  
  // Calculate current position as percentage
  const currentPosition = (cycleInfo.day / cycleLength) * 100;
  
  const getFlowGradient = (phase: CyclePhase) => {
    const baseColor = getPhaseColor(phase);
    const rgb = baseColor.replace('#', '');
    const r = parseInt(rgb.substring(0, 2), 16);
    const g = parseInt(rgb.substring(2, 4), 16);
    const b = parseInt(rgb.substring(4, 6), 16);
    
    return {
      backgroundColor: `rgba(${r}, ${g}, ${b}, 0.15)`,
      borderTopColor: `rgba(${r}, ${g}, ${b}, 0.3)`,
      borderTopWidth: 2,
    };
  };
  
  return (
    <View style={{ 
      backgroundColor: "white", 
      borderRadius: 16, 
      padding: 20, 
      marginHorizontal: 24,
      shadowColor: "#000", 
      shadowOffset: { width: 0, height: 1 }, 
      shadowOpacity: 0.08, 
      shadowRadius: 3,
      elevation: 2
    }}>
      {/* Header */}
      <View style={{ marginBottom: 16 }}>
        <Text style={{ 
          fontSize: 18, 
          fontWeight: "600", 
          color: "#292524", 
          textAlign: "center",
          fontFamily: "Georgia"
        }}>
          Cycle Flow
        </Text>
        <Text style={{ 
          fontSize: 14, 
          color: "#57534e", 
          textAlign: "center", 
          marginTop: 4,
          fontStyle: "italic"
        }}>
          Day {cycleInfo.day} • {PHASE_NAMES[cycleInfo.phase]}
        </Text>
      </View>
      
      {/* Timeline Strip */}
      <View style={{ 
        height: 60, 
        borderRadius: 30, 
        overflow: "hidden",
        flexDirection: "row",
        backgroundColor: "#f5f5f4",
        position: "relative"
      }}>
        {/* Phase segments */}
        {phaseSegments.map((segment, index) => {
          const segmentWidth = (segment.duration / cycleLength) * 100;
          const gradientStyle = getFlowGradient(segment.phase);
          
          return (
            <View
              key={index}
              style={{
                width: `${segmentWidth}%`,
                height: "100%",
                ...gradientStyle,
                position: "relative",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {/* Phase label - only show if segment is wide enough */}
              {segmentWidth > 15 && (
                <Text style={{
                  fontSize: 11,
                  fontWeight: "500",
                  color: "#292524",
                  textAlign: "center",
                  opacity: 0.8
                }}>
                  {PHASE_NAMES[segment.phase]}
                </Text>
              )}
            </View>
          );
        })}
        
        {/* Current position indicator */}
        <View style={{
          position: "absolute",
          left: `${currentPosition}%`,
          top: -4,
          width: 3,
          height: 68,
          backgroundColor: "#292524",
          borderRadius: 1.5,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 4
        }} />
        
        {/* Current position dot */}
        <View style={{
          position: "absolute",
          left: `${currentPosition}%`,
          top: 26,
          width: 8,
          height: 8,
          backgroundColor: "#292524",
          borderRadius: 4,
          marginLeft: -4,
          borderWidth: 2,
          borderColor: "white",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.3,
          shadowRadius: 2,
          elevation: 3
        }} />
      </View>
      
      {/* Phase indicators below timeline */}
      <View style={{ 
        flexDirection: "row", 
        justifyContent: "space-between", 
        marginTop: 12,
        paddingHorizontal: 8
      }}>
        {phaseSegments.map((segment, index) => {
          const isCurrentPhase = segment.phase === cycleInfo.phase;
          const phaseColor = getPhaseColor(segment.phase);
          
          return (
            <View key={index} style={{ alignItems: "center", flex: 1 }}>
              <View style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: isCurrentPhase ? phaseColor : "#d6d3d1",
                marginBottom: 4
              }} />
              <Text style={{
                fontSize: 10,
                color: isCurrentPhase ? "#292524" : "#a8a29e",
                fontWeight: isCurrentPhase ? "600" : "400",
                textAlign: "center"
              }}>
                {PHASE_NAMES[segment.phase]}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}