/**
 * src/dummyData/myPlan.js
 *
 * MOCK DATA — matches shape of fetch_my_plan response.
 * Values from bundles.json console log:
 *   planId=3, planName="GOQii Pro - Single", isExpired="Y"
 */

// [MOCK] Current user plan — expired state from bundles.json
export const DUMMY_MY_PLAN = {
  planId: 3,
  planName: "GOQii Pro - Single",
  planSlots: 1,
  validDays: 10,
  validityStill: "18th Mar 2025",
  slots: 280,
  availableSlots: 307,
  isExpired: "Y",         // "Y" = expired, "N" = active
};

// [MOCK] Slot details from fetch_my_slot_details
export const DUMMY_SLOT_DETAILS = {
  totalSlots: 1,
  usedSlots: 1,
  remainingSlots: 0,
  expiryDate: "18th Mar 2025",
  isExpired: true,
};

export default DUMMY_MY_PLAN;
