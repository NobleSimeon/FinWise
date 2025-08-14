/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          900: "#031314",
          800: "#052224",
          700: "#093030",
          600: "#0E3E3E",
          400: "#00D09E",
          200: "#DFF7E2",
          100: "#F1FFF3",
        },
        secondary: {
          400: "#0068FF",
          200: "#3299FF",
          100: "#6DB6FE",
        },
      },
      fontFamily: {
        'poppins': ['Poppins-Regular'],
        'poppins-light': ['Poppins-Light'],
        'poppins-medium': ['Poppins-Medium'],
        'poppins-semibold': ['Poppins-SemiBold'],
        'poppins-bold': ['Poppins-Bold'],
        'league-spartan': ['LeagueSpartan'],
        'league-spartan-semibold': ['LeagueSpartan-Semibold'],
      },
    },
  },
  plugins: [
    // Custom plugin to add your typography utilities
    function({ addUtilities }) {
      const newUtilities = {
        '.text-paragraph': {
          fontSize: '13px',
          fontFamily: 'Poppins-Light',
          lineHeight: '15px',
        },
        '.text-title': {
          fontSize: '20px',
          fontFamily: 'Poppins-SemiBold',
          lineHeight: '22px',
        },
        '.text-heading': {
          fontSize: '30px',
          fontFamily: 'Poppins-SemiBold',
          lineHeight: '22px',
        },
        '.text-subtitle': {
          fontSize: '15px',
          fontFamily: 'Poppins-Medium',
          lineHeight: '18px',
          fontWeight: '600',
        },
        '.text-subtext': {
          fontSize: '14px',
          fontFamily: 'LeagueSpartan',
          lineHeight: '16px',
        },
        '.text-subtext-semibold': {
          fontSize: '14px',
          fontFamily: 'LeagueSpartan-Semibold',
          lineHeight: '16px',
        },
      }
      addUtilities(newUtilities)
    }
  ],
  }
