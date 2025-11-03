import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { AuraBackground } from "../components/ui";
import { useTrackingStore } from "../state/trackingStore";
import { Discharge, FlowIntensity, SpottingColor } from "../types";

export default function TrackPeriodScreen() {
  const navigation = useNavigation();
  const today = format(new Date(), "yyyy-MM-dd");
  const { addEntry, getEntriesForDate } = useTrackingStore();
  const todayEntry = getEntriesForDate(today)[0];

  const [discharge, setDischarge] = useState<Discharge | undefined>(todayEntry?.discharge);
  const [flowIntensity, setFlowIntensity] = useState<FlowIntensity | undefined>(todayEntry?.flowIntensity);
  const [spottingColor, setSpottingColor] = useState<SpottingColor | undefined>(todayEntry?.spottingColor);

  const dischargeOptions: { id: Discharge; label: string; icon: string; description: string }[] = [
    { id: "none", label: "None", icon: "close-circle", description: "No discharge" },
    { id: "sticky", label: "Sticky", icon: "water-outline", description: "Thick & sticky" },
    { id: "creamy", label: "Creamy", icon: "water", description: "White/yellow, creamy" },
    { id: "eggwhite", label: "Egg White", icon: "leaf", description: "Clear & stretchy" },
    { id: "atypical", label: "Atypical", icon: "alert-circle", description: "Unusual color/odor" },
  ];

  const flowOptions: { id: FlowIntensity; label: string; dots: number; color: string }[] = [
    { id: "light", label: "Light", dots: 1, color: "#fca5a5" },
    { id: "medium", label: "Medium", dots: 2, color: "#f87171" },
    { id: "heavy", label: "Heavy", dots: 3, color: "#ef4444" },
    { id: "super_heavy", label: "Super Heavy", dots: 4, color: "#dc2626" },
  ];

  const spottingOptions: { id: SpottingColor; label: string; color: string }[] = [
    { id: "red", label: "Red Spotting", color: "#ef4444" },
    { id: "brown", label: "Brown Spotting", color: "#92400e" },
  ];

  const handleSave = () => {
    addEntry({
      date: today,
      discharge,
      flowIntensity,
      spottingColor,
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
            Track Period
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Discharge Section */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
              Discharge
            </Text>
            <View style={{ gap: 12 }}>
              {dischargeOptions.map((option) => {
                const isSelected = discharge === option.id;
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => setDischarge(option.id)}
                    style={{
                      backgroundColor: isSelected ? "#10b98115" : "white",
                      borderRadius: 12,
                      padding: 16,
                      borderWidth: 2,
                      borderColor: isSelected ? "#10b981" : "#e5e5e5",
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 24,
                        backgroundColor: isSelected ? "#10b981" : "#f5f5f5",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 16,
                      }}
                    >
                      <Ionicons
                        name={option.icon as any}
                        size={24}
                        color={isSelected ? "white" : "#78716c"}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 16, fontWeight: "600", color: "#013220", marginBottom: 2 }}>
                        {option.label}
                      </Text>
                      <Text style={{ fontSize: 13, color: "#78716c" }}>
                        {option.description}
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={24} color="#10b981" />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Flow Level Section */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
              Flow Level
            </Text>
            <View style={{ gap: 12 }}>
              {flowOptions.map((option) => {
                const isSelected = flowIntensity === option.id;
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => setFlowIntensity(option.id)}
                    style={{
                      backgroundColor: isSelected ? `${option.color}15` : "white",
                      borderRadius: 12,
                      padding: 16,
                      borderWidth: 2,
                      borderColor: isSelected ? option.color : "#e5e5e5",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <View style={{ flexDirection: "row", marginRight: 16 }}>
                        {Array.from({ length: 4 }, (_, i) => (
                          <View
                            key={i}
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: 5,
                              marginRight: 4,
                              backgroundColor: i < option.dots ? option.color : "#e5e5e5",
                            }}
                          />
                        ))}
                      </View>
                      <Text style={{ fontSize: 16, fontWeight: "600", color: isSelected ? option.color : "#013220" }}>
                        {option.label}
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={24} color={option.color} />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Spotting Section */}
          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 12 }}>
              Spotting (Optional)
            </Text>
            <View style={{ gap: 12 }}>
              {spottingOptions.map((option) => {
                const isSelected = spottingColor === option.id;
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => setSpottingColor(isSelected ? undefined : option.id)}
                    style={{
                      backgroundColor: isSelected ? `${option.color}15` : "white",
                      borderRadius: 12,
                      padding: 16,
                      borderWidth: 2,
                      borderColor: isSelected ? option.color : "#e5e5e5",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <View
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 12,
                          backgroundColor: option.color,
                          marginRight: 12,
                        }}
                      />
                      <Text style={{ fontSize: 16, fontWeight: "600", color: isSelected ? option.color : "#013220" }}>
                        {option.label}
                      </Text>
                    </View>
                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={24} color={option.color} />
                    )}
                  </Pressable>
                );
              })}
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
              Save Period Info
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </AuraBackground>
  );
}
