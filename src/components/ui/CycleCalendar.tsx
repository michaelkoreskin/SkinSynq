import React from "react";
import { View, Text, Pressable } from "react-native";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addDays, subDays } from "date-fns";
import { CyclePhase } from "../../types";
import { getPhaseColor } from "../../utils/cycleCalculations";
import { useTrackingStore } from "../../state/trackingStore";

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
      backgroundColor: `rgba(${r}, ${g}, ${b}, 0.08)`,
      // Add subtle shadow for depth
      shadowColor: baseColor,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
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
            fontWeight: "600",
            color: isCurrentMonth ? "#292524" : "#a8a29e",
            zIndex: 1,
            fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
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
              backgroundColor: entry.mood >= 4 ? "#10b981" : 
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
    <View style={{ backgroundColor: "white", borderRadius: 16, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3 }}>
      <Text style={{
        fontSize: 24,
        fontWeight: "bold",
        color: "#292524",
        marginBottom: 24,
        textAlign: "center",
        fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
      }}>
        {format(currentDate, "MMMM yyyy")}
      </Text>

      {/* Week day headers */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 16 }}>
        {weekDays.map((day) => (
          <View key={day} style={{ width: 40, alignItems: "center" }}>
            <Text style={{
              fontSize: 12,
              fontWeight: "600",
              color: "#57534e",
              fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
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
          fontWeight: "bold",
          color: "#292524",
          marginBottom: 8,
          fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
        }}>Phase Legend</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#dc2626", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
            }}>Reboot</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#16a34a", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
            }}>Reset</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#f59e0b", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
            }}>Radiance</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#7c3aed", marginRight: 8 }} />
            <Text style={{
              fontSize: 14,
              color: "#57534e",
              fontWeight: "500",
              fontFamily: "HelveticaNeue-Bold, Helvetica Neue Bold, Helvetica Neue, Helvetica, Arial, sans-serif"
            }}>Rescue</Text>
          </View>
        </View>
      </View>
    </View>
  );
}