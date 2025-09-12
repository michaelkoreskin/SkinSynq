/** @type {import('tailwindcss').Config} */
const plugin = require("tailwindcss/plugin");

module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  corePlugins: {
    space: false,
  },
  theme: {
    extend: {
      fontFamily: {
        'sans': ['system-ui', '-apple-system', 'sans-serif'],
        'serif': ['Noto Serif Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        'display': ['Noto Serif Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        'wordmark': ['Noto Serif Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        'heading': ['Noto Serif Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        'black-mango': ['BlackMango', 'Georgia', 'serif'],
        'giaza': ['Giaza', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        ivory: "#F2EFDE",
        // Aura gradient colors inspired by the image
        aura: {
          50: "#fdf2f8",   // Very light pink
          100: "#fce7f3",  // Light pink
          200: "#fbcfe8",  // Soft pink
          300: "#f9a8d4",  // Medium pink
          400: "#f472b6",  // Bright pink
          500: "#ec4899",  // Deep pink
          600: "#db2777",  // Darker pink
          700: "#be185d",  // Very dark pink
          800: "#9d174d",  // Deep magenta
          900: "#831843",  // Darkest pink
        },
        mystic: {
          50: "#faf5ff",   // Very light purple
          100: "#f3e8ff",  // Light purple
          200: "#e9d5ff",  // Soft purple
          300: "#d8b4fe",  // Medium purple
          400: "#c084fc",  // Bright purple
          500: "#a855f7",  // Deep purple
          600: "#9333ea",  // Darker purple
          700: "#7c3aed",  // Very dark purple
          800: "#6b21a8",  // Deep violet
          900: "#581c87",  // Darkest purple
        },
        // Teal colors for Track button
        teal: {
          50: "#f0fdfa",
          100: "#ccfbf1", 
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6", // Main teal color
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        // Primary blush gradient palette - refined for luxury
        blush: {
          50: "#fdf8f6",  // Softer gradient end
          100: "#f7ede8", // Champagne-beige gradient start
          200: "#f0ddd4",
          300: "#e8c8b8",
          400: "#ddb39c", // Muted champagne accent
          500: "#c8967a",
          600: "#b07d5f",
          700: "#8f6347",
          800: "#6b4a35",
          900: "#4a3225",
      },
        // Luxury accent colors
        accent: "#ddb39c", // Champagne-beige
        champagne: {
          50: "#fdfcfa",
          100: "#f9f6f1",
          200: "#f2ebe2",
          300: "#e8dcc8",
          400: "#ddb39c", // Main champagne
          500: "#c8967a",
          600: "#b07d5f",
          700: "#8f6347",
          800: "#6b4a35",
          900: "#4a3225",
        },
        gold: {
          50: "#fefdf8",
          100: "#fdf9e7",
          200: "#faf0c4",
          300: "#f5e197",
          400: "#edc968", // Muted gold
          500: "#d4af37",
          600: "#b8941f",
          700: "#967818",
          800: "#785f19",
          900: "#644f1a",
        },
        forest: {
          50: "#f7f8f7",
          100: "#eef1ee",
          200: "#d9e2da",
          300: "#bcc9be",
          400: "#9aab9d",
          500: "#7a8b7e", // Deep forest green
          600: "#5f6f63",
          700: "#4d5a50",
          800: "#404a43",
          900: "#363e39",
        },
        // Minimalist neutral palette - sand and stone tones
        sand: {
          50: "#fdfcfa",
          100: "#f9f7f4",
          200: "#f5f1eb",
          300: "#e8e0d6",
          400: "#d4c4b0",
          500: "#c4a484",
          600: "#b08968",
          700: "#8b6f47",
          800: "#6b5b3d",
          900: "#4a3f2a",
        },
        stone: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
        },
        // Muted terracotta accent (legacy)
        terracotta: {
          50: "#fef7f3",
          100: "#fdeee6",
          200: "#f9d5c2",
          300: "#f4b896",
          400: "#e07a5f",
          500: "#d4633a",
          600: "#b85c38",
          700: "#9a4a2e",
          800: "#7d3c26",
          900: "#5f2e1d",
        },
        pearl: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
        },
        // Muted evergreen accents (kept for compatibility)
        evergreen: {
          50: "#f8faf9",
          100: "#f1f5f2",
          200: "#e2e8e4",
          300: "#c8d4cc",
          400: "#9fb5a6",
          500: "#7a9584",
          600: "#5f7a68",
          700: "#4f6356",
          800: "#425248",
          900: "#38453d",
        },
        // Warm neutrals for text (updated to stone)
        warm: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
        },
        // Bright cycle phase colors
        menstrual: "#dc2626", // bright red
        follicular: "#16a34a", // bright green
        ovulatory: "#f59e0b", // bright amber/orange
        luteal: "#7c3aed", // bright purple
        // Skin condition colors (muted)
        clear: "#7a9584", // muted green
        breakout: "#d4633a", // muted terracotta
        dry: "#c4a484", // sand
        sensitive: "#e07a5f", // terracotta
      },
      fontSize: {
        xs: ["10px", { lineHeight: "16px", fontWeight: "400" }],
        sm: ["12px", { lineHeight: "18px", fontWeight: "400" }],
        base: ["14px", { lineHeight: "22px", fontWeight: "400" }],
        lg: ["16px", { lineHeight: "26px", fontWeight: "400" }],
        xl: ["18px", { lineHeight: "30px", fontWeight: "400" }],
        "2xl": ["20px", { lineHeight: "32px", fontWeight: "500" }],
        "3xl": ["24px", { lineHeight: "36px", fontWeight: "500" }],
        "4xl": ["32px", { lineHeight: "44px", fontWeight: "500" }],
        "5xl": ["40px", { lineHeight: "52px", fontWeight: "500" }],
        "6xl": ["48px", { lineHeight: "60px", fontWeight: "500" }],
      },
      fontWeight: {
        light: "300",
        normal: "400",
        medium: "500", 
        semibold: "600",
        bold: "700",
      },
      spacing: {
        '4.5': '18px',
        '5.5': '22px',
        '6.5': '26px',
        '7.5': '30px',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
        '5xl': '32px',
      },
      backgroundImage: {
        "sand-gradient": "linear-gradient(135deg, #f5f1eb, #fafaf9)",
        "terracotta-soft": "linear-gradient(135deg, #fef7f3, #fafaf9)",
        "phase-menstrual": "linear-gradient(135deg, #fef7f3, #e07a5f)",
        "phase-follicular": "linear-gradient(135deg, #f9f7f4, #d4c4b0)",
        "phase-ovulatory": "linear-gradient(135deg, #fef7f3, #f2cc8f)",
        "phase-luteal": "linear-gradient(135deg, #f5f5f4, #a8a29e)",
        "aura-main": "linear-gradient(135deg, #fce7f3, #e9d5ff, #d8b4fe)",
        "aura-soft": "linear-gradient(135deg, #fdf2f8, #faf5ff)",
        "aura-vibrant": "linear-gradient(135deg, #f9a8d4, #c084fc, #a855f7)",
        "aura-subtle": "linear-gradient(135deg, #fbcfe8, #e9d5ff)",
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'elevated': '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
        'floating': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'soft': '0 2px 8px rgba(249, 168, 212, 0.12)',
      },
      dropShadow: {
        "soft": "0 2px 8px rgba(249, 168, 212, 0.12)",
        "card": "0 1px 3px rgba(0, 0, 0, 0.08)",
      },
      transitionDuration: {
        '120': '120ms',
        '150': '150ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'scale-in': 'scaleIn 120ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-up': 'slideUp 200ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  darkMode: "class",
  plugins: [
    plugin(({ matchUtilities, theme }) => {
      const spacing = theme("spacing");

      // space-{n}  ->  gap: {n}
      matchUtilities(
        { space: (value) => ({ gap: value }) },
        { values: spacing, type: ["length", "number", "percentage"] }
      );

      // space-x-{n}  ->  column-gap: {n}
      matchUtilities(
        { "space-x": (value) => ({ columnGap: value }) },
        { values: spacing, type: ["length", "number", "percentage"] }
      );

      // space-y-{n}  ->  row-gap: {n}
      matchUtilities(
        { "space-y": (value) => ({ rowGap: value }) },
        { values: spacing, type: ["length", "number", "percentage"] }
      );
    }),
  ],
};
