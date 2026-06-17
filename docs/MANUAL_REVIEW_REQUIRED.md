# Manual Review Required

The following API mappings have a confidence level below 95% because the exact live JSON payloads could not be fully extracted from the provided HAR files during the audit phase. These must be manually reviewed or verified with live network testing before static values are removed.

## 1. Class Schedule Fields (`fetch_all_pro_classes`)
**Confidence: 80%**
- **Date fields**: Legacy API may return dates under `dateTime`, `start_time`, `date`, or `classDate`. The UI currently uses a fallback `getClassDate()` helper to check all of these, but this needs live verification to ensure no missing classes.
- **Image URLs**: It is unclear if the API returns full CDN URLs (e.g., `https://appcdn...`) or if it relies on the static `IMAGE_MAP.js` file to resolve image paths based on `classId`.
- **Status/Booking**: The field indicating if a class is already booked or full (e.g., `isBooked`, `userStatus`, `availableSlots`) needs exact field name verification.

## 2. Subscription Plans (`fetch_pro_plans_web`)
**Confidence: 85%**
- **Pricing Fields**: Need to verify if the API returns `mrp` and `price`, or `originalPrice` and `discountedPrice`.
- **Plan Types**: Verify if pass themes (Bronze, Silver, Gold) are provided directly in the API payload or if they must be inferred via static UI mapping based on `planId` (e.g., Plan ID 3 = Bronze).

## 3. Class Types (`fetch_all_pro_types`)
**Confidence: 80%**
- **Structure**: Verify if this endpoint returns an array of strings (e.g., `["Yoga", "Cardio"]`) or an array of objects (e.g., `[{ id: 1, type: "Yoga" }]`). Currently, the app expects raw strings or objects with a specific key.

## 4. Top Classes/Hero Banner (`fetch_top_pro_classes`)
**Confidence: 75%**
- **Structure**: Verify if this endpoint returns image URLs directly, or class IDs that need to be mapped to `bannerImages`.
