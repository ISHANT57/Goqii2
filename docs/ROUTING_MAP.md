# Routing Map

Client-side routes defined in `src/navigation/AppRouter.jsx`:

| Path | Component | Description |
| :--- | :--- | :--- |
| `/landing/:userId` | `LandingScreen` | Main application entry point with class calendar and pass options. |
| `/classDetails/:userId/:classId` | `ClassDetailsScreen` | Deep link into specific class details. |
| `/classHistory/:userId` | `ClassHistoryScreen` | User's past and upcoming booked classes. |
| `/payment/:userId` | `PaymentScreen` | Standalone payment/checkout route. |
| `/` (Root) | `Navigate` | Redirects to a demo user ID landing page. |
| `*` (Catch-all) | `Navigate` | Redirects to root. |

*Note: All routes are wrapped in a `UserIdBridge` middleware that extracts `:userId` and sets it in `sessionStorage` for interceptors.*
