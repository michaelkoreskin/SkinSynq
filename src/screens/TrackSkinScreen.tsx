import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { AuraBackground } from "../components/ui";
import { useTrackingStore } from "../state/trackingStore";
import { SkinCondition } from "../types";

export default function TrackSkinScreen() {
  const navigation = useNavigation();
  const today = format(new Date(), "yyyy-MM-dd");
  const { addEntry, getEntriesForDate } = useTrackingStore();
  const todayEntry = getEntriesForDate(today)[0];

  const [selectedConditions, setSelectedConditions] = useState<SkinCondition[]>(
    todayEntry?.skinConditions || []
  );

  const skinConditions: { id: SkinCondition; label: string; icon: string; color: string }[] = [
    { id: "clear", label: "OK", icon: "checkmark-circle", color: "#013220" },
    { id: "dry", label: "Dry", icon: "thermometer-outline", color: "#f59e0b" },
    { id: "oily", label: "Oily", icon: "water", color: "#3b82f6" },
    { id: "breakout", label: "Breaking Out", icon: "alert-circle", color: "#ef4444" },
    { id: "sensitive", label: "Itchy", icon: "hand-left-outline", color: "#f97316" },
    { id: "irritated", label: "Redness", icon: "flame", color: "#dc2626" },
  ];

  const toggleCondition = (condition: SkinCondition) => {
    setSelectedConditions(prev =>
      prev.includes(condition) ? prev.filter(c => c !== condition) : [...prev, condition]
    );
  };

  const handleSave = () => {
    addEntry({
      date: today,
      skinConditions: selectedConditions,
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
            Track Skin
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 16 }}>
            How's your skin today?
          </Text>
          <Text style={{ fontSize: 14, color: "#78716c", marginBottom: 24 }}>
            Select all that apply
          </Text>

          {/* Skin Conditions Grid */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 32 }}>
            {skinConditions.map((condition) => {
              const isSelected = selectedConditions.includes(condition.id);
              return (
                <Pressable
                  key={condition.id}
                  onPress={() => toggleCondition(condition.id)}
                  style={{
                    width: "47%",
                    aspectRatio: 1,
                    backgroundColor: isSelected ? `${condition.color}15` : "white",
                    borderRadius: 16,
                    borderWidth: 2,
                    borderColor: isSelected ? condition.color : "#e5e5e5",
                    padding: 16,
                    alignItems: "center",
                    justifyContent: "center",
                    shadowColor: isSelected ? condition.color : "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: isSelected ? 0.2 : 0.05,
                    shadowRadius: 8,
                    elevation: isSelected ? 3 : 1,
                  }}
                >
                  <Ionicons
                    name={condition.icon as any}
                    size={40}
                    color={isSelected ? condition.color : "#78716c"}
                    style={{ marginBottom: 12 }}
                  />
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: isSelected ? condition.color : "#013220",
                      textAlign: "center",
                    }}
                  >
                    {condition.label}
                  </Text>
                  {isSelected && (
                    <View
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        width: 24,
                        height: 24,
                        borderRadius: 12,
                        backgroundColor: condition.color,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Ionicons name="checkmark" size={16} color="white" />
                    </View>
                  )}
                </Pressable>
              );
            })}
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
              Save Skin Condition
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </AuraBackground>
  );
}
