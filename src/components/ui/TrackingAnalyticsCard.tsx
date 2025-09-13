import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TrackingEntry, SkinCondition } from "../../types";
import { format, subDays, parseISO } from "date-fns";

interface TrackingAnalyticsCardProps {
  entries: TrackingEntry[];
  className?: string;
}

export function TrackingAnalyticsCard({ entries, className = "" }: TrackingAnalyticsCardProps) {


  // Get last 7 days of data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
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

  const getMoodEmoji = (mood?: number) => {
    switch (mood) {
      case 1: return '😢';
      case 2: return '😕';
      case 3: return '😐';
      case 4: return '😊';
      case 5: return '😍';
      default: return '❓';
    }
  };

  // Calculate trends
  const recentEntries = entries.slice(-7);
  const skinTrend = calculateSkinTrend(recentEntries);
  const moodTrend = calculateMoodTrend(recentEntries);

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 ${className}`}>
      <View className="flex-row items-center mb-6">
        <Ionicons name="trending-up-outline" size={24} color="#e07a5f" />
        <Text className="text-xl font-semibold text-black ml-3">
          Weekly Trends
        </Text>
      </View>

      {/* 7-Day Chart */}
      <View className="bg-white rounded-xl p-4 mb-4">
        <Text className="font-semibold text-black mb-4">Last 7 Days</Text>
        
        {/* Days Header */}
        <View className="flex-row justify-between mb-3">
          {last7Days.map(date => (
            <Text key={date} className="text-xs text-black text-center w-10">
              {format(parseISO(date), 'EEE')}
            </Text>
          ))}
        </View>

        {/* Skin Condition Row */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-black mb-2">Skin</Text>
          <View className="flex-row justify-between">
            {last7Days.map(date => {
              const entry = getEntryForDate(date);
              // Get primary condition for display (first condition or legacy single condition)
              const primaryCondition = entry?.skinConditions?.[0] || entry?.skinCondition;
              return (
                <View key={date} className="w-10 h-10 items-center justify-center">
                  <Text className="text-lg">
                    {getSkinConditionEmoji(primaryCondition)}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Mood Row */}
        <View>
          <Text className="text-sm font-medium text-black mb-2">Mood</Text>
          <View className="flex-row justify-between">
            {last7Days.map(date => {
              const entry = getEntryForDate(date);
              return (
                <View key={date} className="w-10 h-10 items-center justify-center">
                  <Text className="text-lg">
                    {getMoodEmoji(entry?.mood)}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* Trend Insights */}
      <View className="bg-white rounded-xl p-4">
        <Text className="font-semibold text-black mb-3">Insights</Text>
        
        {skinTrend && (
          <View className="flex-row items-center mb-2">
            <Ionicons 
              name={skinTrend.improving ? "trending-up" : "trending-down"} 
              size={16} 
              color={skinTrend.improving ? "#10b981" : "#ef4444"} 
            />
            <Text className="text-sm text-black ml-2">
              Skin condition is {skinTrend.improving ? "improving" : "declining"} this week
            </Text>
          </View>
        )}

        {moodTrend && (
          <View className="flex-row items-center mb-2">
            <Ionicons 
              name={moodTrend.improving ? "happy" : "sad"} 
              size={16} 
              color={moodTrend.improving ? "#10b981" : "#ef4444"} 
            />
            <Text className="text-sm text-black ml-2">
              Mood is {moodTrend.improving ? "trending up" : "trending down"} this week
            </Text>
          </View>
        )}

        {entries.length < 3 && (
          <View className="flex-row items-center">
            <Ionicons name="information-circle" size={16} color="#6b7280" />
            <Text className="text-sm text-black ml-2">
              Track for a few more days to see detailed insights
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

function calculateMoodTrend(entries: TrackingEntry[]) {
  if (entries.length < 3) return null;
  
  const moodScores = entries
    .filter(e => e.mood)
    .map(e => e.mood!);
  
  if (moodScores.length < 2) return null;
  
  const firstHalf = moodScores.slice(0, Math.floor(moodScores.length / 2));
  const secondHalf = moodScores.slice(Math.floor(moodScores.length / 2));
  
  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
  
  return { improving: secondAvg > firstAvg };
}

function getSkinScore(condition: SkinCondition): number {
  switch (condition) {
    case 'clear': return 5;
    case 'oily': return 4;
    case 'dry': return 3;
    case 'sensitive': return 2;
    case 'irritated': return 1;
    case 'breakout': return 1;
    default: return 3;
  }
}