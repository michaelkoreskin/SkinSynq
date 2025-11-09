import React, { useEffect, useState } from 'react';
import { View, Animated, Dimensions, Easing, StyleSheet } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Elegant color palette - luxurious metallics and neutrals
const CONFETTI_COLORS = [
  '#D4AF37', // Soft gold
  '#C9A886', // Champagne
  '#E8DFD4', // Pearl white
  '#F5F5F4', // Platinum
  '#E0D2CB', // Blush pink
  '#B5C0B8', // Sage
  '#F9F7F4', // Cream
  '#B08968', // Rose gold
];

// Confetti shapes (using different sizes and aspect ratios for variety)
const SHAPES = [
  { width: 8, height: 8, borderRadius: 4 }, // Small circle
  { width: 6, height: 12, borderRadius: 1 }, // Vertical rectangle
  { width: 12, height: 6, borderRadius: 1 }, // Horizontal rectangle
  { width: 10, height: 10, borderRadius: 2 }, // Medium square
  { width: 8, height: 8, borderRadius: 8 }, // Full circle
  { width: 5, height: 10, borderRadius: 1 }, // Thin vertical
];

interface ConfettiParticle {
  id: number;
  x: Animated.Value;
  y: Animated.Value;
  rotate: Animated.Value;
  opacity: Animated.Value;
  scale: Animated.Value;
  color: string;
  shape: typeof SHAPES[0];
  duration: number;
  delay: number;
  drift: number;
  startX: number; // Store initial X position
}

interface ElegantConfettiProps {
  count?: number;
  duration?: number;
  onComplete?: () => void;
}

export default function ElegantConfetti({
  count = 80, // Reduced from 200 for better performance
  duration = 4000,
  onComplete
}: ElegantConfettiProps) {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);

  useEffect(() => {
    // Generate particles with randomized properties
    const newParticles = Array.from({ length: count }, (_, i) => {
      const startX = Math.random() * SCREEN_WIDTH;
      const drift = (Math.random() - 0.5) * 100; // Horizontal drift
      const particleDuration = duration + (Math.random() - 0.5) * 1000; // Vary duration slightly

      return {
        id: i,
        x: new Animated.Value(startX),
        y: new Animated.Value(-20), // Start above screen
        rotate: new Animated.Value(0),
        opacity: new Animated.Value(0),
        scale: new Animated.Value(0),
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        duration: particleDuration,
        delay: Math.random() * 500, // Stagger appearance
        drift,
        startX, // Store initial X position
      };
    });

    setParticles(newParticles);

    // Animate all particles
    const animations = newParticles.map((particle) => {
      return Animated.parallel([
        // Fade in
        Animated.timing(particle.opacity, {
          toValue: 0.85 + Math.random() * 0.15, // 0.85-1.0 opacity
          duration: 300,
          delay: particle.delay,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        // Scale in
        Animated.timing(particle.scale, {
          toValue: 0.8 + Math.random() * 0.4, // 0.8-1.2 scale for depth
          duration: 300,
          delay: particle.delay,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        // Fall down with gentle easing
        Animated.timing(particle.y, {
          toValue: SCREEN_HEIGHT + 50,
          duration: particle.duration,
          delay: particle.delay,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        // Horizontal drift
        Animated.timing(particle.x, {
          toValue: particle.startX + particle.drift,
          duration: particle.duration,
          delay: particle.delay,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        // Rotation for realism
        Animated.timing(particle.rotate, {
          toValue: (Math.random() - 0.5) * 720, // Random rotation -360 to 360
          duration: particle.duration,
          delay: particle.delay,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        // Fade out near the end
        Animated.sequence([
          Animated.delay(particle.delay + particle.duration * 0.7),
          Animated.timing(particle.opacity, {
            toValue: 0,
            duration: particle.duration * 0.3,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
      ]);
    });

    Animated.parallel(animations).start(() => {
      if (onComplete) onComplete();
    });
  }, []); // Empty deps - only run once on mount

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((particle: ConfettiParticle) => (
        <Animated.View
          key={particle.id}
          style={[
            styles.particle,
            {
              backgroundColor: particle.color,
              width: particle.shape.width,
              height: particle.shape.height,
              borderRadius: particle.shape.borderRadius,
              transform: [
                { translateX: particle.x },
                { translateY: particle.y },
                {
                  rotate: particle.rotate.interpolate({
                    inputRange: [-720, 720],
                    outputRange: ['-720deg', '720deg'],
                  })
                },
                { scale: particle.scale },
              ],
              opacity: particle.opacity,
              // Add subtle shadow for depth
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
  },
});
