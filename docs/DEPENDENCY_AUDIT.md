# Dependency Audit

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
