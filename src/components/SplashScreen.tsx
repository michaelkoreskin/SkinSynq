import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import Svg, { Rect, Path } from "react-native-svg";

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
      {/* Logo - Kore S Icon */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: logoOpacity,
          },
        ]}
      >
        <Svg width={160} height={160} viewBox="0 0 180 180">
          <Rect width="180" height="180" rx="40" fill="#1a5f4f"/>
          <Path
            d="M90 45C87.5 45 85 47 83 49C81 51 79 53.5 77.5 56.5C76 59.5 75 63 74.5 67C74 71 74.5 75 76 78.5C77.5 82 80 85 83.5 87C87 89 91 89.5 95 88.5C99 87.5 102.5 85 105 81.5C107.5 78 109 73.5 109 68.5C109 65 108 61.5 106 58.5C104 55.5 101 53 98 51.5C95 50 91.5 49.5 88.5 50C85.5 50.5 82.5 52 80 54.5C77.5 57 75.5 60.5 75 64.5C74.5 68.5 75.5 72.5 77.5 75.5C79.5 78.5 82.5 80.5 86 81C89.5 81.5 93 80.5 96 78.5C99 76.5 101 73.5 102 70C103 66.5 102.5 63 101 60C99.5 57 97 54.5 94 53C91 51.5 87.5 51 84.5 52C81.5 53 79 55 77.5 58C76 61 75.5 64.5 76.5 68C77.5 71.5 79.5 74.5 82.5 76.5C85.5 78.5 89 79 92.5 78.5M85 100C82.5 102.5 80.5 105.5 79 109C77.5 112.5 76.5 116.5 76.5 120.5C76.5 124.5 77.5 128.5 79.5 131.5C81.5 134.5 84.5 137 88 138C91.5 139 95.5 138.5 99 137C102.5 135.5 105.5 133 107.5 129.5C109.5 126 110.5 122 110 118C109.5 114 108 110 105.5 107C103 104 99.5 102 96 101C92.5 100 88.5 100.5 85 102.5C81.5 104.5 78.5 107.5 77 111C75.5 114.5 75 118.5 76 122.5C77 126.5 79 130 82 132.5C85 135 88.5 136.5 92.5 136.5C96.5 136.5 100 135 103 132.5C106 130 108 126.5 109 122.5C110 118.5 109.5 114.5 108 110.5C106.5 106.5 104 103 100.5 100.5C97 98 93 97 89 97.5C85 98 81.5 100 79 103"
            stroke="#FFFFF7"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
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
