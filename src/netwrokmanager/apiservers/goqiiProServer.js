/**
 * src/netwrokmanager/apiservers/goqiiProServer.js
 *
 * Low-level API call wrappers.
 * All calls go through axiosClient — never raw axios.
 */
import axiosClient from "../axiosClient";
import ENDPOINTS from "../endpoints";

/** Fetch available class type categories (All, Yoga, Cardio…) */
export const fetchAllProTypes = () =>
  axiosClient.get(ENDPOINTS.FETCH_ALL_PRO_TYPES);

/** Fetch top/featured classes shown in banner area */
export const fetchTopProClasses = () =>
  axiosClient.get(ENDPOINTS.FETCH_TOP_PRO_CLASSES);

/** Fetch complete class list */
export const fetchAllProClasses = () =>
  axiosClient.get(ENDPOINTS.FETCH_ALL_PRO_CLASSES);

/** Fetch individual class details by classId */
export const fetchProClassDetails = (classId) =>
  axiosClient.get(ENDPOINTS.FETCH_PRO_CLASS_DETAILS, {
    params: { classId },
  });

/** Fetch user's current subscription plan */
export const fetchMyPlan = () =>
  axiosClient.get(ENDPOINTS.FETCH_MY_PLAN);

/** Fetch user's booked slot details */
export const fetchMySlotDetails = () =>
  axiosClient.get(ENDPOINTS.FETCH_MY_SLOT_DETAILS);

/** Fetch user's class join/attendance history */
export const fetchClassJoinHistory = () =>
  axiosClient.get(ENDPOINTS.FETCH_CLASS_JOIN_HISTORY);

/** Fetch all available subscription plans for web */
export const fetchProPlansWeb = () =>
  axiosClient.get(ENDPOINTS.FETCH_PRO_PLANS_WEB);

/**
 * Fetch Razorpay payment details for a specific plan.
 * NOTE: endpoint URL contains deliberate typo "payemnt" — do not fix.
 */
export const fetchCheckoutPaymentDetails = (planId) =>
  axiosClient.get(ENDPOINTS.FETCH_CHECKOUT_PAYMENT_DETAILS, {
    params: { planId },
  });

/** Book a class */
export const bookProClass = (classId) =>
  axiosClient.post(ENDPOINTS.BOOK_MY_PRO_CLASS, { classId });
