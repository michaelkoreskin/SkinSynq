import React from "react";
import { View, Text, Pressable, Dimensions, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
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
  const tabBarHeight = 72;
  const bottomOffset = insets.bottom + 16;
  
  // Animation values for each tab
  const tabAnimations = state.routes.map(() => useSharedValue(0));
  const ringAnimations = state.routes.map(() => useSharedValue(0));

  // Initialize ring animations for focused tabs
  React.useEffect(() => {
    state.routes.forEach((_: any, index: number) => {
      const isFocused = state.index === index;
      ringAnimations[index].value = withSpring(isFocused ? 1 : 0, {
        damping: 20,
        stiffness: 300
      });
    });
  }, [state.index]);

  const getTabIconType = (routeName: string): "cycle" | "routine" | "track" | "products" | "learn" => {
    switch (routeName) {
      case "Cycle": return "cycle";
      case "Routine": return "routine";
      case "Track": return "track";
      case "Products": return "products";
      case "Learn": return "learn";
      default: return "cycle";
    }
  };

  const handleTabPress = (route: any, index: number, isFocused: boolean) => {
    // Softer haptic feedback for luxury feel
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Softer press animation (0.98 instead of 0.95)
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
    // Gentle haptic for luxury feel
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
        borderRadius: 36,
        overflow: "hidden",
        shadowColor: "#ddb39c", // champagne shadow
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 20,
        elevation: 8,
        borderWidth: 0.5,
        borderColor: "rgba(221, 179, 156, 0.2)", // champagne-400 with opacity
      }}
    >
      {/* Luxury gradient background */}
      <LinearGradient
        colors={["#fdfcfa", "#fdf8f6"]} // champagne-50 to blush-50
        locations={[0, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.95,
        }}
      />

      {/* Backdrop blur effect */}
      {Platform.OS === "ios" ? (
        <BlurView
          intensity={85}
          tint="extraLight"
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
            backgroundColor: "rgba(253, 252, 250, 0.92)", // champagne-50 with opacity
          }}
        />
      )}

      {/* Subtle texture overlay */}
      <LinearGradient
        colors={["rgba(221, 179, 156, 0.08)", "transparent"]}
        locations={[0, 0.5]}
        start={{ x: 0.3, y: 0.4 }}
        end={{ x: 0.7, y: 0.6 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.6,
        }}
      />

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

          // Animated style for tab press (softer scale for luxury feel)
          const animatedTabStyle = useAnimatedStyle(() => {
            const scale = interpolate(
              tabAnimations[index].value,
              [0, 1],
              [1, 0.98]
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
                  colors={["#ddb39c", "#f472b6", "#c084fc"]} // champagne to blush to mystic
                  locations={[0, 0.6, 1]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 56,
                    height: 40,
                    borderRadius: 20,
                    alignItems: "center",
                    justifyContent: "center",
                    shadowColor: "#ddb39c",
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.25,
                    shadowRadius: 12,
                    elevation: 8,
                  }}
                >
                  <SkincareTabIcon
                    type="track"
                    focused={true}
                    size={24}
                    color="white"
                  />
                </LinearGradient>
              </AnimatedPressable>
            );
          }

          // Regular tab buttons with gradient ring system
          const ringAnimatedStyle = useAnimatedStyle(() => {
            const scale = interpolate(
              ringAnimations[index].value,
              [0, 1],
              [0.8, 1]
            );
            const opacity = interpolate(
              ringAnimations[index].value,
              [0, 1],
              [0, 1]
            );
            
            return {
              transform: [{ scale }],
              opacity,
            };
          });

          // Alternate gradient rings: champagne→blush and sage→gold
          const isChampagneRing = index % 2 === 0;
          const ringColors = isChampagneRing 
            ? ["#ddb39c", "#f472b6"] as const // champagne to blush
            : ["#7a9584", "#edc968"] as const; // sage to gold

          const iconColor = isFocused 
            ? (isChampagneRing ? "#ddb39c" : "#7a9584") 
            : "#a8a29e"; // warm-400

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
                  position: "relative",
                },
                animatedTabStyle,
              ]}
            >
              {/* Gradient ring for active state */}
              {isFocused && (
                <Animated.View
                  style={[
                    {
                      position: "absolute",
                      width: 50,
                      height: 50,
                      borderRadius: 25,
                      top: "50%",
                      marginTop: -25,
                    },
                    ringAnimatedStyle,
                  ]}
                >
                  <LinearGradient
                    colors={ringColors}
                    locations={[0, 1]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 25,
                      padding: 2.5,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <View
                      style={{
                        width: 45,
                        height: 45,
                        borderRadius: 22.5,
                        backgroundColor: "rgba(253, 252, 250, 0.95)", // champagne-50
                      }}
                    />
                  </LinearGradient>
                </Animated.View>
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
                }}
                numberOfLines={1}
              >
                {route.name}
              </Text>

              {/* Subtle glow effect for active state */}
              {isFocused && (
                <View
                  style={{
                    position: "absolute",
                    width: 55,
                    height: 55,
                    borderRadius: 50,
                    top: "50%",
                    marginTop: -30,
                    backgroundColor: isChampagneRing ? "#ddb39c" : "#7a9584",
                    opacity: 0.1,
                    zIndex: 0,
                  }}
                />
              )}
            </AnimatedPressable>
          );
        })}
      </View>

      {/* Luxury inner shadow for depth */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: "rgba(221, 179, 156, 0.15)", // champagne-400 inner shadow
        }}
      />
      
      {/* Bottom highlight */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 0.5,
          backgroundColor: "rgba(255, 255, 255, 0.8)",
        }}
      />
    </View>
  );
}