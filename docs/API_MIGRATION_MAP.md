# API Migration Map

| React Screen | Current Data Source | Angular Service | API Endpoint | Migration Status |
| :--- | :--- | :--- | :--- | :--- |
| `LandingScreen` | `CLASS_AVAILABILITY` fallback | `goqiiProServer` | `/goqiipro/fetch_all_pro_classes` | Partially Migrated (Mock Fallback Active) |
| `LandingScreen` | `DUMMY_PLANS` fallback | `goqiiProServer` | `/goqiipro/fetch_pro_plans_web` | Partially Migrated (Mock Fallback Active) |
| `LandingScreen` | `DUMMY_MY_PLAN` fallback | `goqiiProServer` | `/goqiipro/fetch_my_plan` | Partially Migrated (Mock Fallback Active) |
| `LandingScreen` | `null` fallback | `goqiiProServer` | `/goqiipro/fetch_my_slot_details` | Partially Migrated (Mock Fallback Active) |
| `ClassDetailsScreen` | `CLASS_AVAILABILITY` fallback | `goqiiProServer` | `/goqiipro/fetch_pro_classes_details` | Partially Migrated (Mock Fallback Active) |
| `ClassHistoryScreen` | `DUMMY_PLANS` (simulated history) | `goqiiProServer` | `/goqiipro/fetch_class_join_history` | Partially Migrated (Mock Fallback Active) |
| `PaymentScreen` | Mock Checkout (simulated success) | `goqiiProServer` | `/goqiipro/fetch_checkout_payemnt_details` | Partially Migrated (Mock Fallback Active) |
