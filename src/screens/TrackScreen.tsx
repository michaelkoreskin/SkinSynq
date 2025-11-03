import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { format } from "date-fns";
import { AuraBackground } from "../components/ui";

export default function TrackScreen() {
  const navigation = useNavigation();

  const trackingOptions = [
    {
      id: "symptoms",
      title: "Symptoms",
      description: "Track pain, feelings, hot flashes & digestion",
      icon: "thermometer-outline",
      color: "#ef4444",
      route: "TrackSymptoms"
    },
    {
      id: "skin",
      title: "Skin",
      description: "Log skin condition & appearance",
      icon: "sparkles-outline",
      color: "#10b981",
      route: "TrackSkin"
    },
    {
      id: "period",
      title: "Period",
      description: "Track discharge & flow level",
      icon: "water-outline",
      color: "#f59e0b",
      route: "TrackPeriod"
    }
  ];

  const handleOptionPress = (route: string) => {
    (navigation as any).navigate(route);
  };

  return (
    <AuraBackground variant="soft">
      <View style={{ flex: 1, paddingTop: 60 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingVertical: 24 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
            <Text style={{ fontSize: 28, fontWeight: "600", color: "#013220", fontFamily: "Georgia" }}>
              Daily Check-in
            </Text>
            <Pressable
              onPress={() => (navigation as any).navigate("ProfileMenu")}
              style={{ padding: 8 }}
            >
              <Ionicons name="reorder-two-outline" size={24} color="#013220" />
            </Pressable>
          </View>
          <Text style={{ fontSize: 14, color: "#78716c", marginBottom: 24 }}>
            {format(new Date(), "EEEE, MMMM d")}
          </Text>

          {/* Main Question */}
          <Text style={{ fontSize: 20, fontWeight: "600", color: "#013220", marginBottom: 16, fontFamily: "Georgia" }}>
            What would you like to track today?
          </Text>
        </View>

        {/* Tracking Options */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {trackingOptions.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => handleOptionPress(option.route)}
              style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 3,
                borderWidth: 1,
                borderColor: "rgba(0,0,0,0.05)"
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    backgroundColor: `${option.color}15`,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 16
                  }}
                >
                  <Ionicons name={option.icon as any} size={28} color={option.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 18, fontWeight: "600", color: "#013220", marginBottom: 4 }}>
                    {option.title}
                  </Text>
                  <Text style={{ fontSize: 14, color: "#78716c" }}>
                    {option.description}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#a8a29e" />
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </AuraBackground>
  );
}
