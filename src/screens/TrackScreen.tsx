import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { format } from "date-fns";
import { useTrackingStore } from "../state/trackingStore";
import { SkinCondition, MoodLevel, FlowLevel, PMSSymptom } from "../types";
import { TrackingAnalyticsCard, AuraBackground } from "../components/ui";

const skinConditions: { id: SkinCondition; label: string; color: string; icon: string }[] = [
  { id: "clear", label: "Clear", color: "#10b981", icon: "checkmark-circle-outline" },
  { id: "breakout", label: "Breakout", color: "#ef4444", icon: "alert-circle-outline" },
  { id: "dry", label: "Dry", color: "#f59e0b", icon: "flame-outline" },
  { id: "oily", label: "Oily", color: "#3b82f6", icon: "water-outline" },
  { id: "sensitive", label: "Sensitive", color: "#f97316", icon: "warning-outline" },
  { id: "irritated", label: "Irritated", color: "#dc2626", icon: "flash-outline" },
];

const moodLevels: { level: MoodLevel; label: string; color: string; emoji: string }[] = [
  { level: 1, label: "Terrible", color: "#dc2626", emoji: "" },
  { level: 2, label: "Poor", color: "#f97316", emoji: "" },
  { level: 3, label: "Okay", color: "#f59e0b", emoji: "" },
  { level: 4, label: "Good", color: "#10b981", emoji: "" },
  { level: 5, label: "Great", color: "#059669", emoji: "" },
];

const flowLevels: { id: FlowLevel; label: string; color: string; dots: number }[] = [
  { id: "spotting", label: "Spotting", color: "#fca5a5", dots: 1 },
  { id: "light", label: "Light", color: "#f87171", dots: 2 },
  { id: "medium", label: "Medium", color: "#ef4444", dots: 3 },
  { id: "heavy", label: "Heavy", color: "#dc2626", dots: 4 },
];

const pmsSymptoms: { id: PMSSymptom; label: string; icon: string }[] = [
  { id: "acne", label: "Acne", icon: "alert-circle" },
  { id: "bloating", label: "Bloating", icon: "body" },
  { id: "mood_changes", label: "Mood Swings", icon: "happy" },
  { id: "fatigue", label: "Fatigue", icon: "bed" },
  { id: "cramps", label: "Cramps", icon: "pulse" },
  { id: "breast_tenderness", label: "Breast Tenderness", icon: "heart-dislike" },
  { id: "cravings", label: "Cravings", icon: "fast-food" },
  { id: "sleep_changes", label: "Sleep Issues", icon: "moon" },
];

