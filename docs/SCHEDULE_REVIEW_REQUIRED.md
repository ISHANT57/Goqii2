# Schedule Mapping Review Required

The following mapping assumptions require manual review due to a confidence level below 95%.

## Mappings Requiring Review

1. **Relative Dates Logic (`Today`, `Tomorrow`, `17th Jun`, `18th Jun`)**
   - *Reason for Low Confidence:* The relative dates were transcribed from a static snapshot in time (`src/dummyData/classes.js`). It is unclear if the legacy Angular app calculated "Today" and "Tomorrow" strictly at midnight local time or if the API passes these labels statically. If the API returns a raw UTC timestamp, the timezone conversion and label logic must be standardized in the UI.

2. **Category Inference**
   - *Reason for Low Confidence:* The legacy Angular app may have utilized an explicit `category_id` mapping. The current dummy data infers categories based on keywords ("Flow" = Yoga, "Shred" = Strengthening). We need to verify if the live API `fetch_all_pro_classes` response contains an explicit `category` field that matches the `CLASS_TYPES` enum perfectly, or if a lookup map is required.

3. **Time of Day Inference (Morning vs. Evening)**
   - *Reason for Low Confidence:* The current dummy data maps 07:30 AM strictly to "Morning" and 07:00 PM strictly to "Evening". If a class falls in the afternoon (e.g., 1:00 PM), it is unclear if the legacy app mapped it to "Evening", created an "Afternoon" category, or excluded it. The boundary hours for these filters (e.g., when does Morning end and Evening begin) need to be confirmed against the legacy business rules.
