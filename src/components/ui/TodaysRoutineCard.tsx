import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useShelfStore } from "../../state/shelfStore";
import { ProductStep } from "../../types";
import { LuxuryButton } from "./LuxuryButton";
import { Ionicons } from "@expo/vector-icons";

interface TodaysRoutineCardProps {
  className?: string;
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

export function TodaysRoutineCard({ className = "" }: TodaysRoutineCardProps) {
  const getProductsByStep = useShelfStore((state) => state.getProductsByStep);

  // State for tracking completion of each step
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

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

  const renderRoutineColumn = (title: string, steps: ProductStep[], routine: 'morning' | 'night') => (
    <View className="flex-1">
      <Text className="text-base font-medium text-black mb-4 text-center">
        {title}
      </Text>
      <View className="space-y-4">
        {steps.map((step) => (
          <Pressable
            key={step}
            className="flex-row items-center"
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
    </View>
  );

  const handleMarkComplete = () => {
    // Mark all steps as complete
    const allSteps = new Set<string>();
    morningSteps.forEach(step => allSteps.add(`morning-${step}`));
    nightSteps.forEach(step => allSteps.add(`night-${step}`));
    setCompletedSteps(allSteps);
    console.log("All routines marked as complete");
  };

  return (
    <View className={`rounded-2xl p-8 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      <View className="flex-row items-center mb-6">
        <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-4">
          <BottleIcon />
        </View>
        <Text className="aura-title-small flex-1">
          Today's Skincare Routine
        </Text>
      </View>

      <View className="rounded-xl p-5 mb-5" style={{ backgroundColor: '#FFFFF7' }}>
        <View className="flex-row space-x-6">
          {renderRoutineColumn("Morning", morningSteps, 'morning')}

          {/* Divider */}
          <View className="w-px bg-blush-200" style={{ height: 120 }} />

          {renderRoutineColumn("Night", nightSteps, 'night')}
        </View>
      </View>

      <View className="rounded-xl p-5" style={{ backgroundColor: '#FFFFF7' }}>
        <LuxuryButton
          title="Mark as Complete"
          onPress={handleMarkComplete}
          variant="primary"
        />
      </View>
    </View>
  );
}