# Definitive Class Schedule Source of Truth

This document outlines the class schedule mapping extracted from the legacy application's migration state, API mocks, and screenshot evidence.

## Schedule Mapping

| Day | Time Slot | Category | Class Name | API Field | Screenshot Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Today | 07:00 PM (Evening) | Yoga | Anxiety Release Flow Find Your Calm | `classId: 6742` | `goqiipro.goqii.com_landing... (1).png` |
| Tomorrow | 07:30 AM (Morning) | Cardio | Sweat and Burn with High Energy Cardio Blast | `classId: 6743` | `goqiipro.goqii.com_landing... (1).png` |
| Tomorrow | 07:00 PM (Evening) | Yoga | Belly Fat Burner Yoga Core Flow | `classId: 6744` | `goqiipro.goqii.com_landing... (1).png` |
| 17th Jun | 07:30 AM (Morning) | Strengthening | Flat Abs Formula with Core Shred Workout | `classId: 6745` | `goqiipro.goqii.com_landing... (1).png` |
| 17th Jun | 07:00 PM (Evening) | Yoga | Immunity Boost Yoga | `classId: 6746` | `goqiipro.goqii.com_landing... (1).png` |
| 18th Jun | 07:30 AM (Morning) | Strengthening | Legs and Hips Burn with Shape and Tone Workout | `classId: 6747` | `goqiipro.goqii.com_landing... (1).png` |

## Business Rules & Sorting Order

1. **Sorting Order:** Classes are ordered chronologically by `dateTime`.
2. **Category Mappings:**
   - Classes focusing on "Flow" and "Calm" are mapped to the **Yoga** category.
   - Classes emphasizing "Sweat", "Burn", and "Blast" are mapped to the **Cardio** category.
   - Classes focusing on "Abs", "Shred", "Tone", and "Hips" are mapped to the **Strengthening** category.
3. **Morning vs Evening:**
   - AM slots (e.g., 07:30 AM) strictly fall into the **Morning** filter.
   - PM slots (e.g., 07:00 PM) strictly fall into the **Evening** filter.
4. **Day Labels:**
   - Day 1 is labeled "Today".
   - Day 2 is labeled "Tomorrow".
   - Day 3+ uses explicit dates like "17th Jun", "18th Jun".

## Source of Truth Hierarchy
1. **Legacy Angular Code:** No `.component.ts` files remain in the `src/` directory. The legacy app has been fully migrated to React.
2. **Uploaded Screenshots:** Evaluated via OCR and dummy data transcription (`src/dummyData/classes.js`) capturing the live states visible in `ss/goqiipro.goqii.com_landing_OVdxMzBGMjZnWWpqWU1URmVOazZKUT09 (1).png`.
3. **API Responses:** Captured in local HAR files and reconstructed through the dummy data service.
