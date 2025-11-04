import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useAppLogic } from '../hooks/useAppLogic';
import { getIngredientDisplayName } from '../utils/ingredientConflicts';
import { getFrequencyDescription } from '../utils/routineIntensity';

/**
 * DEMO COMPONENT - Shows how to use the comprehensive app logic system
 *
 * This component demonstrates all the features of the app logic:
 * 1. Current cycle phase
 * 2. Routine intensity recommendations
 * 3. Ingredient conflicts detection
 * 4. Symptom insights
 * 5. Daily active recommendations
 */
export function AppLogicDemo() {
  const logic = useAppLogic();

  if (!logic) {
    return (
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-gray-600 text-center">
          No cycle data available yet. Complete onboarding to see personalized insights.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#faf8f6] p-4">
      {/* Current Phase */}
      <View className="bg-white rounded-2xl p-4 mb-4">
        <Text className="text-xl font-bold text-[#013220] mb-2">
          Current Phase: {logic.phaseName}
        </Text>
        <Text className="text-gray-600">
          Day {logic.cycleDay} of your cycle • {logic.daysUntilNextPhase} days until next phase
        </Text>
      </View>

      {/* Routine Intensity */}
      <View className="bg-white rounded-2xl p-4 mb-4">
        <Text className="text-lg font-bold text-[#013220] mb-3">
          Active Ingredient Frequency
        </Text>
        <View className="space-y-2">
          <View className="flex-row justify-between py-2 border-b border-gray-100">
            <Text className="text-gray-700">Retinoids</Text>
            <Text className="text-[#013220] font-medium">
              {getFrequencyDescription(logic.routineIntensity.retinoidFrequency)}
            </Text>
          </View>
          <View className="flex-row justify-between py-2 border-b border-gray-100">
            <Text className="text-gray-700">AHAs</Text>
            <Text className="text-[#013220] font-medium">
              {getFrequencyDescription(logic.routineIntensity.ahaFrequency)}
            </Text>
          </View>
          <View className="flex-row justify-between py-2">
            <Text className="text-gray-700">BHAs</Text>
            <Text className="text-[#013220] font-medium">
              {getFrequencyDescription(logic.routineIntensity.bhaFrequency)}
            </Text>
          </View>
        </View>
        <Text className="text-gray-600 text-sm mt-3 italic">
          {logic.routineIntensity.reasoning}
        </Text>
      </View>

      {/* Today's Recommendations */}
      <View className="bg-white rounded-2xl p-4 mb-4">
        <Text className="text-lg font-bold text-[#013220] mb-3">
          Use Today?
        </Text>
        <View className="space-y-2">
          <View className="flex-row items-center justify-between">
            <Text className="text-gray-700">Retinoid</Text>
            <View className={`px-3 py-1 rounded-full ${logic.shouldUseRetinoidToday ? 'bg-green-100' : 'bg-gray-100'}`}>
              <Text className={logic.shouldUseRetinoidToday ? 'text-green-700' : 'text-gray-600'}>
                {logic.shouldUseRetinoidToday ? 'Yes' : 'Not today'}
              </Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-gray-700">AHA</Text>
            <View className={`px-3 py-1 rounded-full ${logic.shouldUseAHAToday ? 'bg-green-100' : 'bg-gray-100'}`}>
              <Text className={logic.shouldUseAHAToday ? 'text-green-700' : 'text-gray-600'}>
                {logic.shouldUseAHAToday ? 'Yes' : 'Not today'}
              </Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-gray-700">BHA</Text>
            <View className={`px-3 py-1 rounded-full ${logic.shouldUseBHAToday ? 'bg-green-100' : 'bg-gray-100'}`}>
              <Text className={logic.shouldUseBHAToday ? 'text-green-700' : 'text-gray-600'}>
                {logic.shouldUseBHAToday ? 'Yes' : 'Not today'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Ingredient Conflicts */}
      {logic.hasConflicts && (
        <View className="bg-red-50 rounded-2xl p-4 mb-4">
          <Text className="text-lg font-bold text-red-900 mb-3">
            ⚠️ Ingredient Conflicts Detected
          </Text>
          {logic.ingredientConflicts.map((conflict, index) => (
            <View key={index} className="mb-3">
              <Text className="text-red-700 font-medium mb-1">
                {getIngredientDisplayName(conflict.ingredient1)} + {getIngredientDisplayName(conflict.ingredient2)}
              </Text>
              <Text className="text-red-600 text-sm mb-1">{conflict.reason}</Text>
              <Text className="text-red-800 text-sm font-medium">
                💡 {conflict.recommendation}
              </Text>
            </View>
          ))}

          {logic.routineSeparation && (
            <View className="mt-4 pt-4 border-t border-red-200">
              <Text className="text-red-900 font-medium mb-2">Auto-Separated Routine:</Text>
              <View className="flex-row space-x-4">
                <View className="flex-1 bg-white rounded-lg p-3">
                  <Text className="text-[#013220] font-bold mb-2">☀️ AM</Text>
                  {logic.routineSeparation.am.map((active, i) => (
                    <Text key={i} className="text-gray-700 text-sm">• {getIngredientDisplayName(active)}</Text>
                  ))}
                </View>
                <View className="flex-1 bg-white rounded-lg p-3">
                  <Text className="text-[#013220] font-bold mb-2">🌙 PM</Text>
                  {logic.routineSeparation.pm.map((active, i) => (
                    <Text key={i} className="text-gray-700 text-sm">• {getIngredientDisplayName(active)}</Text>
                  ))}
                </View>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Symptom Insights */}
      {logic.symptomInsights.length > 0 && (
        <View className="bg-white rounded-2xl p-4 mb-4">
          <Text className="text-lg font-bold text-[#013220] mb-3">
            🔍 Symptom Insights
          </Text>
          {logic.symptomInsights.slice(0, 3).map((insight, index) => (
            <View key={index} className="mb-4 pb-4 border-b border-gray-100 last:border-b-0">
              <Text className="text-gray-900 font-medium mb-2">{insight.insight}</Text>
              <Text className="text-[#013220] text-sm">💡 {insight.recommendation}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Warnings */}
      {logic.shouldShowWarning && (
        <View className="bg-orange-50 rounded-2xl p-4 mb-4">
          <Text className="text-lg font-bold text-orange-900 mb-2">
            ⚠️ Attention Needed
          </Text>
          <Text className="text-orange-800">{logic.warningMessage}</Text>
        </View>
      )}
    </ScrollView>
  );
}
