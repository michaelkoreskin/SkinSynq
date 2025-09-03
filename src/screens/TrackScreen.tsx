import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { useTrackingStore } from "../state/trackingStore";
import { SkinCondition, MoodLevel, FlowLevel } from "../types";

const skinConditions: { id: SkinCondition; label: string; color: string; icon: string }[] = [
  { id: "clear", label: "Clear", color: "#10b981", icon: "happy" },
  { id: "breakout", label: "Breakout", color: "#ef4444", icon: "sad" },
  { id: "dry", label: "Dry", color: "#f59e0b", icon: "leaf" },
  { id: "oily", label: "Oily", color: "#3b82f6", icon: "water" },
  { id: "sensitive", label: "Sensitive", color: "#f97316", icon: "warning" },
  { id: "irritated", label: "Irritated", color: "#dc2626", icon: "flame" },
];

const moodLevels: { level: MoodLevel; label: string; color: string; icon: string }[] = [
  { level: 1, label: "Terrible", color: "#dc2626", icon: "sad" },
  { level: 2, label: "Poor", color: "#f97316", icon: "remove" },
  { level: 3, label: "Okay", color: "#f59e0b", icon: "remove" },
  { level: 4, label: "Good", color: "#10b981", icon: "happy" },
  { level: 5, label: "Great", color: "#059669", icon: "heart" },
];

const flowLevels: { id: FlowLevel; label: string; color: string; dots: number }[] = [
  { id: "spotting", label: "Spotting", color: "#fca5a5", dots: 1 },
  { id: "light", label: "Light", color: "#f87171", dots: 2 },
  { id: "medium", label: "Medium", color: "#ef4444", dots: 3 },
  { id: "heavy", label: "Heavy", color: "#dc2626", dots: 4 },
];

export default function TrackScreen() {
  const insets = useSafeAreaInsets();
  const today = format(new Date(), "yyyy-MM-dd");
  
  const { 
    getEntriesForDate, 
    logSkinCondition, 
    logMood, 
    logFlow, 
    addEntry 
  } = useTrackingStore();
  
  const [notes, setNotes] = useState("");
  const todayEntries = getEntriesForDate(today);
  const todayEntry = todayEntries[0];

  const handleSkinConditionSelect = (condition: SkinCondition) => {
    logSkinCondition(today, condition);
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
    <View className="bg-white rounded-2xl p-6 mb-6 shadow-card">
      <Text className="text-xl font-bold text-warm-800 mb-5">
        How's your skin today?
      </Text>
      
      <View className="flex-row flex-wrap gap-3">
        {skinConditions.map((condition) => {
          const isSelected = todayEntry?.skinCondition === condition.id;
          return (
            <Pressable
              key={condition.id}
              onPress={() => handleSkinConditionSelect(condition.id)}
              className={`flex-1 min-w-[100px] p-5 rounded-xl border-2 items-center min-h-[88px] justify-center ${
                isSelected 
                  ? "border-blush-400 bg-blush-50" 
                  : "border-pearl-300 bg-white"
              }`}
            >
              <View 
                className="w-12 h-12 rounded-xl items-center justify-center mb-3"
                style={{ backgroundColor: condition.color }}
              >
                <Ionicons name={condition.icon as any} size={24} color="white" />
              </View>
              <Text className={`text-sm font-bold ${
                isSelected ? "text-blush-600" : "text-warm-700"
              }`}>
                {condition.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const renderMoodSelector = () => (
    <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
      <Text className="text-lg font-semibold text-pearl-800 mb-4">
        How are you feeling?
      </Text>
      
      <View className="flex-row justify-between">
        {moodLevels.map((mood) => {
          const isSelected = todayEntry?.mood === mood.level;
          return (
            <Pressable
              key={mood.level}
              onPress={() => handleMoodSelect(mood.level)}
              className={`w-16 h-16 rounded-full border-2 items-center justify-center ${
                isSelected 
                  ? "border-blush-400 bg-blush-50" 
                  : "border-pearl-300 bg-white"
              }`}
            >
              <View 
                className="w-8 h-8 rounded-full items-center justify-center"
                style={{ backgroundColor: mood.color }}
              >
                <Ionicons name={mood.icon as any} size={16} color="white" />
              </View>
            </Pressable>
          );
        })}
      </View>
      
      <View className="flex-row justify-between mt-2">
        {moodLevels.map((mood) => (
          <Text key={mood.level} className="text-xs text-pearl-600 text-center w-16">
            {mood.label}
          </Text>
        ))}
      </View>
    </View>
  );

  const renderFlowSelector = () => (
    <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
      <Text className="text-lg font-semibold text-pearl-800 mb-4">
        Period flow today?
      </Text>
      
      <View className="space-y-3">
        {flowLevels.map((flow) => {
          const isSelected = todayEntry?.flow === flow.id;
          return (
            <Pressable
              key={flow.id}
              onPress={() => handleFlowSelect(flow.id)}
              className={`flex-row items-center p-4 rounded-2xl border-2 ${
                isSelected 
                  ? "border-blush-400 bg-blush-50" 
                  : "border-pearl-300 bg-white"
              }`}
            >
              <View className="flex-row mr-4">
                {Array.from({ length: 4 }, (_, i) => (
                  <View
                    key={i}
                    className="w-2 h-2 rounded-full mr-1"
                    style={{
                      backgroundColor: i < flow.dots ? flow.color : "#e5e7eb"
                    }}
                  />
                ))}
              </View>
              <Text className={`font-medium ${
                isSelected ? "text-blush-600" : "text-pearl-700"
              }`}>
                {flow.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const renderNotesSection = () => (
    <View className="bg-white rounded-3xl p-6 mb-6 shadow-soft">
      <Text className="text-lg font-semibold text-pearl-800 mb-4">
        Notes & Observations
      </Text>
      
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="How did your skin feel today? Any changes you noticed?"
        placeholderTextColor="#9e9e9e"
        multiline
        numberOfLines={4}
        className="bg-pearl-50 rounded-2xl p-4 text-pearl-800 mb-4"
        textAlignVertical="top"
      />
      
      {todayEntry?.notes && (
        <View className="bg-pearl-50 rounded-2xl p-4 mb-4">
          <Text className="text-pearl-700">{todayEntry.notes}</Text>
        </View>
      )}
      
      <Pressable
        onPress={handleSaveNotes}
        disabled={!notes.trim()}
        className={`rounded-2xl px-6 py-3 items-center ${
          notes.trim() ? "bg-blush-400" : "bg-pearl-300"
        }`}
      >
        <Text className={`font-medium ${
          notes.trim() ? "text-white" : "text-pearl-500"
        }`}>
          Save Notes
        </Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-pearl-50">
      <ScrollView className="flex-1 px-6" style={{ paddingTop: insets.top }}>
        <View className="py-6">
          <Text className="text-4xl font-bold text-warm-800 mb-3">
            Daily Check-in
          </Text>
          <Text className="text-lg text-warm-600 font-medium">
            {format(new Date(), "EEEE, MMMM d")}
          </Text>
        </View>
        
        {renderSkinConditionSelector()}
        {renderMoodSelector()}
        {renderFlowSelector()}
        {renderNotesSection()}
      </ScrollView>
    </SafeAreaView>
  );
}