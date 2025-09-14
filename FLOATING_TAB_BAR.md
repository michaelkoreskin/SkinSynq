# Premium Skincare-Inspired Floating Navigation Bar

## Overview
The app features a luxury floating pill navigation bar with skincare-inspired aesthetics. The design uses off-white/beige/blush translucent backgrounds, custom thin-line icons with micro-details, and elegant gradient ring highlights instead of heavy fills - creating a premium, airy feel that perfectly aligns with the luxury skincare brand aesthetic.

## Key Features

### 🎨 Luxury Design
- **Floating Pill Shape**: Rounded corners with 36px border radius
- **Premium Background**: Champagne-50 to Blush-50 gradient with 95% opacity
- **Frosted Glass Effect**: iOS uses 'extraLight' BlurView, Android uses champagne-tinted translucent background
- **Luxury Shadows**: Champagne-colored shadow (8px offset, 0.12 opacity, 20px radius)
- **Elegant Borders**: 0.5px champagne-400 border with 20% opacity
- **Texture Overlay**: Subtle radial gradient for premium depth
- **Responsive Sizing**: 16-24px margins based on screen width
- **72px Height**: Optimal for touch targets and visual balance

### ⚡ Premium Interactions
- **Gentle Haptic Feedback**: Light impact for all interactions (luxury feel)
- **Soft Spring Animations**: Refined scale animations (1.0 → 0.98 → 1.0)
- **Gradient Ring Highlights**: Alternating champagne→blush and sage→gold rings
- **Ring Animations**: Smooth scale-in with opacity fade (0.8s spring)
- **Glow Effects**: Subtle outer glow for active states
- **Track Button**: Enhanced champagne→blush→mystic gradient with luxury shadow

### 📱 Responsive & Accessible
- **Safe Area Handling**: Proper bottom insets + 16px margin
- **Content Padding**: Automatic adjustment using `useFloatingTabBarHeight` hook
- **Touch Targets**: Minimum 44px for accessibility compliance
- **Screen Reader**: Maintains all accessibility labels and navigation

## Implementation Details

### Components
- `FloatingTabBar.tsx` - Premium floating tab bar with luxury aesthetics
- `SkincareTabIcons.tsx` - Custom thin-line icons with skincare-inspired micro-details
- `useFloatingTabBarHeight.ts` - Hook for content padding calculations

### Custom Skincare Icons
- **Cycle**: Crescent moon with phase indicator dots and micro stars
- **Routine**: Elegant dropper bottle with liquid drop detail
- **Products**: Luxury shopping bag with brand tag and fold lines
- **Learn**: Open book with ribbon bookmark
- **Track**: Refined plus icon with thinner line weight (2.5px)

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

### Luxury Color Palette
- **Active Colors**: Alternating champagne-400 (`#ddb39c`) and sage-500 (`#7a9584`)
- **Inactive Tint**: Warm-400 (`#a8a29e`) for softer harmony with luxury background
- **Gradient Rings**: 
  - Ring 1: Champagne-400 to Blush-400 (`#ddb39c` → `#f472b6`)
  - Ring 2: Sage-500 to Gold-400 (`#7a9584` → `#edc968`)
- **Track Button**: Enhanced champagne→blush→mystic gradient (`["#ddb39c", "#f472b6", "#c084fc"]`)
- **Background**: Champagne-50 to Blush-50 gradient (`#fdfcfa` → `#fdf8f6`)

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