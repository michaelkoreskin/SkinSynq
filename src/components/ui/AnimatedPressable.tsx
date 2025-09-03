import React from "react";
import { Pressable, PressableProps } from "react-native";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming 
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AnimatedPressableProps extends PressableProps {
  children: React.ReactNode;
  scaleValue?: number;
  springConfig?: {
    damping?: number;
    stiffness?: number;
  };
}

export function ScalePress({ 
  children, 
  scaleValue = 0.98,
  springConfig = { damping: 15, stiffness: 300 },
  onPressIn,
  onPressOut,
  ...props 
}: AnimatedPressableProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = (event: any) => {
    scale.value = withSpring(scaleValue, springConfig);
    opacity.value = withTiming(0.8, { duration: 120 });
    onPressIn?.(event);
  };

  const handlePressOut = (event: any) => {
    scale.value = withSpring(1, springConfig);
    opacity.value = withTiming(1, { duration: 120 });
    onPressOut?.(event);
  };

  return (
    <AnimatedPressable
      style={animatedStyle}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...props}
    >
      {children}
    </AnimatedPressable>
  );
}

export function FadeIn({ 
  children, 
  delay = 0,
  duration = 150 
}: { 
  children: React.ReactNode; 
  delay?: number;
  duration?: number;
}) {
  const opacity = useSharedValue(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(1, { duration });
    }, delay);
    
    return () => clearTimeout(timer);
  }, [delay, duration]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  );
}

export function SlideUp({ 
  children, 
  delay = 0,
  duration = 200 
}: { 
  children: React.ReactNode; 
  delay?: number;
  duration?: number;
}) {
  const translateY = useSharedValue(10);
  const opacity = useSharedValue(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      translateY.value = withTiming(0, { duration });
      opacity.value = withTiming(1, { duration });
    }, delay);
    
    return () => clearTimeout(timer);
  }, [delay, duration]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  );
}