# Open Questions & Needs Verification

1. **Backend Infrastructure**: Where do the backend APIs (`Express` routes, `Prisma` schemas) reside? This repository only contains the React frontend.
2. **CI/CD & Deployment**: Are deployments handled via Vercel, Netlify, or another platform? There are no `Dockerfile` or `.github` workflow files present.
3. **Tailwind & MUI Overlap**: Both Tailwind CSS and MUI are installed. Is there a strategic plan to migrate entirely to one or the other?
4. **Vite Migration**: Is there a timeline to migrate from `react-scripts` (CRA) to Vite, given CRA's deprecation?
5. **Shadcn UI**: The discovery scan was asked to look for `shadcn` configuration, but none was found. Is `shadcn` planned for future implementation?
