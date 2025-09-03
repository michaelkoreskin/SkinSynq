import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useUserStore } from "../state/userStore";

// Import screens
import OnboardingNavigator from "./OnboardingNavigator";
import HomeScreen from "../screens/HomeScreen";
import CycleScreen from "../screens/CycleScreen";
import RoutinesScreen from "../screens/RoutinesScreen";
import TrackScreen from "../screens/TrackScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Cycle") {
            iconName = focused ? "calendar" : "calendar-outline";
          } else if (route.name === "Routines") {
            iconName = focused ? "list" : "list-outline";
          } else if (route.name === "Track") {
            iconName = focused ? "add-circle" : "add-circle-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          } else {
            iconName = "help-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#f472b6", // blush-400
        tabBarInactiveTintColor: "#78716c", // warm-500
        tabBarStyle: {
          backgroundColor: "#fefefe", // pearl-50
          borderTopColor: "#e7e5e4", // warm-200
          paddingTop: 12,
          paddingBottom: 12,
          height: 92,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -1 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          fontFamily: "Inter",
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cycle" component={CycleScreen} />
      <Tab.Screen name="Routines" component={RoutinesScreen} />
      <Tab.Screen name="Track" component={TrackScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const profile = useUserStore((state) => state.profile);
  const hasCompletedOnboarding = profile?.hasCompletedOnboarding ?? false;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!hasCompletedOnboarding ? (
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
      ) : (
        <Stack.Screen name="Main" component={MainTabNavigator} />
      )}
    </Stack.Navigator>
  );
}