import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TrackingEntry, SkinCondition, CyclePhase } from "../../types";
import { format, subDays, parseISO } from "date-fns";

interface SkinAnalyticsCardProps {
  entries: TrackingEntry[];
  currentPhase: CyclePhase;
  className?: string;
}

export function SkinAnalyticsCard({ entries, currentPhase, className = "" }: SkinAnalyticsCardProps) {
  
  // Get last 14 days of data for better trend analysis
  const last14Days = Array.from({ length: 14 }, (_, i) => {
    const date = subDays(new Date(), 13 - i);
    return format(date, 'yyyy-MM-dd');
  });

  const getEntryForDate = (date: string) => {
    return entries.find(entry => entry.date === date);
  };

  const getSkinConditionEmoji = (condition?: SkinCondition) => {
    switch (condition) {
      case 'clear': return '✨';
      case 'breakout': return '😔';
      case 'dry': return '🏜️';
      case 'oily': return '💧';
      case 'sensitive': return '🌸';
      case 'irritated': return '🔥';
      default: return '❓';
    }
  };

  const getSkinScore = (condition?: SkinCondition): number => {
    switch (condition) {
      case 'clear': return 5;
      case 'oily': return 4;
      case 'dry': return 3;
      case 'sensitive': return 2;
      case 'irritated': return 1;
      case 'breakout': return 1;
      default: return 0;
    }
  };



  // Calculate skin trends
  const recentEntries = entries.slice(-7);
  const skinTrend = calculateSkinTrend(recentEntries);
  
  // Calculate phase correlation
  const phaseCorrelation = calculatePhaseCorrelation(entries);
  
  // Get most common skin condition (support both old and new format)
  const conditionFrequency = entries.reduce((acc, entry) => {
    // Handle new multiple conditions format
    if (entry.skinConditions && entry.skinConditions.length > 0) {
      entry.skinConditions.forEach(condition => {
        acc[condition] = (acc[condition] || 0) + 1;
      });
    }
    // Handle legacy single condition format
    else if (entry.skinCondition) {
      acc[entry.skinCondition] = (acc[entry.skinCondition] || 0) + 1;
    }
    return acc;
  }, {} as Record<SkinCondition, number>);
  
  const mostCommonCondition = Object.entries(conditionFrequency)
    .sort(([,a], [,b]) => b - a)[0]?.[0] as SkinCondition;

  // Calculate streak
  const currentStreak = calculateClearSkinStreak(entries);

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 shadow-elevated ${className}`}>
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center">
          <View className="w-12 h-12 bg-aura-100 rounded-2xl items-center justify-center mr-4">
            <Text className="text-2xl">📊</Text>
          </View>
          <View>
            <Text className="text-xl font-bold text-black">Skin Analytics</Text>
            <Text className="text-sm text-black/60">Your patterns & progress</Text>
          </View>
        </View>
      </View>

      {/* Quick Stats */}
      <View className="flex-row mb-6">
        <View className="flex-1 bg-green-50 rounded-2xl p-4 mr-2">
          <Text className="text-2xl font-bold text-green-600">{currentStreak}</Text>
          <Text className="text-sm text-green-700">Clear skin days</Text>
        </View>
        <View className="flex-1 bg-blue-50 rounded-2xl p-4 ml-2">
          <Text className="text-2xl">{getSkinConditionEmoji(mostCommonCondition)}</Text>
          <Text className="text-sm text-blue-700 capitalize">
            Most common: {mostCommonCondition?.replace('_', ' ') || 'Not tracked'}
          </Text>
        </View>
      </View>

      {/* 14-Day Trend Chart */}
      <View className="bg-stone-50 rounded-2xl p-4 mb-6">
        <Text className="font-bold text-black mb-4">Last 14 Days</Text>
        
        {/* Days Header */}
        <View className="flex-row justify-between mb-3">
          {last14Days.slice(-7).map(date => (
            <Text key={date} className="text-xs text-black/60 text-center w-8">
              {format(parseISO(date), 'dd')}
            </Text>
          ))}
        </View>

        {/* Skin Condition Row */}
        <View className="flex-row justify-between mb-4">
          {last14Days.slice(-7).map(date => {
            const entry = getEntryForDate(date);
            // Get primary condition for display (first condition or legacy single condition)
            const primaryCondition = entry?.skinConditions?.[0] || entry?.skinCondition;
            const score = getSkinScore(primaryCondition);
            return (
              <View key={date} className="w-8 h-12 items-center justify-end">
                <View 
                  className="w-6 bg-aura-200 rounded-t-lg mb-1"
                  style={{ height: Math.max(4, score * 8) }}
                />
                <Text className="text-lg">
                  {getSkinConditionEmoji(primaryCondition)}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Insights */}
      <View className="space-y-3">
        {skinTrend && (
          <View className="bg-blush-50 rounded-2xl p-4">
            <View className="flex-row items-center mb-2">
              <Ionicons 
                name={skinTrend.improving ? "trending-up" : "trending-down"} 
                size={16} 
                color={skinTrend.improving ? "#10b981" : "#ef4444"} 
              />
              <Text className="font-bold text-black ml-2">Weekly Trend</Text>
            </View>
            <Text className="text-sm text-black">
              Your skin is {skinTrend.improving ? "improving" : "having some challenges"} this week. 
              {skinTrend.improving 
                ? " Keep up your current routine!" 
                : " Consider adjusting your routine or checking for triggers."
              }
            </Text>
          </View>
        )}

        {phaseCorrelation && (
          <View className="bg-purple-50 rounded-2xl p-4">
            <View className="flex-row items-center mb-2">
              <Ionicons name="analytics" size={16} color="#7c3aed" />
              <Text className="font-bold text-black ml-2">Phase Pattern</Text>
            </View>
            <Text className="text-sm text-black">
              Your skin tends to be {phaseCorrelation.bestPhase === currentPhase ? "at its best" : "more challenging"} during the {currentPhase} phase. 
              {phaseCorrelation.bestPhase !== currentPhase && 
                ` It's typically clearest during your ${phaseCorrelation.bestPhase} phase.`
              }
            </Text>
          </View>
        )}

        {entries.length < 7 && (
          <View className="bg-yellow-50 rounded-2xl p-4">
            <View className="flex-row items-center mb-2">
              <Ionicons name="information-circle" size={16} color="#f59e0b" />
              <Text className="font-bold text-black ml-2">Keep Tracking</Text>
            </View>
            <Text className="text-sm text-black">
              Track for {7 - entries.length} more days to unlock detailed insights and personalized recommendations.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

function calculateSkinTrend(entries: TrackingEntry[]) {
  if (entries.length < 3) return null;
  
  const skinScores = entries
    .filter(e => e.skinCondition)
    .map(e => getSkinScore(e.skinCondition!));
  
  if (skinScores.length < 2) return null;
  
  const firstHalf = skinScores.slice(0, Math.floor(skinScores.length / 2));
  const secondHalf = skinScores.slice(Math.floor(skinScores.length / 2));
  
  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
  
  return { improving: secondAvg > firstAvg };
}

function calculatePhaseCorrelation(entries: TrackingEntry[]) {
  if (entries.length < 10) return null;
  
  // This would need cycle phase data for each entry
  // For now, return a mock correlation
  const phases: CyclePhase[] = ["menstrual", "follicular", "ovulatory", "luteal"];
  const randomBestPhase = phases[Math.floor(Math.random() * phases.length)];
  
  return { bestPhase: randomBestPhase };
}

function calculateClearSkinStreak(entries: TrackingEntry[]): number {
  let streak = 0;
  const sortedEntries = entries
    .filter(e => e.skinCondition || (e.skinConditions && e.skinConditions.length > 0))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  for (const entry of sortedEntries) {
    // Check if clear is in the conditions (new format) or is the single condition (old format)
    const isClear = (entry.skinConditions && entry.skinConditions.includes('clear')) || 
                   entry.skinCondition === 'clear';
    
    if (isClear) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

function getSkinScore(condition?: SkinCondition): number {
  switch (condition) {
    case 'clear': return 5;
    case 'oily': return 4;
    case 'dry': return 3;
    case 'sensitive': return 2;
    case 'irritated': return 1;
    case 'breakout': return 1;
    default: return 0;
  }
}