import React, { useState, useEffect } from "react";
import { View, Text, Pressable, Modal, ScrollView, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { SkinCondition, MoodLevel, FlowLevel, PainLevel, PainLocation, Feeling, Digestion, Discharge } from "../../types";
import { useTrackingStore } from "../../state/trackingStore";
import { useUserStore } from "../../state/userStore";

interface DayDetailModalProps {
  date: Date | null;
  visible: boolean;
  onClose: () => void;
}

const skinConditions: { id: SkinCondition; label: string; color: string; icon: string }[] = [
  { id: "clear", label: "Clear", color: "#013220", icon: "sparkles" },
  { id: "breakout", label: "Breakout", color: "#ef4444", icon: "alert-circle" },
  { id: "dry", label: "Dry", color: "#f59e0b", icon: "snow-outline" },
  { id: "oily", label: "Oily", color: "#3b82f6", icon: "water" },
  { id: "sensitive", label: "Sensitive", color: "#f97316", icon: "warning" },
  { id: "irritated", label: "Irritated", color: "#dc2626", icon: "flame" },
];

const moodLevels: { level: MoodLevel; label: string; color: string; icon: string }[] = [
  { level: 1, label: "Terrible", color: "#dc2626", icon: "skull" },
  { level: 2, label: "Poor", color: "#f97316", icon: "sad" },
  { level: 3, label: "Okay", color: "#f59e0b", icon: "remove-circle" },
  { level: 4, label: "Good", color: "#013220", icon: "happy" },
  { level: 5, label: "Great", color: "#013220", icon: "heart" },
];

const flowLevels: { id: FlowLevel; label: string; color: string; dots: number }[] = [
  { id: "spotting", label: "Spotting", color: "#fca5a5", dots: 1 },
  { id: "light", label: "Light", color: "#f87171", dots: 2 },
  { id: "medium", label: "Medium", color: "#ef4444", dots: 3 },
  { id: "heavy", label: "Heavy", color: "#dc2626", dots: 4 },
];

const painLocationOptions: { id: PainLocation; label: string; icon: string }[] = [
  { id: "head", label: "Head", icon: "skull-outline" },
  { id: "chest", label: "Chest", icon: "heart-outline" },
  { id: "abdomen", label: "Abdomen", icon: "body-outline" },
  { id: "back", label: "Back", icon: "person-outline" },
  { id: "legs", label: "Legs", icon: "walk-outline" },
  { id: "joints", label: "Joints", icon: "git-compare-outline" },
  { id: "other", label: "Other", icon: "ellipsis-horizontal" },
];

const feelingsOptions: { id: Feeling; label: string; icon: string; color: string }[] = [
  { id: "happy", label: "Happy", icon: "happy-outline", color: "#013220" },
  { id: "sad", label: "Sad", icon: "sad-outline", color: "#3b82f6" },
  { id: "anxious", label: "Anxious", icon: "alert-circle-outline", color: "#f59e0b" },
  { id: "irritable", label: "Irritable", icon: "flame-outline", color: "#ef4444" },
  { id: "tired", label: "Tired", icon: "moon-outline", color: "#6366f1" },
  { id: "energized", label: "Energized", icon: "flash-outline", color: "#eab308" },
  { id: "calm", label: "Calm", icon: "leaf-outline", color: "#013220" },
  { id: "stressed", label: "Stressed", icon: "warning-outline", color: "#dc2626" },
];

const digestionOptions: { id: Digestion; label: string; icon: string }[] = [
  { id: "ok", label: "OK", icon: "checkmark-circle-outline" },
  { id: "bloating", label: "Bloating", icon: "balloon-outline" },
  { id: "heartburn", label: "Heartburn", icon: "flame-outline" },
  { id: "nausea", label: "Nausea", icon: "color-wand-outline" },
  { id: "constipation", label: "Constipation", icon: "stop-circle-outline" },
  { id: "diarrhea", label: "Diarrhea", icon: "water-outline" },
];

const dischargeOptions: { id: Discharge; label: string; icon: string; description: string }[] = [
  { id: "none", label: "None", icon: "close-circle-outline", description: "No discharge" },
  { id: "sticky", label: "Sticky", icon: "water-outline", description: "Thick, sticky" },
  { id: "creamy", label: "Creamy", icon: "ellipse-outline", description: "Lotion-like" },
  { id: "eggwhite", label: "Egg White", icon: "egg-outline", description: "Clear, stretchy" },
  { id: "atypical", label: "Atypical", icon: "alert-circle-outline", description: "Unusual" },
];

export function DayDetailModal({ date, visible, onClose }: DayDetailModalProps) {
  const [selectedSkinConditions, setSelectedSkinConditions] = useState<SkinCondition[]>([]);
  const [selectedMood, setSelectedMood] = useState<MoodLevel | undefined>();
  const [selectedFlow, setSelectedFlow] = useState<FlowLevel | undefined>();
  const [isPeriodStart, setIsPeriodStart] = useState(false);
  const [notes, setNotes] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  // New symptom tracking state
  const [painLevel, setPainLevel] = useState<PainLevel>(0);
  const [painLocations, setPainLocations] = useState<PainLocation[]>([]);
  const [feelings, setFeelings] = useState<Feeling[]>([]);
  const [hasHotFlash, setHasHotFlash] = useState(false);
  const [digestion, setDigestion] = useState<Digestion[]>([]);
  const [discharge, setDischarge] = useState<Discharge | undefined>();

  const { getEntriesForDate, addEntry, updateEntry, logPeriodStart } = useTrackingStore();
  const { setLastPeriodDate } = useUserStore();

  const dateString = date ? format(date, "yyyy-MM-dd") : "";
  const existingEntry = date ? getEntriesForDate(dateString)[0] : null;

  // Load existing data when modal opens
  useEffect(() => {
    if (visible && existingEntry) {
      setSelectedSkinConditions(existingEntry.skinConditions || (existingEntry.skinCondition ? [existingEntry.skinCondition] : []));
      setSelectedMood(existingEntry.mood);
      setSelectedFlow(existingEntry.flow);
      setNotes(existingEntry.notes || "");
      setPainLevel(existingEntry.painLevel || 0);
      setPainLocations(existingEntry.painLocation ? [existingEntry.painLocation] : []);
      setFeelings(existingEntry.feelings || []);
      setHasHotFlash(existingEntry.hasHotFlash || false);
      setDigestion(existingEntry.digestion || []);
      setDischarge(existingEntry.discharge);
      setIsPeriodStart(false); // Reset period start flag
      setHasChanges(false);
    } else if (visible) {
      // Reset form for new entry
      setSelectedSkinConditions([]);
      setSelectedMood(undefined);
      setSelectedFlow(undefined);
      setNotes("");
      setPainLevel(0);
      setPainLocations([]);
      setFeelings([]);
      setHasHotFlash(false);
      setDigestion([]);
      setDischarge(undefined);
      setIsPeriodStart(false);
      setHasChanges(false);
    }
  }, [visible, existingEntry]);

  const handleSave = () => {
    if (!date) return;

    const entryData = {
      date: dateString,
      skinCondition: selectedSkinConditions[0], // For backward compatibility
      skinConditions: selectedSkinConditions,
      mood: selectedMood,
      flow: selectedFlow,
      painLevel,
      painLocation: painLocations[0], // For backward compatibility
      painLocations,
      feelings,
      hasHotFlash,
      digestion,
      discharge,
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

  const toggleSkinCondition = (conditionId: SkinCondition) => {
    setSelectedSkinConditions(prev =>
      prev.includes(conditionId)
        ? prev.filter(c => c !== conditionId)
        : [...prev, conditionId]
    );
    markChange();
  };

  const togglePainLocation = (locationId: PainLocation) => {
    setPainLocations(prev =>
      prev.includes(locationId)
        ? prev.filter(l => l !== locationId)
        : [...prev, locationId]
    );
    markChange();
  };

  const toggleFeeling = (feelingId: Feeling) => {
    setFeelings(prev =>
      prev.includes(feelingId)
        ? prev.filter(f => f !== feelingId)
        : [...prev, feelingId]
    );
    markChange();
  };

  const toggleDigestion = (digestionId: Digestion) => {
    setDigestion(prev =>
      prev.includes(digestionId)
        ? prev.filter(d => d !== digestionId)
        : [...prev, digestionId]
    );
    markChange();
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
                hasChanges || selectedSkinConditions.length > 0 || selectedMood || selectedFlow || notes.trim() || isPeriodStart || painLevel > 0 || painLocations.length > 0 || feelings.length > 0 || hasHotFlash || digestion.length > 0 || discharge
                  ? "bg-[#013220]/100"
                  : "bg-stone-300"
              }`}
            >
              <Text className="font-semibold text-black">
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

              {/* Discharge */}
              <Text className="font-semibold text-black mb-3 mt-6">Discharge</Text>
              <View className="space-y-3">
                {dischargeOptions.map((option) => (
                  <Pressable
                    key={option.id}
                    onPress={() => {
                      setDischarge(discharge === option.id ? undefined : option.id);
                      markChange();
                    }}
                    className={`flex-row items-center justify-between p-3 rounded-xl ${
                      discharge === option.id
                        ? "bg-aura-50 border-2 border-aura-200"
                        : "bg-stone-50 border-2 border-stone-200"
                    }`}
                  >
                    <View className="flex-row items-center">
                      <Ionicons
                        name={option.icon as any}
                        size={20}
                        color={discharge === option.id ? "#9c6fe4" : "#78716c"}
                        style={{ marginRight: 12 }}
                      />
                      <Text className={`font-medium ${
                        discharge === option.id ? "text-aura-700" : "text-black"
                      }`}>
                        {option.label}
                      </Text>
                    </View>
                    <Text className={`text-xs ${
                      discharge === option.id ? "text-aura-600" : "text-black/50"
                    }`}>
                      {option.description}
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
                    onPress={() => toggleSkinCondition(condition.id)}
                    className={`flex-1 min-w-[100px] p-4 rounded-xl border-2 items-center ${
                      selectedSkinConditions.includes(condition.id)
                        ? "border-[#013220]/100 bg-[#013220]/10"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <Ionicons
                      name={condition.icon as any}
                      size={24}
                      color={condition.color}
                      style={{ marginBottom: 8 }}
                    />
                    <Text className={`text-sm font-medium text-center ${
                      selectedSkinConditions.includes(condition.id) ? "text-[#013220]" : "text-black"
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
                        ? "border-[#013220]/100 bg-[#013220]/10"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <Ionicons
                      name={mood.icon as any}
                      size={28}
                      color={mood.color}
                    />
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

            {/* Pain Level */}
            <View className="bg-white rounded-2xl p-6 mb-6">
              <Text className="text-lg font-bold text-black mb-4">
                Pain Level
              </Text>
              <View className="flex-row items-center justify-between mb-4">
                <Text className="text-sm text-black/70">None</Text>
                <Text className="text-sm text-black/70">Severe</Text>
              </View>
              <View className="flex-row justify-between">
                {Array.from({ length: 11 }, (_, i) => (
                  <Pressable
                    key={i}
                    onPress={() => {
                      setPainLevel(i as PainLevel);
                      markChange();
                    }}
                    className={`w-8 h-12 rounded-xl border-2 items-center justify-center ${
                      painLevel === i
                        ? "border-[#013220]/100 bg-[#013220]/10"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <Text className={`text-sm font-semibold ${
                      painLevel === i ? "text-[#013220]" : "text-black/50"
                    }`}>
                      {i}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Pain Location (only show if pain level > 0) */}
            {painLevel > 0 && (
              <View className="bg-white rounded-2xl p-6 mb-6">
                <Text className="text-lg font-bold text-black mb-4">
                  Pain Location
                </Text>
                <View className="flex-row flex-wrap gap-3">
                  {painLocationOptions.map((location) => (
                    <Pressable
                      key={location.id}
                      onPress={() => togglePainLocation(location.id)}
                      className={`flex-1 min-w-[100px] p-4 rounded-xl border-2 items-center ${
                        painLocations.includes(location.id)
                          ? "border-[#013220]/100 bg-[#013220]/10"
                          : "border-stone-200 bg-stone-50"
                      }`}
                    >
                      <Ionicons
                        name={location.icon as any}
                        size={24}
                        color={painLocations.includes(location.id) ? "#013220" : "#78716c"}
                      />
                      <Text className={`text-sm font-medium text-center mt-2 ${
                        painLocations.includes(location.id) ? "text-[#013220]" : "text-black"
                      }`}>
                        {location.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            {/* Feelings */}
            <View className="bg-white rounded-2xl p-6 mb-6">
              <Text className="text-lg font-bold text-black mb-4">
                How are you feeling?
              </Text>
              <View className="flex-row flex-wrap gap-3">
                {feelingsOptions.map((feeling) => (
                  <Pressable
                    key={feeling.id}
                    onPress={() => toggleFeeling(feeling.id)}
                    className={`flex-1 min-w-[100px] p-4 rounded-xl border-2 items-center ${
                      feelings.includes(feeling.id)
                        ? "border-aura-400 bg-aura-50"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <Ionicons
                      name={feeling.icon as any}
                      size={24}
                      color={feelings.includes(feeling.id) ? feeling.color : "#78716c"}
                    />
                    <Text className={`text-sm font-medium text-center mt-2 ${
                      feelings.includes(feeling.id) ? "text-aura-700" : "text-black"
                    }`}>
                      {feeling.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Hot Flash */}
            <View className="bg-white rounded-2xl p-6 mb-6">
              <Text className="text-lg font-bold text-black mb-4">
                Symptoms
              </Text>
              <Pressable
                onPress={() => {
                  setHasHotFlash(!hasHotFlash);
                  markChange();
                }}
                className={`flex-row items-center p-4 rounded-xl ${
                  hasHotFlash ? "bg-orange-50 border-2 border-orange-200" : "bg-stone-50 border-2 border-stone-200"
                }`}
              >
                <View className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${
                  hasHotFlash ? "border-orange-400 bg-orange-400" : "border-stone-400"
                }`}>
                  {hasHotFlash && (
                    <Ionicons name="checkmark" size={16} color="white" />
                  )}
                </View>
                <Ionicons
                  name="flame-outline"
                  size={24}
                  color={hasHotFlash ? "#f97316" : "#78716c"}
                  style={{ marginRight: 8 }}
                />
                <Text className={`font-medium ${hasHotFlash ? "text-orange-700" : "text-black"}`}>
                  Hot Flash
                </Text>
              </Pressable>
            </View>

            {/* Digestion */}
            <View className="bg-white rounded-2xl p-6 mb-6">
              <Text className="text-lg font-bold text-black mb-4">
                Digestion
              </Text>
              <View className="flex-row flex-wrap gap-3">
                {digestionOptions.map((option) => (
                  <Pressable
                    key={option.id}
                    onPress={() => toggleDigestion(option.id)}
                    className={`flex-1 min-w-[100px] p-4 rounded-xl border-2 items-center ${
                      digestion.includes(option.id)
                        ? "border-aura-400 bg-aura-50"
                        : "border-stone-200 bg-stone-50"
                    }`}
                  >
                    <Ionicons
                      name={option.icon as any}
                      size={24}
                      color={digestion.includes(option.id) ? "#9c6fe4" : "#78716c"}
                    />
                    <Text className={`text-sm font-medium text-center mt-2 ${
                      digestion.includes(option.id) ? "text-aura-700" : "text-black"
                    }`}>
                      {option.label}
                    </Text>
                  </Pressable>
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