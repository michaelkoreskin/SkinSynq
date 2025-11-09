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
        icon: "",
        color: "#dc2626",
        bgColor: "#fef2f2"
      };
    } else if (days <= 3) {
      return {
        title: "Period Soon",
        subtitle: "Get ready - your period is coming",
        icon: "",
        color: "#f59e0b",
        bgColor: "#fffbeb"
      };
    } else if (days <= 7) {
      return {
        title: "Period This Week",
        subtitle: "Start preparing for your period",
        icon: "",
        color: "#3b82f6",
        bgColor: "#eff6ff"
      };
    } else {
      return {
        title: "Period Tracking",
        subtitle: "Days until your next period",
        icon: "",
        color: "#7c3aed",
        bgColor: "#faf5ff"
      };
    }
  };

  const statusInfo = getStatusInfo(daysUntilPeriod);

  return (
    <View className={`rounded-2xl p-4 shadow-card ${className}`} style={{ backgroundColor: 'rgba(1, 50, 32, 0.12)' }}>
      <View className="flex-row items-center justify-between">
        <View className="flex-1">
          <Text className="text-sm font-medium text-black/60 mb-1">
            {statusInfo.title}
          </Text>
          <Text className="text-xs text-black/60">
            {statusInfo.subtitle}
          </Text>
        </View>
        <View className="items-center ml-4">
          <Text className="text-3xl font-bold text-black">
            {Math.max(0, daysUntilPeriod)}
          </Text>
          <Text className="text-xs text-black/60 text-center mt-1">
            {daysUntilPeriod <= 0 ? "started" :
             daysUntilPeriod === 1 ? "day left" : "days left"}
          </Text>
        </View>
      </View>
    </View>
  );
}