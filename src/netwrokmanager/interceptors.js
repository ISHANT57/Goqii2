/**
 * src/netwrokmanager/interceptors.js
 *
 * Request interceptor:  appends goqiiUserId + isTest to every GET request
 * Response interceptor: normalizes errors
 */

/**
 * Retrieve the current userId from:
 * 1. Zustand userStore (if initialized)
 * 2. URL path segment /landing/:userId
 * 3. sessionStorage fallback
 */
function resolveUserId() {
  // Try sessionStorage first (set by AppRouter on mount)
  const stored = sessionStorage.getItem("goqiiUserId");
  if (stored) return stored;
  // Fallback: parse from URL
  const parts = window.location.pathname.split("/");
  return parts[parts.length - 1] || "";
}

export function attachInterceptors(client) {
  // ── Request interceptor ───────────────────────────────────────────────────
  client.interceptors.request.use(
    (config) => {
      const userId = resolveUserId();
      const isTest = process.env.REACT_APP_IS_TEST || "N";

      // Append to params for GET; don't override existing values
      if (config.method === "get" || !config.method) {
        config.params = {
          goqiiUserId: userId,
          isTest,
          ...config.params,
        };
      }

      // For POST, inject into body if not already present
      if (config.method === "post" && config.data) {
        if (typeof config.data === "object") {
          config.data = {
            goqiiUserId: userId,
            isTest,
            ...config.data,
          };
        }
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  // ── Response interceptor ──────────────────────────────────────────────────
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      const message = error?.response?.data?.message || error.message || "Network error";

      // Log in dev only
      if (process.env.NODE_ENV === "development") {
        console.error(`[API Error] ${status}: ${message}`, error?.config?.url);
      }

      return Promise.reject({ status, message, originalError: error });
    }
  );
}
