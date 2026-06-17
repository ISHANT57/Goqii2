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

  // Support both flat format and nested "razorpay" object from the actual API payload
  const rzpData = checkoutData?.razorpay || {};
  
  const key         = rzpData.data_key         || checkoutData.razorpayKey    || checkoutData.key || "";
  const amount      = rzpData.data_amount      || checkoutData.amount         || 0;
  const currency    = rzpData.data_currency    || checkoutData.currency       || "INR";
  const name        = rzpData.data_name        || checkoutData.merchantName   || checkoutData.name || "GOQii Pro";
  const description = rzpData.data_description || checkoutData.description    || "GOQii Pro Subscription";
  const orderId     = rzpData.data_order_id    || rzpData.razorpayOrderId     || checkoutData.orderId || checkoutData.order_id || "";
  const image       = rzpData.data_image       || checkoutData.image          || IMAGE_MAP.PAYMENT.LOGO;
  
  const prefillName    = rzpData.data_username    || checkoutData.userName    || "";
  const prefillEmail   = rzpData.data_useremail   || checkoutData.userEmail   || "";
  const prefillContact = rzpData.data_usercontact || checkoutData.userPhone   || "";
  const themeColor     = rzpData.data_color       || checkoutData.color       || "#00a860";

  const options = {
    key:         key,
    amount:      amount,
    currency:    currency,
    name:        name,
    description: description,
    order_id:    orderId,
    image:       image,
    prefill: {
      name:    prefillName,
      email:   prefillEmail,
      contact: prefillContact,
    },
    theme: { color: themeColor },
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
