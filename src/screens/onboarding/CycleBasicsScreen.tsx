import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import { useUserStore } from "../../state/userStore";
import { AuraBackground } from "../../components/ui";

export default function CycleBasicsScreen() {
  const navigation = useNavigation();
  const [lastPeriodDate, setLastPeriodDate] = useState(new Date());
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [isRegular, setIsRegular] = useState(true);
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const { setLastPeriodDate: storeLastPeriodDate, setAverageCycleLength, setAveragePeriodLength, updateProfile } = useUserStore();

  const cycleLengthOptions = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35];
  const periodLengthOptions = [3, 4, 5, 6, 7, 8];

  const handleContinue = () => {
    storeLastPeriodDate(lastPeriodDate.toISOString());
    setAverageCycleLength(cycleLength);
    setAveragePeriodLength(periodLength);
    updateProfile({ isRegularCycle: isRegular });
    navigation.navigate("HormoneContext" as never);
  };

  const onDateChange = (_: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setLastPeriodDate(selectedDate);
    }
  };

  const getProgressDots = () => {
    return Array.from({ length: 7 }, (_, i) => (
      <View
        key={i}
        className={`w-2 h-2 rounded-full mx-1 ${
          i <= 2 ? "bg-white" : "bg-white/40"
        }`}
      />
    ));
  };

  return (
    <AuraBackground variant="onboarding">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1 px-6">
        <View className="py-6">
          <Text className="text-3xl font-light text-white mb-2">
            Tell us about your cycle
          </Text>
          <Text className="text-base text-white/90 mb-8">
            This helps us predict your phases and personalize your routine
          </Text>

          {/* Last Period Date */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-white mb-3">
              When did your last period start?
            </Text>
            <Pressable
              onPress={() => setShowDatePicker(true)}
              className="bg-white/90 border border-white/30 rounded-xl p-4"
            >
              <Text className="text-stone-800 text-base">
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
                minimumDate={new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)}
              />
            )}
          </View>

          {/* Cycle Length */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Average cycle length (days)
            </Text>
            <Text className="text-sm text-stone-600 mb-4">
              Count from the first day of one period to the first day of the next
            </Text>
            
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
              <View className="flex-row space-x-3 px-2">
                {cycleLengthOptions.map((length) => (
                  <Pressable
                    key={length}
                    onPress={() => setCycleLength(length)}
                    className={`w-12 h-12 rounded-xl items-center justify-center ${
                      cycleLength === length
                        ? "bg-terracotta-400"
                        : "bg-white border border-stone-300"
                    }`}
                  >
                    <Text
                      className={`font-medium ${
                        cycleLength === length ? "text-white" : "text-stone-800"
                      }`}
                    >
                      {length}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
            <Text className="text-center text-stone-600 text-sm">
              Selected: {cycleLength} days
            </Text>
          </View>

          {/* Period Length */}
          <View className="mb-6">
            <Text className="text-lg font-medium text-stone-800 mb-3">
              Average period length (days)
            </Text>
            <Text className="text-sm text-stone-600 mb-4">
              How many days does your period typically last?
            </Text>
            
            <View className="flex-row space-x-3 justify-center mb-2">
              {periodLengthOptions.map((length) => (
                <Pressable
                  key={length}
                  onPress={() => setPeriodLength(length)}
                  className={`w-12 h-12 rounded-xl items-center justify-center ${
                    periodLength === length
                      ? "bg-terracotta-400"
                      : "bg-white border border-stone-300"
                  }`}
                >
                  <Text
                    className={`font-medium ${
                      periodLength === length ? "text-white" : "text-stone-800"
                    }`}
                  >
                    {length}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text className="text-center text-stone-600 text-sm">
              Selected: {periodLength} days
            </Text>
          </View>

          {/* Regular vs Irregular */}
          <View className="mb-8">
            <View className="flex-row items-center justify-between bg-sand-50 rounded-xl p-4">
              <View className="flex-1">
                <Text className="text-stone-800 font-medium">Regular cycle</Text>
                <Text className="text-stone-600 text-sm">
                  My cycle length varies by less than 7 days
                </Text>
              </View>
              <Switch
                value={isRegular}
                onValueChange={setIsRegular}
                trackColor={{ false: "#e7e5e4", true: "#fef7f3" }}
                thumbColor={isRegular ? "#e07a5f" : "#a8a29e"}
              />
            </View>
          </View>

          {/* Info Box */}
          <View className="bg-sand-50 rounded-2xl p-4 mb-8">
            <Text className="text-sand-800 font-medium mb-2">
              Don't worry if you're not sure!
            </Text>
            <Text className="text-sand-700 text-sm leading-6">
              You can always update this information later. Köre will learn and 
              adapt to your unique cycle over time.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View className="flex-row justify-center mb-6">
            {getProgressDots()}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleContinue}
            className="bg-terracotta-400 rounded-xl px-8 py-4 w-full items-center active:bg-terracotta-500"
          >
            <Text className="text-white font-medium text-lg">
              Continue
            </Text>
          </Pressable>
        </View>
        </ScrollView>
      </SafeAreaView>
    </AuraBackground>
  );
}