/**
 * src/utils/bookingState.js
 * 
 * Single source of truth for booking state.
 * Uses sessionStorage to persist booking state across navigation and reloads.
 */

const BOOKING_STORAGE_KEY = 'goqii_booked_classes';

function getStorage() {
  try {
    const data = sessionStorage.getItem(BOOKING_STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Failed to parse booking state from storage", err);
  }
  return [];
}

function setStorage(bookedClasses) {
  try {
    sessionStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookedClasses));
  } catch (err) {
    console.error("Failed to save booking state to storage", err);
  }
}

/**
 * Gets all booked class IDs.
 */
export function getBookedClasses() {
  return getStorage();
}

/**
 * Checks if a specific class is booked.
 * Relies exclusively on our persistent storage rather than potentially malformed API keys.
 */
export function isClassBooked(classId) {
  if (!classId) return false;
  const booked = getStorage();
  return booked.includes(String(classId));
}

/**
 * Marks a class as booked in storage.
 */
export function bookClass(classId) {
  if (!classId) return;
  const booked = getStorage();
  const idStr = String(classId);
  if (!booked.includes(idStr)) {
    booked.push(idStr);
    setStorage(booked);
  }
}

/**
 * Removes a class from booked storage.
 */
export function unbookClass(classId) {
  if (!classId) return;
  let booked = getStorage();
  const idStr = String(classId);
  booked = booked.filter(id => id !== idStr);
  setStorage(booked);
}
