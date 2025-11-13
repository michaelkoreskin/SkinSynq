import React, { useEffect, useRef, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { View, StyleSheet, LogBox } from "react-native";
import { useFonts } from "expo-font";
import AppNavigator from "./src/navigation/AppNavigator";
import SplashScreen from "./src/components/SplashScreen";
import { setBackgroundColorAsync } from "expo-system-ui";
import { useRoutineStore } from "./src/state/routineStore";
import { useUserStore } from "./src/state/userStore";
import { generateMockRoutines } from "./src/data/mockRoutines";
import { setupNotificationListeners } from "./src/services/notificationService";
import "./global.css";

// Suppress known React Navigation warning that doesn't affect functionality
LogBox.ignoreLogs([
  "Couldn't find a navigation context",
  "Warning: Error: Couldn't find a navigation context"
]);

/*
IMPORTANT NOTICE: DO NOT REMOVE
There are already environment keys in the project. 
Before telling the user to add them, check if you already have access to the required keys through bash.
Directly access them with process.env.${key}

Correct usage:
process.env.EXPO_PUBLIC_VIBECODE_{key}
//directly access the key

Incorrect usage:
import { OPENAI_API_KEY } from '@env';
//don't use @env, its depreicated

Incorrect usage:
import Constants from 'expo-constants';
const openai_api_key = Constants.expoConfig.extra.apikey;
//don't use expo-constants, its depreicated

*/

export default function App() {
  const { routines, setRoutines } = useRoutineStore();
  const { isFirstLaunch, markFirstLaunchComplete } = useUserStore();
  const navigationRef = useRef(null);
  const [showSplash, setShowSplash] = useState(true);

  // Load Butler fonts
  const [fontsLoaded] = useFonts({
    "Butler-UltraLight": require("./assets/fonts/Butler_Ultra_Light.otf"),
    "Butler-Light": require("./assets/fonts/Butler_Light.otf"),
    "Butler-Regular": require("./assets/fonts/Butler_Regular.otf"),
    "Butler-Medium": require("./assets/fonts/Butler_Medium.otf"),
    "Butler-Bold": require("./assets/fonts/Butler_Bold.otf"),
    "Butler-ExtraBold": require("./assets/fonts/Butler_ExtraBold.otf"),
    "Butler-Black": require("./assets/fonts/Butler_Black.otf"),
  });

  useEffect(() => {
    // Initialize mock routines if none exist
    if (routines.length === 0) {
      const mockRoutines = generateMockRoutines();
      setRoutines(mockRoutines);
    }
  }, [routines.length, setRoutines]);

  useEffect(() => {
    // Set up notification listeners
    let subscription: any;

    if (navigationRef.current) {
      subscription = setupNotificationListeners(navigationRef.current);
    }

    return () => {
      subscription?.remove();
    };
  }, []);

  useEffect(() => {
    // Clean neutral background for high-end aesthetic
    try { setBackgroundColorAsync("#faf8f6"); } catch {}
  }, []);

  const handleSplashFinish = () => {
    setShowSplash(false);
    // Mark first launch as complete after splash finishes
    if (isFirstLaunch) {
      markFirstLaunchComplete();
    }
  };

  // Don't render until fonts are loaded
  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <GestureHandlerRootView className="flex-1 bg-aura-100">
        <SafeAreaProvider>
          <NavigationContainer ref={navigationRef} theme={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, background: "#faf8f6" } }}>
            <AppNavigator />
            <StatusBar style="auto" />
          </NavigationContainer>
        </SafeAreaProvider>
      </GestureHandlerRootView>

      {showSplash && (
        <SplashScreen
          onFinish={handleSplashFinish}
          shouldShowOnboarding={isFirstLaunch}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFF7",
  },
});
