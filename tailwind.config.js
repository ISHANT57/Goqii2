/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // ── Brand greens ──────────────────────────────────────────────
        "goqii-green":       "#00a860",
        "goqii-green-active":"#34a853",
        // ── Blues / Navies ────────────────────────────────────────────
        "goqii-navy":        "#1f3351",
        "goqii-calendar-active": "#69a1ff",
        // ── Text greys ────────────────────────────────────────────────
        "goqii-dark":        "#333333",
        "goqii-charcoal":    "#4f5a6a",
        "goqii-muted":       "#767676",
        "goqii-light-grey":  "#a6adb7",
        // ── Backgrounds ───────────────────────────────────────────────
        "goqii-bg":          "#faf9f9",
        "goqii-bg-grey":     "#f3f3f3",
        "goqii-bg-chip":     "#e9ecef",
        "goqii-border":      "#cfd8dc",
        "goqii-white":       "#ffffff",
        // ── Accent yellows / golds ────────────────────────────────────
        "goqii-yellow":      "#fbc525",
        "goqii-cash":        "#ffe65b",
        "goqii-gold":        "#d98f04",
        "goqii-brown":       "#974109",
        "goqii-green-pass":  "#80d28d",
        // ── Disabled ──────────────────────────────────────────────────
        "goqii-disabled":    "#d8dadd",
      },
      fontFamily: {
        opensans: ['"Open Sans"', "sans-serif"],
        roboto:   ['"Roboto"', "sans-serif"],
      },
      borderRadius: {
        card:    "10px",
        btn:     "20px",
        section: "20px",
        badge:   "50px",
      },
      boxShadow: {
        card: "0 2px 9px 5px rgba(14, 14, 14, 0.03)",
      },
      screens: {
        "xs":  "400px",
        "2xs": "450px",
        "3xs": "500px",
        "sm":  "576px",
        "md":  "768px",
      },
    },
  },
  plugins: [],
};
