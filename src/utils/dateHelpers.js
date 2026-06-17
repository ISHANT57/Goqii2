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
  // Resolve the dateTime field from multiple fallback candidates
  const getClassDate = (cls) => {
    const dt = cls.dateTime || cls.start_time || cls.classDate || cls.date || cls.start_date;
    return dt ? new Date(dt) : null;
  };

  // If classes are provided, try to find the earliest date in the data
  if (classes && classes.length > 0 && !referenceDate) {
    const sorted = [...classes]
      .map(c => getClassDate(c))
      .filter(Boolean)
      .sort((a, b) => a - b);
    referenceDate = sorted[0] || new Date();
  } else if (!referenceDate) {
    referenceDate = new Date();
  }

  const day = referenceDate.getDay(); // 0=Sun, 1=Mon, ...
  const diffToMonday = (day === 0 ? -6 : 1 - day);
  const monday = new Date(referenceDate);
  monday.setDate(referenceDate.getDate() + diffToMonday);

  return WEEK_DAYS.map((label, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    
    // Check if this specific day has classes (using multi-field fallback)
    const hasClasses = classes.length === 0 || classes.some(cls => {
      const cd = getClassDate(cls);
      return cd && isSameDay(cd, d);
    });
    
    return {
      label,
      date: d,
      dayNum: d.getDate(),
      isToday: isSameDay(d, new Date()),
      hasClasses: hasClasses
    };
  });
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
