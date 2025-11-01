import React, { useState, useEffect } from "react";
import { View, Text, Pressable, Modal, ScrollView, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { SkinCondition, MoodLevel, FlowLevel } from "../../types";
import { useTrackingStore } from "../../state/trackingStore";
import { useUserStore } from "../../state/userStore";

interface DayDetailModalProps {
  date: Date | null;
  visible: boolean;
  onClose: () => void;
}

const skinConditions: { id: SkinCondition; label: string; color: string; emoji: string }[] = [
  { id: "clear", label: "Clear", color: "#10b981", emoji: "" },
  { id: "breakout", label: "Breakout", color: "#ef4444", emoji: "" },
  { id: "dry", label: "Dry", color: "#f59e0b", emoji: "" },
  { id: "oily", label: "Oily", color: "#3b82f6", emoji: "" },
  { id: "sensitive", label: "Sensitive", color: "#f97316", emoji: "" },
  { id: "irritated", label: "Irritated", color: "#dc2626", emoji: "" },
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

export function DayDetailModal({ date, visible, onClose }: DayDetailModalProps) {
  const [selectedSkinCondition, setSelectedSkinCondition] = useState<SkinCondition | undefined>();
  const [selectedMood, setSelectedMood] = useState<MoodLevel | undefined>();
  const [selectedFlow, setSelectedFlow] = useState<FlowLevel | undefined>();
  const [isPeriodStart, setIsPeriodStart] = useState(false);
  const [notes, setNotes] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  const { getEntriesForDate, addEntry, updateEntry, logPeriodStart } = useTrackingStore();
  const { setLastPeriodDate } = useUserStore();

  const dateString = date ? format(date, "yyyy-MM-dd") : "";
  const existingEntry = date ? getEntriesForDate(dateString)[0] : null;

  // Load existing data when modal opens
  useEffect(() => {
    if (visible && existingEntry) {
      setSelectedSkinCondition(existingEntry.skinCondition);
      setSelectedMood(existingEntry.mood);
      setSelectedFlow(existingEntry.flow);
      setNotes(existingEntry.notes || "");
      setIsPeriodStart(false); // Reset period start flag
      setHasChanges(false);
    } else if (visible) {
      // Reset form for new entry
      setSelectedSkinCondition(undefined);
      setSelectedMood(undefined);
      setSelectedFlow(undefined);
      setNotes("");
      setIsPeriodStart(false);
      setHasChanges(false);
    }
  }, [visible, existingEntry]);

  const handleSave = () => {
    if (!date) return;

    const entryData = {
      date: dateString,
      skinCondition: selectedSkinCondition,
      mood: selectedMood,
      flow: selectedFlow,
      notes: notes.trim() || undefined,
    };

    if (existingEntry) {
      updateEntry(existingEntry.id, entryData);
    } else {
      addEntry(entryData);
    }

    // Handle period start date update
    if (isPeriodStart && selectedFlow) {
      logPeriodStart(dateString);
      setLastPeriodDate(dateString);
    }

    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const markChange = () => {
    setHasChanges(true);
  };

  if (!date) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleCancel}
    >
      <SafeAreaView className="flex-1 bg-blush-50">
        <View className="flex-1">
          {/* Header */}
          <View className="flex-row items-center justify-between p-6 border-b border-blush-100">
            <Pressable onPress={handleCancel} className="p-2">
              <Ionicons name="close" size={24} color="#78716c" />
            </Pressable>
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-black">
                {format(date, "MMMM d, yyyy")}
              </Text>
              <Text className="text-sm text-black/70">
                {format(date, "EEEE")}
              </Text>
            </View>
            <Pressable 
              onPress={handleSave}
              className={`px-4 py-2 rounded-full ${
                hasChanges || selectedSkinCondition || selectedMood || selectedFlow || notes.trim() || isPeriodStart
                  ? "bg-aura-400" 
                  : "bg-stone-300"
              }`}
            >
              <Text className={`font-semibold ${
                hasChanges || selectedSkinCondition || selectedMood || selectedFlow || notes.trim() || isPeriodStart
                  ? "text-white" 
                  : "text-stone-500"
              }`}>
                Save
              </Text>
            </Pressable>
          </View>

          <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
            {/* Period Tracking */}
            <View className="bg-white rounded-2xl p-6 mb-6 mt-6">
              <Text className="text-lg font-bold text-black mb-4">
                Period Tracking
              </Text>
              
              {/* Period Start Toggle */}
              <Pressable
                onPress={() => {
                  setIsPeriodStart(!isPeriodStart);
                  markChange();
                }}
                className={`flex-row items-center p-4 rounded-xl mb-4 ${
                  isPeriodStart ? "bg-red-50 border-2 border-red-200" : "bg-stone-50 border-2 border-stone-200"
                }`}
              >
                <View className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${
                  isPeriodStart ? "border-red-400 bg-red-400" : "border-stone-400"
                }`}>
                  {isPeriodStart && (
                    <Ionicons name="checkmark" size={16} color="white" />
                  )}
                </View>
                <Text className={`font-medium ${isPeriodStart ? "text-red-700" : "text-black"}`}>
                  Period started today
                </Text>
              </Pressable>

              {/* Flow Level */}
              <Text className="font-semibold text-black mb-3">Flow Level</Text>
              <View className="space-y-3">
                {flowLevels.map((flow) => (
                  <Pressable
                    key={flow.id}
                    onPress={() => {
                      setSelectedFlow(selectedFlow === flow.id ? undefined : flow.id);
                      markChange();
                    }}
                    className={`flex-row items-center p-3 rounded-xl ${
                      selectedFlow === flow.id 
                        ? "bg-red-50 border-2 border-red-200" 
                        : "bg-stone-50 border-2 border-stone-200"
                    }`}
                  >
                    <View className="flex-row mr-4">
                      {Array.from({ length: 4 }, (_, i) => (
                        <View
                          key={i}
                          className="w-2 h-2 rounded-full mr-1"
                          style={{
                            backgroundColor: i < flow.dots ? flow.color : "#e7e5e4"
                          }}
                        />
                      ))}
                    </View>
                    <Text className={`font-medium ${
                      selectedFlow === flow.id ? "text-red-700" : "text-black"
                    }`}>
                      {flow.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Skin Condition */}
            <View className="bg-white rounded-2xl p-6 mb-6">
              <Text className="text-lg font-bold text-black mb-4">
                Skin Condition
              </Text>
              <View className="flex-row flex-wrap gap-3">
                {skinConditions.map((condition) => (
                  <Pressable
                    key={condition.id}
                    onPress={() => {
                      setSelectedSkinCondition(
                        selectedSkinCondition === condition.id ? undefined : condition.id
                      );
                      markChange();
                    }}
                    className={`flex-1 min-w-[100px] p-4 rounded-xl border-2 items-center ${
                      selectedSkinCondition === condition.id
                        ? "border-aura-400 bg-aura-50"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: condition.color, marginBottom: 8 }} />
                    <Text className={`text-sm font-medium text-center ${
                      selectedSkinCondition === condition.id ? "text-aura-700" : "text-black"
                    }`}>
                      {condition.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Mood */}
            <View className="bg-white rounded-2xl p-6 mb-6">
              <Text className="text-lg font-bold text-black mb-4">
                Mood
              </Text>
              <View className="flex-row justify-between px-2">
                {moodLevels.map((mood) => (
                  <Pressable
                    key={mood.level}
                    onPress={() => {
                      setSelectedMood(selectedMood === mood.level ? undefined : mood.level);
                      markChange();
                    }}
                    className={`w-16 h-16 rounded-xl border-2 items-center justify-center ${
                      selectedMood === mood.level
                        ? "border-aura-400 bg-aura-50"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: mood.color }} />
                  </Pressable>
                ))}
              </View>
              <View className="flex-row justify-between mt-3 px-2">
                {moodLevels.map((mood) => (
                  <Text key={mood.level} className="text-xs text-center w-16 text-black">
                    {mood.label}
                  </Text>
                ))}
              </View>
            </View>

            {/* Notes */}
            <View className="bg-white rounded-2xl p-6 mb-8">
              <Text className="text-lg font-bold text-black mb-4">
                Notes & Observations
              </Text>
              <TextInput
                value={notes}
                onChangeText={(text) => {
                  setNotes(text);
                  markChange();
                }}
                placeholder="How did you feel today? Any symptoms or observations..."
                placeholderTextColor="#a8a29e"
                multiline
                numberOfLines={4}
                className="bg-stone-50 rounded-xl p-4 text-black border-2 border-stone-200 text-base"
                textAlignVertical="top"
              />
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </Modal>
  );
}