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
        'sans': ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        'display': ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      colors: {
        // köre brand colors - blush to pearl gradient palette
        blush: {
          50: "#fdf2f8",
          100: "#fce7f3", 
          200: "#fbcfe8",
          300: "#f9a8d4",
          400: "#f472b6",
          500: "#ec4899",
          600: "#db2777",
          700: "#be185d",
          800: "#9d174d",
          900: "#831843",
        },
        pearl: {
          50: "#fefefe",
          100: "#fdfdfd",
          200: "#fafafa",
          300: "#f5f5f5",
          400: "#eeeeee",
          500: "#e0e0e0",
          600: "#bdbdbd",
          700: "#9e9e9e",
          800: "#757575",
          900: "#616161",
        },
        // Muted evergreen accents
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
        // Warm neutrals for text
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
        // Refined cycle phase colors (more muted)
        menstrual: "#dc2626", // red-600
        follicular: "#059669", // emerald-600 (more muted green)
        ovulatory: "#d97706", // amber-600 (warmer yellow)
        luteal: "#7c3aed", // violet-600
        // Skin condition colors
        clear: "#10b981", // emerald-500
        breakout: "#ef4444", // red-500
        dry: "#f59e0b", // amber-500
        sensitive: "#f97316", // orange-500
      },
      fontSize: {
        xs: ["10px", { lineHeight: "14px", fontWeight: "500" }],
        sm: ["12px", { lineHeight: "16px", fontWeight: "400" }],
        base: ["14px", { lineHeight: "20px", fontWeight: "400" }],
        lg: ["16px", { lineHeight: "24px", fontWeight: "400" }],
        xl: ["18px", { lineHeight: "28px", fontWeight: "500" }],
        "2xl": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "3xl": ["24px", { lineHeight: "32px", fontWeight: "700" }],
        "4xl": ["32px", { lineHeight: "40px", fontWeight: "700" }],
        "5xl": ["40px", { lineHeight: "48px", fontWeight: "700" }],
        "6xl": ["48px", { lineHeight: "56px", fontWeight: "700" }],
      },
      fontWeight: {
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
        "blush-pearl": "linear-gradient(135deg, #f9a8d4 0%, #fefefe 100%)",
        "blush-pearl-soft": "linear-gradient(135deg, #fce7f3 0%, #fafafa 100%)",
        "phase-menstrual": "linear-gradient(135deg, #fecaca 0%, #dc2626 100%)",
        "phase-follicular": "linear-gradient(135deg, #a7f3d0 0%, #059669 100%)",
        "phase-ovulatory": "linear-gradient(135deg, #fed7aa 0%, #d97706 100%)",
        "phase-luteal": "linear-gradient(135deg, #ddd6fe 0%, #7c3aed 100%)",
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
