# Kore Skin Essentials App

A premium skincare tracking and routine management application built with React Native and Expo.

## Recent Updates

### Learn Page Renamed to Insights (Latest)
The "Learn" tab has been renamed to "Insights" to better reflect the educational and personalized content:

**Changes Made:**
- **Tab Label:** Now displays "Insights" instead of "Learn" in the navigation bar
- **Screen Header:** Updated to show "Insights" at the top of the page
- **File Structure:** Renamed from LearnScreen.tsx to InsightsScreen.tsx
- **Navigation:** All navigation references updated throughout the app
- **Component Name:** Updated to InsightsScreen for consistency

**Design:**
- Maintains all existing functionality and layout
- Same icon and visual styling in tab bar
- Seamless transition with no breaking changes

**Technical Details:**
- File renamed: `LearnScreen.tsx` → `InsightsScreen.tsx`
- Component renamed: `LearnScreen` → `InsightsScreen`
- Tab name updated in AppNavigator
- Icon mapping updated in FloatingTabBar
- All imports updated across the codebase

**Files Modified:**
- `/src/screens/InsightsScreen.tsx` - Renamed and updated component
- `/src/navigation/AppNavigator.tsx` - Updated tab name and imports
- `/src/components/ui/FloatingTabBar.tsx` - Added "Insights" icon mapping
- `/src/screens/HomeScreen.tsx` - Updated import reference

### Collapsible Cycle Page Sections
The cycle page information cards now feature collapsible sections to reduce scrolling and improve readability:

**Key Features:**
- **Collapsed by Default:** Long text sections start collapsed with a preview
- **Short Preview:** Shows first sentence or first 60 characters when collapsed
- **Tap to Expand:** Tap anywhere on the card to reveal full content
- **Visual Indicators:** Chevron up/down icons show expand/collapse state
- **"Tap to read more" Hint:** Subtle text prompt encourages interaction

**Affected Sections:**
1. **Why This Phase Card:**
   - Shows phase title and short description preview
   - Expands to show full mantra, description, and key focus areas

2. **Ingredient Spotlight Card:**
   - Shows ingredient name and short description preview
   - Expands to show full description and all key benefits

**Design:**
- Clean, minimal collapsed state saves vertical space
- Smooth toggle between collapsed and expanded states
- Maintains consistent styling with rest of app
- Easy to scan when collapsed, detailed when expanded

**Technical Details:**
- Uses React state to track expansion status
- Pressable component enables full card interaction
- Smart preview truncation for optimal readability
- Ionicons chevrons indicate current state

**Files:**
- `/src/components/ui/TodaysInsightCard.tsx` - Now collapsible with preview
- `/src/components/ui/IngredientSpotlightCard.tsx` - Now collapsible with preview

### Enhanced Today's Routine Card
The routine page now features a completely redesigned Today's Routine card with intelligent features:

**Key Features:**
- **AM/PM Toggle:** Clean toggle switch to view morning or night routine
- **Auto-Switch:** Automatically shows AM routine (5am-5pm) or PM routine (5pm-5am) based on time of day
- **Swipeable Interface:** Swipe left/right to switch between morning and night routines
- **Phase-Based Banner:** Small banner explaining why specific products are recommended based on current cycle phase
- **Consistency Tracking:** Displays streak counter showing consecutive days of routine completion
- **Individual Step Tracking:** Check off each product in your routine as you use it
- **Smart Completion:** "Mark Complete" button saves progress and updates streak

**Design:**
- Minimal, clean checklist interface
- Simple checkboxes for each product step
- Phase-specific explanations for product recommendations
- Fire icon with streak counter for motivation
- Integrated with cycle phase calculations

**Technical Details:**
- Uses AsyncStorage to persist completion history
- Calculates streaks based on daily completion tracking
- Pan responder for swipe gestures
- Animated transitions between AM/PM views
- Auto-detects time of day for smart defaults

**Files:**
- `/src/components/ui/TodaysRoutineCard.tsx` - Enhanced routine card with all new features
- `/src/screens/RoutinesScreen.tsx` - Updated to pass cycle phase information

### Animated Splash Screen
A polished, luxury-brand splash screen has been implemented with the following features:

**Design:**
- Clean, off-white background (#FFFFF7)
- Official Kore "S" logo with deep green rounded square (#1a5f4f)
- Tagline: "Generating your skin insights" with modern sans-serif typography
- Minimalist, premium feel with soft, elegant animations

**Animation Sequence (3 seconds total):**
1. Logo fades in smoothly (0-600ms)
2. Tagline text fades in gently (600-1200ms)
3. Content holds on screen (1200-2200ms)
4. Tagline fades out (2200-2600ms)
5. Entire splash screen fades to home screen (2600-3000ms)

**Technical Details:**
- Uses React Native's Animated API with native driver for smooth 60fps performance
- SVG logo rendered with react-native-svg for crisp display on all screen sizes
- Seamless transition to main app with no jump cuts
- Works identically on both iOS and Android
- No stuttering or lag thanks to native animations

**Files:**
- `/src/components/SplashScreen.tsx` - Main splash screen component with inline SVG logo
- `/assets/images/kore-logo.svg` - Kore brand icon (SVG format)
- `/App.tsx` - Updated to show splash on app launch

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
