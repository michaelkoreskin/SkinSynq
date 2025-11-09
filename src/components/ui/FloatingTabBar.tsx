import React from "react";
import { View, Text, Pressable, Dimensions, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  interpolate
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { SkincareTabIcon } from "./SkincareTabIcons";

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
  const tabBarHeight = 68;
  const bottomOffset = insets.bottom + 16;

  // Animation values for each tab
  const tabAnimations = state.routes.map(() => useSharedValue(0));
  const ringAnimations = state.routes.map(() => useSharedValue(0));

  // Initialize ring animations for focused tabs
  React.useEffect(() => {
    state.routes.forEach((_: any, index: number) => {
      const isFocused = state.index === index;
      ringAnimations[index].value = withSpring(isFocused ? 1 : 0, {
        damping: 25,
        stiffness: 300
      });
    });
  }, [state.index]);

  const getTabIconType = (routeName: string): "cycle" | "routine" | "track" | "products" | "learn" | "home" => {
    switch (routeName) {
      case "Home": return "home";
      case "Cycle": return "cycle";
      case "Routine": return "routine";
      case "Track": return "track";
      case "Products": return "products";
      case "Shelf": return "products";
      case "Learn": return "learn";
      case "Insights": return "learn";
      default: return "home";
    }
  };

  const handleTabPress = (route: any, index: number, isFocused: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    tabAnimations[index].value = withSpring(1, { damping: 20, stiffness: 400 }, () => {
      tabAnimations[index].value = withSpring(0, { damping: 20, stiffness: 400 });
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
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
        borderRadius: 34,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
        elevation: 4,
        borderWidth: 0.5,
        borderColor: "rgba(0, 0, 0, 0.06)",
      }}
    >
      {/* Clean white background - minimal and flat */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#ffffff",
        }}
      />

      {/* Subtle blur for iOS */}
      {Platform.OS === "ios" && (
        <BlurView
          intensity={20}
          tint="light"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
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

          // Special handling for Track button - minimal champagne accent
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
                <View
                  style={{
                    width: 52,
                    height: 38,
                    borderRadius: 19,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#013220",
                    shadowColor: "#013220",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 8,
                    elevation: 3,
                  }}
                >
                  <SkincareTabIcon
                    type="track"
                    focused={true}
                    size={22}
                    color="white"
                  />
                </View>
              </AnimatedPressable>
            );
          }

          // Regular tab buttons with minimal ring
          const ringAnimatedStyle = useAnimatedStyle(() => {
            const opacity = interpolate(
              ringAnimations[index].value,
              [0, 1],
              [0, 1]
            );

            return {
              opacity,
            };
          });

          // Subtle champagne ring for active state
          const ringColor = "#d9cbb9";
          const iconColor = isFocused ? "#7d7a75" : "#b8b5b0";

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
                  borderRadius: 20,
                  marginHorizontal: 2,
                  position: "relative",
                },
                animatedTabStyle,
              ]}
            >
              {/* Minimal ring for active state - flat design */}
              {isFocused && (
                <Animated.View
                  style={[
                    {
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      borderRadius: 20,
                      borderWidth: 1.5,
                      borderColor: ringColor,
                    },
                    ringAnimatedStyle,
                  ]}
                />
              )}

              {/* Icon */}
              <View style={{ zIndex: 2 }}>
                <SkincareTabIcon
                  type={getTabIconType(route.name)}
                  focused={isFocused}
                  size={22}
                  color={iconColor}
                />
              </View>

              {/* Label */}
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "500",
                  color: iconColor,
                  textAlign: "center",
                  marginTop: 2,
                  zIndex: 2,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                }}
                numberOfLines={1}
              >
                {route.name}
              </Text>
            </AnimatedPressable>
          );
        })}
      </View>
    </View>
  );
}