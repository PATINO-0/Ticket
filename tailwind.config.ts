import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FCFDFE",
        navy: "#0D1B45",
        seamDot: "#E7EAF0",
        label: "#B7BEC8",
        ink: "#0A0F1A"
      },
      borderRadius: {
        ticket: "20px"
      },
      boxShadow: {
        ticket: "0 18px 40px rgba(0,0,0,.22)"
      },
      fontFamily: {
        ui: ["var(--font-inter)"],
        display: ["var(--font-montserrat)"]
      }
    }
  },
  plugins: []
};
export default config;
