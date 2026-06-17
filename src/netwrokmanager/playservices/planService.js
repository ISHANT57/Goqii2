/**
 * src/netwrokmanager/playservices/planService.js
 *
 * Business-layer service for plan/subscription API calls.
 */
import {
  fetchMyPlan,
  fetchMySlotDetails,
  fetchProPlansWeb,
} from "../apiservers/goqiiProServer";

/** Returns current user plan object */
export const getMyPlan = async () => {
  const res = await fetchMyPlan();
  return res.data;
};

/** Returns user's booked slot details */
export const getMySlotDetails = async () => {
  const res = await fetchMySlotDetails();
  return res.data;
};

/** Returns all available subscription plans for web purchase */
export const getProPlansWeb = async () => {
  const res = await fetchProPlansWeb();
  return res.data;
};
