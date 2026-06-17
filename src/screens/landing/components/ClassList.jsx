/**
 * src/screens/landing/components/ClassList.jsx
 *
 * Renders a filtered list of ClassCard components.
 * Applies client-side filters: type, date, time-of-day.
 * Shows loading state and empty state.
 */
import React from "react";
import ClassCard from "./ClassCard";
import { TIME_FILTERS, CLASS_TYPES } from "../../../utils/constants";
import { isSameDay } from "../../../utils/dateHelpers";

export default function ClassList({
  classes = [],
  loading = false,
  selectedType,
  selectedDate,
  selectedTime,
  onBook,
}) {
  // ── Client-side filtering ────────────────────────────────────────────────
  const filtered = classes.filter((cls) => {
    // Type filter
    if (selectedType && selectedType !== CLASS_TYPES.ALL) {
      if (cls.type !== selectedType) return false;
    }
    // Date filter
    const classDateTime = cls.dateTime || cls.start_time || cls.classDate || cls.date || cls.start_date;
    if (selectedDate && classDateTime) {
      if (!isSameDay(new Date(classDateTime), selectedDate)) return false;
    }
    // Time of day filter
    if (selectedTime) {
      if (cls.timeOfDay !== selectedTime) return false;
    }
    return true;
  });

  // Sort chronologically within the selected date
  const sorted = [...filtered].sort((a, b) => {
    const da = new Date(a.dateTime || a.start_time || a.classDate || a.date || 0);
    const db = new Date(b.dateTime || b.start_time || b.classDate || b.date || 0);
    return da - db;
  });

  // ── Loading state ────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 0",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            border: "3px solid rgba(0,168,96,0.2)",
            borderTopColor: "#00a860",
            borderRadius: "50%",
            animation: "spin 0.75s linear infinite",
          }}
        />
      </div>
    );
  }

  // ── Empty state ──────────────────────────────────────────────────────────
  if (!filtered.length) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "32px 16px",
          color: "#767676",
          fontFamily: '"Open Sans", sans-serif',
          fontSize: "14px",
        }}
      >
        No Classes scheduled.
      </div>
    );
  }

  // ── Class cards ──────────────────────────────────────────────────────────
  return (
    <div style={{ padding: "0 12px" }}>
      {sorted.map((cls, index) => (
        <ClassCard key={cls.classId || cls.id || index} classData={cls} onBook={onBook} index={index} />
      ))}
    </div>
  );
}
