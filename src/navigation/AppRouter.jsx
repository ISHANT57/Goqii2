/**
 * src/navigation/AppRouter.jsx
 *
 * Root router — all routes confirmed from goqii-network.har navigation trace.
 * UserIdBridge middleware stores :userId in sessionStorage for API interceptors.
 */
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import ROUTES from "./routes";
import LandingScreen        from "../screens/landing/LandingScreen";
import ClassDetailsScreen   from "../screens/classDetails/ClassDetailsScreen";
import ClassHistoryScreen   from "../screens/classHistory/ClassHistoryScreen";
import PaymentScreen        from "../screens/payment/PaymentScreen";
import PassClassScreen      from "../screens/passClass/PassClassScreen";

/** Middleware — stores userId in sessionStorage on every route that has it */
function UserIdBridge({ children }) {
  const { userId } = useParams();
  useEffect(() => {
    if (userId) {
      sessionStorage.setItem("goqiiUserId", userId);
    }
  }, [userId]);
  return children;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ── Landing ────────────────────────────────────────────────── */}
        <Route
          path={ROUTES.LANDING}
          element={
            <UserIdBridge>
              <LandingScreen />
            </UserIdBridge>
          }
        />

        {/* ── Class Details ──────────────────────────────────────────── */}
        <Route
          path={ROUTES.CLASS_DETAILS}
          element={
            <UserIdBridge>
              <ClassDetailsScreen />
            </UserIdBridge>
          }
        />

        {/* ── Class History ──────────────────────────────────────────── */}
        <Route
          path={ROUTES.CLASS_HISTORY}
          element={
            <UserIdBridge>
              <ClassHistoryScreen />
            </UserIdBridge>
          }
        />

        {/* ── Payment ────────────────────────────────────────────────── */}
        <Route
          path={ROUTES.PAYMENT}
          element={
            <UserIdBridge>
              <PaymentScreen />
            </UserIdBridge>
          }
        />

        {/* ── Pass Class ─────────────────────────────────────────────── */}
        <Route
          path={ROUTES.PASS_CLASS}
          element={
            <UserIdBridge>
              <PassClassScreen />
            </UserIdBridge>
          }
        />

        {/* ── Redirect root to demo landing ──────────────────────────── */}
        <Route
          path={ROUTES.ROOT}
          element={<Navigate to="/landing/OVdxMzBGMjZnWWpqWU1URmVOazZKUT09" replace />}
        />

        {/* ── Catch-all ──────────────────────────────────────────────── */}
        <Route
          path="*"
          element={<Navigate to={ROUTES.ROOT} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

