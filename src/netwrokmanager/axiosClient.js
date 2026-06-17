/**
 * src/netwrokmanager/axiosClient.js
 *
 * Centralized Axios instance for all GOQii Pro API calls.
 * - Injects goqiiUserId and isTest on every request via interceptor
 * - Never call axios directly from screens or components
 */
import axios from "axios";
import { attachInterceptors } from "./interceptors";

const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "https://apiv4.goqii.com",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach request / response interceptors
attachInterceptors(axiosClient);

export default axiosClient;
