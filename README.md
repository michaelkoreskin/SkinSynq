# Kore Skin Essentials App

A premium skincare tracking and routine management application built with React Native and Expo.

## Recent Updates

### Animated Splash Screen
A polished, luxury-brand splash screen has been implemented with the following features:

**Design:**
- Clean, neutral background (#faf8f6 - soft cream) matching the app aesthetic
- Elegant text-based logo: "KORE" with "SKIN ESSENTIALS" subtitle
- Tagline: "generating your skin insights" with modern sans-serif typography
- Minimalist, premium feel with no harsh motion or loud effects

**Animation Sequence (3 seconds total):**
1. Logo fades in smoothly (0-600ms)
2. Tagline text fades in gently (600-1200ms)
3. Content holds on screen (1200-2200ms)
4. Tagline fades out (2200-2600ms)
5. Entire splash screen fades to home screen (2600-3000ms)

**Technical Details:**
- Uses React Native's Animated API with native driver for smooth 60fps performance
- Seamless transition to main app with no jump cuts
- Works identically on both iOS and Android
- No stuttering or lag thanks to native animations

**Files:**
- `/src/components/SplashScreen.tsx` - Main splash screen component
- `/App.tsx` - Updated to show splash on app launch

### Adding a Custom Logo (Optional)

The splash screen currently displays a minimal text-based logo. To add a custom image logo:

1. Use the **IMAGES tab** in the Vibecode app to upload or generate your logo
2. Save it as `kore-logo.png` in the `/assets/images/` folder
3. Update `/src/components/SplashScreen.tsx`:
   - Import: `import { Image } from "expo-image";`
   - Replace the text logo section with:
     ```tsx
     <Image
       source={require("../../assets/images/kore-logo.png")}
       style={{ width: 180, height: 180 }}
       contentFit="contain"
       priority="high"
     />
     ```

## App Structure

- **Navigation:** React Navigation with bottom tabs and stack navigation
- **State Management:** Zustand stores for user profiles, routines, and settings
- **Styling:** NativeWind (TailwindCSS for React Native)
- **Background Color:** #faf8f6 (soft cream) for premium aesthetic

## Environment Variables

Access environment variables using:
```typescript
process.env.EXPO_PUBLIC_VIBECODE_{KEY_NAME}
```

## Development

- Uses Expo SDK 53 with React Native 0.76.7
- Package manager: bun
- Language: TypeScript with strict mode enabled
- Port: 8081 (auto-started)
