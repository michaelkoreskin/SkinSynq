import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  // Animation values
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // 1. Fade in logo (0-600ms)
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      // 2. Fade in text (600-1200ms)
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      // 3. Hold (1200-2200ms)
      Animated.delay(1000),
      // 4. Fade out text (2200-2600ms)
      Animated.timing(textOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      // 5. Fade out entire screen (2600-3000ms)
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Animation complete, notify parent
      onFinish();
    });
  }, [logoOpacity, textOpacity, containerOpacity, onFinish]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: containerOpacity,
        },
      ]}
    >
      {/* Logo - Elegant S Icon */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
          },
        ]}
      >
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>S</Text>
        </View>
      </Animated.View>

      {/* Text */}
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: textOpacity,
          },
        ]}
      >
        <Text style={styles.text}>Generating your skin insights</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFF7", // Clean off-white background
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    marginBottom: 32,
    alignItems: "center",
  },
  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: 40,
    backgroundColor: "#1a5f4f", // Deep green matching the icon
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  iconText: {
    fontFamily: "System",
    fontSize: 96,
    fontWeight: "300",
    color: "#FFFFF7",
    letterSpacing: -2,
  },
  textContainer: {
    paddingHorizontal: 40,
    marginTop: 20,
  },
  text: {
    fontFamily: "System",
    fontSize: 16,
    fontWeight: "400",
    color: "#4a4a4a",
    letterSpacing: 0.5,
    textAlign: "center",
  },
});
