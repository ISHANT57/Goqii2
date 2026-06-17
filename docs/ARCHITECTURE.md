# Architecture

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
