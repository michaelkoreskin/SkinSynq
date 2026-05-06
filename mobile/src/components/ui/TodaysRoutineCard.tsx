import React, { useState, useEffect, useRef } from "react";
import { View, Text, Pressable, Dimensions, Animated, PanResponder } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useShelfStore } from "../../state/shelfStore";
import { ProductStep, CyclePhase } from "../../types";
import { LuxuryButton } from "./LuxuryButton";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SCREEN_WIDTH = Dimensions.get("window").width;

interface TodaysRoutineCardProps {
  className?: string;
  phase?: CyclePhase;
}

// Tiny bottle/jar SVG icons
const BottleIcon = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M5 2h6v1.5c0 .5.5 1 1 1.5v8c0 1-1 2-2 2H6c-1 0-2-1-2-2V5c.5-.5 1-1 1-1.5V2z"
      fill="#78716c"
      stroke="#57534e"
      strokeWidth="0.5"
    />
    <Path
      d="M6 1h4v1H6V1z"
      fill="#57534e"
    />
  </Svg>
);

const JarIcon = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M3 5h10v7c0 1-1 2-2 2H5c-1 0-2-1-2-2V5z"
      fill="#78716c"
      stroke="#57534e"
      strokeWidth="0.5"
    />
    <Path
      d="M2 4h12v1H2V4z"
      fill="#57534e"
    />
    <Path
      d="M4 3h8v1H4V3z"
      fill="#a8a29e"
    />
  </Svg>
);

