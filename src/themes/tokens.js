/**
 * src/themes/tokens.js
 *
 * Single source of truth for all design tokens.
 * Extracted from Angular app inline CSS (dom.html).
 * NEVER hardcode these values in components.
 */

// ── Colors ────────────────────────────────────────────────────────────────────
export const colors = {
  // Primary actions
  green:           "#00a860",
  greenActive:     "#34a853",
  // Text
  navy:            "#1f3351",
  dark:            "#333333",
  charcoal:        "#4f5a6a",
  muted:           "#767676",
  lightGrey:       "#a6adb7",
  // Backgrounds
  bgMain:          "#faf9f9",
  bgGrey:          "#f3f3f3",
  bgChip:          "#e9ecef",
  border:          "#cfd8dc",
  white:           "#ffffff",
  // Accents
  yellow:          "#fbc525",
  cash:            "#ffe65b",
  gold:            "#d98f04",
  brown:           "#974109",
  greenPass:       "#80d28d",
  calendarActive:  "#69a1ff",
  // States
  disabled:        "#d8dadd",
  disabledText:    "#767676",
  // Banner gradient stops
  bannerStart:     "#fc6076",
  bannerMid:       "#fc6a71",
  bannerEnd:       "#feb645",
};

// ── Typography ────────────────────────────────────────────────────────────────
export const typography = {
  fontOpenSans: '"Open Sans", sans-serif',
  fontRoboto:   '"Roboto", sans-serif',
  // vw-based scale (mobile-first)
  fsXs:         "2.3vw",   // day color, small caption
  fsSm:         "2.8vw",   // description, datetime, duration
  fsMd:         "3vw",     // day select, plan chip text
  fsNav:        "3.4vw",   // nav links, card menu
  fsBanner:     "3.5vw",   // banner feature title
  fsProclass:   "3.6vw",   // ProClass feature title
  fsPassclass:  "3.7vw",   // pass class title
  fsSection:    "3.8vw",   // view-all feature title
  fsH2:         "5.5vw",   // banner h2
  // Fixed sizes
  fsHead:       "22px",    // banner head (uppercase)
  fsBase:       "14px",    // button, card subscribed
  fsSubscription: "16px",  // subscription title
  fsSm11:       "11px",    // font11 class
  fsXs10:       "10px",    // joining data
  fsXs9:        "9px",     // fa-angle-right
  fsXs8:        "8px",     // goqii cash badge
  fsXs4:        "4px",     // fa-circle dot
};

// ── Spacing ───────────────────────────────────────────────────────────────────
export const spacing = {
  navHeight:     "48px",
  bannerHeight:  "250px",  // default; overridden by breakpoints
  bannerH576:    "300px",
  bannerH400:    "200px",
  contentTop:    "14rem",  // section.content top offset
  contentTop576: "360px",
  contentTop500: "310px",
  contentTop450: "286px",
  contentTop400: "250px",
};

// ── Border radius ─────────────────────────────────────────────────────────────
export const radii = {
  card:    "10px",
  btn:     "20px",
  btnLg:   "21px",
  section: "20px",
  badge:   "50px",
  circle:  "50%",
};

// ── Shadows ───────────────────────────────────────────────────────────────────
export const shadows = {
  card: "0 2px 9px 5px rgba(14, 14, 14, 0.03)",
};

// ── Gradients ─────────────────────────────────────────────────────────────────
export const gradients = {
  banner:     `linear-gradient(45deg, ${colors.bannerStart}, ${colors.bannerMid} 10%, ${colors.bannerEnd} 90%)`,
  backShadow: "linear-gradient(180deg, transparent, rgba(0,0,0,0.89))",
};

// ── Breakpoints ───────────────────────────────────────────────────────────────
export const breakpoints = {
  xs:  "400px",
  sm2: "450px",
  sm3: "500px",
  sm:  "576px",
  md:  "768px",
};

// ── Pass theme colors (by plan type) ──────────────────────────────────────────
export const passColors = {
  green:  colors.greenPass,
  brown:  colors.brown,
  yellow: colors.gold,
  grey:   colors.charcoal,
};

export default {
  colors,
  typography,
  spacing,
  radii,
  shadows,
  gradients,
  breakpoints,
  passColors,
};
