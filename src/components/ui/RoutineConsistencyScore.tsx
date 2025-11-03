import React, { useMemo } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface RoutineConsistencyScoreProps {
  className?: string;
}

interface ConsistencyData {
  currentStreak: number;
  longestStreak: number;
  weeklyCompletion: number;
  totalDaysTracked: number;
  overallScore: number;
}

// Helper to calculate consistency from AsyncStorage data
const calculateConsistency = async (): Promise<ConsistencyData> => {
  try {
    const history = await AsyncStorage.getItem('routine-completion-history');
    if (!history) {
      return {
        currentStreak: 0,
        longestStreak: 0,
        weeklyCompletion: 0,
        totalDaysTracked: 0,
        overallScore: 0
      };
    }

    const parsed: Record<string, boolean> = JSON.parse(history);
    const dates = Object.keys(parsed).sort();

    // Calculate current streak
    let currentStreak = 0;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // Start from today or yesterday
    let checkDate = parsed[today] ? today : (parsed[yesterday] ? yesterday : null);

    if (checkDate) {
      for (let i = dates.length - 1; i >= 0; i--) {
        const date = dates[i];
        if (parsed[date] && date <= checkDate) {
          currentStreak++;
          // Move to previous day
          const prevDate = new Date(new Date(date).getTime() - 86400000).toISOString().split('T')[0];
          checkDate = prevDate;
        } else if (date <= checkDate) {
          break;
        }
      }
    }

    // Calculate longest streak
    let longestStreak = 0;
    let tempStreak = 0;
    let lastDate: Date | null = null;

    dates.forEach(dateStr => {
      if (!parsed[dateStr]) return;

      const currentDate = new Date(dateStr);
      if (lastDate) {
        const diffDays = Math.floor((currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      } else {
        tempStreak = 1;
      }
      lastDate = currentDate;
    });
    longestStreak = Math.max(longestStreak, tempStreak);

    // Calculate weekly completion (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
    const lastWeekDates = dates.filter(d => d >= sevenDaysAgo);
    const completedLastWeek = lastWeekDates.filter(d => parsed[d]).length;
    const weeklyCompletion = Math.round((completedLastWeek / 7) * 100);

    // Total days tracked
    const totalDaysTracked = dates.filter(d => parsed[d]).length;

    // Calculate overall score (0-100)
    const streakScore = Math.min((currentStreak / 30) * 40, 40); // Max 40 points for 30-day streak
    const weeklyScore = (weeklyCompletion / 100) * 40; // Max 40 points for 100% weekly
    const consistencyScore = Math.min((totalDaysTracked / 60) * 20, 20); // Max 20 points for 60 days
    const overallScore = Math.round(streakScore + weeklyScore + consistencyScore);

    return {
      currentStreak,
      longestStreak,
      weeklyCompletion,
      totalDaysTracked,
      overallScore
    };
  } catch (error) {
    console.error("Failed to calculate consistency:", error);
    return {
      currentStreak: 0,
      longestStreak: 0,
      weeklyCompletion: 0,
      totalDaysTracked: 0,
      overallScore: 0
    };
  }
};

export function RoutineConsistencyScore({ className = "" }: RoutineConsistencyScoreProps) {
  const [consistencyData, setConsistencyData] = React.useState<ConsistencyData>({
    currentStreak: 0,
    longestStreak: 0,
    weeklyCompletion: 0,
    totalDaysTracked: 0,
    overallScore: 0
  });

  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadData = async () => {
      const data = await calculateConsistency();
      setConsistencyData(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const getScoreMessage = (score: number): string => {
    if (score >= 90) return "Outstanding consistency! 🌟";
    if (score >= 75) return "Great job — keep going!";
    if (score >= 60) return "Good progress — stay consistent!";
    if (score >= 40) return "You're building momentum!";
    if (score >= 20) return "Keep tracking daily!";
    return "Start your consistency journey!";
  };

  const getScoreColor = (score: number): string => {
    if (score >= 75) return "#16a34a"; // Green
    if (score >= 50) return "#f59e0b"; // Orange
    return "#6b7280"; // Gray
  };

  const getStreakColor = (streak: number): string => {
    if (streak >= 14) return "#16a34a"; // Green
    if (streak >= 7) return "#f59e0b"; // Orange
    if (streak >= 3) return "#3b82f6"; // Blue
    return "#6b7280"; // Gray
  };

  const getStreakIcon = (streak: number): keyof typeof Ionicons.glyphMap => {
    if (streak >= 14) return "trophy";
    if (streak >= 7) return "flame";
    if (streak >= 3) return "star";
    return "calendar";
  };

  if (loading) {
    return (
      <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
        <View className="items-center py-8">
          <Text className="text-sm text-black/60">Loading consistency data...</Text>
        </View>
      </View>
    );
  }

  if (consistencyData.totalDaysTracked === 0) {
    return (
      <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
        <View className="flex-row items-center mb-4">
          <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-3">
            <Ionicons name="trophy" size={20} color="#013220" />
          </View>
          <Text className="text-xl font-semibold text-black flex-1">
            Routine Consistency
          </Text>
        </View>

        <View className="rounded-xl p-6 items-center" style={{ backgroundColor: '#FFFFF7' }}>
          <Ionicons name="star-outline" size={40} color="#b8b5b0" />
          <Text className="text-base text-black/60 text-center mt-4 mb-2">
            Start your consistency journey!
          </Text>
          <Text className="text-sm text-black/40 text-center">
            Complete your daily routine to build streaks and earn your consistency score
          </Text>
        </View>
      </View>
    );
  }

  const scoreColor = getScoreColor(consistencyData.overallScore);
  const streakColor = getStreakColor(consistencyData.currentStreak);
  const streakIcon = getStreakIcon(consistencyData.currentStreak);

  return (
    <View className={`rounded-2xl p-6 shadow-elevated ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-mystic-100 rounded-full items-center justify-center mr-3">
          <Ionicons name="trophy" size={20} color="#013220" />
        </View>
        <View className="flex-1">
          <Text className="text-xl font-semibold text-black">
            Routine Consistency
          </Text>
          <Text className="text-xs text-black/60">
            Your habit score
          </Text>
        </View>
      </View>

      {/* Main Score Circle */}
      <View className="items-center mb-6">
        <View
          className="rounded-full items-center justify-center mb-3"
          style={{
            width: 140,
            height: 140,
            backgroundColor: '#FFFFF7',
            borderWidth: 8,
            borderColor: `${scoreColor}30`,
          }}
        >
          <Text className="text-5xl font-bold" style={{ color: scoreColor }}>
            {consistencyData.overallScore}%
          </Text>
          <Text className="text-xs text-black/60 mt-1">
            Consistency
          </Text>
        </View>
        <Text className="text-base text-black/80 font-medium text-center">
          {getScoreMessage(consistencyData.overallScore)}
        </Text>
      </View>

      {/* Stats Grid */}
      <View className="flex-row gap-3 mb-4">
        {/* Current Streak */}
        <View className="flex-1 rounded-xl p-4" style={{ backgroundColor: '#FFFFF7' }}>
          <View className="flex-row items-center mb-2">
            <Ionicons name={streakIcon} size={16} color={streakColor} />
            <Text className="text-xs text-black/60 ml-2">Current Streak</Text>
          </View>
          <Text className="text-2xl font-bold" style={{ color: streakColor }}>
            {consistencyData.currentStreak}
          </Text>
          <Text className="text-xs text-black/60">
            {consistencyData.currentStreak === 1 ? 'day' : 'days'}
          </Text>
        </View>

        {/* Weekly Completion */}
        <View className="flex-1 rounded-xl p-4" style={{ backgroundColor: '#FFFFF7' }}>
          <View className="flex-row items-center mb-2">
            <Ionicons name="calendar" size={16} color="#3b82f6" />
            <Text className="text-xs text-black/60 ml-2">This Week</Text>
          </View>
          <Text className="text-2xl font-bold text-black">
            {consistencyData.weeklyCompletion}%
          </Text>
          <Text className="text-xs text-black/60">
            completed
          </Text>
        </View>
      </View>

      {/* Additional Stats Row */}
      <View className="flex-row gap-3 mb-4">
        {/* Longest Streak */}
        <View className="flex-1 rounded-xl p-3" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
          <Text className="text-xs text-black/60 mb-1">Longest Streak</Text>
          <View className="flex-row items-center">
            <Ionicons name="trending-up" size={14} color="#f59e0b" />
            <Text className="text-lg font-bold text-black ml-1">
              {consistencyData.longestStreak}
            </Text>
            <Text className="text-xs text-black/60 ml-1">days</Text>
          </View>
        </View>

        {/* Total Days */}
        <View className="flex-1 rounded-xl p-3" style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }}>
          <Text className="text-xs text-black/60 mb-1">Total Tracked</Text>
          <View className="flex-row items-center">
            <Ionicons name="checkmark-circle" size={14} color="#8b5cf6" />
            <Text className="text-lg font-bold text-black ml-1">
              {consistencyData.totalDaysTracked}
            </Text>
            <Text className="text-xs text-black/60 ml-1">days</Text>
          </View>
        </View>
      </View>

      {/* Motivation Footer */}
      <View className="rounded-xl p-4" style={{ backgroundColor: 'rgba(1, 50, 32, 0.05)' }}>
        <View className="flex-row items-center">
          <Ionicons name="bulb" size={16} color="#f59e0b" />
          <Text className="text-xs text-black/70 ml-2 flex-1">
            {consistencyData.currentStreak === 0
              ? "Complete your routine today to start a new streak!"
              : consistencyData.currentStreak < 7
              ? `Keep going! ${7 - consistencyData.currentStreak} more day${7 - consistencyData.currentStreak === 1 ? '' : 's'} to reach 1 week!`
              : consistencyData.currentStreak < 14
              ? `Amazing! ${14 - consistencyData.currentStreak} more day${14 - consistencyData.currentStreak === 1 ? '' : 's'} to 2 weeks!`
              : consistencyData.currentStreak < 30
              ? `Incredible! ${30 - consistencyData.currentStreak} more day${30 - consistencyData.currentStreak === 1 ? '' : 's'} to 30 days!`
              : "You're a consistency champion! Keep it up!"}
          </Text>
        </View>
      </View>
    </View>
  );
}
