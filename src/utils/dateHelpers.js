/**
 * src/utils/dateHelpers.js
 *
 * Date utilities for the weekly calendar and class scheduling.
 */
import { WEEK_DAYS } from "./constants";

/**
 * Returns an array of 7 day objects for the current week starting from Monday.
 * Each object: { label: "Mon", date: Date, dayNum: 15 }
 */
export function getCurrentWeek(referenceDate = new Date(), classes = []) {
  // Ensure we have a valid starting Date object at midnight local time
  const start = referenceDate ? new Date(referenceDate) : new Date();
  const baseMidnight = new Date(start.getFullYear(), start.getMonth(), start.getDate());

  const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // Resolve the dateTime field from multiple fallback candidates
  const getClassDate = (cls) => {
    const dt = cls.dateTime || cls.start_time || cls.classDate || cls.date || cls.start_date;
    return dt ? new Date(dt) : null;
  };

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(baseMidnight);
    d.setDate(baseMidnight.getDate() + i);

    // Check if this specific day has classes (using multi-field fallback)
    const hasClasses = classes.length === 0 || classes.some(cls => {
      const cd = getClassDate(cls);
      return cd && isSameDay(cd, d);
    });

    return {
      label: DAYS_SHORT[d.getDay()],
      date: d,
      dayNum: d.getDate(),
      isToday: isSameDay(d, todayMidnight),
      hasClasses: hasClasses
    };
  });
}

/** Calculate milliseconds until next midnight in local timezone */
export function getMsUntilNextMidnight() {
  const now = new Date();
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0, 0, 0, 0
  );
  return nextMidnight.getTime() - now.getTime();
}

/** Check if two Date objects represent the same calendar day */
export function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * Format a Date to "17th Jun" style.
 * Matches "17th Jun 07:30 AM • 45 Min" pattern in screenshot.
 */
export function formatClassDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr; // return raw if unparseable
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const day = d.getDate();
  const suffix = getOrdinal(day);
  return `${day}${suffix} ${months[d.getMonth()]}`;
}

/** Format time: "07:30 AM" */
export function formatClassTime(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${ampm}`;
}

/** "Today", "Tomorrow", or date string */
export function formatRelativeDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (isSameDay(d, today)) return "Today";
  if (isSameDay(d, tomorrow)) return "Tomorrow";
  return formatClassDate(dateStr);
}

function getOrdinal(n) {
  const s = ["th","st","nd","rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}
