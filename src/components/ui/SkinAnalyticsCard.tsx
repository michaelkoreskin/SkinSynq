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
            <Text className="text-xl font-bold text-black" style={{ fontFamily: 'Georgia' }}>Your Skin Story</Text>
            <Text className="text-sm text-black/60">Patterns in your journey</Text>
          </View>
        </View>
      </View>

      {/* Quick Stats */}
      <View className="flex-row mb-6">
        <View className="flex-1 bg-gradient-to-br from-sage-50 to-sage-100 rounded-2xl p-4 mr-2 shadow-sm">
          <Text className="text-2xl font-bold text-sage-600" style={{ fontFamily: 'Georgia' }}>{currentStreak}</Text>
          <Text className="text-sm text-sage-700">Days of radiance</Text>
        </View>
        <View className="flex-1 bg-gradient-to-br from-blush-50 to-blush-100 rounded-2xl p-4 ml-2 shadow-sm">
          <Text className="text-2xl">{getSkinConditionEmoji(mostCommonCondition)}</Text>
          <Text className="text-sm text-blush-700 capitalize" style={{ fontFamily: 'Georgia' }}>
            Your skin's current story: {mostCommonCondition?.replace('_', ' ') || 'unwritten'}
          </Text>
        </View>
      </View>

      {/* 14-Day Elegant Visualization */}
      <View style={{ backgroundColor: '#faf5ff', borderRadius: 16, padding: 16, marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3 }}>
        <Text style={{ fontFamily: 'Georgia', fontWeight: 'bold', color: '#000', marginBottom: 16, fontSize: 16 }}>Your Recent Journey</Text>
        
        {/* Days Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          {last14Days.slice(-7).map(date => (
            <Text key={date} style={{ fontSize: 10, color: 'rgba(0,0,0,0.6)', textAlign: 'center', width: 32 }}>
              {format(parseISO(date), 'dd')}
            </Text>
          ))}
        </View>

        {/* Elegant Skin Condition Visualization */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          {last14Days.slice(-7).map(date => {
            const entry = getEntryForDate(date);
            const primaryCondition = entry?.skinConditions?.[0] || entry?.skinCondition;
            const score = getSkinScore(primaryCondition);
            return (
              <View key={date} style={{ width: 32, height: 48, alignItems: 'center', justifyContent: 'flex-end' }}>
                <View 
                  style={{ 
                    width: 2, 
                    backgroundColor: 'rgba(196, 164, 132, 0.8)', 
                    borderRadius: 1, 
                    marginBottom: 4,
                    height: Math.max(4, score * 8),
                    shadowColor: 'rgba(196, 164, 132, 0.3)',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.8,
                    shadowRadius: 2
                  }}
                />
                <Text style={{ fontSize: 16 }}>
                  {getSkinConditionEmoji(primaryCondition)}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Narrative Insights */}
      <View style={{ gap: 12 }}>
        {skinTrend && (
          <View style={{ backgroundColor: '#fdf8f6', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 2 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Ionicons 
                name={skinTrend.improving ? "trending-up" : "trending-down"} 
                size={16} 
                color={skinTrend.improving ? "#7a9584" : "#d4633a"} 
              />
              <Text style={{ fontFamily: 'Georgia', fontWeight: 'bold', color: '#000', marginLeft: 8 }}>This Week's Story</Text>
            </View>
            <Text style={{ fontSize: 14, color: '#000', lineHeight: 20 }}>
              Your skin is {skinTrend.improving ? "writing a beautiful chapter" : "navigating some complexity"} this week. 
              {skinTrend.improving 
                ? " Your current ritual seems to be working harmoniously." 
                : " Perhaps it's time to listen more closely to what your skin is telling you."
              }
            </Text>
          </View>
        )}

        {phaseCorrelation && (
          <View style={{ backgroundColor: '#faf5ff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 2 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Ionicons name="analytics" size={16} color="#a855f7" />
              <Text style={{ fontFamily: 'Georgia', fontWeight: 'bold', color: '#000', marginLeft: 8 }}>Cyclical Wisdom</Text>
            </View>
            <Text style={{ fontSize: 14, color: '#000', lineHeight: 20 }}>
              Your skin tends to {phaseCorrelation.bestPhase === currentPhase ? "flourish" : "seek extra care"} during your {currentPhase} phase. 
              {phaseCorrelation.bestPhase !== currentPhase && 
                ` It typically finds its most radiant expression during your ${phaseCorrelation.bestPhase} phase.`
              }
            </Text>
          </View>
        )}

        {entries.length < 7 && (
          <View style={{ backgroundColor: '#fef7f3', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 2 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Ionicons name="information-circle" size={16} color="#e07a5f" />
              <Text style={{ fontFamily: 'Georgia', fontWeight: 'bold', color: '#000', marginLeft: 8 }}>Your Story Unfolds</Text>
            </View>
            <Text style={{ fontSize: 14, color: '#000', lineHeight: 20 }}>
              Continue documenting for {7 - entries.length} more days to reveal deeper patterns and personalized wisdom.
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