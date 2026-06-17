/**
 * src/screens/landing/components/WeekCalendar.jsx
 *
 * 7-day week strip calendar (Mon–Sun).
 * Active day: background #69a1ff, border-radius 50%, white text.
 * Matches Angular .calender-section and .table td styles.
 */
import React from "react";
import { getCurrentWeek, isSameDay } from "../../../utils/dateHelpers";

export default function WeekCalendar({ selectedDate, onSelectDate, classes = [] }) {
  // Pass null for referenceDate if none selected, so it defaults to the first date in classes
  const week = getCurrentWeek(selectedDate, classes);

  return (
    <div className="calender-section" style={{ padding: "4px 0 8px" }}>
      <div className="table">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "0 4px",
          }}
        >
          {week.map(({ label, date, dayNum, hasClasses }) => {
            const isActive =
              selectedDate && isSameDay(date, selectedDate);
              
            return (
              <div
                key={label}
                onClick={() => {
                  if (hasClasses) {
                    onSelectDate(date);
                  }
                }}
                style={{
                  width: "14%",
                  padding: "0.5rem 0",
                  textAlign: "center",
                  cursor: hasClasses ? "pointer" : "default",
                  opacity: hasClasses ? 1 : 0.5,
                }}
              >
                {/* Day label row */}
                <div
                  style={{
                    fontSize: "12px",
                    color: "#767676",
                    marginBottom: "4px",
                  }}
                >
                  {label}
                </div>
                {/* Day number circle */}
                <div
                  style={{
                    height: 30,
                    width: 30,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: "0 auto",
                    borderRadius: "50%",
                    backgroundColor: isActive ? "#69a1ff" : "transparent",
                    color: isActive ? "#fff" : "#333",
                    fontSize: "14px",
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  {dayNum}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
