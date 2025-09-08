# Köre App Design System - UPDATED

## 🎨 Uniform Design Principles

The Köre app follows a consistent, clean, modern, feminine design system with elegant typography and a cohesive aura gradient theme.

## 📝 Typography Hierarchy

### Headers (Noto Serif Display)
All headers use **Noto Serif Display** font for elegance and sophistication:

- `.aura-title-large` - 5xl, bold, for main brand/page titles
- `.aura-title` - 4xl, bold, for primary section headers  
- `.aura-heading` - 3xl, bold, for component headers
- `.aura-title-small` - 2xl, bold, for subsection headers

### Body Text (Sans-Serif)
All body text uses clean **system-ui, -apple-system, sans-serif** fonts:

- `.aura-subtitle-large` - xl, medium, for important subtitles
- `.aura-subtitle` - lg, medium, for regular subtitles
- `.aura-body` - base, normal, for primary body text
- `.aura-body-small` - sm, normal, for secondary text
- `.aura-caption` - xs, medium, for captions and labels

### Font Scale
```
text-xs:   10px / 14px (captions, metadata)
text-sm:   12px / 16px (small text, labels)
text-base: 14px / 20px (body text)
text-lg:   16px / 24px (large body text)
text-xl:   18px / 28px (subheaders)
text-2xl:  20px / 28px (section headers)
text-3xl:  24px / 32px (page headers)
text-4xl:  32px / 40px (main headers)
text-5xl:  40px / 48px (hero text)
```

## Color Palette

### Brand Colors
```
Blush (Primary Brand)
50:  #fdf2f8  (lightest backgrounds)
100: #fce7f3  (light backgrounds)
200: #fbcfe8  (borders, dividers)
300: #f9a8d4  (inactive states)
400: #f472b6  (primary actions, active states)
500: #ec4899  (hover states)
600: #db2777  (pressed states)

Pearl (Neutral Grays)
50:  #fefefe  (app background)
100: #fdfdfd  (card backgrounds)
200: #fafafa  (section backgrounds)
300: #f5f5f5  (borders, dividers)
400: #eeeeee  (inactive elements)
500: #e0e0e0  (disabled states)
```

### Warm Neutrals (Text Colors)
```
Warm Grays (Preferred for text)
50:  #fafaf9  (lightest text backgrounds)
100: #f5f5f4  (light backgrounds)
200: #e7e5e4  (borders)
300: #d6d3d1  (dividers)
400: #a8a29e  (placeholder text)
500: #78716c  (secondary text)
600: #57534e  (body text)
700: #44403c  (headings)
800: #292524  (primary text)
900: #1c1917  (darkest text)
```

### Evergreen Accents
```
Evergreen (Secondary Actions)
50:  #f8faf9  (light backgrounds)
100: #f1f5f2  (hover backgrounds)
200: #e2e8e4  (borders)
300: #c8d4cc  (inactive states)
400: #9fb5a6  (secondary elements)
500: #7a9584  (secondary actions)
600: #5f7a68  (hover states)
700: #4f6356  (pressed states)
```

### Cycle Phase Colors
```
Menstrual (Reboot): #dc2626 (red-600)
Follicular (Reset): #059669 (emerald-600, muted)
Ovulatory (Radiance): #d97706 (amber-600, warmer)
Luteal (Rescue): #7c3aed (violet-600)
```

## Spacing System

### Grid-Based Spacing (4px base unit)
```
1:  4px   (tight spacing)
2:  8px   (small spacing)
3:  12px  (medium spacing)
4:  16px  (standard spacing)
5:  20px  (large spacing)
6:  24px  (section spacing)
8:  32px  (large sections)
12: 48px  (major sections)
16: 64px  (page sections)
```

### Layout Standards
- **Screen padding**: 24px (px-6)
- **Card padding**: 20px (p-5)
- **Component margins**: 16px (mb-4)
- **Section spacing**: 24px (space-y-6)
- **Minimum tap target**: 44px (iOS) / 48px (Android)

## Border Radius

