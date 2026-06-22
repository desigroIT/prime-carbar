/**
 * Centralized Theme Configuration
 * Change brand identity properties here to update the entire website
 */

export const themeConfig = {
  brandName: "PrimeCarbar",
  tagline: "EXPLORE THE UNEXPLORED",

  colors: {
    primary: "#1a6b40",        // Main gradient green (rgb(26, 107, 64))
    primaryAlpha: "rgba(26, 107, 64, 0.8)",
    secondary: "#5bc48e",      // Lighter accent green
    accent: "#8cdcae",         // Soft accent green
    darkBg: "#0f5132",         // Deep gradient green (rgb(15, 81, 50))
    lightBg: "#1a6b40",        // Light background
    textDark: "#ffffff",
    textLight: "#ffffff",
    gradientDark: "linear-gradient(135deg, rgb(15, 81, 50) 0%, rgb(26, 107, 64) 50%, rgb(15, 81, 50) 100%)",
  },

  fonts: {
    heading: "Plus Jakarta Sans, sans-serif",
    body: "Inter, sans-serif",
  },

  contact: {
    hotline: "+94 71 492 2356",
    email: "primecarbar@gmail.com",
    address: "No 185, Kanampitiya Road, Galle, Sri Lanka",
    mapLink: "https://maps.app.goo.gl/U91DoRioChYMwBx1A?g_st=aw",
  },

  social: {
    facebook: "https://www.facebook.com/share/17XESQTbme/",
    instagram: "https://www.instagram.com/primecarbar?utm_source=qr&igsh=ajRoY2QxNWZjOXJ6",
    linkedin: "https://www.linkedin.com/in/ajith-wickramasinghe-114a02211?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    youtube: "https://youtube.com/@guideaja?si=Q1rSV4ISuraDzyKz",
  },

  currencies: ["USD", "EUR", "LKR"],
  languages: ["EN", "DE", "FR"],
} as const;

export type ThemeConfig = typeof themeConfig;
