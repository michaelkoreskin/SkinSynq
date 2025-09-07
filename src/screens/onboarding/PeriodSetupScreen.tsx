import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useUserStore } from "../../state/userStore";
import { FlowLevel } from "../../types";
import { format } from "date-fns";

export default function PeriodSetupScreen() {
  const navigation = useNavigation();
  const [lastPeriodDate, setLastPeriodDate] = useState(new Date());
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [typicalFlow, setTypicalFlow] = useState<FlowLevel>("medium");
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const { setLastPeriodDate: storeLastPeriodDate, setAverageCycleLength } = useUserStore();

  const cycleLengthOptions = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35];

  const handleContinue = () => {
    storeLastPeriodDate(lastPeriodDate.toISOString());
    setAverageCycleLength(cycleLength);
    navigation.navigate("NotificationPermission" as never);
  };

  const onDateChange = (_: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setLastPeriodDate(selectedDate);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-bold text-pearl-800 mb-2">
            Let's track your cycle
          </Text>
          <Text className="text-base text-pearl-600 mb-8">
            This helps us predict your phases and personalize your skincare routine.
          </Text>

          {/* Last Period Date */}
          <View className="mb-8">
            <Text className="text-lg font-semibold text-pearl-800 mb-4">
              When did your last period start?
            </Text>
            <Pressable
              onPress={() => setShowDatePicker(true)}
              className="bg-white border-2 border-pearl-300 rounded-2xl p-4"
            >
              <Text className="text-pearl-800 text-lg">
                {format(lastPeriodDate, "MMMM d, yyyy")}
              </Text>
            </Pressable>
            
            {showDatePicker && (
              <DateTimePicker
                value={lastPeriodDate}
                mode="date"
                display="default"
                onChange={onDateChange}
                maximumDate={new Date()}
                minimumDate={new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)} // 90 days ago
              />
            )}
          </View>

          {/* Cycle Length */}
          <View className="mb-8">
            <Text className="text-lg font-semibold text-pearl-800 mb-4">
              What's your average cycle length?
            </Text>
            <Text className="text-sm text-pearl-600 mb-4">
              Count from the first day of one period to the first day of the next.
            </Text>
            
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
              <View className="flex-row space-x-3 px-2">
                {cycleLengthOptions.map((length) => (
                  <Pressable
                    key={length}
                    onPress={() => setCycleLength(length)}
                    className={`w-12 h-12 rounded-full items-center justify-center ${
                      cycleLength === length
                        ? "bg-blush-400"
                        : "bg-white border-2 border-pearl-300"
                    }`}
                  >
                    <Text
                      className={`font-semibold ${
                        cycleLength === length ? "text-white" : "text-pearl-800"
                      }`}
                    >
                      {length}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
            
            <Text className="text-center text-pearl-600">
              Selected: {cycleLength} days
            </Text>
          </View>

          {/* Info Box */}
          <View className="bg-blush-50 border border-blush-200 rounded-2xl p-4 mb-8">
            <Text className="text-blush-800 font-medium mb-2">
              Don't worry if you're not sure!
            </Text>
            <Text className="text-blush-700 text-sm">
              You can always update this information later. Köre will learn and 
              adapt to your unique cycle over time.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            <View className="w-2 h-2 bg-blush-400 rounded-full mx-1" />
            <View className="w-2 h-2 bg-blush-400 rounded-full mx-1" />
            <View className="w-2 h-2 bg-pearl-300 rounded-full mx-1" />
            <View className="w-2 h-2 bg-pearl-300 rounded-full mx-1" />
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            className="bg-blush-400 rounded-full px-8 py-4 w-full items-center active:bg-blush-500"
          >
            <Text className="text-white font-semibold text-lg">
              Continue
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}