# Dynamic Data Audit

This document identifies all hardcoded and static values currently present in the Goqii Pro React application that must be migrated to dynamic API-driven data.

| File | Static Field | Current Value | Expected API Source | Priority |
|---|---|---|---|---|
| `src/utils/constants.js` | `CLASS_TYPES` | `All`, `Strengthening`, `Cardio`, `Yoga` | `fetch_all_pro_types` | High |
| `src/utils/constants.js` | `TIME_FILTERS` | `Morning`, `Evening` | Derived from `fetch_all_pro_classes` or UI Static | Medium |
| `src/utils/constants.js` | `PASS_THEME` | `brown`, `grey`, `yellow`, `green`, `red` | UI mapping based on Plan Name / ID | Low |
| `src/data/bannerImages.js` | `bannerImages` | Array of hardcoded local image URLs | `fetch_top_pro_classes` | High |
| `src/data/classAvailability.js` | `CLASS_AVAILABILITY` | Hardcoded array of 7 days of classes | `fetch_all_pro_classes` | High |
| `src/dummyData/plans.js` | `DUMMY_PLANS` | Hardcoded array of subscription plans | `fetch_pro_plans_web` | High |
| `src/dummyData/myPlan.js` | `DUMMY_MY_PLAN` | Hardcoded user plan object | `fetch_my_plan` | High |
| `src/dummyData/myPlan.js` | `DUMMY_SLOT_DETAILS` | Hardcoded available slot object | `fetch_my_slot_details` | High |
| `src/dummyData/classes.js` | `DUMMY_CLASSES` | Hardcoded class history array | `fetch_class_join_history` | High |
| `src/data/imageMap.js` | `IMAGE_MAP.CLASS_IMAGES` | Hardcoded class ID to Image URL map | `fetch_all_pro_classes` / `fetch_pro_classes_details` | High |
| `src/data/imageMap.js` | `IMAGE_MAP.COACH_IMAGES` | Hardcoded coach ID to Image URL map | `fetch_all_pro_classes` | High |

## Findings & Risks
- **Dates and Times**: Dates are currently dynamically generated off `Date.now()` within the mock files (e.g., `classAvailability.js` assigning specific days). These must be replaced with the exact `dateTime`, `start_time`, or `classDate` from the `fetch_all_pro_classes` API.
- **Images**: The `IMAGE_MAP` acts as a static bridge for URLs. We need to verify if the real API payloads include the image paths directly, or if the Angular legacy app required a mapping file.
- **Plans**: Plan prices, discounts, and slots are hardcoded in `DUMMY_PLANS`. These must map to `fetch_pro_plans_web` precisely.
