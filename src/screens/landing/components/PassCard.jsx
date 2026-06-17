import React from "react";
import { formatINR } from "../../../utils/formatters";

export default function PassCard({ plan, onBuyNow }) {
  const planName = plan.planName || plan.name || "GOQii Pro";
  const planSlots = plan.planSlots || plan.totalSlots || plan.slots || 1;
  const validDays = plan.validDays || plan.validity || 30;
  const price = plan.price || plan.discountedPrice || 0;
  const strikePrice = plan.strikePrice || plan.mrp || plan.originalPrice || price;
  const cashReward = plan.cashReward || plan.cashback || 0;
  const theme = plan.theme || "grey";
  const iconType = plan.iconType || "star";

  // Derive colors from theme based on the screenshot
  const themeColors = {
    green: {
      iconBg: "#5ec976",
      iconBorder: "#b9e9c5",
      bottomBg: "#73c784",
    },
    brown: {
      iconBg: "#8b6a55",
      iconBorder: "#cdb8a9",
      bottomBg: "#8b6a55",
    },
    yellow: {
      iconBg: "#dda026",
      iconBorder: "#f3d292",
      bottomBg: "#dda026",
    },
    grey: {
      iconBg: "#5e6872",
      iconBorder: "#a3afbb",
      bottomBg: "#6a747d",
    },
    red: {
      iconBg: "#a04010",
      iconBorder: "#e09068",
      bottomBg: "#b24d1d",
    },
  };

  const colors = themeColors[theme] || themeColors.grey;

  return (
    <div
      onClick={() => onBuyNow && onBuyNow(plan)}
      style={{
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        width: "44cqi",
        minWidth: "160px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        cursor: "pointer"
      }}
    >
      {/* Top White Section */}
      <div style={{ padding: "20px 12px 16px", flex: 1 }}>
        {/* Icon */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src={`/images/${planName}.png`}
            alt={`${planName} badge`}
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              backgroundColor: colors.iconBg,
              display: "block",
              boxShadow: `0 0 0 4px ${colors.iconBorder}`,
              marginBottom: "12px",
              objectFit: "cover"
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>

        {/* Title */}
        <div style={{ fontWeight: "600", color: "#4a4a4a", fontSize: "4cqi", marginTop: "20px" }}>
          {planName}
        </div>

        {/* Pill */}
        <div style={{ marginTop: "8px" }}>
          <span style={{ 
            backgroundColor: "#e9ecef", 
            color: "#4f5a6a", 
            fontSize: "2.8cqi", 
            fontWeight: "700", 
            padding: "4px 12px", 
            borderRadius: "16px",
            textTransform: "uppercase"
          }}>
            {planSlots} Pro Classes
          </span>
        </div>

        {/* GOQii Cash */}
        <div style={{ color: "#4f5a6a", fontSize: "3.2cqi", fontWeight: "600", marginTop: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}>
          USE 
          <div style={{ 
            width: "14px", 
            height: "14px", 
            borderRadius: "50%", 
            backgroundColor: "#fbc525", 
            color: "#fff", 
            fontSize: "9px", 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "center",
            fontWeight: "bold",
            lineHeight: 1
          }}>
            G
          </div>
          {cashReward}
        </div>

        {/* Validity */}
        <div style={{ color: "#a0a0a0", fontSize: "3cqi", marginTop: "6px" }}>
          {validDays} days validity
        </div>
      </div>

      {/* Bottom Colored Section */}
      <div style={{ backgroundColor: colors.bottomBg, padding: "12px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Price Row */}
        <div style={{ color: "#fff", fontSize: "3.6cqi", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
          <span>{formatINR(price)}</span>
          {strikePrice && strikePrice !== price && (
            <span style={{ textDecoration: "line-through", opacity: 0.8, fontSize: "3.2cqi", fontWeight: "400" }}>
              {formatINR(strikePrice)}
            </span>
          )}
        </div>
        
        {/* Price Per Class */}
        <div style={{ color: "#fff", fontSize: "2.8cqi", opacity: 0.9, marginTop: "2px" }}>
          {formatINR(Math.round(price / planSlots))} per class
        </div>

        {/* Buy Now Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onBuyNow) onBuyNow(plan);
          }}
          style={{
            backgroundColor: "#00a860",
            color: "#fff",
            border: "none",
            borderRadius: "20px",
            padding: "6px 20px",
            fontWeight: "700",
            fontSize: "3.6cqi",
            cursor: "pointer",
            marginTop: "12px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.15)"
          }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
