import React from "react";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

export default function CurrentPassDetails({ myPlan, onGetPass }) {
  if (!myPlan) return null;

  const planName = myPlan.planName || myPlan.name || "GOQii Pro";
  const isExpired = myPlan.isExpired === "Y" || myPlan.isExpired === true;
  // Use the orange-yellow gradient from the screenshot
  const bgGradient = isExpired 
    ? "linear-gradient(to right, #df9b00, #d58300)" 
    : "linear-gradient(to right, #00a860, #34a853)";

  return (
    <div
      style={{
        background: bgGradient,
        color: "#fff",
        padding: "16px",
        margin: "16px",
        borderRadius: "8px",
        fontFamily: '"Open Sans", sans-serif',
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}
    >
      {/* Top Row: Title and Gear */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontWeight: "700", fontSize: "4.2cqi" }}>
          Current Pass Details
        </div>
        <SettingsOutlinedIcon style={{ fontSize: "20px", opacity: 0.9, cursor: "pointer" }} />
      </div>

      {/* Plan Name with Icon */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "4px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(255,255,255,0.15)"
          }}
        >
          <ReceiptLongOutlinedIcon style={{ fontSize: "20px", opacity: 0.9 }} />
        </div>
        <div style={{ fontSize: "3.8cqi", fontWeight: "600", opacity: 0.95 }}>
          {planName}
        </div>
      </div>

      {/* Validity and Action Button */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" }}>
        <div style={{ fontSize: "3.5cqi", opacity: 0.9 }}>
          {isExpired ? "Validity Expired" : "Valid Subscription"}
        </div>
        <div>
          <button
            onClick={onGetPass}
            style={{
              padding: "6px 16px",
              backgroundColor: isExpired ? "#00a860" : "rgba(255,255,255,0.2)",
              color: "#fff",
              border: isExpired ? "none" : "1px solid rgba(255,255,255,0.4)",
              borderRadius: "20px",
              fontSize: "3.2cqi",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {isExpired ? "Get a pass" : "Renew"}
          </button>
        </div>
      </div>
    </div>
  );
}
