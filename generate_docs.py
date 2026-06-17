import os

docs_dir = r"e:\Goqii app\goqii2\docs"
os.makedirs(docs_dir, exist_ok=True)

files = {
    "PROJECT_CONTEXT.md": """# Project Context

## Overview
This repository contains the GOQii Pro application, a web-based platform for booking fitness classes, yoga sessions, and strength training. It provides functionality for users to view weekly schedules, filter by class types, book classes using GOQii Cash or subscription passes, and view payment/checkout flows.

## Business Purpose
To provide GOQii users with a seamless, responsive interface to purchase Pro Class Passes and schedule coach-led interactive sessions.

## Target Audience
GOQii health and fitness application users.
""",

    "TECH_STACK.md": """# Tech Stack

## Frontend Frameworks & Libraries
- **React (v18.3.1)**: Core UI library.
- **react-scripts (v5.0.1)**: Build tool (Create React App).
- **react-router-dom (v7.0.2)**: Client-side routing.
- **Zustand (v4.5.2)**: Global state management.

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework (configured in `tailwind.config.js`).
- **Material-UI (@mui/material v6.0.0, @mui/icons-material)**: UI components and icons.
- **Line Awesome**: Additional icon set.
- **Swiper**: Touch slider for carousels.

## Networking
- **Axios (v1.6.0)**: HTTP client for API requests.

## Testing & Quality
- **ESLint**: Configured via `react-app` standard preset.

*(Note: There is no backend Express, Prisma, or Vite setup within this repository.)*
""",

    "ARCHITECTURE.md": """# Architecture

## Client-Side Architecture
The project is a Single Page Application (SPA) structured using standard React patterns. It uses Create React App (`react-scripts`) without custom Webpack/Vite config.

### Core Structure
- **`/src/navigation`**: Contains React Router configurations mapping URLs to specific screen components.
- **`/src/screens`**: Feature-based directory organization (e.g., `landing`, `classDetails`, `classHistory`, `payment`). Each folder encapsulates its own UI components, CSS, and layout logic.
- **`/src/netwrokmanager`**: Handles all API interaction logic (`classService`, `planService`) using Axios and interceptors.
- **`/src/data` & `/src/dummyData`**: Fallback mock datasets matching real API responses to allow offline/local development without backend connectivity.

## Backend Architecture
- **Backend**: None in this repository. All data is fetched from external GOQii API endpoints.
- **Database**: No ORM (Prisma) or local database is configured.
""",

    "FEATURE_INVENTORY.md": """# Feature Inventory

Based on the repository discovery, the following core features are implemented:

1. **Landing Page (`LandingScreen`)**
   - Hero banner with user context.
   - Week Calendar for selecting upcoming dates.
   - Filterable class lists (Cardio, Strengthening, Yoga) by Morning/Evening.
   - Pro Class Pass horizontally scrolling carousel.

2. **Class Booking Flow**
   - Dynamic class availability fetching.
   - Class Booking Modal.
   - Prevention of duplicate bookings.
   - GOQii Cash application.

3. **Class Details (`ClassDetailsScreen`)**
   - Detailed view of a specific coach's class.
   - Dynamic fallback to `classAvailability` mock data.

4. **Class History (`ClassHistoryScreen`)**
   - Record of previously attended/booked classes.

5. **Payment & Checkout (`PaymentScreen` & `PaymentCheckout` Modal)**
   - Subscription checkout flows.
   - "Buy Now" processing (currently mocked for UI development).
""",

    "MIGRATION_STATUS.md": """# Angular to React Migration Status

## Current Progress
This repository (`goqii2`) represents the modernized React frontend of what was previously an Angular application.

- **Completed**: The routing, core screens (Landing, History, Details, Payment), and API services have been fully ported to React. Global objects from the legacy system (e.g., `wzrkt` CleverTap tracking) have been properly defensively wrapped.
- **Legacy Files**: There are **no remaining `.component.ts` Angular files** inside the `src/` directory. 
- **Dependencies**: There are no remaining Angular dependencies (`@angular/core`, etc.) inside `package.json`.

**Estimated Progress**: 100% complete for the frontend architecture switch. The codebase is purely React 18.
""",

    "DEPENDENCY_AUDIT.md": """# Dependency Audit

Based on `package.json`:

## Core Dependencies
- `@emotion/react` & `@emotion/styled`: ^11.11.0
- `@mui/icons-material` & `@mui/material`: ^6.0.0
- `axios`: ^1.6.0
- `line-awesome`: ^1.3.0
- `react` & `react-dom`: ^18.3.1
- `react-router-dom`: ^7.0.2
- `react-scripts`: 5.0.1
- `react-toastify`: ^10.0.5
- `swiper`: ^11.1.0
- `zustand`: ^4.5.2

## Dev Dependencies
- `ajv` & `ajv-keywords`

## Notes & Observations
- The project relies heavily on `react-scripts`. A future migration to `vite` is recommended for build performance, though no Vite configuration currently exists.
- The repository does not use `shadcn/ui` components directly; it relies on MUI and Tailwind CSS.
""",

    "ROUTING_MAP.md": """# Routing Map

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
""",

    "API_INVENTORY.md": """# API Inventory

External API endpoints invoked by `axios` inside `src/netwrokmanager/`:

### Plan Services (`planService.js`)
- **Get Pro Plans**: Fetch available subscription tiers (Single, Bronze, Silver, Gold).
- **Get My Plan**: Retrieve the current user's active plan and expiration status.
- **Get Slot Details**: Retrieve the remaining booking slots for the user's plan.

### Class Services (`classService.js`)
- **Get All Pro Classes**: Retrieve the master schedule of classes across all dates.
- *(Note: During development, these heavily fallback to `DUMMY_PLANS` and `CLASS_AVAILABILITY` mock arrays if the real APIs fail or encounter CORS errors.)*

*(Needs Verification: Exact fully-qualified domains for production backend are inferred via the network manager config, but no Express server exists in this repo).*
""",

    "SECURITY_NOTES.md": """# Security Notes

## Authentication State
- **User Identification**: The application extracts `userId` from the URL parameters (`/:userId`) and stores it globally in `sessionStorage("goqiiUserId")`.
- **API Interceptors**: Axiom interceptors likely attach this ID or a derived token to outgoing requests.

## Environment Variables
- `REACT_APP_CLEVERTAP_ACCOUNT_ID`: Used for conditionally initializing third-party analytics (CleverTap).

## Missing/Needs Verification
- **CI/CD Pipelines**: No `.github/workflows` or other CI/CD files were detected, leaving the deployment security posture unknown.
- **Containerization**: No `Dockerfile` exists for frontend isolated deployments.
- **Token Handling**: Standard JWT/Cookie handling implementation details were not found in the root structure, relying purely on URL parameter bridging.
""",

    "QUESTIONS_FOR_OWNER.md": """# Open Questions & Needs Verification

1. **Backend Infrastructure**: Where do the backend APIs (`Express` routes, `Prisma` schemas) reside? This repository only contains the React frontend.
2. **CI/CD & Deployment**: Are deployments handled via Vercel, Netlify, or another platform? There are no `Dockerfile` or `.github` workflow files present.
3. **Tailwind & MUI Overlap**: Both Tailwind CSS and MUI are installed. Is there a strategic plan to migrate entirely to one or the other?
4. **Vite Migration**: Is there a timeline to migrate from `react-scripts` (CRA) to Vite, given CRA's deprecation?
5. **Shadcn UI**: The discovery scan was asked to look for `shadcn` configuration, but none was found. Is `shadcn` planned for future implementation?
"""
}

for filename, content in files.items():
    path = os.path.join(docs_dir, filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

print(f"Created {len(files)} documentation files in {docs_dir}")
