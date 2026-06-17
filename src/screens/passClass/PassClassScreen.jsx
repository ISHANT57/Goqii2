import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProPlansWeb } from "../../netwrokmanager/playservices/planService";
import DUMMY_PLANS from "../../dummyData/plans";
import PassCardFull from "./components/PassCardFull";
import { ctEvent, CT_EVENTS } from "../../utils/clevertap";
import PaymentCheckout from "../landing/components/PaymentCheckout";

export default function PassClassScreen() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [paymentPlan, setPaymentPlan] = useState(null);
  const [isBenefitsOpen, setIsBenefitsOpen] = useState(true);

  useEffect(() => {
    if (userId) {
      sessionStorage.setItem("goqiiUserId", userId);
    }
    
    // Fetch plans
    setLoading(true);
    getProPlansWeb()
      .then((data) => {
        const list = data?.data || data?.plans || data || [];
        setPlans(Array.isArray(list) && list.length ? list : (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true' ? DUMMY_PLANS : []));
      })
      .catch((err) => {
        console.error("Failed to load plans from API", err);
        if (process.env.REACT_APP_ENABLE_MOCK_FALLBACK === 'true') {
          setPlans(DUMMY_PLANS);
        } else {
          setPlans([]);
        }
      })
      .finally(() => setLoading(false));
  }, [userId]);

  const handleBuyNow = (plan) => {
    ctEvent(CT_EVENTS.PLAN_VIEW, { planId: plan.planId });
    setPaymentPlan(plan);
    setPayModalOpen(true);
  };

  const handlePaySuccess = () => {
    navigate(`/landing/${userId}?payment=success`);
  };

  return (
    <div style={{ padding: "16px", backgroundColor: "#f5f5f5", minHeight: "100vh", maxWidth: "600px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <button 
          onClick={() => navigate(-1)}
          style={{ background: "none", border: "none", fontSize: "24px", cursor: "pointer", marginRight: "12px" }}
        >
          ‹
        </button>
        <h2 style={{ margin: 0, fontSize: "18px", color: "#333" }}>Select Pro Class Pass</h2>
      </div>

      {/* Benefits Box */}
      <div style={{ 
        backgroundColor: "#fff", 
        borderRadius: "8px", 
        padding: "16px", 
        marginBottom: "24px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
      }}>
        <div 
          onClick={() => setIsBenefitsOpen(!isBenefitsOpen)}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
        >
          <h3 style={{ margin: 0, fontSize: "14px", fontWeight: "600", color: "#333" }}>Benefits:</h3>
          <span style={{ 
            transform: isBenefitsOpen ? "rotate(0deg)" : "rotate(180deg)",
            transition: "transform 0.3s ease",
            fontSize: "16px",
            color: "#666"
          }}>^</span>
        </div>
        
        {isBenefitsOpen && (
          <ul style={{ 
            listStyleType: "none", 
            padding: 0, 
            margin: "12px 0 0 0",
            fontSize: "13px",
            color: "#555",
            lineHeight: "1.6"
          }}>
            <li style={{ display: "flex", marginBottom: "8px" }}>
              <span style={{ color: "#00b274", marginRight: "8px" }}>✓</span>
              Select GOQiiPro class of your choice happening everyday by GOQii Coaches.
            </li>
            <li style={{ display: "flex", marginBottom: "8px" }}>
              <span style={{ color: "#00b274", marginRight: "8px" }}>✓</span>
              Book any Yoga, fitness or Dance class.
            </li>
            <li style={{ display: "flex", marginBottom: "8px" }}>
              <span style={{ color: "#00b274", marginRight: "8px" }}>✓</span>
              Get email with link to join from laptop.
            </li>
            <li style={{ display: "flex", marginBottom: "8px" }}>
              <span style={{ color: "#00b274", marginRight: "8px" }}>✓</span>
              GOQii Coach will conduct Pro class on video conference.
            </li>
            <li style={{ display: "flex" }}>
              <span style={{ color: "#00b274", marginRight: "8px" }}>✓</span>
              Everything at GOQii, no third party app installation required.
            </li>
          </ul>
        )}
      </div>

      {/* Plan Cards */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#777" }}>Loading plans...</div>
      ) : plans.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#777" }}>No plans available.</div>
      ) : (
        plans.map((plan) => (
          <PassCardFull key={plan.planId} plan={plan} onBuyNow={handleBuyNow} />
        ))
      )}

      {/* Payment Checkout Modal */}
      <PaymentCheckout
        plan={paymentPlan}
        open={payModalOpen}
        onClose={() => setPayModalOpen(false)}
        onSuccess={handlePaySuccess}
      />
    </div>
  );
}
