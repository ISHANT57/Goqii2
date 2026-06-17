/**
 * src/utils/constants.js
 * Application-wide constants derived from artifact analysis.
 */

export const APP_TITLE = "Goqii-Pro";

// Auth
export const USER_ID_SESSION_KEY = "goqiiUserId";
export const IS_TEST_FLAG = "N";

// Class filter types (from screenshot nav tabs)
export const CLASS_TYPES = {
  ALL:            "All",
  STRENGTHENING:  "Strengthening",
  CARDIO:         "Cardio",
  YOGA:           "Yoga",
};

// Time-of-day filter
export const TIME_FILTERS = {
  MORNING: "Morning",
  EVENING: "Evening",
};

// Pass color themes (maps to passColors in tokens.js)
export const PASS_THEME = {
  BRONZE: "brown",
  SILVER: "grey",
  GOLD:   "yellow",
  GREEN:  "green",
};

// CDN base URLs (used for all media from HAR)
export const CDN = {
  STORE: "https://appcdn.goqii.com/storeimg",
  USER:  "https://appcdn.goqii.com/user",
  EMAILER: "https://storecdn.goqii.com/emailer",
};

// GOQii Cash badge label
export const GOQII_CASH_LABEL = "+100";

// Week day labels
export const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
