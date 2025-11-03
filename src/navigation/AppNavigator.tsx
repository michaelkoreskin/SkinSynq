import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useUserStore } from "../state/userStore";
import { FloatingTabBar } from "../components/ui";

// Import screens
import OnboardingNavigator from "./OnboardingNavigator";
import HomeScreen from "../screens/HomeScreen";
import CycleScreen from "../screens/CycleScreen";
import RoutinesScreen from "../screens/RoutinesScreen";
import ShopProductsScreen from "../screens/ShopProductsScreen";
import AddProductScreen from "../screens/AddProductScreen";
import ProfileMenuScreen from "../screens/ProfileMenuScreen";
import TrackScreen from "../screens/TrackScreen";
import TrackSymptomsScreen from "../screens/TrackSymptomsScreen";
import TrackSkinScreen from "../screens/TrackSkinScreen";
import TrackPeriodScreen from "../screens/TrackPeriodScreen";
import LearnScreen from "../screens/InsightsScreen";
// Profile Settings Screens
import ProfileSettingsScreen from "../screens/ProfileSettingsScreen";
import HealthProfileScreen from "../screens/HealthProfileScreen";
import BirthControlScreen from "../screens/BirthControlScreen";
import SkinTypeConcernsScreen from "../screens/SkinTypeConcernsScreen";
import GoalsPreferencesScreen from "../screens/GoalsPreferencesScreen";
import ActivesToleranceScreen from "../screens/ActivesToleranceScreen";
import SettingsScreen from "../screens/SettingsScreen";
import SupportScreen from "../screens/SupportScreen";
import LegalScreen from "../screens/LegalScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const ProductsStack = createNativeStackNavigator();

function ProductsNavigator() {
  return (
    <ProductsStack.Navigator screenOptions={{ headerShown: false }}>
      <ProductsStack.Screen name="ProductsMain" component={ShopProductsScreen} />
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
      <Tab.Screen name="Cycle" component={CycleScreen} />
      <Tab.Screen name="Routine" component={RoutinesScreen} />
      <Tab.Screen 
        name="Track" 
        component={TrackScreen}
        options={{
          tabBarLabel: "",
        }}
      />
      <Tab.Screen name="Products" component={ProductsNavigator} />
      <Tab.Screen name="Insights" component={LearnScreen} />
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
          <Stack.Screen name="Home" component={HomeScreen} />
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
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Support" component={SupportScreen} />
          <Stack.Screen name="Legal" component={LegalScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}