# Landing Screen Dynamic Migration

## 1. Identified Static Date Values
- **`selectedDate` State (`LandingScreen.jsx`)**: Currently initialized to `new Date()`. This forces the calendar and class list to default to the user's current local date.
- **Calendar Range (`WeekCalendar.jsx`)**: The calendar dates are generated dynamically starting from the current date (`new Date()`). 
*Note: If the API returns classes for dates that do not fall within the current week, they will not be visible unless the calendar allows navigation or is bound to the earliest class date provided by the API.*

## 2. Identified Static Class Schedule Arrays
- **`CLASS_AVAILABILITY` (`src/data/classAvailability.js`)**: A mock array of classes generated dynamically relative to the current week's Monday. Imported into `LandingScreen.jsx` and used as a fallback.

## 3. API Field Mapping (`getAllProClasses`)
Based on the existing implementation and `CLASS_SCHEDULE_SOURCE_OF_TRUTH.md`, the class schedule should map to the following API fields from `getAllProClasses()`:

| Component Field | API Response Field | Angular/Mock Source |
|---|---|---|
| Class ID | `classId` or `id` | `classId` |
| Title | `title` or `className` or `class_name` | `title` |
| Coach | `coachName` or `coach_name` | `coachName` |
| Date/Time | `dateTime` or `start_time` or `classDate` | `dateTime` |
| Duration | `duration` or `class_duration` | `duration` |
| Category | `type` or `category` | `type` |
| Image URL | `imageUrl` or `banner_image` | `imageUrl` (fallback to `IMAGE_MAP`) |
| Time Filter | Derived from `dateTime` | `timeOfDay` ("Morning" / "Evening") |

## 4. Preserving Fallback Behavior
The fallback behavior is correctly preserved behind the `REACT_APP_ENABLE_MOCK_FALLBACK` environment variable:
```javascript
getAllProClasses()
  .then((data) => {
    const list = data?.data || data?.classes || data || [];
    setClasses(Array.isArray(list) && list.length 
      ? list 
      : (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? CLASS_AVAILABILITY : []));
  })
```

## Confidence Assessment & Manual Review Required
**Confidence Level: 90%**

Before we implement further changes or finalize the migration, we need to verify:
1. **API Date Boundaries**: Does `getAllProClasses` return classes for the *current* week, or does it return explicit hardcoded dates (e.g., "17th Jun") that may fall outside the user's current `new Date()` calendar?
2. **Date Matching Logic**: The legacy Angular app might have initialized `selectedDate` to the date of the *first available class* rather than strictly `new Date()`. This would ensure the UI doesn't look empty if there are no classes today.

I am pausing implementation pending your review of the mapping and the date boundaries.
