import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useUserStore } from "../state/userStore";
import { FloatingTabBar } from "../components/ui";

// Import screens
import OnboardingNavigator from "./OnboardingNavigator";
import FocusedHomeScreen from "../screens/FocusedHomeScreen";
import CycleScreen from "../screens/CycleScreen";
import ChecklistRoutineScreen from "../screens/ChecklistRoutineScreen";
import MyShelfScreen from "../screens/MyShelfScreen";
import AddProductScreen from "../screens/AddProductScreen";
import ProductSearchScreen from "../screens/ProductSearchScreen";
import ProfileMenuScreen from "../screens/ProfileMenuScreen";
import TrackScreen from "../screens/TrackScreen";
import TrackSymptomsScreen from "../screens/TrackSymptomsScreen";
import TrackSkinScreen from "../screens/TrackSkinScreen";
import TrackPeriodScreen from "../screens/TrackPeriodScreen";
// Profile Settings Screens
import ProfileSettingsScreen from "../screens/ProfileSettingsScreen";
import HealthProfileScreen from "../screens/HealthProfileScreen";
import BirthControlScreen from "../screens/BirthControlScreen";
import SkinTypeConcernsScreen from "../screens/SkinTypeConcernsScreen";
import GoalsPreferencesScreen from "../screens/GoalsPreferencesScreen";
import ActivesToleranceScreen from "../screens/ActivesToleranceScreen";
import NotificationSettingsScreen from "../screens/NotificationSettingsScreen";
import CustomizeTrackingScreen from "../screens/CustomizeTrackingScreen";
import SettingsScreen from "../screens/SettingsScreen";
import SupportScreen from "../screens/SupportScreen";
import LegalScreen from "../screens/LegalScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const ProductsStack = createNativeStackNavigator();

function ProductsNavigator() {
  return (
    <ProductsStack.Navigator screenOptions={{ headerShown: false }}>
      <ProductsStack.Screen name="ProductsMain" component={MyShelfScreen} />
      <ProductsStack.Screen name="ProductSearch" component={ProductSearchScreen} />
      <ProductsStack.Screen name="AddProduct" component={AddProductScreen} />
      <ProductsStack.Screen name="EditProduct" component={AddProductScreen} />
    </ProductsStack.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={FocusedHomeScreen} />
      <Tab.Screen name="Routine" component={ChecklistRoutineScreen} />
      <Tab.Screen
        name="Track"
        component={TrackScreen}
        options={{
          tabBarLabel: "",
        }}
      />
      <Tab.Screen name="Cycle" component={CycleScreen} />
      <Tab.Screen name="Shelf" component={ProductsNavigator} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const profile = useUserStore((state) => state.profile);
  const isFirstLaunch = useUserStore((state) => state.isFirstLaunch);
  const hasCompletedOnboarding = profile?.hasCompletedOnboarding ?? false;

  // Show onboarding only on first launch of the app on this device
  const shouldShowOnboarding = isFirstLaunch && !hasCompletedOnboarding;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {shouldShowOnboarding ? (
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} />
          <Stack.Screen
            name="ProfileMenu"
            component={ProfileMenuScreen}
            options={{ presentation: "modal" }}
          />
          {/* Tracking Screens */}
          <Stack.Screen name="TrackSymptoms" component={TrackSymptomsScreen} />
          <Stack.Screen name="TrackSkin" component={TrackSkinScreen} />
          <Stack.Screen name="TrackPeriod" component={TrackPeriodScreen} />
          {/* Profile Settings Screens */}
          <Stack.Screen name="ProfileSettings" component={ProfileSettingsScreen} />
          <Stack.Screen name="HealthProfile" component={HealthProfileScreen} />
          <Stack.Screen name="BirthControl" component={BirthControlScreen} />
          <Stack.Screen name="SkinTypeConcerns" component={SkinTypeConcernsScreen} />
          <Stack.Screen name="GoalsPreferences" component={GoalsPreferencesScreen} />
          <Stack.Screen name="ActivesTolerance" component={ActivesToleranceScreen} />
          <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
          <Stack.Screen name="CustomizeTracking" component={CustomizeTrackingScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Support" component={SupportScreen} />
          <Stack.Screen name="Legal" component={LegalScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}