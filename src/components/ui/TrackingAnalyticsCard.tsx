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
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 24 }}>
        <Ionicons name="trending-up-outline" size={24} color="#e07a5f" />
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', marginLeft: 12, fontFamily: 'Georgia' }}>
          Weekly Rhythms
        </Text>
      </View>

      {/* 7-Day Elegant Flow */}
      <View style={{ backgroundColor: '#ffffff', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 4 }}>
        <Text style={{ fontFamily: 'Georgia', fontWeight: '600', color: '#000', marginBottom: 16, fontSize: 16 }}>This Week's Flow</Text>
        
        {/* Days Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          {last7Days.map(date => (
            <Text key={date} style={{ fontSize: 10, color: '#000', textAlign: 'center', width: 40, fontFamily: 'Georgia' }}>
              {format(parseISO(date), 'EEE')}
            </Text>
          ))}
        </View>

        {/* Skin Condition Row */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 14, fontWeight: '500', color: '#000', marginBottom: 8, fontFamily: 'Georgia' }}>Skin Expression</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {last7Days.map(date => {
              const entry = getEntryForDate(date);
              const primaryCondition = entry?.skinConditions?.[0] || entry?.skinCondition;
              return (
                <View key={date} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(196, 164, 132, 0.1)', borderRadius: 20 }}>
                  <Text style={{ fontSize: 16 }}>
                    {getSkinConditionEmoji(primaryCondition)}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Mood Row */}
        <View>
          <Text style={{ fontSize: 14, fontWeight: '500', color: '#000', marginBottom: 8, fontFamily: 'Georgia' }}>Inner Landscape</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {last7Days.map(date => {
              const entry = getEntryForDate(date);
              return (
                <View key={date} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(168, 85, 247, 0.1)', borderRadius: 20 }}>
                  <Text style={{ fontSize: 16 }}>
                    {getMoodEmoji(entry?.mood)}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* Narrative Insights */}
      <View style={{ backgroundColor: '#ffffff', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 4 }}>
        <Text style={{ fontFamily: 'Georgia', fontWeight: '600', color: '#000', marginBottom: 12, fontSize: 16 }}>Weekly Reflections</Text>
        
        {skinTrend && (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Ionicons 
              name={skinTrend.improving ? "trending-up" : "trending-down"} 
              size={16} 
              color={skinTrend.improving ? "#7a9584" : "#d4633a"} 
            />
            <Text style={{ fontSize: 14, color: '#000', marginLeft: 8, lineHeight: 20 }}>
              Your skin is {skinTrend.improving ? "finding its rhythm" : "asking for attention"} this week
            </Text>
          </View>
        )}

        {moodTrend && (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Ionicons 
              name={moodTrend.improving ? "happy" : "sad"} 
              size={16} 
              color={moodTrend.improving ? "#7a9584" : "#d4633a"} 
            />
            <Text style={{ fontSize: 14, color: '#000', marginLeft: 8, lineHeight: 20 }}>
              Your inner landscape is {moodTrend.improving ? "blooming" : "seeking nurturing"} this week
            </Text>
          </View>
        )}

        {entries.length < 3 && (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="information-circle" size={16} color="#c4a484" />
            <Text style={{ fontSize: 14, color: '#000', marginLeft: 8, lineHeight: 20, fontFamily: 'Georgia' }}>
              Continue your journey for deeper insights to emerge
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