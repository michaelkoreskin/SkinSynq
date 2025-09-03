import React, { useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import { useUserStore } from "../../state/userStore";
import { useCycleStore } from "../../state/cycleStore";

interface PeriodTrackerProps {
  onPeriodLogged?: () => void;
}

export function PeriodTracker({ onPeriodLogged }: PeriodTrackerProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const profile = useUserStore((state) => state.profile);
  const setAverageCycleLength = useUserStore((state) => state.setAverageCycleLength);
  const setLastPeriodDate = useUserStore((state) => state.setLastPeriodDate);
  const logPeriodStart = useCycleStore((state) => state.logPeriodStart);

  const handleLogPeriod = () => {
    if (!profile) return;

    const periodDateString = selectedDate.toISOString();
    
    // Update user's last period date
    setLastPeriodDate(periodDateString);
    
    // Log period in cycle store and recompute phases
    logPeriodStart(
      periodDateString,
      profile.averageCycleLength,
      (newLength) => setAverageCycleLength(newLength)
    );
    
    Alert.alert(
      "Period Logged",
      `Your period has been logged for ${format(selectedDate, "MMM d, yyyy")}. Phases have been updated.`,
      [{ text: "OK" }]
    );
    
    onPeriodLogged?.();
  };

  const onDateChange = (_: any, date?: Date) => {
    setShowDatePicker(false);
    if (date) {
      setSelectedDate(date);
    }
  };

  return (
    <View className="bg-terracotta-50 rounded-2xl p-4 border border-terracotta-200">
      <View className="flex-row items-center mb-3">
        <View className="w-8 h-8 bg-terracotta-400 rounded-full items-center justify-center mr-3">
          <Ionicons name="water" size={16} color="white" />
        </View>
        <Text className="text-terracotta-800 font-medium text-lg">
          Log Period Start
        </Text>
      </View>
      
      <Text className="text-terracotta-700 text-sm mb-4">
        Track when your period starts to keep your cycle predictions accurate
      </Text>
      
      <Pressable
        onPress={() => setShowDatePicker(true)}
        className="bg-white border border-terracotta-300 rounded-xl p-3 mb-4"
      >
        <Text className="text-terracotta-800 font-medium">
          {format(selectedDate, "MMMM d, yyyy")}
        </Text>
      </Pressable>
      
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          onChange={onDateChange}
          maximumDate={new Date()}
          minimumDate={new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)} // 60 days ago
        />
      )}
      
      <Pressable
        onPress={handleLogPeriod}
        className="bg-terracotta-400 rounded-xl py-3 px-4 items-center active:bg-terracotta-500"
      >
        <Text className="text-white font-medium">
          Log Period
        </Text>
      </Pressable>
    </View>
  );
}