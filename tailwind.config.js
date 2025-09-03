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
        // Cycle phase colors
        menstrual: "#dc2626", // red-600
        follicular: "#16a34a", // green-600  
        ovulatory: "#ca8a04", // yellow-600
        luteal: "#7c3aed", // violet-600
        // Skin condition colors
        clear: "#10b981", // emerald-500
        breakout: "#ef4444", // red-500
        dry: "#f59e0b", // amber-500
        sensitive: "#f97316", // orange-500
      },
      fontSize: {
        xs: "10px",
        sm: "12px",
        base: "14px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "32px",
        "4xl": "40px",
        "5xl": "48px",
        "6xl": "56px",
        "7xl": "64px",
        "8xl": "72px",
        "9xl": "80px",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "blush-pearl": "linear-gradient(135deg, #f9a8d4 0%, #fefefe 100%)",
        "blush-pearl-soft": "linear-gradient(135deg, #fce7f3 0%, #fafafa 100%)",
        "phase-menstrual": "linear-gradient(135deg, #fecaca 0%, #dc2626 100%)",
        "phase-follicular": "linear-gradient(135deg, #bbf7d0 0%, #16a34a 100%)",
        "phase-ovulatory": "linear-gradient(135deg, #fef3c7 0%, #ca8a04 100%)",
        "phase-luteal": "linear-gradient(135deg, #ddd6fe 0%, #7c3aed 100%)",
      },
      dropShadow: {
        "soft": "0 2px 8px rgba(249, 168, 212, 0.15)",
        "pearl": "0 1px 3px rgba(0, 0, 0, 0.05)",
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
