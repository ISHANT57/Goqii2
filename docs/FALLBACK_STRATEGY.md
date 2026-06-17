# API Fallback Strategy

This document outlines the fallback mechanisms utilized across the GOQii React SPA. Because live APIs may be inaccessible during local development (due to CORS or authentication restrictions), we implement a graceful degradation strategy utilizing explicitly provided `.har` artifact mock datasets.

## Environment Configuration
The fallback strategy is controlled via the `.env` flag:
```env
REACT_APP_ENABLE_MOCK_FALLBACK=true
```
- **If `true`**: The application attempts to fetch from the live API. Upon failure (Network Error, 403, 500), it logs the error, displays a non-blocking toast warning (`"Using fallback data. Live API unavailable."`), and falls back to rendering local mock data.
- **If `false`**: The application will *not* fall back. It will log the error, display an error toast, and render standard empty states (e.g., "No classes found").

## Fallback Map

| Screen / Component | Primary API | Fallback Data Source | Conditions for Fallback |
| --- | --- | --- | --- |
| `LandingScreen` | `getAllProClasses()` | `CLASS_AVAILABILITY` | Live API fails or returns empty array/null while flag is true. |
| `LandingScreen` | `getProPlansWeb()` | `DUMMY_PLANS` | Live API fails or returns empty array/null while flag is true. |
| `LandingScreen` | `getMyPlan()` | `DUMMY_MY_PLAN` | Live API fails while flag is true. |
| `ClassDetailsScreen`| `getProClassDetails()` | `CLASS_AVAILABILITY` | Live API fails or returns null while flag is true. |
| `ClassHistoryScreen`| `getClassJoinHistory()`| `DUMMY_HISTORY` | Live API fails or returns empty array/null while flag is true. |
| `PaymentScreen` | `getProPlansWeb()` | `DUMMY_PLANS` | Live API fails or returns empty array/null while flag is true. |

### Strict Guidelines Maintained
1. **Never suppress live errors**: Even when falling back, the underlying API failure is actively logged to the console using `console.error()`.
2. **Never invent APIs**: When actual POST endpoints (e.g., class booking) do not exist in the captured artifacts, the application alerts the user of the mocked status rather than pretending the network call occurred.
3. **Never fail silently**: The fallback must explicitly notify the user using `toast.warning()` to ensure developers do not confuse mock data with live production data.
