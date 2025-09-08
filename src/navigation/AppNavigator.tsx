import React from "react";
import { View, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useUserStore } from "../state/userStore";

// Import screens
import OnboardingNavigator from "./OnboardingNavigator";
import HomeScreen from "../screens/HomeScreen";
import CycleScreen from "../screens/CycleScreen";
import RoutinesScreen from "../screens/RoutinesScreen";
import ShelfScreen from "../screens/ShelfScreen";
import AddProductScreen from "../screens/AddProductScreen";
import ProfileMenuScreen from "../screens/ProfileMenuScreen";
import TrackScreen from "../screens/TrackScreen";
import LearnScreen from "../screens/LearnScreen";
import ShopScreen from "../screens/ShopScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const ProductsStack = createNativeStackNavigator();

function ProductsNavigator() {
  return (
    <ProductsStack.Navigator screenOptions={{ headerShown: false }}>
      <ProductsStack.Screen name="ProductsMain" component={ShelfScreen} />
      <ProductsStack.Screen name="AddProduct" component={AddProductScreen} />
      <ProductsStack.Screen name="EditProduct" component={AddProductScreen} />
    </ProductsStack.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Cycle") {
            iconName = focused ? "calendar" : "calendar-outline";
          } else if (route.name === "Routine") {
            iconName = focused ? "list" : "list-outline";
          } else if (route.name === "Track") {
            // Special styling for center button - prominent purple-pink aura gradient Track button
            return (
              <View className="items-center">
                <LinearGradient
                  colors={["#f472b6", "#c084fc", "#a855f7"]}
                  locations={[0, 0.5, 1]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 64,
                    height: 40,
                    borderRadius: 20,
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: -5,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.25,
                    shadowRadius: 4,
                    elevation: 5,
                  }}
                >
                  <Ionicons name="add" size={24} color="white" />
                </LinearGradient>
                <Text className="text-xs font-medium text-aura-600 mt-1">Track</Text>
              </View>
            );
          } else if (route.name === "Products") {
            iconName = focused ? "medical" : "medical-outline";
          } else if (route.name === "Shop") {
            iconName = focused ? "storefront" : "storefront-outline";
          } else if (route.name === "Learn") {
            iconName = focused ? "book" : "book-outline";
          } else {
            iconName = "help-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#f472b6", // aura-400
        tabBarInactiveTintColor: "#a8a29e", // mystic-400
        tabBarStyle: {
          backgroundColor: "#FFFFFF", // white background
          borderTopColor: "#e7e5e4", // stone-200
          paddingTop: 8,
          paddingBottom: 8,
          height: 85,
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
      <Tab.Screen name="Shop" component={ShopScreen} />
      <Tab.Screen name="Learn" component={LearnScreen} />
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
        </>
      )}
    </Stack.Navigator>
  );
}