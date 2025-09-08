# Custom Fonts

## Black Mango Font

To use the Black Mango font for the "köre" brand text:

1. Add the Black Mango font file to this directory:
   - `BlackMango.ttf` (TrueType format)
   - `BlackMango.otf` (OpenType format)

2. The font is already configured in:
   - `global.css` - CSS @font-face declaration
   - `tailwind.config.js` - Tailwind font family configuration
   - Components using `.brand-logo` class

3. Current fallback fonts:
   - Georgia (primary fallback)
   - Times New Roman (secondary fallback)
   - Generic serif (final fallback)

## Usage

The brand logo text uses the `.brand-logo` CSS class which applies:
- Black Mango font (when available)
- 5xl text size
- Bold font weight (900)
- Black color
- Tight leading
- Slight negative letter spacing

## Files using the brand font:
- `src/screens/onboarding/WelcomeScreen.tsx`
- `src/screens/HomeScreen.tsx`
- `src/screens/CycleScreen.tsx`