import React from "react";
import { View, Text } from "react-native";

interface DaysUntilPeriodCardProps {
  daysUntilPeriod: number;
  className?: string;
}

export function DaysUntilPeriodCard({ daysUntilPeriod, className = "" }: DaysUntilPeriodCardProps) {
  
  const getStatusInfo = (days: number) => {
    if (days <= 0) {
      return {
        title: "Period Day",
        subtitle: "Your period has started",
        icon: "🩸",
        color: "#dc2626",
        bgColor: "#fef2f2"
      };
    } else if (days <= 3) {
      return {
        title: "Period Soon",
        subtitle: "Get ready - your period is coming",
        icon: "⏰",
        color: "#f59e0b",
        bgColor: "#fffbeb"
      };
    } else if (days <= 7) {
      return {
        title: "Period This Week",
        subtitle: "Start preparing for your period",
        icon: "📅",
        color: "#3b82f6",
        bgColor: "#eff6ff"
      };
    } else {
      return {
        title: "Period Tracking",
        subtitle: "Days until your next period",
        icon: "🔮",
        color: "#7c3aed",
        bgColor: "#faf5ff"
      };
    }
  };

  const statusInfo = getStatusInfo(daysUntilPeriod);

  return (
    <View className={`bg-blush-50 rounded-2xl p-6 shadow-elevated ${className}`}>
      <View className="flex-row items-center mb-4">
        <View 
          className="w-10 h-10 rounded-full items-center justify-center mr-3"
          style={{ backgroundColor: `${statusInfo.color}20` }}
        >
          <Text className="text-xl">{statusInfo.icon}</Text>
        </View>
        <Text className="text-xl font-medium text-black flex-1">
          {statusInfo.title}
        </Text>
      </View>
      
      <View className="bg-white rounded-xl p-4">
        <View className="flex-row items-center justify-center">
          <View className="items-center">
            <Text className="text-4xl font-bold text-black mb-2">
              {Math.max(0, daysUntilPeriod)}
            </Text>
            <Text className="text-lg text-black text-center">
              {daysUntilPeriod <= 0 ? "Period started" : 
               daysUntilPeriod === 1 ? "day until period" : "days until period"}
            </Text>
            <Text className="text-sm text-black/60 text-center mt-2">
              {statusInfo.subtitle}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}