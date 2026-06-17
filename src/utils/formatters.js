/**
 * src/utils/formatters.js
 * Number, currency and string formatters.
 */

/** Format Indian Rupee — "₹ 750" */
export function formatINR(amount) {
  if (amount === undefined || amount === null) return "";
  return `₹ ${Number(amount).toLocaleString("en-IN")}`;
}

/** Format "per class" rate — "₹ 250 per class" */
export function formatPerClass(amount) {
  return `${formatINR(amount)} per class`;
}

/** Format slot count — "280 slots" */
export function formatSlots(n) {
  return `${n} ${n === 1 ? "slot" : "slots"}`;
}

/** Decode Base64-encoded userId for display */
export function decodeUserId(encoded) {
  try {
    return atob(encoded);
  } catch {
    return encoded;
  }
}

/** Truncate text with ellipsis */
export function truncate(str, maxLen = 40) {
  if (!str) return "";
  return str.length > maxLen ? str.slice(0, maxLen) + "…" : str;
}
