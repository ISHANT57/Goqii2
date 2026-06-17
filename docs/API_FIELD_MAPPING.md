# API Field Mapping

This document maps the UI fields to their corresponding dynamic API response fields based on the HAR analysis and legacy Angular codebase behavior.

| UI Field | API Endpoint | Response Field | Angular Reference | Fallback |
|---|---|---|---|---|
| **Class Types Tab** | `fetch_all_pro_types` | `data[].type` (or similar) | `classService.getProTypes()` | `constants.js` `CLASS_TYPES` |
| **Hero Banner Images** | `fetch_top_pro_classes` | `data[].imageUrl` or `data[].bannerImage` | `classService.getTopProClasses()` | `bannerImages.js` |
| **Class Schedule List** | `fetch_all_pro_classes` | `data[]` | `classService.getAllProClasses()` | `CLASS_AVAILABILITY` |
| Class ID | `fetch_all_pro_classes` | `classId` | `cls.classId` | `cls.classId` |
| Class Title | `fetch_all_pro_classes` | `className` or `title` | `cls.className` | `cls.className` |
| Class Date/Time | `fetch_all_pro_classes` | `dateTime`, `start_time`, `classDate` | Date filter logic | `cls.dateTime` |
| Class Duration | `fetch_all_pro_classes` | `duration` | `cls.duration` | `cls.duration` |
| Coach Name | `fetch_all_pro_classes` | `coachName` | `cls.coachName` | `cls.coachName` |
| Category/Type | `fetch_all_pro_classes` | `type` or `category` | `cls.type` | `cls.type` |
| Booking Status | `fetch_all_pro_classes` | `isBooked`, `userStatus` | `isClassBooked()` | LocalStorage / `false` |
| **User Plan Status** | `fetch_my_plan` | `data` | `planService.getMyPlan()` | `DUMMY_MY_PLAN` |
| Active Plan Name | `fetch_my_plan` | `planName` | `plan.planName` | `plan.planName` |
| Expiration Status | `fetch_my_plan` | `isExpired` | `plan.isExpired` | `plan.isExpired` |
| Expiry Date | `fetch_my_plan` | `validityStill` | `plan.validityStill` | `plan.validityStill` |
| **Available Slots** | `fetch_my_slot_details` | `data` | `planService.getMySlotDetails()`| `DUMMY_SLOT_DETAILS` |
| Remaining Slots | `fetch_my_slot_details` | `remainingSlots` | `slot.remainingSlots` | `slot.remainingSlots` |
| **Subscription Plans** | `fetch_pro_plans_web` | `data[]` | `goqiiProServer.fetchProPlansWeb()` | `DUMMY_PLANS` |
| Plan ID | `fetch_pro_plans_web` | `planId` | `plan.planId` | `plan.planId` |
| Plan Name | `fetch_pro_plans_web` | `name` or `planName` | `plan.name` | `plan.name` |
| Price Original | `fetch_pro_plans_web` | `mrp` or `originalPrice` | `plan.mrp` | `plan.mrp` |
| Price Discounted | `fetch_pro_plans_web` | `price` | `plan.price` | `plan.price` |
| Total Classes/Slots | `fetch_pro_plans_web` | `totalSlots` | `plan.totalSlots` | `plan.totalSlots` |
| Validity Days | `fetch_pro_plans_web` | `validDays` | `plan.validDays` | `plan.validDays` |

## Mapping Uncertainties
- **Image URLs**: It is currently unclear if `fetch_all_pro_classes` returns the full CDN URL, a partial URL, or just an image ID that requires `IMAGE_MAP`.
- **Date/Time Fields**: Legacy APIs frequently use inconsistent field names (e.g., `dateTime` vs `start_time`). The mapping logic in `dateHelpers.js` attempts to handle this, but needs testing against real data.
- **Pass Themes**: Colors (`brown`, `grey`, `yellow`) are likely UI-inferred from `planId` rather than provided by the API.
