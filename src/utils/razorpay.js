/**
 * src/utils/razorpay.js
 *
 * Razorpay checkout initializer.
 * Razorpay script loaded in public/index.html.
 * API key comes from fetch_checkout_payemnt_details response.
 */

import { IMAGE_MAP } from "./../data/imageMap";

/**
 * Open Razorpay checkout modal.
 * @param {object} checkoutData  - Response from fetch_checkout_payemnt_details
 * @param {object} callbacks     - { onSuccess, onFailure }
 */
export function openRazorpayCheckout(checkoutData, { onSuccess, onFailure } = {}) {
  if (!window.Razorpay) {
    console.error("[Razorpay] Script not loaded. Check public/index.html.");
    return;
  }

  const options = {
    key:         checkoutData.razorpayKey || checkoutData.key || "",
    amount:      checkoutData.amount,
    currency:    checkoutData.currency || "INR",
    name:        checkoutData.merchantName || "GOQii Pro",
    description: checkoutData.description || "GOQii Pro Subscription",
    order_id:    checkoutData.orderId || checkoutData.order_id || "",
    image:       IMAGE_MAP.PAYMENT.LOGO,
    prefill: {
      name:  checkoutData.userName  || "",
      email: checkoutData.userEmail || "",
      contact: checkoutData.userPhone || "",
    },
    theme: { color: "#00a860" },
    handler: function (response) {
      if (typeof onSuccess === "function") onSuccess(response);
    },
    modal: {
      ondismiss: function () {
        if (typeof onFailure === "function") onFailure({ reason: "dismissed" });
      },
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on("payment.failed", function (response) {
    if (typeof onFailure === "function") onFailure(response.error);
  });
  rzp.open();
}
