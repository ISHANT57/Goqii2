/**
 * src/screens/landing/components/NavTabBar.jsx
 *
 * Horizontal swipeable category tab bar.
 * Tabs: All | Strengthening | Cardio | Yoga
 * Active tab: green underline border-bottom: 2px solid #34a853
 */
import React, { useRef } from "react";
import { CLASS_TYPES } from "../../../utils/constants";

const FALLBACK_TABS = [
  CLASS_TYPES.ALL,
  CLASS_TYPES.STRENGTHENING,
  CLASS_TYPES.CARDIO,
  CLASS_TYPES.YOGA,
];

export default function NavTabBar({ selectedType, onSelectType, tabs = FALLBACK_TABS }) {
  const scrollRef = useRef(null);

  return (
    <div className="border-bottom" style={{ backgroundColor: "#fff" }}>
      <div
        ref={scrollRef}
        className="scrolling-wrapper"
        style={{
          display: "flex",
          padding: "0 8px",
          gap: "4px",
        }}
      >
        {tabs.map((tab) => {
          const isActive = selectedType === tab;
          return (
            <div
              key={tab}
              className="card-menu"
              style={{ padding: "8px 8px 6px" }}
              onClick={() => onSelectType(tab)}
            >
              <a
                href="#!"
                className={isActive ? "active" : ""}
                onClick={(e) => e.preventDefault()}
                style={{
                  fontFamily: '"Open Sans", sans-serif',
                  fontWeight: 600,
                  fontSize: "14px",
                  color: isActive ? "#333" : "rgba(51,51,51,0.7)",
                  borderBottom: isActive ? "2px solid #34a853" : "none",
                  paddingBottom: "4px",
                  whiteSpace: "nowrap",
                }}
              >
                {tab}
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
