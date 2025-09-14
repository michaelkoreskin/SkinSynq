# Floating Pill Navigation Bar

## Overview
The app now features a premium floating pill navigation bar that replaces the traditional solid bottom tab bar. This creates an airy, modern feel that aligns with the app's luxury design aesthetic.

## Key Features

### 🎨 Design
- **Floating Pill Shape**: Rounded corners with 36px border radius
- **Premium Shadows**: Soft shadow with 10px offset and 0.08 opacity
- **Backdrop Blur**: iOS uses native BlurView, Android uses translucent white
- **Responsive Sizing**: 16-24px margins based on screen width
- **72px Height**: Optimal for touch targets and visual balance

### ⚡ Interactions
- **Haptic Feedback**: Light impact on tab press, medium on long press
- **Spring Animations**: Smooth scale animations (1.0 → 0.95 → 1.0)
- **Active States**: Subtle aura-400 background with 8% opacity
- **Track Button**: Preserved gradient design with enhanced shadow

### 📱 Responsive & Accessible
- **Safe Area Handling**: Proper bottom insets + 16px margin
- **Content Padding**: Automatic adjustment using `useFloatingTabBarHeight` hook
- **Touch Targets**: Minimum 44px for accessibility compliance
- **Screen Reader**: Maintains all accessibility labels and navigation

## Implementation Details

### Components
- `FloatingTabBar.tsx` - Main floating tab bar component
- `useFloatingTabBarHeight.ts` - Hook for content padding calculations

### Updated Screens
- `CycleScreen.tsx` - Updated ScrollView padding
- `TrackScreen.tsx` - Updated ScrollView padding  
- `LearnScreen.tsx` - Updated ScrollView padding
- `RoutinesScreen.tsx` - Updated ScrollView padding

### Navigation Integration
- `AppNavigator.tsx` - Uses custom `tabBar` prop with FloatingTabBar component
- Removed old `tabBarStyle` and icon configurations
- Simplified screen options to just `headerShown: false`

## Design System Integration

### Colors
- **Active Tint**: `#f472b6` (aura-400)
- **Inactive Tint**: `#a8a29e` (mystic-400)  
- **Active Background**: `rgba(244, 114, 182, 0.08)` (aura-400 with 8% opacity)
- **Track Button**: Preserved original gradient `["#f472b6", "#c084fc", "#a855f7"]`

### Shadows & Effects
- **Main Shadow**: `shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.08, shadowRadius: 15`
- **Track Button Shadow**: Enhanced with aura-600 color and higher opacity
- **Inner Shadow**: Subtle 1px top border with 5% black opacity for depth

### Typography
- **Font Size**: 10px for tab labels
- **Font Weight**: 500 (medium)
- **Icon Size**: 22px for regular tabs, 24px for Track button

## Usage

The floating tab bar automatically handles:
- Content padding adjustments
- Safe area insets
- Responsive sizing
- Haptic feedback
- Animation states

No additional configuration needed - it works seamlessly with the existing navigation structure.

## Browser/Platform Support
- **iOS**: Full backdrop blur support with native BlurView
- **Android**: Translucent white background (95% opacity)
- **All Devices**: Responsive margins and safe area handling
- **Accessibility**: Full screen reader and keyboard navigation support