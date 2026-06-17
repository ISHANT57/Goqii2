/**
 * src/screens/landing/components/TimeFilter.jsx
 *
 * Morning / Evening toggle strip.
 * Shown below WeekCalendar — icon + label.
 * Active state is visually distinct (full opacity).
 */
import React from "react";
import { TIME_FILTERS } from "../../../utils/constants";

export default function TimeFilter({ selectedTime, onSelectTime }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "24px",
        padding: "8px 0",
        backgroundColor: "#f3f3f3",
        borderTop: "0.5px solid #cfd8dc",
      }}
    >
      {/* Morning */}
      <div
        onClick={() => onSelectTime(TIME_FILTERS.MORNING)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          cursor: "pointer",
          opacity: selectedTime === TIME_FILTERS.MORNING ? 1 : 0.45,
        }}
      >
        {/* Sun icon */}
        <span style={{ fontSize: "14px" }}>☀️</span>
        <span
          style={{
            fontFamily: '"Open Sans", sans-serif',
            fontSize: "14px",
            fontWeight: selectedTime === TIME_FILTERS.MORNING ? 600 : 400,
            color: "#333",
          }}
        >
          Morning
        </span>
      </div>

      {/* Evening */}
      <div
        onClick={() => onSelectTime(TIME_FILTERS.EVENING)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          cursor: "pointer",
          opacity: selectedTime === TIME_FILTERS.EVENING ? 1 : 0.45,
        }}
      >
        {/* Moon icon */}
        <span style={{ fontSize: "14px" }}>🌙</span>
        <span
          style={{
            fontFamily: '"Open Sans", sans-serif',
            fontSize: "14px",
            fontWeight: selectedTime === TIME_FILTERS.EVENING ? 600 : 400,
            color: "#333",
          }}
        >
          Evening
        </span>
      </div>
    </div>
  );
}
