/**
 * src/netwrokmanager/playservices/paymentService.js
 *
 * Business-layer service for payment/checkout API calls.
 * Initializes Razorpay checkout using details from API.
 */
import { fetchCheckoutPaymentDetails } from "../apiservers/goqiiProServer";
import { openRazorpayCheckout } from "../../utils/razorpay";

/**
 * Fetch Razorpay payment details for a plan and open checkout modal.
 * @param {number|string} planId
 * @param {{ onSuccess, onFailure }} callbacks
 */
export const initiatePayment = async (planId, { onSuccess, onFailure } = {}) => {
  const res = await fetchCheckoutPaymentDetails(planId);
  const data = res.data;
  // data is expected to contain Razorpay order details
  openRazorpayCheckout(data, { onSuccess, onFailure });
  return data;
};

/** Fetch only the checkout payment details without opening Razorpay */
export const getCheckoutPaymentDetails = async (planId) => {
  const res = await fetchCheckoutPaymentDetails(planId);
  return res.data;
};
