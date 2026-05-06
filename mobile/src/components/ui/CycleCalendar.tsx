import React from "react";
import { View, Text, Pressable } from "react-native";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addDays, subDays } from "date-fns";
import { Ionicons } from "@expo/vector-icons";
import { CyclePhase } from "../../types";
import { getPhaseColor } from "../../utils/cycleCalculations";
import { useTrackingStore } from "../../state/trackingStore";

interface CycleCalendarProps {
  currentDate: Date;
  lastPeriodDate: string;
  cycleLength: number;
  onDatePress?: (date: Date) => void;
  onPreviousMonth?: () => void;
  onNextMonth?: () => void;
}

export function CycleCalendar({
  currentDate,
  lastPeriodDate,
  cycleLength,
  onDatePress,
  onPreviousMonth,
  onNextMonth
}: CycleCalendarProps) {
  const { getEntriesForDate } = useTrackingStore();
  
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

  const getWatercolorBackground = (phase: CyclePhase) => {
    // Create watercolor effect using multiple overlapping circles with low opacity
    const baseColor = getPhaseColor(phase);
    const rgb = baseColor.replace('#', '');
    const r = parseInt(rgb.substring(0, 2), 16);
    const g = parseInt(rgb.substring(2, 4), 16);
    const b = parseInt(rgb.substring(4, 6), 16);

    return {
      backgroundColor: `rgba(${r}, ${g}, ${b}, 0.25)`, // Increased to 0.25 for more vibrancy
      // Add subtle shadow for depth
      shadowColor: baseColor,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2, // Increased shadow opacity to match
      shadowRadius: 2,
    };
  };

  const renderDay = (date: Date, index: number) => {
    const dayInfo = getDayInfo(date);
    const isCurrentMonth = isSameMonth(date, currentDate);
    const isToday = isSameDay(date, new Date());
    const dayNumber = format(date, "d");
    
    // Get tracking data for this date
    const dateString = format(date, "yyyy-MM-dd");
    const trackingEntries = getEntriesForDate(dateString);
    const hasTracking = trackingEntries.length > 0;
    const entry = trackingEntries[0];
    
    const phaseColor = dayInfo ? getPhaseColor(dayInfo.phase) : "transparent";
    const watercolorStyle = dayInfo ? getWatercolorBackground(dayInfo.phase) : {};
    
    return (
      <Pressable
        key={index}
        onPress={() => onDatePress?.(date)}
        style={{
          width: 40,
          height: 40,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 20,
          position: "relative",
          opacity: !isCurrentMonth ? 0.3 : 1,
          borderWidth: isToday ? 2 : 0,
          borderColor: isToday ? phaseColor || "#f472b6" : "transparent",
          ...watercolorStyle,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "500",
            color: isCurrentMonth ? "#292524" : "#a8a29e",
            zIndex: 1,
            fontFamily: "Helvetica Neue"
          }}
        >
          {dayNumber}
        </Text>
        
        {/* Period indicator */}
        {entry?.flow && (
          <View
            style={{
              position: "absolute",
              bottom: 2,
              width: 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: entry.flow === "heavy" ? "#dc2626" : 
                              entry.flow === "medium" ? "#ef4444" : 
                              entry.flow === "light" ? "#f87171" : "#fca5a5",
              zIndex: 1,
            }}
          />
        )}
        
        {/* Tracking indicator */}
        {hasTracking && !entry?.flow && (
          <View 
            style={{
              position: "absolute",
              top: 2,
              right: 2,
              width: 4,
              height: 4,
              borderRadius: 2,
              backgroundColor: "#f472b6",
              zIndex: 1,
            }}
          />
        )}
        
        {/* Mood indicator */}
        {entry?.mood && (
          <View 
            style={{
              position: "absolute",
              top: 2,
              left: 2,
              width: 4,
              height: 4,
              borderRadius: 2,
              backgroundColor: entry.mood >= 4 ? "#013220" : 
                              entry.mood === 3 ? "#f59e0b" : "#ef4444",
              zIndex: 1,
            }}
          />
        )}
      </Pressable>
    );
  };

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <View style={{ backgroundColor: "white", borderRadius: 16, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3 }}>
      {/* Month navigation header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        {onPreviousMonth && (
          <Pressable
            onPress={onPreviousMonth}
            style={{
              width: 32,
              height: 32,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              backgroundColor: "rgba(1, 50, 32, 0.08)",
            }}
          >
            <Ionicons name="chevron-back" size={18} color="#013220" />
          </Pressable>
        )}

        <Text style={{
          fontSize: 18,
          fontWeight: "600",
          color: "#292524",
          textAlign: "center",
          fontFamily: "Helvetica Neue"
        }}>
          {format(currentDate, "MMMM yyyy")}
        </Text>

        {onNextMonth && (
          <Pressable
            onPress={onNextMonth}
            style={{
              width: 32,
              height: 32,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              backgroundColor: "rgba(1, 50, 32, 0.08)",
            }}
          >
            <Ionicons name="chevron-forward" size={18} color="#013220" />
          </Pressable>
        )}
      </View>

      {/* Week day headers */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 12 }}>
        {weekDays.map((day) => (
          <View key={day} style={{ width: 40, alignItems: "center" }}>
            <Text style={{
              fontSize: 12,
              fontWeight: "500",
              color: "#57534e",
              fontFamily: "Helvetica Neue"
            }}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Calendar grid */}
      <View style={{ gap: 8 }}>
        {Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, weekIndex) => (
          <View key={weekIndex} style={{ flexDirection: "row", justifyContent: "space-between" }}>
            {calendarDays
              .slice(weekIndex * 7, (weekIndex + 1) * 7)
              .map((date, dayIndex) => renderDay(date, weekIndex * 7 + dayIndex))}
          </View>
        ))}
      </View>

      {/* Legend */}
      <View style={{ marginTop: 24, gap: 12 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: "500",
          color: "#292524",
          marginBottom: 8,
          fontFamily: "Helvetica Neue"
        }}>Phase Legend</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#99C99C", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "Helvetica Neue"
            }}>Reboot</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#A7D3F2", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "Helvetica Neue"
            }}>Reset</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#1A2A6C", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "Helvetica Neue"
            }}>Radiance</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#013220", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "Helvetica Neue"
            }}>Rescue</Text>
          </View>
        </View>
      </View>
    </View>
  );
}