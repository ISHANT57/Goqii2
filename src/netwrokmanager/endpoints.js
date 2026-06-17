/**
 * src/netwrokmanager/endpoints.js
 *
 * All confirmed API endpoints extracted from fetch xhr.har.
 * Base URL: https://apiv4.goqii.com
 *
 * CRITICAL: fetch_checkout_payemnt_details contains a DELIBERATE TYPO
 * in the live API. Do NOT correct the spelling — it will break calls.
 */

const BASE = process.env.REACT_APP_API_BASE_URL || "https://apiv4.goqii.com";

const ENDPOINTS = {
  // ── Class discovery ─────────────────────────────────────────────────────────
  FETCH_ALL_PRO_TYPES:       `${BASE}/goqiipro/fetch_all_pro_types`,
  FETCH_TOP_PRO_CLASSES:     `${BASE}/goqiipro/fetch_top_pro_classes`,
  FETCH_ALL_PRO_CLASSES:     `${BASE}/goqiipro/fetch_all_pro_classes`,
  FETCH_PRO_CLASS_DETAILS:   `${BASE}/goqiipro/fetch_pro_classes_details`,

  // ── User plan / slots ────────────────────────────────────────────────────────
  FETCH_MY_PLAN:             `${BASE}/goqiipro/fetch_my_plan`,
  FETCH_MY_SLOT_DETAILS:     `${BASE}/goqiipro/fetch_my_slot_details`,
  FETCH_CLASS_JOIN_HISTORY:  `${BASE}/goqiipro/fetch_class_join_history`,

  // ── Plans & payment ──────────────────────────────────────────────────────────
  FETCH_PRO_PLANS_WEB:       `${BASE}/goqiipro/fetch_pro_plans_web`,
  // NOTE: intentional typo "payemnt" — matches live API exactly
  FETCH_CHECKOUT_PAYMENT_DETAILS: `${BASE}/goqiipro/fetch_checkout_payemnt_details`,
  BOOK_MY_PRO_CLASS:              `${BASE}/goqiipro/book_my_pro_class`,
};

export default ENDPOINTS;
