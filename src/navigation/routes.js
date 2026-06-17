/**
 * src/navigation/routes.js
 *
 * Route constants — all confirmed from goqii-network.har navigation trace.
 *
 *   /landing/:userId                — Landing screen
 *   /classDetails/:userId/:classId  — Class detail screen
 *   /classhistory/:userId           — Class join history screen
 *   /payment/:userId/:planId        — Payment / checkout screen
 *   /passclass/:userId              — Pass/plan listing screen
 */

const ROUTES = {
  LANDING:      "/landing/:userId",
  CLASS_DETAILS: "/classDetails/:userId/:classId",
  CLASS_HISTORY: "/classhistory/:userId",
  PAYMENT:      "/payment/:userId/:planId",
  PASS_CLASS:   "/passclass/:userId",
  ROOT:         "/",
};

export default ROUTES;
