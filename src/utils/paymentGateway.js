/**
 * src/utils/paymentGateway.js
 * 
 * Unified wrapper for payment gateways (Razorpay and Paytm).
 */
import { openRazorpayCheckout } from "./razorpay";
import { openPaytmCheckout } from "./paytm";

/**
 * Route checkout request to the appropriate gateway wrapper.
 * @param {string} provider - 'razorpay' or 'paytm'
 * @param {object} checkoutData - Order details from fetch_checkout_payemnt_details
 * @param {object} callbacks - { onSuccess, onFailure }
 */
export function openExistingPaymentCheckout(provider, checkoutData, { onSuccess, onFailure } = {}) {
  const chosenProvider = provider || checkoutData?.paymentProvider || checkoutData?.provider || "razorpay";
  const providerLower = String(chosenProvider).toLowerCase();

  if (providerLower === "paytm") {
    try {
      openPaytmCheckout(checkoutData);
    } catch (err) {
      if (typeof onFailure === "function") {
        onFailure({ reason: err.message || "Paytm initiation failed" });
      }
    }
  } else {
    // Default to Razorpay
    openRazorpayCheckout(checkoutData, { onSuccess, onFailure });
  }
}
