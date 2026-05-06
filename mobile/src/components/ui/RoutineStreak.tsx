import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function RoutineStreak() {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    loadStreak();
  }, []);

  const loadStreak = async () => {
    try {
      const historyJson = await AsyncStorage.getItem("routine-completion-history");
      if (!historyJson) {
        setStreak(0);
        return;
      }

      const history: Record<string, boolean> = JSON.parse(historyJson);
      const dates = Object.keys(history).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

      if (dates.length === 0) {
        setStreak(0);
        return;
      }

      // Calculate current streak
      let currentStreak = 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      const todayStr = today.toISOString().split("T")[0];
      const yesterdayStr = yesterday.toISOString().split("T")[0];

      // Start from today or yesterday
      let checkDate = history[todayStr] ? new Date(today) : new Date(yesterday);

      while (true) {
        const dateStr = checkDate.toISOString().split("T")[0];
        if (history[dateStr]) {
          currentStreak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }

      setStreak(currentStreak);
    } catch (error) {
      console.error("Error loading streak:", error);
      setStreak(0);
    }
  };

  const getStreakEmoji = (days: number) => {
    if (days >= 14) return "🏆";
    if (days >= 7) return "🔥";
    if (days >= 3) return "⭐";
    return "📅";
  };

  const getStreakMessage = (days: number) => {
    if (days === 0) return "Start your streak today";
    if (days === 1) return "Great start — keep going!";
    if (days < 7) return `${days} days — build momentum`;
    if (days < 14) return `${days} days — you're on fire!`;
    return `${days} days — incredible consistency!`;
  };

  return (
    <View className="bg-white rounded-3xl p-6 shadow-card mx-6 mb-6">
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-8 h-8 bg-[#f59e0b] rounded-full items-center justify-center mr-3">
          <Text className="text-base">{getStreakEmoji(streak)}</Text>
        </View>
        <Text className="text-xl font-bold text-[#013220]">
          Routine Streak
        </Text>
      </View>

      {/* Streak Info */}
      <Text className="text-base text-black/80 leading-6">
        {getStreakMessage(streak)}
      </Text>
    </View>
  );
}
