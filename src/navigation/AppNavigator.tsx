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
import ShelfScreen from "../screens/ShelfScreen";
import AddProductScreen from "../screens/AddProductScreen";
import ProfileMenuScreen from "../screens/ProfileMenuScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const ShelfStack = createNativeStackNavigator();

function ShelfNavigator() {
  return (
    <ShelfStack.Navigator screenOptions={{ headerShown: false }}>
      <ShelfStack.Screen name="ShelfMain" component={ShelfScreen} />
      <ShelfStack.Screen name="AddProduct" component={AddProductScreen} />
      <ShelfStack.Screen name="EditProduct" component={AddProductScreen} />
    </ShelfStack.Navigator>
  );
}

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
          } else if (route.name === "Shelf") {
            iconName = focused ? "cube" : "cube-outline";
          } else {
            iconName = "help-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#e07a5f", // terracotta-400
        tabBarInactiveTintColor: "#a8a29e", // stone-400
        tabBarStyle: {
          backgroundColor: "#fafaf9", // stone-50
          borderTopColor: "#e7e5e4", // stone-200
          paddingTop: 8,
          paddingBottom: 8,
          height: 80,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -1 },
          shadowOpacity: 0.03,
          shadowRadius: 4,
          elevation: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
          fontFamily: "Inter",
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cycle" component={CycleScreen} />
      <Tab.Screen name="Routines" component={RoutinesScreen} />
      <Tab.Screen name="Shelf" component={ShelfNavigator} />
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
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} />
          <Stack.Screen 
            name="ProfileMenu" 
            component={ProfileMenuScreen}
            options={{ presentation: "modal" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}