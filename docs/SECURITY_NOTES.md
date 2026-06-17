# Security Notes

## Authentication State
- **User Identification**: The application extracts `userId` from the URL parameters (`/:userId`) and stores it globally in `sessionStorage("goqiiUserId")`.
- **API Interceptors**: Axios interceptors likely attach this ID or a derived token to outgoing requests.

## Environment Variables
- `REACT_APP_CLEVERTAP_ACCOUNT_ID`: Used for conditionally initializing third-party analytics (CleverTap).

## Missing/Needs Verification
- **CI/CD Pipelines**: No `.github/workflows` or other CI/CD files were detected, leaving the deployment security posture unknown.
- **Containerization**: No `Dockerfile` exists for frontend isolated deployments.
- **Token Handling**: Standard JWT/Cookie handling implementation details were not found in the root structure, relying purely on URL parameter bridging.
