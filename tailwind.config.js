/** @type {import('tailwindcss').Config} */
const plugin = require("tailwindcss/plugin");

module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  future: {
    hoverOnlyWhenSupported: true,
  },
  corePlugins: {
    space: false,
  },
  theme: {
    extend: {
      fontFamily: {
        'sans': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        'serif': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        'display': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        'wordmark': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        'heading': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        'black-mango': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        'giaza': ['HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        ivory: "#f9f7f4",
        // Refined neutrals - cream and off-white base
        aura: {
          50: "#fdfcfb",   // Cream white
          100: "#faf8f6",  // Off-white
          200: "#f5f3f0",  // Light cream
          300: "#ebe8e4",  // Soft beige
          400: "#d6d3ce",  // Muted beige
          500: "#b8b5b0",  // Warm gray
          600: "#9a9792",  // Deep warm gray
          700: "#7d7a75",  // Charcoal gray
          800: "#5f5d59",  // Dark charcoal
          900: "#3e3c39",  // Near black
        },
        mystic: {
          50: "#faf9f8",   // Subtle off-white
          100: "#f5f4f2",  // Pale neutral
          200: "#ebe9e6",  // Light stone
          300: "#d8d5d0",  // Soft stone
          400: "#bbb7b1",  // Warm stone
          500: "#9d9891",  // Medium stone
          600: "#7f7b75",  // Deep stone
          700: "#62605b",  // Charcoal stone
          800: "#494743",  // Dark stone
          900: "#2f2e2c",  // Near black stone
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
        // Primary pastel pink accent - muted and soft
        blush: {
          50: "#faf8f7",  // Nearly white
          100: "#f5f1ef", // Pale blush
          200: "#ede5e1",
          300: "#e0d2cb",
          400: "#d4bdb3", // Muted rose
          500: "#c4a69a",
          600: "#b08f81",
          700: "#987668",
          800: "#7a5e52",
          900: "#5c483d",
      },
        // Luxury accent colors - subtle gold/rose gold
        accent: "#c9a886", // Muted champagne
        champagne: {
          50: "#fdfcfa",
          100: "#f9f7f3",
          200: "#f2ede6",
          300: "#e8dfd4",
          400: "#d9cbb9", // Soft champagne
          500: "#c9a886", // Main champagne
          600: "#b38e6c",
          700: "#997556",
          800: "#7a5d44",
          900: "#5c4633",
        },
        gold: {
          50: "#fdfcf8",
          100: "#faf7ee",
          200: "#f5eed9",
          300: "#ede0bb",
          400: "#e0cb93", // Soft gold
          500: "#cfb574",
          600: "#b89a58",
          700: "#9c8048",
          800: "#7d663a",
          900: "#5e4c2c",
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
        // Minimalist sage green - muted and sophisticated
        sage: {
          50: "#f8f9f8",
          100: "#f0f2f0",
          200: "#e1e5e2",
          300: "#cfd6d1",
          400: "#b5c0b8", // Soft sage
          500: "#99a89d",
          600: "#7d8c82",
          700: "#657169",
          800: "#4f5954",
          900: "#3a423e",
        },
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
        // Removed heavy gradients - using subtle, minimal gradients only
        "luxury-subtle": "linear-gradient(180deg, #fdfcfb 0%, #faf8f6 100%)",
        "cream-gradient": "linear-gradient(180deg, #faf8f6 0%, #f5f3f0 100%)",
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