export default function TrackScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const today = format(new Date(), "yyyy-MM-dd");

  const {
    entries,
    getEntriesForDate,
    logSkinConditions,
    logMood,
    logFlow,
    logPMSSymptoms,
    logEnergyLevel,
    logSleepQuality,
    logWaterIntake,
    logExercise,
    logStressLevel,
    addEntry
  } = useTrackingStore();

  const [notes, setNotes] = useState("");
  const [selectedSkinConditions, setSelectedSkinConditions] = useState<SkinCondition[]>([]);
  const [selectedPMSSymptoms, setSelectedPMSSymptoms] = useState<PMSSymptom[]>([]);
  const [waterGlasses, setWaterGlasses] = useState(0);
  const todayEntries = getEntriesForDate(today);
  const todayEntry = todayEntries[0];

  // Initialize selected conditions from existing entry
  React.useEffect(() => {
    if (todayEntry?.skinConditions) {
      setSelectedSkinConditions(todayEntry.skinConditions);
    } else if (todayEntry?.skinCondition) {
      // Backward compatibility
      setSelectedSkinConditions([todayEntry.skinCondition]);
    }

    if (todayEntry?.pmsSymptoms) {
      setSelectedPMSSymptoms(todayEntry.pmsSymptoms);
    }

    if (todayEntry?.waterIntake) {
      setWaterGlasses(todayEntry.waterIntake);
    }
  }, [todayEntry]);

  const handleSkinConditionToggle = (condition: SkinCondition) => {
    const newConditions = selectedSkinConditions.includes(condition)
      ? selectedSkinConditions.filter(c => c !== condition)
      : [...selectedSkinConditions, condition];

    setSelectedSkinConditions(newConditions);
    logSkinConditions(today, newConditions);
  };

  const handlePMSSymptomToggle = (symptom: PMSSymptom) => {
    const newSymptoms = selectedPMSSymptoms.includes(symptom)
      ? selectedPMSSymptoms.filter(s => s !== symptom)
      : [...selectedPMSSymptoms, symptom];

    setSelectedPMSSymptoms(newSymptoms);
    logPMSSymptoms(today, newSymptoms);
  };

  const handleMoodSelect = (mood: MoodLevel) => {
    logMood(today, mood);
  };

  const handleFlowSelect = (flow: FlowLevel) => {
    logFlow(today, flow);
  };

  const handleSaveNotes = () => {
    if (notes.trim()) {
      if (todayEntry) {
        // Update existing entry with notes
        addEntry({
          date: today,
          skinCondition: todayEntry.skinCondition,
          mood: todayEntry.mood,
          flow: todayEntry.flow,
          notes: notes.trim(),
        });
      } else {
        // Create new entry with just notes
        addEntry({
          date: today,
          notes: notes.trim(),
        });
      }
      setNotes("");
    }
  };

  const renderSkinConditionSelector = () => (
    <View className="bg-blush-50 rounded-2xl p-6 shadow-elevated mb-8">
      <View className="flex-row items-center mb-6">
        <View className="w-10 h-10 bg-aura-100 rounded-full items-center justify-center mr-3">
          <Ionicons name="search-outline" size={20} color="#7d7a75" />
        </View>
        <Text className="text-xl font-medium text-black flex-1">
          Today's Skin Check
        </Text>
      </View>

      <View className="mb-6">
        <Text className="text-lg font-semibold text-black mb-3">
          How's your skin today?
        </Text>
        <Text className="text-black leading-6">
          Select all that apply - you can choose multiple conditions
        </Text>
      </View>

      <View className="bg-white rounded-xl p-5">
        <View className="flex-row flex-wrap gap-2">
          {skinConditions.map((condition) => {
            const isSelected = selectedSkinConditions.includes(condition.id);
            return (
              <Pressable
                key={condition.id}
                onPress={() => handleSkinConditionToggle(condition.id)}
                className={`w-[30%] aspect-square p-3 rounded-xl border-2 items-center justify-center ${
                  isSelected
                    ? "border-aura-400 bg-aura-50 shadow-lg"
                    : "border-stone-200 bg-white"
                }`}
              >
                <Ionicons
                  name={condition.icon as any}
                  size={28}
                  color={isSelected ? condition.color : "#78716c"}
                  style={{ marginBottom: 6 }}
                />
                <Text className={`text-sm font-medium text-center ${
                  isSelected ? "text-aura-700" : "text-black"
                }`}>
                  {condition.label}
                </Text>
                {isSelected && (
                  <View className="absolute top-2 right-2 w-5 h-5 bg-aura-400 rounded-full items-center justify-center">
                    <Text className="text-white text-xs">✓</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );

  const renderMoodSelector = () => (
    <View className="aura-card mb-8">
      <Text className="aura-title-small mb-6">
        How are you feeling?
      </Text>

      <View className="flex-row justify-between px-2">
        {moodLevels.map((mood) => {
          const isSelected = todayEntry?.mood === mood.level;
          return (
            <Pressable
              key={mood.level}
              onPress={() => handleMoodSelect(mood.level)}
              className={`w-16 h-16 rounded-2xl border-2 items-center justify-center ${
                isSelected
                  ? "border-aura-400 bg-white shadow-lg"
                  : "border-mystic-200 bg-white"
              }`}
            >
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: mood.color }} />
            </Pressable>
          );
        })}
      </View>
      
      <View className="flex-row justify-between mt-3 px-2">
        {moodLevels.map((mood) => (
          <Text key={mood.level} className="aura-caption text-center w-16">
            {mood.label}
          </Text>
        ))}
      </View>
    </View>
  );

  const renderFlowSelector = () => (
    <View className="aura-card mb-8">
      <Text className="aura-title-small mb-6">
        Period flow today?
      </Text>
      
      <View className="space-y-4">
        {flowLevels.map((flow) => {
          const isSelected = todayEntry?.flow === flow.id;
          return (
            <Pressable
              key={flow.id}
              onPress={() => handleFlowSelect(flow.id)}
              className={`flex-row items-center p-4 rounded-2xl border-2 ${
                isSelected 
                  ? "border-aura-400 bg-white shadow-lg" 
                  : "border-mystic-200 bg-white"
              }`}
            >
              <View className="flex-row mr-4">
                {Array.from({ length: 4 }, (_, i) => {
                  // Red gradient for filled dots based on flow level
                  const getRedGradient = (index: number, totalDots: number) => {
                    if (index >= totalDots) return "#fecaca"; // Very light red for empty dots
                    // Red gradient from light to dark
                    const redShades = ["#fca5a5", "#f87171", "#ef4444", "#dc2626"];
                    return redShades[index];
                  };

                  return (
                    <View
                      key={i}
                      className="w-3 h-3 rounded-full mr-1"
                      style={{
                        backgroundColor: getRedGradient(i, flow.dots)
                      }}
                    />
                  );
                })}
              </View>
              <Text className={`font-semibold ${
                isSelected ? "text-black" : "text-black"
              }`}>
                {flow.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const renderPMSSymptomSelector = () => (
    <View className="aura-card mb-8">
      <Text className="aura-title-small mb-6">
        PMS Symptoms (Optional)
      </Text>
      <Text className="text-sm text-black mb-4">
        Track any symptoms you're experiencing
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {pmsSymptoms.map((symptom) => {
          const isSelected = selectedPMSSymptoms.includes(symptom.id);
          return (
            <Pressable
              key={symptom.id}
              onPress={() => handlePMSSymptomToggle(symptom.id)}
              className={`flex-row items-center px-3 py-2 rounded-full border ${
                isSelected
                  ? "border-aura-400 bg-aura-50"
                  : "border-mystic-200 bg-white"
              }`}
            >
              <Ionicons
                name={symptom.icon as any}
                size={16}
                color={isSelected ? "#7d7a75" : "#a8a29e"}
              />
              <Text className={`ml-2 text-sm ${
                isSelected ? "text-black font-medium" : "text-black"
              }`}>
                {symptom.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const renderLifestyleTrackers = () => (
    <View className="aura-card mb-8">
      <Text className="aura-title-small mb-6">
        Lifestyle & Wellness
      </Text>

      {/* Energy Level */}
      <View className="mb-6">
        <Text className="text-base font-medium text-black mb-3">
          Energy Level
        </Text>
        <View className="flex-row justify-between">
          {[1, 2, 3, 4, 5].map((level) => {
            const isSelected = todayEntry?.energyLevel === level;
            return (
              <Pressable
                key={level}
                onPress={() => logEnergyLevel(today, level as 1 | 2 | 3 | 4 | 5)}
                className={`w-14 h-14 rounded-2xl border-2 items-center justify-center ${
                  isSelected
                    ? "border-aura-400 bg-aura-50 shadow-lg"
                    : "border-mystic-200 bg-white"
                }`}
              >
                <Ionicons
                  name={level <= 2 ? "battery-dead" : level === 3 ? "battery-half" : "battery-full"}
                  size={20}
                  color={isSelected ? "#7d7a75" : "#a8a29e"}
                />
              </Pressable>
            );
          })}
        </View>
        <View className="flex-row justify-between mt-2">
          <Text className="text-xs text-black">Exhausted</Text>
          <Text className="text-xs text-black">Energized</Text>
        </View>
      </View>

      {/* Sleep Quality */}
      <View className="mb-6">
        <Text className="text-base font-medium text-black mb-3">
          Sleep Quality
        </Text>
        <View className="flex-row justify-between">
          {[1, 2, 3, 4, 5].map((level) => {
            const isSelected = todayEntry?.sleepQuality === level;
            return (
              <Pressable
                key={level}
                onPress={() => logSleepQuality(today, level as 1 | 2 | 3 | 4 | 5)}
                className={`w-14 h-14 rounded-2xl border-2 items-center justify-center ${
                  isSelected
                    ? "border-aura-400 bg-aura-50 shadow-lg"
                    : "border-mystic-200 bg-white"
                }`}
              >
                <Ionicons
                  name="moon"
                  size={20}
                  color={isSelected ? "#7d7a75" : "#a8a29e"}
                />
              </Pressable>
            );
          })}
        </View>
        <View className="flex-row justify-between mt-2">
          <Text className="text-xs text-black">Terrible</Text>
          <Text className="text-xs text-black">Excellent</Text>
        </View>
      </View>

      {/* Stress Level */}
      <View className="mb-6">
        <Text className="text-base font-medium text-black mb-3">
          Stress Level
        </Text>
        <View className="flex-row justify-between">
          {[1, 2, 3, 4, 5].map((level) => {
            const isSelected = todayEntry?.stressLevel === level;
            return (
              <Pressable
                key={level}
                onPress={() => logStressLevel(today, level as 1 | 2 | 3 | 4 | 5)}
                className={`w-14 h-14 rounded-2xl border-2 items-center justify-center ${
                  isSelected
                    ? "border-aura-400 bg-aura-50 shadow-lg"
                    : "border-mystic-200 bg-white"
                }`}
              >
                <Ionicons
                  name={level <= 2 ? "happy" : level === 3 ? "remove-circle" : "sad"}
                  size={20}
                  color={isSelected ? "#7d7a75" : "#a8a29e"}
                />
              </Pressable>
            );
          })}
        </View>
        <View className="flex-row justify-between mt-2">
          <Text className="text-xs text-black">Calm</Text>
          <Text className="text-xs text-black">Very Stressed</Text>
        </View>
      </View>

      {/* Water Intake */}
      <View className="mb-6">
        <Text className="text-base font-medium text-black mb-3">
          Water Intake (glasses)
        </Text>
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => {
              const newValue = Math.max(0, waterGlasses - 1);
              setWaterGlasses(newValue);
              logWaterIntake(today, newValue);
            }}
            className="w-12 h-12 bg-mystic-200 rounded-full items-center justify-center"
          >
            <Ionicons name="remove" size={24} color="#013220" />
          </Pressable>
          <View className="flex-row items-center">
            <Ionicons name="water" size={24} color="#3b82f6" />
            <Text className="text-3xl font-semibold text-black mx-4">
              {waterGlasses}
            </Text>
          </View>
          <Pressable
            onPress={() => {
              const newValue = Math.min(20, waterGlasses + 1);
              setWaterGlasses(newValue);
              logWaterIntake(today, newValue);
            }}
            className="w-12 h-12 bg-aura-400 rounded-full items-center justify-center"
          >
            <Ionicons name="add" size={24} color="white" />
          </Pressable>
        </View>
      </View>

      {/* Exercise */}
      <View>
        <Pressable
          onPress={() => logExercise(today, !todayEntry?.exercised)}
          className={`flex-row items-center justify-between p-4 rounded-xl border-2 ${
            todayEntry?.exercised
              ? "border-aura-400 bg-aura-50"
              : "border-mystic-200 bg-white"
          }`}
        >
          <View className="flex-row items-center">
            <Ionicons
              name="fitness"
              size={24}
              color={todayEntry?.exercised ? "#7d7a75" : "#a8a29e"}
            />
            <Text className={`ml-3 text-base font-medium ${
              todayEntry?.exercised ? "text-black" : "text-black"
            }`}>
              Exercised Today
            </Text>
          </View>
          {todayEntry?.exercised && (
            <Ionicons name="checkmark-circle" size={24} color="#7d7a75" />
          )}
        </Pressable>
      </View>
    </View>
  );

  const renderNotesSection = () => (
    <View className="aura-card mb-8">
      <Text className="aura-title-small mb-6">
        Notes & Observations
      </Text>

      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="How did your skin feel today? Any changes you noticed?"
        placeholderTextColor="#a8a29e"
        multiline
        numberOfLines={4}
        className="bg-white rounded-2xl p-4 text-black mb-4 border-2 border-mystic-200 text-base"
        textAlignVertical="top"
      />

      {todayEntry?.notes && (
        <View className="bg-white rounded-2xl p-4 mb-4 border-2 border-mystic-200">
          <Text className="text-black leading-6">{todayEntry.notes}</Text>
        </View>
      )}

      <Pressable
        onPress={handleSaveNotes}
        disabled={!notes.trim()}
        className={`rounded-2xl px-6 py-4 items-center ${
          notes.trim() ? "bg-aura-400 shadow-lg" : "bg-mystic-300"
        }`}
      >
        <Text className={`font-semibold text-base ${
          notes.trim() ? "text-white" : "text-black"
        }`}>
          Save Notes
        </Text>
      </Pressable>
    </View>
  );

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        <ScrollView 
          className="flex-1 px-6" 
          style={{ paddingTop: insets.top }}
          contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="py-6">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-1">
                <Text className="aura-title">
                  Daily Check-in
                </Text>
              </View>
              <Pressable
                onPress={() => (navigation as any).navigate("ProfileMenu")}
                className="p-2"
              >
                <Ionicons name="reorder-two-outline" size={24} color="#013220" />
              </Pressable>
          </View>
          <Text className="aura-body">
            {format(new Date(), "EEEE, MMMM d")}
          </Text>
        </View>

        {/* 1. Today's Skin Check */}
        {renderSkinConditionSelector()}

        {/* 2. Period Flow Today */}
        {renderFlowSelector()}

        {/* 3. PMS Symptoms */}
        {renderPMSSymptomSelector()}

        {/* 4. How Are You Feeling */}
        {renderMoodSelector()}

        {/* 5. Lifestyle & Wellness */}
        {renderLifestyleTrackers()}

        {/* 6. Weekly Rhythms - Analytics Card */}
        <TrackingAnalyticsCard
          entries={entries || []}
          className="mb-8"
        />

        {/* 7. Notes and Observations */}
        {renderNotesSection()}
      </ScrollView>
    </SafeAreaView>
    </AuraBackground>
  );
}