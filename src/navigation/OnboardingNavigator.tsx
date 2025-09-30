import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Import onboarding screens
import IntroCarouselScreen from "../screens/onboarding/IntroCarouselScreen";
import WelcomeScreen from "../screens/onboarding/WelcomeScreen";
import GoalsScreen from "../screens/onboarding/GoalsScreen";
import SkinTypeScreen from "../screens/onboarding/SkinTypeScreen";
import SkinConcernsScreen from "../screens/onboarding/SkinConcernsScreen";
import PeriodSetupScreen from "../screens/onboarding/PeriodSetupScreen";
import CycleBasicsScreen from "../screens/onboarding/CycleBasicsScreen";
import HormoneContextScreen from "../screens/onboarding/HormoneContextScreen";
import SensitivitySafetyScreen from "../screens/onboarding/SensitivitySafetyScreen";
import BreakoutPatternScreen from "../screens/onboarding/BreakoutPatternScreen";
import FitzpatrickTypeScreen from "../screens/onboarding/FitzpatrickTypeScreen";
import ActivesToleranceScreen from "../screens/onboarding/ActivesToleranceScreen";
import ShelfIntakeScreen from "../screens/onboarding/ShelfIntakeScreen";
import PreferencesScreen from "../screens/onboarding/PreferencesScreen";
import PrivacyConsentScreen from "../screens/onboarding/PrivacyConsentScreen";
import NotificationSetupScreen from "../screens/onboarding/NotificationSetupScreen";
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
      <Stack.Screen name="IntroCarousel" component={IntroCarouselScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Goals" component={GoalsScreen} />
      <Stack.Screen name="SkinType" component={SkinTypeScreen} />
      <Stack.Screen name="SkinConcerns" component={SkinConcernsScreen} />
      <Stack.Screen name="PeriodSetup" component={PeriodSetupScreen} />
      <Stack.Screen name="CycleBasics" component={CycleBasicsScreen} />
      <Stack.Screen name="HormoneContext" component={HormoneContextScreen} />
      <Stack.Screen name="SensitivitySafety" component={SensitivitySafetyScreen} />
      <Stack.Screen name="BreakoutPattern" component={BreakoutPatternScreen} />
      <Stack.Screen name="FitzpatrickType" component={FitzpatrickTypeScreen} />
      <Stack.Screen name="ActivesTolerance" component={ActivesToleranceScreen} />
      <Stack.Screen name="ShelfIntake" component={ShelfIntakeScreen} />
      <Stack.Screen name="Preferences" component={PreferencesScreen} />
      <Stack.Screen name="PrivacyConsent" component={PrivacyConsentScreen} />
      <Stack.Screen name="NotificationSetup" component={NotificationSetupScreen} />
      <Stack.Screen name="NotificationPermission" component={NotificationPermissionScreen} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
    </Stack.Navigator>
  );
}