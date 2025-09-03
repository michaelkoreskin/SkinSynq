import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Import onboarding screens
import WelcomeScreen from "../screens/onboarding/WelcomeScreen";
import SkinConcernsScreen from "../screens/onboarding/SkinConcernsScreen";
import PeriodSetupScreen from "../screens/onboarding/PeriodSetupScreen";
import NotificationPermissionScreen from "../screens/onboarding/NotificationPermissionScreen";
import CompleteProfileScreen from "../screens/onboarding/CompleteProfileScreen";

const Stack = createNativeStackNavigator();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SkinConcerns" component={SkinConcernsScreen} />
      <Stack.Screen name="PeriodSetup" component={PeriodSetupScreen} />
      <Stack.Screen name="NotificationPermission" component={NotificationPermissionScreen} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
    </Stack.Navigator>
  );
}