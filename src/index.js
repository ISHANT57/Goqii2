/**
 * src/index.js
 *
 * CRA entry point.
 *
 * Global CSS imports order:
 *   1. Line Awesome (npm package — no CDN dependency)
 *   2. App base styles
 */
import "line-awesome/dist/line-awesome/css/line-awesome.min.css";
import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
