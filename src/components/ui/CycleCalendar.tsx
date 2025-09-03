import React from "react";
import { View, Text, Pressable } from "react-native";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addDays, subDays } from "date-fns";
import { CyclePhase } from "../../types";
import { getPhaseColor } from "../../utils/cycleCalculations";

interface CycleCalendarProps {
  currentDate: Date;
  lastPeriodDate: string;
  cycleLength: number;
  onDatePress?: (date: Date) => void;
}

export function CycleCalendar({ 
  currentDate, 
  lastPeriodDate, 
  cycleLength, 
  onDatePress 
}: CycleCalendarProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  // Get all days to display (including padding days from previous/next month)
  const calendarStart = subDays(monthStart, monthStart.getDay());
  const calendarEnd = addDays(monthEnd, 6 - monthEnd.getDay());
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getDayInfo = (date: Date) => {
    try {
      const daysSinceLastPeriod = Math.floor(
        (date.getTime() - new Date(lastPeriodDate).getTime()) / (1000 * 60 * 60 * 24)
      );
      
      if (daysSinceLastPeriod < 0) {
        return null; // Date is before last period
      }
      
      const cycleDay = (daysSinceLastPeriod % cycleLength) + 1;
      
      let phase: CyclePhase;
      if (cycleDay <= 5) {
        phase = "menstrual";
      } else if (cycleDay <= 13) {
        phase = "follicular";
      } else if (cycleDay <= 16) {
        phase = "ovulatory";
      } else {
        phase = "luteal";
      }
      
      return { phase, cycleDay };
    } catch {
      return null;
    }
  };

  const renderDay = (date: Date, index: number) => {
    const dayInfo = getDayInfo(date);
    const isCurrentMonth = isSameMonth(date, currentDate);
    const isToday = isSameDay(date, new Date());
    const dayNumber = format(date, "d");
    
    const phaseColor = dayInfo ? getPhaseColor(dayInfo.phase) : "transparent";
    
    return (
      <Pressable
        key={index}
        onPress={() => onDatePress?.(date)}
        className={`w-10 h-10 items-center justify-center rounded-full ${
          !isCurrentMonth ? "opacity-30" : ""
        }`}
        style={{
          backgroundColor: dayInfo ? `${phaseColor}20` : "transparent",
          borderWidth: isToday ? 2 : 0,
          borderColor: isToday ? phaseColor || "#f472b6" : "transparent",
        }}
      >
        <Text
          className={`text-sm font-semibold ${
            isCurrentMonth ? "text-warm-800" : "text-warm-400"
          }`}
        >
          {dayNumber}
        </Text>
        {dayInfo && dayInfo.phase === "menstrual" && (
          <View
            className="absolute bottom-1 w-1 h-1 rounded-full"
            style={{ backgroundColor: phaseColor }}
          />
        )}
      </Pressable>
    );
  };

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <View className="bg-white rounded-2xl p-6 shadow-card">
      <Text className="text-2xl font-bold text-warm-800 mb-6 text-center">
        {format(currentDate, "MMMM yyyy")}
      </Text>
      
      {/* Week day headers */}
      <View className="flex-row justify-between mb-4">
        {weekDays.map((day) => (
          <View key={day} className="w-10 items-center">
            <Text className="text-xs font-semibold text-warm-600">{day}</Text>
          </View>
        ))}
      </View>
      
      {/* Calendar grid */}
      <View className="space-y-2">
        {Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, weekIndex) => (
          <View key={weekIndex} className="flex-row justify-between">
            {calendarDays
              .slice(weekIndex * 7, (weekIndex + 1) * 7)
              .map((date, dayIndex) => renderDay(date, weekIndex * 7 + dayIndex))}
          </View>
        ))}
      </View>
      
      {/* Legend */}
      <View className="mt-6 space-y-3">
        <Text className="text-base font-bold text-warm-800 mb-2">Phase Legend</Text>
        <View className="flex-row flex-wrap gap-4">
          <View className="flex-row items-center">
            <View className="w-3 h-3 rounded-full bg-menstrual mr-2" />
            <Text className="text-sm text-warm-600 font-medium">Reboot</Text>
          </View>
          <View className="flex-row items-center">
            <View className="w-3 h-3 rounded-full bg-follicular mr-2" />
            <Text className="text-sm text-warm-600 font-medium">Reset</Text>
          </View>
          <View className="flex-row items-center">
            <View className="w-3 h-3 rounded-full bg-ovulatory mr-2" />
            <Text className="text-sm text-warm-600 font-medium">Radiance</Text>
          </View>
          <View className="flex-row items-center">
            <View className="w-3 h-3 rounded-full bg-luteal mr-2" />
            <Text className="text-sm text-warm-600 font-medium">Rescue</Text>
          </View>
        </View>
      </View>
    </View>
  );
}