const TubeIcon = ({ size = 16 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Path
      d="M4 3h8v9c0 1-1 2-2 2H6c-1 0-2-1-2-2V3z"
      fill="#78716c"
      stroke="#57534e"
      strokeWidth="0.5"
    />
    <Path
      d="M5 1h6v2H5V1z"
      fill="#57534e"
    />
  </Svg>
);

// Get phase description for banner
const getPhaseDescription = (phase: CyclePhase): string => {
  const descriptions = {
    menstrual: "Gentle, soothing care—your skin needs extra tenderness right now.",
    follicular: "Perfect time for active ingredients—your skin is ready for transformation.",
    ovulatory: "Maintain your natural glow with protection and simple care.",
    luteal: "Oil control and prevention—support your skin through hormonal changes."
  };
  return descriptions[phase];
};

// Helper to calculate consistency streak
const calculateConsistencyStreak = (completionHistory: Record<string, boolean>): number => {
  const dates = Object.keys(completionHistory).sort().reverse();
  let streak = 0;

  for (const date of dates) {
    if (completionHistory[date]) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export function TodaysRoutineCard({ className = "", phase = "follicular" }: TodaysRoutineCardProps) {
  const getProductsByStep = useShelfStore((state) => state.getProductsByStep);

  // State for tracking completion of each step
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [activeRoutine, setActiveRoutine] = useState<'morning' | 'night'>('morning');
  const [consistencyStreak, setConsistencyStreak] = useState<number>(0);

  // Swipe animation
  const pan = useRef(new Animated.Value(0)).current;

  // Load completion history and calculate streak
  useEffect(() => {
    const loadData = async () => {
      try {
        const history = await AsyncStorage.getItem('routine-completion-history');
        if (history) {
          const parsed = JSON.parse(history);
          setConsistencyStreak(calculateConsistencyStreak(parsed));
        }
      } catch (error) {
        console.error("Failed to load completion history:", error);
      }
    };
    loadData();
  }, []);

  // Auto-switch based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    // Morning: 5am - 5pm, Night: 5pm - 5am
    if (hour >= 5 && hour < 17) {
      setActiveRoutine('morning');
    } else {
      setActiveRoutine('night');
    }
  }, []);

  // Pan responder for swipe
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 10;
      },
      onPanResponderMove: (_, gestureState) => {
        pan.setValue(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx > 50) {
          // Swipe right - go to morning
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          setActiveRoutine('morning');
        } else if (gestureState.dx < -50) {
          // Swipe left - go to night
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          setActiveRoutine('night');
        } else {
          // Snap back
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const toggleStepCompletion = (routine: 'morning' | 'night', step: ProductStep) => {
    const stepKey = `${routine}-${step}`;
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stepKey)) {
        newSet.delete(stepKey);
      } else {
        newSet.add(stepKey);
      }
      return newSet;
    });
  };

  const isStepCompleted = (routine: 'morning' | 'night', step: ProductStep) => {
    return completedSteps.has(`${routine}-${step}`);
  };

  const getStepIcon = (step: ProductStep) => {
    switch (step) {
      case "cleanser":
        return <TubeIcon />;
      case "treatment":
        return <BottleIcon />;
      case "moisturizer":
        return <JarIcon />;
      case "spf":
        return <TubeIcon />;
      default:
        return <BottleIcon />;
    }
  };

  const getStepName = (step: ProductStep) => {
    switch (step) {
      case "cleanser":
        return "Cleanser";
      case "treatment":
        return "Treat";
      case "moisturizer":
        return "Moisturizer";
      case "spf":
        return "SPF";
      default:
        return step;
    }
  };

  const getProductText = (step: ProductStep) => {
    const products = getProductsByStep(step);
    if (products.length > 0) {
      const product = products[0]; // Use first product for this step
      return `${product.brand} ${product.name}`;
    }
    
    // Placeholder text based on step
    switch (step) {
      case "cleanser":
        return "Gentle daily cleanser";
      case "treatment":
        return "Phase-appropriate serum";
      case "moisturizer":
        return "Hydrating moisturizer";
      case "spf":
        return "Broad spectrum SPF 30+";
      default:
        return "Product placeholder";
    }
  };

  const morningSteps: ProductStep[] = ["cleanser", "treatment", "spf"];
  const nightSteps: ProductStep[] = ["cleanser", "treatment", "moisturizer"];

  const renderRoutineSteps = (steps: ProductStep[], routine: 'morning' | 'night') => (
    <View className="space-y-3">
      {steps.map((step) => (
        <Pressable
          key={step}
          className="flex-row items-center py-1"
          onPress={() => toggleStepCompletion(routine, step)}
        >
          {/* Completion Bubble */}
          <View
            className="w-6 h-6 rounded-full border-2 mr-3 items-center justify-center"
            style={{
              borderColor: isStepCompleted(routine, step) ? '#013220' : '#d1d5db',
              backgroundColor: isStepCompleted(routine, step) ? '#013220' : 'transparent'
            }}
          >
            {isStepCompleted(routine, step) && (
              <Ionicons name="checkmark" size={16} color="white" />
            )}
          </View>

          <View className="mr-3">
            {getStepIcon(step)}
          </View>
          <View className="flex-1">
            <Text className="text-sm font-medium text-black">
              {getStepName(step)}
            </Text>
            <Text className="text-xs text-black leading-4">
              {getProductText(step)}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );

  const handleMarkComplete = async () => {
    // Mark current routine as complete
    const steps = activeRoutine === 'morning' ? morningSteps : nightSteps;
    const newSteps = new Set(completedSteps);
    steps.forEach(step => newSteps.add(`${activeRoutine}-${step}`));
    setCompletedSteps(newSteps);

    // Update completion history for streak tracking
    try {
      const today = new Date().toISOString().split('T')[0];
      const history = await AsyncStorage.getItem('routine-completion-history');
      const parsed = history ? JSON.parse(history) : {};
      parsed[today] = true;
      await AsyncStorage.setItem('routine-completion-history', JSON.stringify(parsed));
      setConsistencyStreak(calculateConsistencyStreak(parsed));
    } catch (error) {
      console.error("Failed to save completion:", error);
    }
  };

  return (
    <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-3">
          <BottleIcon />
        </View>
        <Text className="aura-title-small flex-1">
          Today's Routine
        </Text>
      </View>

      {/* Phase Banner */}
      <View className="rounded-xl p-4 mb-4" style={{ backgroundColor: 'rgba(124, 58, 237, 0.08)' }}>
        <Text className="text-xs font-medium text-purple-900 mb-1">
          Why these products today?
        </Text>
        <Text className="text-xs text-black leading-5">
          {getPhaseDescription(phase)}
        </Text>
      </View>

      {/* AM/PM Toggle */}
      <View className="flex-row mb-4 rounded-full p-1" style={{ backgroundColor: 'rgba(1, 50, 32, 0.08)' }}>
        <Pressable
          className="flex-1 py-2 rounded-full items-center"
          style={{
            backgroundColor: activeRoutine === 'morning' ? '#013220' : 'transparent'
          }}
          onPress={() => setActiveRoutine('morning')}
        >
          <Text
            className="text-sm font-medium"
            style={{ color: activeRoutine === 'morning' ? '#FFFFF7' : '#013220' }}
          >
            AM
          </Text>
        </Pressable>
        <Pressable
          className="flex-1 py-2 rounded-full items-center"
          style={{
            backgroundColor: activeRoutine === 'night' ? '#013220' : 'transparent'
          }}
          onPress={() => setActiveRoutine('night')}
        >
          <Text
            className="text-sm font-medium"
            style={{ color: activeRoutine === 'night' ? '#FFFFF7' : '#013220' }}
          >
            PM
          </Text>
        </Pressable>
      </View>

      {/* Swipeable Routine Content */}
      <Animated.View
        {...panResponder.panHandlers}
        style={{
          transform: [{ translateX: pan }],
          backgroundColor: '#FFFFF7',
          borderRadius: 12,
          padding: 20,
          marginBottom: 16
        }}
      >
        {activeRoutine === 'morning' ? (
          renderRoutineSteps(morningSteps, 'morning')
        ) : (
          renderRoutineSteps(nightSteps, 'night')
        )}
      </Animated.View>

      {/* Consistency Tracker */}
      {consistencyStreak > 0 && (
        <View className="rounded-xl p-4 mb-4 flex-row items-center" style={{ backgroundColor: 'rgba(156, 163, 175, 0.1)' }}>
          <Ionicons name="flame" size={20} color="#f59e0b" />
          <Text className="text-sm text-black ml-2">
            You've tracked consistently — <Text className="font-semibold">{consistencyStreak}</Text> {consistencyStreak === 1 ? 'day' : 'days'} in a row
          </Text>
        </View>
      )}

      {/* Mark Complete Button */}
      <LuxuryButton
        title={`Mark ${activeRoutine === 'morning' ? 'AM' : 'PM'} Complete`}
        onPress={handleMarkComplete}
        variant="primary"
      />
    </View>
  );
}