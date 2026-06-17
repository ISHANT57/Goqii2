/**
 * src/screens/payment/PaymentScreen.jsx
 *
 * Route: /payment/:userId/:planId
 * Confirmed from goqii-network.har lines 567/575/576/577:
 *   GET https://goqiipro.goqii.com/payment/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09/3
 *   GET https://goqiipro.goqii.com/payment/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09/8
 *   GET https://goqiipro.goqii.com/payment/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09/2
 *   GET https://goqiipro.goqii.com/payment/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09/4
 *   → API: fetch_checkout_payemnt_details?planId={planId}  [typo preserved]
 *
 * Layout:
 *   1. Fixed header with back button
 *   2. Plan summary card (name, slots, validity, price)
 *   3. GOQii Cash reward callout
 *   4. Plan benefits list
 *   5. Sticky "Pay Now" button → opens Razorpay
 */
import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCheckoutPaymentDetails } from "../../netwrokmanager/playservices/paymentService";
import { openRazorpayCheckout } from "../../utils/razorpay";
import { ctEvent, CT_EVENTS } from "../../utils/clevertap";
import { formatINR } from "../../utils/formatters";
import { getProPlansWeb } from "../../netwrokmanager/playservices/planService";
import { toast } from "react-toastify";
import DUMMY_PLANS from "../../dummyData/plans";
import "./payment.css";

// Plan benefits confirmed from screenshot pass cards
const PLAN_BENEFITS = [
  "Live interactive sessions with Master Trainers",
  "Personalised form & posture correction",
  "Morning & Evening session slots",
  "Earn GOQii Cash on class completion",
  "Access to Yoga, Cardio & Strengthening classes",
];

