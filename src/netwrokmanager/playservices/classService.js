/**
 * src/netwrokmanager/playservices/classService.js
 *
 * Business-layer service for class-related API calls.
 * Screens import from here, never from apiservers directly.
 */
import {
  fetchAllProTypes,
  fetchTopProClasses,
  fetchAllProClasses,
  fetchProClassDetails,
  fetchClassJoinHistory,
  bookProClass,
} from "../apiservers/goqiiProServer";

/** Returns array of category type objects */
export const getProTypes = async () => {
  const res = await fetchAllProTypes();
  return res.data;
};

/** Returns featured class list for banner/highlights */
export const getTopProClasses = async () => {
  const res = await fetchTopProClasses();
  return res.data;
};

/** Returns full class list, optionally filtered client-side */
export const getAllProClasses = async () => {
  const res = await fetchAllProClasses();
  return res.data;
};

/** Returns details for a single class */
export const getProClassDetails = async (classId) => {
  const res = await fetchProClassDetails(classId);
  return res.data;
};

/** Returns user's class attendance/join history */
export const getClassJoinHistory = async () => {
  const res = await fetchClassJoinHistory();
  return res.data;
};

/** Book a class via POST */
export const bookProClassService = async (classId) => {
  const res = await bookProClass(classId);
  return res.data;
};
