import React from "react";
import { View, Text, Pressable, Dimensions, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  useSharedValue,
  interpolate
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface FloatingTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

export function FloatingTabBar({ state, navigation }: FloatingTabBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get("window");
  
  // Calculate responsive dimensions
  const horizontalMargin = width > 400 ? 24 : 16;
  const tabBarHeight = 72;
  const bottomOffset = insets.bottom + 16;
  
  // Animation values for each tab
  const tabAnimations = state.routes.map(() => useSharedValue(0));

  const getTabIcon = (routeName: string, focused: boolean) => {
    let iconName: keyof typeof Ionicons.glyphMap;
    
    switch (routeName) {
      case "Cycle":
        iconName = focused ? "calendar" : "calendar-outline";
        break;
      case "Routine":
        iconName = focused ? "list" : "list-outline";
        break;
      case "Track":
        iconName = "add";
        break;
      case "Products":
        iconName = focused ? "storefront" : "storefront-outline";
        break;
      case "Learn":
        iconName = focused ? "book" : "book-outline";
        break;
      default:
        iconName = "help-outline";
    }
    
    return iconName;
  };

  const handleTabPress = (route: any, index: number, isFocused: boolean) => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Animate tab press
    tabAnimations[index].value = withSpring(1, { damping: 15, stiffness: 300 }, () => {
      tabAnimations[index].value = withSpring(0, { damping: 15, stiffness: 300 });
    });

    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  const handleTabLongPress = (route: any) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.emit({
      type: "tabLongPress",
      target: route.key,
    });
  };

  return (
    <View
      style={{
        position: "absolute",
        bottom: bottomOffset,
        left: horizontalMargin,
        right: horizontalMargin,
        height: tabBarHeight,
        borderRadius: 36,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
        elevation: 8,
      }}
    >
      {/* Backdrop blur effect */}
      {Platform.OS === "ios" ? (
        <BlurView
          intensity={95}
          tint="light"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
      ) : (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
          }}
        />
      )}

      {/* Tab buttons container */}
      <View
        style={{
          flexDirection: "row",
          height: "100%",
          alignItems: "center",
          paddingHorizontal: 8,
        }}
      >
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const isTrackButton = route.name === "Track";

          // Animated style for tab press
          const animatedTabStyle = useAnimatedStyle(() => {
            const scale = interpolate(
              tabAnimations[index].value,
              [0, 1],
              [1, 0.95]
            );
            
            return {
              transform: [{ scale }],
            };
          });

          // Special handling for Track button
          if (isTrackButton) {
            return (
              <AnimatedPressable
                key={route.key}
                onPress={() => handleTabPress(route, index, isFocused)}
                onLongPress={() => handleTabLongPress(route)}
                style={[
                  {
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    marginHorizontal: 4,
                  },
                  animatedTabStyle,
                ]}
              >
                <LinearGradient
                  colors={["#f472b6", "#c084fc", "#a855f7"]}
                  locations={[0, 0.5, 1]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 56,
                    height: 40,
                    borderRadius: 20,
                    alignItems: "center",
                    justifyContent: "center",
                    shadowColor: "#a855f7",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 6,
                  }}
                >
                  <Ionicons name="add" size={24} color="white" />
                </LinearGradient>
              </AnimatedPressable>
            );
          }

          // Regular tab buttons
          return (
            <AnimatedPressable
              key={route.key}
              onPress={() => handleTabPress(route, index, isFocused)}
              onLongPress={() => handleTabLongPress(route)}
              style={[
                {
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  paddingVertical: 8,
                  paddingHorizontal: 4,
                  borderRadius: 24,
                  marginHorizontal: 2,
                },
                isFocused && {
                  backgroundColor: "rgba(244, 114, 182, 0.08)", // aura-400 with low opacity
                },
                animatedTabStyle,
              ]}
            >
              <Ionicons
                name={getTabIcon(route.name, isFocused)}
                size={22}
                color={isFocused ? "#f472b6" : "#a8a29e"} // aura-400 : mystic-400
                style={{ marginBottom: 2 }}
              />
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "500",
                  color: isFocused ? "#f472b6" : "#a8a29e",
                  textAlign: "center",
                }}
                numberOfLines={1}
              >
                {route.name}
              </Text>
            </AnimatedPressable>
          );
        })}
      </View>

      {/* Subtle inner shadow for depth */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: "rgba(0, 0, 0, 0.05)",
        }}
      />
    </View>
  );
}