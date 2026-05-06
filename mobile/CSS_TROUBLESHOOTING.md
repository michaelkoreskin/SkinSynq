# CSS Troubleshooting Guide for React Native / NativeWind

## Metro Bundler CSS Parsing Issues

### Problem
Metro bundler hangs at 99.9% with CSS parsing errors, specifically:
```
Cannot read properties of undefined (reading '0'): parseDeclaration.ts (2645:26)
```

### Root Cause
NativeWind's CSS parser cannot handle certain CSS properties that are not supported in React Native:

1. **backdrop-blur-sm** - Not supported in React Native
2. **Complex box-shadow** with multiple rgba values
3. **Complex font-family** declarations with multiple fallbacks
4. **Aspect ratio** properties with undefined values

### Solution
Replace problematic CSS with React Native compatible alternatives:

#### ❌ Problematic CSS
```css
.card {
  @apply bg-white/85 backdrop-blur-sm rounded-3xl p-6;
  box-shadow: 0 4px 20px rgba(168, 85, 247, 0.08), 0 1px 4px rgba(168, 85, 247, 0.04);
  font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
}
```

#### ✅ Fixed CSS
```css
.card {
  @apply bg-white/90 rounded-3xl p-6 shadow-lg;
  font-family: system-ui, -apple-system, sans-serif;
}
```

### Safe CSS Patterns for React Native

#### Typography
- Use `font-serif` and `font-sans` instead of complex font-family declarations
- Stick to system fonts: `system-ui`, `-apple-system`, `sans-serif`, `serif`

#### Shadows
- Use Tailwind shadow utilities: `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`
- Avoid complex multi-layer box-shadow declarations

#### Backgrounds
- Use simple opacity: `bg-white/90` instead of backdrop-blur
- Linear gradients work but keep them simple

#### Effects
- Avoid backdrop-blur, backdrop-filter, and other advanced CSS effects
- Use opacity and simple transforms instead

### Testing
Always test CSS changes by running:
```bash
bun run start
```

If Metro bundler hangs at 99.9%, there's likely a CSS parsing issue.

### Quick Fixes
1. Remove `backdrop-blur-*` classes
2. Replace complex `box-shadow` with Tailwind shadows
3. Simplify `font-family` declarations
4. Use React Native compatible CSS properties only