### Rounded Corners
```
rounded-lg:  8px   (small elements, inputs)
rounded-xl:  12px  (buttons, small cards)
rounded-2xl: 16px  (cards, main surfaces)
rounded-3xl: 20px  (large cards, modals)
rounded-4xl: 24px  (hero sections)
rounded-5xl: 32px  (special elements)
```

## Shadows & Elevation

### Shadow System
```
shadow-card:     Subtle card elevation
shadow-elevated: Medium elevation for important elements
shadow-floating: High elevation for modals, dropdowns
shadow-soft:     Brand-colored soft shadow for special elements
```

### Implementation
```css
card:     0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)
elevated: 0 4px 6px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)
floating: 0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.04)
soft:     0 2px 8px rgba(249,168,212,0.12)
```

## Animation System

### Timing & Easing
- **Duration**: 120ms (quick), 150ms (standard), 200ms (slow)
- **Easing**: cubic-bezier(0.4, 0, 0.2, 1) for smooth transitions
- **Spring**: cubic-bezier(0.34, 1.56, 0.64, 1) for press animations

### Interaction Animations
- **Press Scale**: Scale to 0.98 with spring back
- **Opacity**: Fade to 0.8 on press, back to 1.0 on release
- **Transitions**: 120ms for color changes, 150ms for transforms

## Component Guidelines

### Buttons
- **Minimum height**: 48px for accessibility
- **Border radius**: rounded-xl (12px)
- **Font weight**: font-bold (700) for primary, font-semibold (600) for secondary
- **Padding**: px-6 py-4 for standard size

### Cards
- **Border radius**: rounded-2xl (16px)
- **Padding**: p-5 (20px) standard, p-6 (24px) for large cards
- **Shadow**: shadow-card for standard elevation
- **Background**: bg-white with subtle shadows

### Icons
- **Sizes**: 16px, 20px, 24px, 32px (multiples of 4)
- **Style**: Outline icons preferred for minimal aesthetic
- **Color**: Inherit from parent text color or use semantic colors

### Form Elements
- **Height**: min-h-[48px] for accessibility
- **Border radius**: rounded-xl (12px)
- **Border**: 2px for focus states, 1px for normal
- **Padding**: px-4 py-3 for inputs

## Accessibility Standards

### Color Contrast
- **Normal text**: 4.5:1 minimum contrast ratio
- **Large text**: 3:1 minimum contrast ratio
- **Interactive elements**: 3:1 minimum contrast ratio

### Touch Targets
- **Minimum size**: 44px × 44px (iOS), 48px × 48px (Android)
- **Spacing**: 8px minimum between adjacent touch targets
- **Visual feedback**: Scale and opacity changes on press

### Typography
- **Dynamic type**: Support for user font size preferences
- **Line height**: 1.4-1.6 for body text, 1.2-1.3 for headings
- **Line length**: 45-75 characters for optimal readability

## Usage Examples

### Primary Button
```tsx
<Button variant="primary" size="md">
  Get Started
</Button>
```

### Card with Content
```tsx
<Card variant="default" padding="md">
  <Text className="text-xl font-bold text-warm-800 mb-4">
    Card Title
  </Text>
  <Text className="text-warm-600 font-medium">
    Card content goes here
  </Text>
</Card>
```

### Animated Pressable
```tsx
<ScalePress onPress={handlePress}>
  <View className="bg-blush-400 rounded-xl p-4">
    <Text className="text-white font-bold">
      Press Me
    </Text>
  </View>
</ScalePress>
```

## Brand Voice

The Köre design system embodies:
- **Professional yet approachable**: Clinical accuracy with human warmth
- **Empowering**: Helping users understand and work with their bodies
- **Trustworthy**: Reliable, evidence-based, and respectful
- **Inclusive**: Welcoming to all people who menstruate
- **Educational**: Teaching through beautiful, clear design

## Implementation Notes

- All components use the ScalePress wrapper for consistent interaction feedback
- Typography hierarchy is enforced through predefined text classes
- Color usage follows semantic meaning (warm neutrals for text, blush for primary actions, evergreen for secondary actions)
- Spacing follows the 4px grid system for visual consistency
- Shadows are subtle and realistic, avoiding heavy drop shadows
- Animations are smooth and purposeful, never distracting from content