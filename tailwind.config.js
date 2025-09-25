/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./contexts/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light theme colors
        light: {
          primary: '#007AFF',
          secondary: '#5856D6',
          background: '#FFFFFF',
          surface: '#F2F2F7',
          card: '#FFFFFF',
          text: '#000000',
          'text-secondary': '#8E8E93',
          border: '#C6C6C8',
          accent: '#FF9500',
          success: '#34C759',
          warning: '#FF9500',
          error: '#FF3B30',
        },
        // Dark theme colors
        dark: {
          primary: '#0A84FF',
          secondary: '#5E5CE6',
          background: '#000000',
          surface: '#1C1C1E',
          card: '#2C2C2E',
          text: '#FFFFFF',
          'text-secondary': '#8E8E93',
          border: '#38383A',
          accent: '#FF9F0A',
          success: '#30D158',
          warning: '#FF9F0A',
          error: '#FF453A',
        },
      },
    },
  },
  plugins: [],
}