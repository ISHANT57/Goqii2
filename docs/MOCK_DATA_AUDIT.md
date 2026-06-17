# Mock Data Dependency Audit

This document audits the GOQii repository for remaining mock data dependencies, hardcoded arrays, mock API responses, placeholder images, fake loading states, and silent fallbacks.

## Audit Matrix

| File | Mock Source | Purpose | Environment Controlled | Production Safe |
| :--- | :--- | :--- | :--- | :--- |
| `src/screens/landing/LandingScreen.jsx` | `CLASS_AVAILABILITY`<br>`DUMMY_PLANS`<br>`DUMMY_MY_PLAN` | Fallback data when API endpoints fail (classes, plans, myPlan). | Yes | Yes |
| `src/screens/classDetails/ClassDetailsScreen.jsx` | `CLASS_AVAILABILITY`<br>`DUMMY_MY_PLAN`<br>`DUMMY_PLANS` | Fallback data when API endpoints fail. `DUMMY_PLANS` used directly for Payment modal fallback. | **Partial** (`DUMMY_PLANS` fallback inside `handleConfirmBook` ignores env flag) | **No** |
| `src/screens/classHistory/ClassHistoryScreen.jsx` | `DUMMY_HISTORY` (Hardcoded array in file) | Fallback data for `fetch_class_join_history` API failure. | Yes | Yes |
| `src/screens/payment/PaymentScreen.jsx` | `DUMMY_PLANS` | Fallback data for `fetch_checkout_payment_details` / `fetch_pro_plans_web` failure. | Yes | Yes |
| `src/dummyData/plans.js` | Static Export | Fallback dataset representing `fetch_pro_plans_web`. | N/A (Data file) | Yes |
| `src/dummyData/myPlan.js` | Static Export | Fallback dataset representing `fetch_my_plan`. | N/A (Data file) | Yes |
| `src/data/classAvailability.js` | Static Export | Fallback dataset representing `fetch_all_pro_classes`. | N/A (Data file) | Yes |
| `src/dummyData/classes.js` | Static Export | Legacy mock data. | N/A (Data file) | Yes |

## Fake Loading States
- **`ClassDetailsScreen.jsx`**: Loading skeleton is triggered manually and correctly disabled in `.finally()`. Environment controlled safely.
- **`ClassHistoryScreen.jsx`**: Array mapping over `[1, 2, 3]` provides skeleton cards natively during `loading` state. Environment controlled safely.

## Mock API Responses
- **`ClassDetailsScreen.jsx` (`handleConfirmBook`)**: Contains an explicit `alert("[MOCK] Booking confirmed! Real POST endpoint not yet captured in HAR.")` which is **NOT** environment controlled. It triggers unconditionally when slots are available because the POST endpoint is missing from the HAR traces.

## Verification Checklist

- [x] **No screen crashes when APIs fail**: Verified. All screens correctly intercept `.catch()` rejections and handle null states.
- [x] **Every fallback event creates a console log and toast notification**: Verified. Components use `toast.warning` and `console.error/warn` appropriately.
- [ ] **All fallback logic respects REACT_APP_ENABLE_MOCK_FALLBACK**: **FAILED**. `ClassDetailsScreen.jsx` conditionally falls back to `DUMMY_PLANS[0]` in `handleConfirmBook` without checking the environment flag.
- [ ] **No mock data is rendered when the flag is false**: **FAILED**. Same as above, triggering a booking attempt with no slots remaining will force `DUMMY_PLANS[0]` into the `PaymentCheckout` modal unconditionally.

## Action Items
1. Refactor `handleConfirmBook` in `ClassDetailsScreen.jsx` to respect `process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true'` before setting `paymentPlan` to `DUMMY_PLANS[0]`. If false, trigger `toast.error("No plans available to purchase")`.
2. Wrap the `[MOCK] Booking confirmed` alert in an environment check, or replace it with a production-safe "Feature not available" toast when `REACT_APP_ENABLE_MOCK_FALLBACK` is false.
