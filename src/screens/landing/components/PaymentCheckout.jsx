/**
 * src/screens/landing/components/PaymentCheckout.jsx
 *
 * Payment checkout overlay.
 * Shown when user clicks "Buy Now" on a PassCard.
 * Fetches checkout details from API → opens Razorpay.
 * Shows loading state while fetching.
 */
import React, { useState, useCallback } from "react";
import { getCheckoutPaymentDetails } from "../../../netwrokmanager/playservices/paymentService";
import { openRazorpayCheckout } from "../../../utils/razorpay";
import { ctEvent, CT_EVENTS } from "../../../utils/clevertap";
import { formatINR } from "../../../utils/formatters";

export default function PaymentCheckout({ plan, open, onClose, onSuccess, onFailure }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePay = useCallback(async () => {
    if (!plan) return;
    setLoading(true);
    setError(null);

    try {
      // Fire CleverTap event
      ctEvent(CT_EVENTS.BUY_NOW_CLICK, { planId: plan.planId, planName: plan.planName });

      // Fetch Razorpay order from API
      const checkoutData = await getCheckoutPaymentDetails(plan.planId);

      // Open Razorpay modal
      openRazorpayCheckout(checkoutData, {
        onSuccess: (response) => {
          ctEvent(CT_EVENTS.PAYMENT_SUCCESS, { planId: plan.planId, ...response });
          onSuccess && onSuccess(response);
          onClose && onClose();
        },
        onFailure: (err) => {
          ctEvent(CT_EVENTS.PAYMENT_FAILURE, { planId: plan.planId, reason: err?.reason });
          onFailure && onFailure(err);
        },
      });
    } catch (err) {
      setError("Failed to load payment details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [plan, onSuccess, onFailure, onClose]);

  if (!open || !plan) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 100,
        }}
      />

      {/* Bottom sheet */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: "1440px",
          zIndex: 101,
          backgroundColor: "#fff",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          padding: "20px 16px 32px",
          fontFamily: '"Open Sans", sans-serif',
        }}
      >
        {/* Handle */}
        <div
          style={{
            width: 40, height: 4,
            backgroundColor: "#cfd8dc",
            borderRadius: 2,
            margin: "0 auto 16px",
          }}
        />

        <div
          style={{ fontWeight: 700, fontSize: 16, color: "#1f3351", marginBottom: 4 }}
        >
          {plan.planName}
        </div>

        <div style={{ fontSize: "clamp(12px, 3.4vw, 16px)", color: "#767676", marginBottom: 12 }}>
          {plan.planSlots} Classes • {plan.validDays} days validity
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 16,
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 20, color: "#333" }}>
            {formatINR(plan.price)}
          </span>
          {plan.strikePrice && (
            <span style={{ color: "#a6adb7", fontSize: 14, textDecoration: "line-through" }}>
              {formatINR(plan.strikePrice)}
            </span>
          )}
        </div>

        {error && (
          <div
            style={{
              backgroundColor: "#fdecea",
              borderRadius: 8,
              padding: "8px 12px",
              fontSize: "clamp(12px, 3vw, 14px)",
              color: "#c62828",
              marginBottom: 12,
            }}
          >
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              flex: 1, padding: "10px 0",
              border: "1px solid #cfd8dc", borderRadius: 20,
              background: "#fff", color: "#333",
              fontFamily: '"Open Sans", sans-serif', fontWeight: 600,
              fontSize: 14, cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handlePay}
            disabled={loading}
            style={{
              flex: 2, padding: "10px 0",
              border: "none", borderRadius: 20,
              background: loading ? "#a6adb7" : "#00a860",
              color: "#fff",
              fontFamily: '"Open Sans", sans-serif', fontWeight: 700,
              fontSize: 14, cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Loading…" : "Proceed to Pay"}
          </button>
        </div>
      </div>
    </>
  );
}
