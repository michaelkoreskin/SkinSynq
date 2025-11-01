import React, { useEffect, useState } from "react";
import { View, Text, Dimensions } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop, Circle, Text as SvgText, TextPath, RadialGradient } from "react-native-svg";
import Animated, { 
  useSharedValue, 
  useAnimatedProps, 
  withTiming, 
  withRepeat, 
  withSequence,
  interpolate,
  Easing,
  withSpring,
  runOnJS,
  useAnimatedStyle
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import * as Haptics from "expo-haptics";
import { CyclePhase } from "../../types";
import { calculatePhaseWindows } from "../../utils/cycleCalculations";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);


interface CycleDialProps {
  phase: CyclePhase;
  day: number;
  progress?: number; // 0-1 (optional, not used in this design)
  size?: number;
  showDescription?: boolean;
  cycleLength?: number; // Total cycle length for positioning
  lastPeriodDate?: string; // For preview calculations
}

export function CycleDial({ phase, day, size = 420, showDescription = true, cycleLength = 28, lastPeriodDate }: CycleDialProps) {
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const dialSize = Math.min(size, screenWidth - 10, screenHeight * 0.55); // Maximize screen usage
  const svgSize = dialSize + 80; // Minimal extra space
  const center = svgSize / 2;
  const radius = dialSize / 2;
  const strokeWidth = 26;

  // Preview state
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewPhase, setPreviewPhase] = useState<CyclePhase>(phase);
  const [previewDay, setPreviewDay] = useState(day);

  // Animation values
  const shimmerProgress = useSharedValue(0);
  const phaseTransition = useSharedValue(0);
  const glowIntensity = useSharedValue(1);
  const gestureX = useSharedValue(0);
  const isGestureActive = useSharedValue(false);

  // Phase preview calculation
  const calculatePreviewPhase = (swipeDirection: number): { phase: CyclePhase; day: number } => {
    if (!lastPeriodDate) return { phase, day };
    
    const phases: CyclePhase[] = ["menstrual", "follicular", "ovulatory", "luteal"];
    const currentPhaseIndex = phases.indexOf(phase);
    
    let targetPhaseIndex: number;
    if (swipeDirection > 0) {
      // Swipe right - go to previous phase
      targetPhaseIndex = currentPhaseIndex === 0 ? phases.length - 1 : currentPhaseIndex - 1;
    } else {
      // Swipe left - go to next phase
      targetPhaseIndex = currentPhaseIndex === phases.length - 1 ? 0 : currentPhaseIndex + 1;
    }
    
    const targetPhase = phases[targetPhaseIndex];
    const windows = calculatePhaseWindows(cycleLength);
    const phaseWindow = windows[targetPhase];
    
    // Calculate approximate day in the target phase
    const phaseMidpoint = Math.round((phaseWindow.start + phaseWindow.end) / 2);
    
    return { phase: targetPhase, day: phaseMidpoint };
  };

  const triggerHapticFeedback = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  // Start shimmer animation and enhanced glow
  useEffect(() => {
    shimmerProgress.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      false
    );

    // Enhanced glow animation for current phase
    glowIntensity.value = withRepeat(
      withSequence(
        withTiming(1.3, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, []);

  // Pan gesture for phase preview
  const panGesture = Gesture.Pan()
    .onBegin(() => {
      isGestureActive.value = true;
    })
    .onUpdate((event) => {
      gestureX.value = event.translationX;
      
      // Determine swipe direction and calculate preview
      const swipeThreshold = 50;
      if (Math.abs(event.translationX) > swipeThreshold) {
        const direction = event.translationX > 0 ? 1 : -1;
        const preview = calculatePreviewPhase(direction);
        
        runOnJS(setPreviewPhase)(preview.phase);
        runOnJS(setPreviewDay)(preview.day);
        runOnJS(setIsPreviewMode)(true);
      } else {
        runOnJS(setIsPreviewMode)(false);
        runOnJS(setPreviewPhase)(phase);
        runOnJS(setPreviewDay)(day);
      }
    })
    .onEnd((event) => {
      isGestureActive.value = false;
      gestureX.value = withSpring(0, { damping: 15, stiffness: 150 });
      
      // Reset to current phase
      runOnJS(setIsPreviewMode)(false);
      runOnJS(setPreviewPhase)(phase);
      runOnJS(setPreviewDay)(day);
      
      // Trigger haptic feedback if significant swipe
      if (Math.abs(event.translationX) > 50) {
        runOnJS(triggerHapticFeedback)();
      }
    })
    .onFinalize(() => {
      isGestureActive.value = false;
      gestureX.value = withSpring(0);
      runOnJS(setIsPreviewMode)(false);
      runOnJS(setPreviewPhase)(phase);
      runOnJS(setPreviewDay)(day);
    });

  // Phase transition animation
  useEffect(() => {
    phaseTransition.value = withTiming(1, { 
      duration: 800, 
      easing: Easing.out(Easing.cubic) 
    });
  }, [phase]);
  
  // Phase labels mapping to the new names
  const phaseLabels = {
    menstrual: "Reboot",
    follicular: "Reset", 
    ovulatory: "Radiance",
    luteal: "Rescue"
  };

  // Elegant phase symbols - removed emojis for minimal design
  const phaseSymbols = {
    menstrual: "",
    follicular: "",
    ovulatory: "",
    luteal: ""
  };

  // Phase descriptions for skin-focused content
  const phaseDescriptions = {
    menstrual: "A time for gentle indulgence and barrier care",
    follicular: "Your skin's renaissance moment has arrived",
    ovulatory: "Celebrate your natural luminosity peak",
    luteal: "Thoughtful prevention and balanced care"
  };

  // Luxury gradient colors for each phase - updated to deep green #013220
  const phaseGradients = {
    menstrual: {
      primary: ["#013220", "#013220", "#013220"], // Deep green
      halo: ["#013220", "rgba(1, 50, 32, 0.6)", "rgba(1, 50, 32, 0.1)"],
      accent: "#013220"
    },
    follicular: {
      primary: ["#013220", "#013220", "#013220"], // Deep green
      halo: ["#013220", "rgba(1, 50, 32, 0.6)", "rgba(1, 50, 32, 0.1)"],
      accent: "#013220"
    },
    ovulatory: {
      primary: ["#013220", "#013220", "#013220"], // Deep green
      halo: ["#013220", "rgba(1, 50, 32, 0.6)", "rgba(1, 50, 32, 0.1)"],
      accent: "#013220"
    },
    luteal: {
      primary: ["#013220", "#013220", "#013220"], // Deep green
      halo: ["#013220", "rgba(1, 50, 32, 0.6)", "rgba(1, 50, 32, 0.1)"],
      accent: "#013220"
    }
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
  
  // Use preview values when in preview mode, otherwise use current values
  const displayPhase = isPreviewMode ? previewPhase : currentPhase;
  const displayDay = isPreviewMode ? previewDay : day;
  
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

  // Animated container style for gesture feedback
  const animatedContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      Math.abs(gestureX.value),
      [0, 100],
      [1, 1.02]
    );
    
    return {
      transform: [
        { scale },
        { translateX: gestureX.value * 0.1 } // Subtle horizontal movement
      ],
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View 
        className="items-center justify-center" 
        style={[{ width: svgSize, height: svgSize }, animatedContainerStyle]}
      >
        <Svg width={svgSize} height={svgSize}>
        <Defs>
          {/* Phase-specific luxury gradients */}
          {Object.entries(phaseGradients).map(([phase, colors]) => (
            <React.Fragment key={phase}>
              {/* Primary gradient for active phase */}
              <LinearGradient id={`${phase}Gradient`} x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor={colors.primary[0]} />
                <Stop offset="50%" stopColor={colors.primary[1]} />
                <Stop offset="100%" stopColor={colors.primary[2]} />
              </LinearGradient>
              
              {/* Halo gradient for silk ribbon effect */}
              <RadialGradient id={`${phase}Halo`} cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor={colors.halo[0]} stopOpacity="0.8" />
                <Stop offset="70%" stopColor={colors.halo[1]} stopOpacity="0.4" />
                <Stop offset="100%" stopColor={colors.halo[2]} stopOpacity="0" />
              </RadialGradient>
              
              {/* Subtle inactive gradient */}
              <LinearGradient id={`${phase}Inactive`} x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor={colors.halo[1]} stopOpacity="0.3" />
                <Stop offset="100%" stopColor={colors.halo[2]} stopOpacity="0.1" />
              </LinearGradient>
            </React.Fragment>
          ))}
          
          {/* Gold outline for day capsule */}
          <LinearGradient id="goldOutline" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#edc968" />
            <Stop offset="50%" stopColor="#d4af37" />
            <Stop offset="100%" stopColor="#b8941f" />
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
        
        {/* Render gradient halos (silk ribbon effect) */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === displayPhase;
          if (!isCurrentPhase) return null;
          
          const haloPath = createArcPath(arc.startAngle, arc.endAngle);
          
          // Enhanced glow animation props
          const animatedHaloProps = useAnimatedProps(() => {
            const glowScale = interpolate(
              glowIntensity.value,
              [1, 1.3],
              [1, 1.2]
            );
            
            const opacity = interpolate(
              glowIntensity.value,
              [1, 1.3],
              [0.6, 0.8]
            );
            
            return {
              strokeWidth: (strokeWidth + 20) * glowScale,
              opacity: isPreviewMode ? 0.4 : opacity,
            };
          });
          
          return (
            <AnimatedPath
              key={`halo-${arc.phase}`}
              d={haloPath}
              stroke={`url(#${arc.phase}Halo)`}
              strokeLinecap="round"
              fill="transparent"
              animatedProps={animatedHaloProps}
            />
          );
        })}

        {/* Render shadow arcs for depth */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === displayPhase;
          const arcPath = createArcPath(arc.startAngle, arc.endAngle);

          if (!isCurrentPhase) return null;

          return (
            <Path
              key={`shadow-${arc.phase}`}
              d={arcPath}
              stroke="rgba(1, 50, 32, 0.15)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="transparent"
              transform="translate(0, 3)"
            />
          );
        })}

        {/* Render each arc with luxury gradients */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === displayPhase;
          const isActualCurrentPhase = arc.phase === currentPhase;
          const arcPath = createArcPath(arc.startAngle, arc.endAngle);

          // Animated props for shimmer effect
          const animatedProps = useAnimatedProps(() => {
            const shimmerOpacity = interpolate(
              shimmerProgress.value,
              [0, 0.5, 1],
              [0.9, 1, 0.9]
            );

            let opacity = 0.4;
            if (isCurrentPhase) {
              opacity = isPreviewMode ? 0.7 : shimmerOpacity;
            } else if (isActualCurrentPhase && isPreviewMode) {
              opacity = 0.5; // Dim the actual current phase when previewing
            }

            return {
              strokeOpacity: opacity,
            };
          });

          return (
            <AnimatedPath
              key={arc.phase}
              d={arcPath}
              stroke={isCurrentPhase ? `url(#${arc.phase}Gradient)` : `url(#${arc.phase}Inactive)`}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="transparent"
              animatedProps={animatedProps}
            />
          );
        })}

        {/* Phase symbols positioned elegantly */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === displayPhase;
          const isActualCurrentPhase = arc.phase === currentPhase;
          const symbolRadius = radius + 50;
          const symbolAngleRad = (arc.labelAngle - 90) * Math.PI / 180;
          const symbolX = center + symbolRadius * Math.cos(symbolAngleRad);
          const symbolY = center + symbolRadius * Math.sin(symbolAngleRad);
          
          let opacity = 0.5;
          if (isCurrentPhase) {
            opacity = 1;
          } else if (isActualCurrentPhase && isPreviewMode) {
            opacity = 0.6;
          }
          
          return (
            <SvgText
              key={`symbol-${arc.phase}`}
              x={symbolX}
              y={symbolY + 8}
              fontSize="24"
              textAnchor="middle"
              opacity={opacity}
            >
              {phaseSymbols[arc.phase as CyclePhase]}
            </SvgText>
          );
        })}
        
        {/* Curved text labels */}
        {arcs.map((arc) => {
          const isCurrentPhase = arc.phase === displayPhase;
          const isActualCurrentPhase = arc.phase === currentPhase;
          
          let textColor = "#78716c";
          if (isCurrentPhase) {
            textColor = "#292524";
          } else if (isActualCurrentPhase && isPreviewMode) {
            textColor = "#9ca3af";
          }
          
          return (
            <SvgText
              key={`label-${arc.phase}`}
              fontSize="16"
              fontWeight="500"
              fill={textColor}
              textAnchor="middle"
            >
              <TextPath href={`#textPath-${arc.phase}`} startOffset="50%">
                {phaseLabels[arc.phase as CyclePhase]}
              </TextPath>
            </SvgText>
          );
        })}
        
        {/* Animated progress mark within current phase */}
        {(() => {
          const markPos = getProgressMarkPosition();
          
          const animatedMarkProps = useAnimatedProps(() => {
            const scale = interpolate(
              shimmerProgress.value,
              [0, 0.5, 1],
              [1, 1.2, 1]
            );
            
            return {
              r: 6 * scale,
            };
          });
          
          return (
            <AnimatedCircle
              cx={markPos.x}
              cy={markPos.y}
              fill="#ddb39c"
              stroke="#FFFFFF"
              strokeWidth="2"
              animatedProps={animatedMarkProps}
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
        <Text className="aura-heading mb-3 text-center">
          {phaseLabels[displayPhase]} Phase
          {isPreviewMode && (
            <Text className="text-sm text-gray-500 font-normal"> (Preview)</Text>
          )}
        </Text>
        
        {/* Chic Day Capsule */}
        <View 
          className="mb-4 px-6 py-3 rounded-full bg-white/95"
          style={{
            borderWidth: 1,
            borderColor: phaseGradients[displayPhase].accent,
            shadowColor: phaseGradients[displayPhase].accent,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: isPreviewMode ? 0.1 : 0.15,
            shadowRadius: 8,
            elevation: 4,
          }}
        >
          <Text 
            className="text-lg font-medium text-center"
            style={{ 
              color: phaseGradients[displayPhase].accent,
              opacity: isPreviewMode ? 0.8 : 1
            }}
          >
            Day {displayDay} of {cycleLength}
          </Text>
        </View>
        
        {showDescription && (
          <Text 
            className="aura-body text-center leading-6"
            style={{ 
              color: isPreviewMode ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.8)"
            }}
          >
            {phaseDescriptions[displayPhase]}
          </Text>
        )}
      </View>
      </Animated.View>
    </GestureDetector>
  );
}