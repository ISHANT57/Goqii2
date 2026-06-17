/**
 * src/utils/paytm.js
 * 
 * Paytm checkout initializer.
 * Handles redirect-based and form POST-based Paytm integration.
 */

export function openPaytmCheckout(checkoutData) {
  const paytmData = checkoutData?.paytm || {};
  const txnUrl = paytmData.PAYTM_TXN_URL;
  const checkSum = paytmData.checkSum;
  const paramList = paytmData.paramList || {};

  if (txnUrl) {
    const form = document.createElement("form");
    form.method = "POST";
    form.action = txnUrl;
    form.style.display = "none";

    // Add checkSum/CHECKSUMHASH input
    if (checkSum) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = "CHECKSUMHASH";
      input.value = checkSum;
      form.appendChild(input);
    }

    // Add paramList inputs
    Object.keys(paramList).forEach((key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = paramList[key];
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
    return;
  }

  // Fallback logic
  const paytmUrl = checkoutData?.paytmUrl || checkoutData?.paymentUrl || checkoutData?.url;
  
  if (paytmUrl) {
    window.location.href = paytmUrl;
  } else {
    // If it's a form HTML payload, inject and submit it
    const formHtml = checkoutData?.formHtml || checkoutData?.html;
    if (formHtml) {
      const div = document.createElement("div");
      div.innerHTML = formHtml;
      document.body.appendChild(div);
      const form = div.querySelector("form");
      if (form) {
        form.submit();
      } else {
        throw new Error("No form element found in HTML payload");
      }
    } else {
      throw new Error("No redirect URL or form HTML found in Paytm checkout data");
    }
  }
}
