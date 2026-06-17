import React from "react";

/**
 * PassCardFull
 * Represents the full-width plan card shown in the PassClass screen.
 */
export default function PassCardFull({ plan, onBuyNow }) {
  const { planName = "GOQii Pro", planSlots = 1, validDays = 10,
          price = 0, strikePrice = null, cashReward = 0, theme = "grey" } = plan || {};

  // Map backend themes or fallback
  const themeGradients = {
    brown:  "linear-gradient(135deg, #a55a30, #b26c45)",
    grey:   "linear-gradient(135deg, #4f5a6a, #6b7a8d)",
    yellow: "linear-gradient(135deg, #e3a322, #f1bb48)",
    green:  "linear-gradient(135deg, #41c057, #5dd170)",
    red:    "linear-gradient(135deg, #b94b2a, #d26543)"
  };

  // Determine theme by name if not explicitly provided
  let currentTheme = themeGradients[theme] || themeGradients.grey;
  const nameLower = planName.toLowerCase();
  if (nameLower.includes("silver")) currentTheme = themeGradients.grey;
  if (nameLower.includes("gold")) currentTheme = themeGradients.yellow;
  if (nameLower.includes("platinum")) currentTheme = themeGradients.red;
  if (nameLower.includes("bronze")) currentTheme = themeGradients.brown;
  if (nameLower.includes("single")) currentTheme = themeGradients.green;

  // Determine description
  let description = "Ideal for trial";
  if (nameLower.includes("bronze")) description = "Ideal for people with busy schedules";
  else if (nameLower.includes("silver")) description = "Ideal for twice a week workouts";
  else if (nameLower.includes("gold")) description = "Ideal for 5days/week workouts";
  else if (nameLower.includes("platinum")) description = "Ideal for daily workouts";

  return (
    <div
      style={{
        background: currentTheme,
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "8px" }}>
        <img
          src={`/images/${planName}.png`}
          alt={`${planName} badge`}
          style={{
            width: "40px", 
            height: "40px", 
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.2)",
            display: "block",
            marginRight: "16px",
            objectFit: "cover"
          }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: "16px", margin: 0, fontWeight: "600" }}>{planName}</h3>
          <p style={{ fontSize: "12px", margin: "4px 0", color: "rgba(255,255,255,0.9)" }}>
            {description}
          </p>
          <div style={{ fontSize: "12px", marginTop: "12px" }}>
            <span style={{ marginRight: "16px" }}>{planSlots} Pro Classes</span>
            <span style={{ opacity: 0.8 }}>USE ⊙ {cashReward}</span>
          </div>
        </div>
        
        <div style={{ textAlign: "right", fontSize: "12px", color: "rgba(255,255,255,0.9)" }}>
          {validDays} days validity
        </div>
      </div>

      <div style={{ height: "1px", backgroundColor: "rgba(0,0,0,0.1)", margin: "12px 0" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "baseline" }}>
          <span style={{ fontSize: "22px", fontWeight: "bold", marginRight: "8px" }}>₹{price}</span>
          {strikePrice && (
            <span style={{ fontSize: "14px", textDecoration: "line-through", opacity: 0.8 }}>₹{strikePrice}</span>
          )}
        </div>
        
        <button
          onClick={() => onBuyNow(plan)}
          style={{
            backgroundColor: "#00b274",
            color: "#fff",
            border: "none",
            borderRadius: "20px",
            padding: "8px 24px",
            fontSize: "14px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
          }}
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
}
