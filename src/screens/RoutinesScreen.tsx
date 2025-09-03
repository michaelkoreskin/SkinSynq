import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useUserStore } from "../state/userStore";
import { useRoutineStore } from "../state/routineStore";
import { PhaseIndicator } from "../components/ui/PhaseIndicator";
import { calculateCycleInfo, PHASE_NAMES } from "../utils/cycleCalculations";

export default function RoutinesScreen() {
  const insets = useSafeAreaInsets();
  const profile = useUserStore((state) => state.profile);
  const { getRoutineForPhase, toggleStepCompletion, getCompletionRate } = useRoutineStore();

  const cycleInfo = profile?.lastPeriodDate && profile?.averageCycleLength
    ? calculateCycleInfo(profile.lastPeriodDate, profile.averageCycleLength)
    : null;

  const morningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "morning") : null;
  const eveningRoutine = cycleInfo ? getRoutineForPhase(cycleInfo.phase, "evening") : null;

  const morningCompletion = morningRoutine ? getCompletionRate(morningRoutine.id) : 0;
  const eveningCompletion = eveningRoutine ? getCompletionRate(eveningRoutine.id) : 0;

  const handleStepToggle = (routineId: string, stepId: string) => {
    toggleStepCompletion(routineId, stepId);
  };

  const renderRoutine = (routine: any, type: "morning" | "evening", completion: number) => {
    if (!routine) return null;

    const icon = type === "morning" ? "sunny" : "moon";
    const timeLabel = type === "morning" ? "Morning" : "Evening";

    return (
      <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-blush-100 rounded-full items-center justify-center mr-3">
              <Ionicons name={icon} size={20} color="#f472b6" />
            </View>
            <View>
              <Text className="text-lg font-semibold text-pearl-800">
                {timeLabel} Routine
              </Text>
              <Text className="text-sm text-pearl-600">
                {completion}% complete
              </Text>
            </View>
          </View>
          <View className={`w-8 h-8 rounded-full border-2 ${
            completion === 100 
              ? "bg-blush-400 border-blush-400" 
              : "border-pearl-300"
          } items-center justify-center`}>
            {completion === 100 && (
              <Ionicons name="checkmark" size={16} color="white" />
            )}
          </View>
        </View>

        {/* Rationale */}
        <View className="bg-pearl-50 rounded-2xl p-4 mb-4">
          <Text className="text-pearl-700 text-sm leading-5">
            {routine.rationale}
          </Text>
        </View>

        {/* Steps */}
        <View className="space-y-3">
          {routine.steps.map((step: any, index: number) => (
            <Pressable
              key={step.id}
              onPress={() => handleStepToggle(routine.id, step.id)}
              className="flex-row items-center p-3 rounded-2xl bg-pearl-50"
            >
              <View className={`w-6 h-6 rounded-full border-2 mr-4 items-center justify-center ${
                step.completed 
                  ? "bg-blush-400 border-blush-400" 
                  : "border-pearl-400"
              }`}>
                {step.completed && (
                  <Ionicons name="checkmark" size={12} color="white" />
                )}
              </View>
              
              <View className="flex-1">
                <Text className={`font-medium ${
                  step.completed ? "text-pearl-600 line-through" : "text-pearl-800"
                }`}>
                  {index + 1}. {step.product.name}
                </Text>
                <Text className="text-sm text-pearl-600">
                  {step.product.brand} • {step.product.description}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-pearl-50">
      <ScrollView className="flex-1 px-6" style={{ paddingTop: insets.top }}>
        <View className="py-6">
          <Text className="text-3xl font-bold text-pearl-800 mb-2">
            Routines
          </Text>
          <Text className="text-base text-pearl-600">
            Phase-specific skincare routines
          </Text>
        </View>

        {/* Current Phase Info */}
        {cycleInfo && (
          <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
            <View className="items-center">
              <PhaseIndicator phase={cycleInfo.phase} size="md" />
              <Text className="text-center text-pearl-600 mt-3 leading-5">
                Your routines are optimized for the {PHASE_NAMES[cycleInfo.phase]} phase
              </Text>
            </View>
          </View>
        )}
        
        {/* Morning Routine */}
        {renderRoutine(morningRoutine, "morning", morningCompletion)}

        {/* Evening Routine */}
        {renderRoutine(eveningRoutine, "evening", eveningCompletion)}

        {/* Reset Progress Button */}
        <Pressable className="bg-pearl-200 rounded-3xl p-4 mb-6 items-center">
          <Text className="text-pearl-700 font-medium">
            Reset Daily Progress
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}