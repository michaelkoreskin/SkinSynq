import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { AuraBackground } from "../components/ui";
import { useTrackingStore } from "../state/trackingStore";

type PainLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
type PainLocation = "head" | "chest" | "abdomen" | "back" | "legs" | "joints" | "other";
type Feeling = "happy" | "sad" | "anxious" | "irritable" | "tired" | "energized" | "calm" | "stressed";
type Digestion = "bloating" | "heartburn" | "ok" | "nausea" | "constipation" | "diarrhea";

export default function TrackSymptomsScreen() {
  const navigation = useNavigation();
  const today = format(new Date(), "yyyy-MM-dd");
  const { addEntry, getEntriesForDate } = useTrackingStore();
  const todayEntry = getEntriesForDate(today)[0];

  const [painLevel, setPainLevel] = useState<PainLevel>(todayEntry?.painLevel || 0);
  const [painLocation, setPainLocation] = useState<PainLocation | undefined>(todayEntry?.painLocation);
  const [feelings, setFeelings] = useState<Feeling[]>(todayEntry?.feelings || []);
  const [hasHotFlash, setHasHotFlash] = useState(todayEntry?.hasHotFlash || false);
  const [digestion, setDigestion] = useState<Digestion[]>(todayEntry?.digestion || []);

  const painLocations: { id: PainLocation; label: string; icon: string }[] = [
    { id: "head", label: "Head", icon: "skull-outline" },
    { id: "chest", label: "Chest", icon: "heart-outline" },
    { id: "abdomen", label: "Abdomen", icon: "body-outline" },
    { id: "back", label: "Back", icon: "person-outline" },
    { id: "legs", label: "Legs", icon: "walk-outline" },
    { id: "joints", label: "Joints", icon: "git-compare-outline" },
    { id: "other", label: "Other", icon: "ellipsis-horizontal" },
  ];

  const feelingsOptions: { id: Feeling; label: string; icon: string; color: string }[] = [
    { id: "happy", label: "Happy", icon: "happy-outline", color: "#10b981" },
    { id: "sad", label: "Sad", icon: "sad-outline", color: "#3b82f6" },
    { id: "anxious", label: "Anxious", icon: "alert-circle-outline", color: "#f59e0b" },
    { id: "irritable", label: "Irritable", icon: "flame-outline", color: "#ef4444" },
    { id: "tired", label: "Tired", icon: "moon-outline", color: "#6366f1" },
    { id: "energized", label: "Energized", icon: "flash-outline", color: "#eab308" },
    { id: "calm", label: "Calm", icon: "leaf-outline", color: "#059669" },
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

  const toggleFeeling = (feeling: Feeling) => {
    setFeelings(prev =>
      prev.includes(feeling) ? prev.filter(f => f !== feeling) : [...prev, feeling]
    );
  };

  const toggleDigestion = (dig: Digestion) => {
    setDigestion(prev =>
      prev.includes(dig) ? prev.filter(d => d !== dig) : [...prev, dig]
    );
  };

  const handleSave = () => {
    addEntry({
      date: today,
      painLevel,
      painLocation,
      feelings,
      hasHotFlash,
      digestion,
    });
    navigation.goBack();
  };

  return (
    <AuraBackground variant="soft">
      <View style={{ flex: 1, paddingTop: 60 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingVertical: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Pressable onPress={() => navigation.goBack()} style={{ padding: 8 }}>
            <Ionicons name="arrow-back" size={24} color="#013220" />
          </Pressable>
          <Text style={{ fontSize: 20, fontWeight: "600", color: "#013220", fontFamily: "Georgia" }}>
            Track Symptoms
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Pain Level */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
              Pain Level
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                <Pressable
                  key={level}
                  onPress={() => setPainLevel(level as PainLevel)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: painLevel === level ? "#ef4444" : "white",
                    borderWidth: 2,
                    borderColor: painLevel === level ? "#ef4444" : "#e5e5e5",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontSize: 10, fontWeight: "600", color: painLevel === level ? "white" : "#78716c" }}>
                    {level}
                  </Text>
                </Pressable>
              ))}
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ fontSize: 12, color: "#78716c" }}>No pain</Text>
              <Text style={{ fontSize: 12, color: "#78716c" }}>Worst pain</Text>
            </View>
          </View>

          {/* Pain Location */}
          {painLevel > 0 && (
            <View style={{ marginBottom: 32 }}>
              <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
                Where is the pain?
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {painLocations.map((location) => (
                  <Pressable
                    key={location.id}
                    onPress={() => setPainLocation(location.id)}
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      borderRadius: 20,
                      backgroundColor: painLocation === location.id ? "#ef444415" : "white",
                      borderWidth: 2,
                      borderColor: painLocation === location.id ? "#ef4444" : "#e5e5e5",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Ionicons
                      name={location.icon as any}
                      size={16}
                      color={painLocation === location.id ? "#ef4444" : "#78716c"}
                      style={{ marginRight: 6 }}
                    />
                    <Text style={{ fontSize: 14, fontWeight: "500", color: painLocation === location.id ? "#ef4444" : "#013220" }}>
                      {location.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* Feelings */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
              How are you feeling?
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {feelingsOptions.map((feeling) => (
                <Pressable
                  key={feeling.id}
                  onPress={() => toggleFeeling(feeling.id)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 20,
                    backgroundColor: feelings.includes(feeling.id) ? `${feeling.color}15` : "white",
                    borderWidth: 2,
                    borderColor: feelings.includes(feeling.id) ? feeling.color : "#e5e5e5",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name={feeling.icon as any}
                    size={16}
                    color={feelings.includes(feeling.id) ? feeling.color : "#78716c"}
                    style={{ marginRight: 6 }}
                  />
                  <Text style={{ fontSize: 14, fontWeight: "500", color: feelings.includes(feeling.id) ? feeling.color : "#013220" }}>
                    {feeling.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Hot Flashes */}
          <View style={{ marginBottom: 32 }}>
            <Pressable
              onPress={() => setHasHotFlash(!hasHotFlash)}
              style={{
                backgroundColor: "white",
                borderRadius: 12,
                padding: 16,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                borderWidth: 2,
                borderColor: hasHotFlash ? "#f59e0b" : "#e5e5e5",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons name="flame" size={24} color={hasHotFlash ? "#f59e0b" : "#78716c"} style={{ marginRight: 12 }} />
                <Text style={{ fontSize: 16, fontWeight: "500", color: "#013220" }}>
                  Hot Flash
                </Text>
              </View>
              {hasHotFlash && <Ionicons name="checkmark-circle" size={24} color="#f59e0b" />}
            </Pressable>
          </View>

          {/* Digestion */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
              Digestion
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {digestionOptions.map((dig) => (
                <Pressable
                  key={dig.id}
                  onPress={() => toggleDigestion(dig.id)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                    borderRadius: 20,
                    backgroundColor: digestion.includes(dig.id) ? "#10b98115" : "white",
                    borderWidth: 2,
                    borderColor: digestion.includes(dig.id) ? "#10b981" : "#e5e5e5",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name={dig.icon as any}
                    size={16}
                    color={digestion.includes(dig.id) ? "#10b981" : "#78716c"}
                    style={{ marginRight: 6 }}
                  />
                  <Text style={{ fontSize: 14, fontWeight: "500", color: digestion.includes(dig.id) ? "#10b981" : "#013220" }}>
                    {dig.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Save Button */}
          <Pressable
            onPress={handleSave}
            style={{
              backgroundColor: "#013220",
              borderRadius: 12,
              padding: 16,
              alignItems: "center",
              marginBottom: 32,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>
              Save Symptoms
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </AuraBackground>
  );
}
