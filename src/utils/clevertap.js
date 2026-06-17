/**
 * src/utils/clevertap.js
 *
 * Centralised CleverTap analytics wrapper.
 *
 * Design principles:
 *   1. NEVER throws — all calls are defensive.
 *   2. Falls back gracefully when:
 *      - REACT_APP_CLEVERTAP_ACCOUNT_ID is not set
 *      - Tracking prevention blocks the CDN
 *      - SDK hasn't loaded yet
 *   3. Logs warnings instead of errors when analytics are unavailable.
 *   4. Components import ONLY from this file — never touch window.clevertap or window.wzrkt directly.
 */

let initialized = false;
let warningLogged = false;

// Dynamic script injection logic
function initCleverTap() {
  if (initialized) return;
  initialized = true;

  const accountId = process.env.REACT_APP_CLEVERTAP_ACCOUNT_ID;
  if (!accountId) {
    if (!warningLogged) {
      console.warn("[GOQii Analytics] REACT_APP_CLEVERTAP_ACCOUNT_ID not set — analytics disabled.");
      warningLogged = true;
    }
    return;
  }

  try {
    // Initialise queue arrays (SDK drains these when it loads)
    window.clevertap = window.clevertap || { event: [], profile: [], account: [], onUserLogin: [], notifications: [], privacy: [] };
    window.wzrkt = window.wzrkt || window.clevertap;

    window.clevertap.account.push({ id: accountId });
    window.clevertap.privacy.push({ optOut: false });
    window.clevertap.privacy.push({ useIP: false });

    // Async load SDK
    const wzrk = document.createElement("script");
    wzrk.type = "text/javascript";
    wzrk.async = true;
    wzrk.src = (window.location.protocol === "https:" ? "https://d2r1yp2w7bby2u.cloudfront.net" : "http://static.clevertap.com") + "/js/a.js";
    
    wzrk.onerror = function () {
      if (!warningLogged) {
        console.warn("[GOQii Analytics] CleverTap SDK blocked or failed. Switching to no-op.");
        warningLogged = true;
      }
    };

    const s = document.getElementsByTagName("script")[0];
    if (s && s.parentNode) {
      s.parentNode.insertBefore(wzrk, s);
    } else {
      document.head.appendChild(wzrk);
    }
  } catch (e) {
    if (!warningLogged) {
      console.warn("[GOQii Analytics] CleverTap init error:", e.message);
      warningLogged = true;
    }
  }
}

// Trigger initialization dynamically on module load
initCleverTap();

// ── Public API ─────────────────────────────────────────────────────────────

/**
 * Push a named event with optional properties.
 * Safe to call before SDK is loaded — CleverTap queues events automatically.
 *
 * @param {string} eventName
 * @param {object} [props={}]
 */
export function ctEvent(eventName, props = {}) {
  try {
    // Use optional chaining for every interaction with CleverTap APIs
    window.wzrkt?.event?.push(eventName, props);
    if (!window.wzrkt && window.clevertap) {
      window.clevertap.event?.push(eventName, props);
    }
  } catch (e) {
    // Fail gracefully
  }
}

/**
 * Set / update user profile properties.
 * @param {object} profileData
 */
export function ctProfile(profileData = {}) {
  try {
    window.wzrkt?.profile?.push({ Site: profileData });
    if (!window.wzrkt && window.clevertap) {
      window.clevertap.profile?.push({ Site: profileData });
    }
  } catch (e) {
    // Fail gracefully
  }
}

/**
 * Called on first login / identity establishment.
 * @param {object} profileData
 */
export function ctOnUserLogin(profileData = {}) {
  try {
    window.wzrkt?.onUserLogin?.push({ Site: profileData });
    if (!window.wzrkt && window.clevertap) {
      window.clevertap.onUserLogin?.push({ Site: profileData });
    }
  } catch (e) {
    // Fail gracefully
  }
}

// ── Predefined event names ─────────────────────────────────────────────────
export const CT_EVENTS = {
  LANDING_VIEW:        "Pro Landing View",
  CLASS_VIEW:          "Pro Class View",
  CLASS_BOOK_CLICK:    "Pro Class Book Click",
  CLASS_DETAILS_VIEW:  "Pro Class Details View",
  CLASS_HISTORY_VIEW:  "Pro Class History View",
  PLAN_VIEW:           "Pro Plan View",
  BUY_NOW_CLICK:       "Pro Buy Now Click",
  PAYMENT_VIEW:        "Pro Payment View",
  PAYMENT_SUCCESS:     "Pro Payment Success",
  PAYMENT_FAILURE:     "Pro Payment Failure",
};
