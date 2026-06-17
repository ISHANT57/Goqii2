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
import { openExistingPaymentCheckout } from "../../utils/paymentGateway";
import { ctEvent, CT_EVENTS } from "../../utils/clevertap";
import { formatINR } from "../../utils/formatters";
import { getProPlansWeb } from "../../netwrokmanager/playservices/planService";
import { IMAGE_MAP } from "../../data/imageMap";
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

  const handlePay = useCallback((provider) => {
    if (!plan) return;
    setPaying(true);
    setError(null);

    try {
      ctEvent(CT_EVENTS.BUY_NOW_CLICK, { planId, planName: plan?.planName, paymentProvider: provider });

      openExistingPaymentCheckout(provider, checkoutData || { amount: (plan?.price || 0) * 100 }, {
        onSuccess: (response) => {
          ctEvent(CT_EVENTS.PAYMENT_SUCCESS, { planId, ...response, paymentProvider: provider });
          setPaying(false);
          toast.success("Payment successful!");
          navigate(`/landing/${userId}?payment=success&planId=${planId}`);
        },
        onFailure: (err) => {
          ctEvent(CT_EVENTS.PAYMENT_FAILURE, { planId, reason: err?.reason || "failed", paymentProvider: provider });
          setPaying(false);
          setError("Payment failed. Please try again.");
          toast.error("Payment failed. Please try another method.");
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

  const orderNumber = checkoutData?.orderId || checkoutData?.order_id || "3-2917615337";
  const currentDateStr = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const planIconUrl = plan ? `/images/${planName}.png` : IMAGE_MAP.PLAN_ICONS.GENERIC_STAR;

  return (
    <div className="pay-wrapper">
      <div className="pay-container">
        {/* Section 1: Pass Details */}
        <div className="pay-section">
          <div className="pay-section-title">Pro Class Pass Details</div>
          
          <div className="pay-pass-meta-row">
            <span className="pay-pass-meta-date">Date: {currentDateStr}</span>
            <span className="pay-pass-meta-order">Order#: {orderNumber}</span>
          </div>

          <div className="pay-pass-details-box">
            <div className="pay-pass-details-left">
              <div className="pay-pass-icon-container">
                <img
                  src={planIconUrl}
                  className="pay-pass-icon-img"
                  alt="Pro Pass Icon"
                  onError={(e) => {
                    e.target.src = IMAGE_MAP.PLAN_ICONS.GENERIC_STAR;
                  }}
                />
              </div>
              <div className="pay-pass-text-info">
                <div className="pay-pass-plan-name">{planName}</div>
                <div className="pay-pass-slots-text">
                  {planSlots} Pro Classes
                </div>
                <div className="pay-pass-price-text">₹{price}</div>
              </div>
            </div>
            <div className="pay-pass-validity-text">
              {validDays} days validity
            </div>
          </div>
        </div>

        <hr className="pay-divider" />

        {/* Section 2: Order Summary */}
        <div className="pay-section">
          <div className="pay-section-title">Order Summary</div>
          <div className="pay-summary-row">
            <span>Subtotal-1 Item:</span>
            <span>₹{Number(price).toFixed(2)}</span>
          </div>
          
          <hr className="pay-summary-divider" />
          
          <div className="pay-summary-total-row">
            <span>Grand Total:</span>
            <span>₹{Number(price).toFixed(2)}</span>
          </div>
        </div>

        <hr className="pay-divider" />

        {/* Section 3: Payment Buttons */}
        <div className="pay-section pay-buttons-section">
          <button
            className="pay-method-btn"
            onClick={() => handlePay("razorpay")}
            disabled={loading || paying}
          >
            <span className="pay-btn-label">Pay Using</span>
            <span className="pay-btn-brand-razorpay">
              <svg className="pay-razorpay-logo" viewBox="0 0 24 24" fill="#002f6c">
                <polygon points="0,24 12,0 24,0 12,24" />
              </svg>
              Razorpay
            </span>
          </button>

          <button
            className="pay-method-btn"
            onClick={() => handlePay("paytm")}
            disabled={loading || paying}
          >
            <span className="pay-btn-label">Pay Using</span>
            <span className="pay-btn-brand-paytm">
              <span className="paytm-pay">Pay</span>
              <span className="paytm-tm">tm</span>
            </span>
          </button>
        </div>

        <hr className="pay-divider" />

        {/* Section 4: How it Works */}
        <div className="pay-section">
          <div className="pay-section-title">How it Works:</div>
          <div className="pay-how-list">
            <div className="pay-how-item">
              <span className="pay-how-tick">✓</span>
              <span>Get your GOQiiPro Pass and book any class which you like.</span>
            </div>
            <div className="pay-how-item">
              <span className="pay-how-tick">✓</span>
              <span>Join Pro class from your laptop or GOQii App.</span>
            </div>
            <div className="pay-how-item">
              <span className="pay-how-tick">✓</span>
              <span>GOQii Coach will take your workout from video conferencing.</span>
            </div>
            <div className="pay-how-item">
              <span className="pay-how-tick">✓</span>
              <span>Studies have shown that there are better strength improvements with supervised training than without.</span>
            </div>
            <div className="pay-how-item">
              <span className="pay-how-tick">✓</span>
              <span>Get {cashReward || 100} GOQii Cash.</span>
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="pay-section" style={{ padding: "0 20px 16px" }}>
            <div className="pay-error">{error}</div>
          </div>
        )}

        {/* Loading / Processing State */}
        {(loading || paying) && (
          <div className="pay-section" style={{ padding: "0 20px 16px", textAlign: "center" }}>
            <div className="pay-loading-note">
              {paying ? "Processing secure transaction..." : "Preparing secure checkout..."}
            </div>
          </div>
        )}

        {/* Section 5: Trust Badges */}
        <div className="pay-badges-section">
          <img 
            src="https://appcdn.goqii.com/storeimg/88036_1600858806.png" 
            alt="100% SECURE" 
            className="pay-badges-img"
          />
        </div>
      </div>
    </div>
  );
}
