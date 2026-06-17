import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import PassCard from "./PassCard";

export default function PassSection({ plans = [], onBuyNow, loading = false }) {
  const navigate = useNavigate();
  const { userId } = useParams();

  const handleSeeMore = () => {
    navigate(`/passclass/${userId}`);
  };
  return (
    <div style={{ padding: "16px", backgroundColor: "#f3f3f3" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontSize: "4cqi", fontWeight: "600", color: "#1f3351", margin: 0 }}>
          Pro Class Pass
        </h3>
        <span 
          onClick={handleSeeMore}
          style={{ fontSize: "3.2cqi", color: "#4f5a6a", cursor: "pointer", userSelect: "none" }}
        >
          See More
        </span>
      </div>

      <div 
        className="scrollbar-hide"
        style={{ 
          display: "flex", 
          gap: "16px", 
          overflowX: "auto", 
          paddingBottom: "12px",
          scrollSnapType: "x mandatory"
        }}
      >
        {loading ? (
          <div style={{ padding: "20px", color: "#767676", fontSize: "3.4cqi", textAlign: "center", width: "100%" }}>
            Loading plans…
          </div>
        ) : plans.length === 0 ? (
          <div style={{ padding: "20px", color: "#767676", fontSize: "3.4cqi", textAlign: "center", width: "100%" }}>
            No plans available.
          </div>
        ) : (
          plans.map((plan) => (
            <div key={plan.planId} style={{ scrollSnapAlign: "start", flexShrink: 0 }}>
              <PassCard plan={plan} onBuyNow={onBuyNow} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
