# API Inventory

External API endpoints invoked by `axios` inside `src/netwrokmanager/`:

### Plan Services (`planService.js`)
- **Get Pro Plans**: Fetch available subscription tiers (Single, Bronze, Silver, Gold).
- **Get My Plan**: Retrieve the current user's active plan and expiration status.
- **Get Slot Details**: Retrieve the remaining booking slots for the user's plan.

### Class Services (`classService.js`)
- **Get All Pro Classes**: Retrieve the master schedule of classes across all dates.
- *(Note: During development, these heavily fallback to `DUMMY_PLANS` and `CLASS_AVAILABILITY` mock arrays if the real APIs fail or encounter CORS errors.)*

*(Needs Verification: Exact fully-qualified domains for production backend are inferred via the network manager config, but no Express server exists in this repo).*