export default function PaymentScreen() {
  const { userId, planId } = useParams();
  const navigate = useNavigate();

  const [checkoutData, setCheckoutData] = useState(null);
  const [plan, setPlan]                 = useState(null);
  const [loading, setLoading]           = useState(true);
  const [paying, setPaying]             = useState(false);
  const [error, setError]               = useState(null);

  useEffect(() => {
    if (userId) sessionStorage.setItem("goqiiUserId", userId);
    ctEvent(CT_EVENTS.PAYMENT_VIEW, { planId, userId });

    getProPlansWeb().then((res) => {
      const allPlans = res?.data || res?.plans || res || [];
      const matchedPlan = allPlans.find((p) => String(p.planId) === String(planId));
      if (matchedPlan) {
        setPlan(matchedPlan);
      } else if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
        const fallbackPlan = DUMMY_PLANS.find((p) => String(p.planId) === String(planId));
        setPlan(fallbackPlan || DUMMY_PLANS[0]);
      }
    }).catch((err) => {
      console.error("Failed to load plans from API", err);
      if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
        console.warn("Using fallback data for DUMMY_PLANS");
        toast.warning("Using fallback data. Live API unavailable.");
        const fallbackPlan = DUMMY_PLANS.find((p) => String(p.planId) === String(planId));
        setPlan(fallbackPlan || DUMMY_PLANS[0]);
      } else {
        toast.error("Failed to load plan details");
      }
    });

    // Fetch Razorpay checkout order details
    setLoading(true);
    setError(null);
    getCheckoutPaymentDetails(planId)
      .then((data) => {
        setCheckoutData(data?.data || data?.checkoutDetails || data || null);
      })
      .catch(() => {
        setError("Could not load payment details. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [userId, planId]);

  const handlePay = useCallback(() => {
    if (!checkoutData && !plan) return;
    setPaying(true);
    setError(null);

    try {
      ctEvent(CT_EVENTS.BUY_NOW_CLICK, { planId, planName: plan?.planName });

      openRazorpayCheckout(checkoutData || { amount: (plan?.price || 0) * 100 }, {
        onSuccess: (response) => {
          ctEvent(CT_EVENTS.PAYMENT_SUCCESS, { planId, ...response });
          setPaying(false);
          // Navigate back to landing with success param
          navigate(`/landing/${userId}?payment=success`);
        },
        onFailure: (err) => {
          ctEvent(CT_EVENTS.PAYMENT_FAILURE, { planId, reason: err?.reason });
          setPaying(false);
          setError("Payment failed. Please try again.");
        },
      });
    } catch (e) {
      setPaying(false);
      setError("Failed to launch payment. Please try again.");
    }
  }, [checkoutData, plan, planId, userId, navigate]);

  // ── Derive plan display values ────────────────────────────────────────────
  const displayPlan = plan || {};
  const planName = displayPlan.planName || displayPlan.name || "GOQii Pro";
  const planSlots = displayPlan.planSlots || displayPlan.totalSlots || displayPlan.slots || 1;
  const validDays = displayPlan.validDays || displayPlan.validity || 30;
  const price = displayPlan.price || displayPlan.discountedPrice || 0;
  const strikePrice = displayPlan.strikePrice || displayPlan.mrp || displayPlan.originalPrice || null;
  const cashReward = displayPlan.cashReward || displayPlan.cashback || 0;
  const theme = displayPlan.theme || "grey";

  const themeGradients = {
    brown:  "linear-gradient(135deg, #974109, #c46b2a)",
    grey:   "linear-gradient(135deg, #4f5a6a, #6b7a8d)",
    yellow: "linear-gradient(135deg, #d98f04, #f0b429)",
    green:  "linear-gradient(135deg, #00a860, #34a853)",
  };
  const gradient = themeGradients[theme] || themeGradients.grey;

  return (
    <div className="pay-wrapper">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="pay-header">
        <button className="pay-back-btn" onClick={() => navigate(-1)}>
          ‹ Back
        </button>
        <span className="pay-header-title">Checkout</span>
        <div style={{ width: 60 }} />
      </div>

      <div className="pay-content">
        {/* ── Plan summary card ────────────────────────────────────────── */}
        <div className="pay-plan-card" style={{ background: gradient }}>
          <div className="pay-plan-name">{planName}</div>
          <div className="pay-plan-slots">
            {planSlots} PRO {planSlots === 1 ? "CLASS" : "CLASSES"}
          </div>
          <div className="pay-plan-validity">{validDays} days validity</div>

          {/* Price row */}
          <div className="pay-price-row">
            <span className="pay-price">{formatINR(price)}</span>
            {strikePrice && (
              <span className="pay-strike">{formatINR(strikePrice)}</span>
            )}
          </div>
        </div>

        {/* ── GOQii Cash reward ────────────────────────────────────────── */}
        {cashReward > 0 && (
          <div className="pay-cash-card">
            <span style={{ fontSize: 24 }}>⊙</span>
            <div>
              <div className="pay-cash-title">Earn {cashReward} GOQii Cash</div>
              <div className="pay-cash-subtitle">
                Credited after plan purchase. Use on future bookings.
              </div>
            </div>
          </div>
        )}

        {/* ── What's included ──────────────────────────────────────────── */}
        <div className="pay-benefits-card">
          <div className="pay-benefits-title">What's included</div>
          {PLAN_BENEFITS.map((benefit, i) => (
            <div key={i} className="pay-benefit-item">
              <span className="pay-benefit-tick">✓</span>
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* ── Error message ────────────────────────────────────────────── */}
        {error && (
          <div className="pay-error">{error}</div>
        )}

        {/* ── Loading note ─────────────────────────────────────────────── */}
        {loading && (
          <div className="pay-loading-note">
            Preparing secure payment…
          </div>
        )}

        {/* Spacer for sticky bar */}
        <div style={{ height: 90 }} />
      </div>

      {/* ── Sticky Pay Now bar ───────────────────────────────────────────── */}
      <div className="pay-sticky-bar">
        <div className="pay-sticky-amount">
          <div className="pay-sticky-label">Total</div>
          <div className="pay-sticky-price">{formatINR(price)}</div>
        </div>
        <button
          className="pay-now-btn"
          onClick={handlePay}
          disabled={loading || paying}
          style={{ opacity: loading || paying ? 0.7 : 1 }}
        >
          {paying ? "Processing…" : loading ? "Loading…" : "Pay Now"}
        </button>
      </div>
    </div>
  );
}
