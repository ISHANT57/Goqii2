/**
 * src/compat/index.js
 *
 * React Native to Web compatibility shims.
 * Provides lightweight replacements for common RN primitives
 * so any shared business logic that imports RN components works on web.
 */
import React from "react";

// View → div
export const View = ({ style, children, ...props }) => (
  <div style={style} {...props}>{children}</div>
);

// Text → span
export const Text = ({ style, children, ...props }) => (
  <span style={style} {...props}>{children}</span>
);

// TouchableOpacity → button
export const TouchableOpacity = ({ onPress, style, children, ...props }) => (
  <button
    onClick={onPress}
    style={{ background: "none", border: "none", padding: 0, cursor: "pointer", ...style }}
    {...props}
  >
    {children}
  </button>
);

// Image → img
export const Image = ({ source, style, ...props }) => (
  <img
    src={typeof source === "object" ? source.uri : source}
    style={style}
    alt=""
    decoding="async"
    loading="lazy"
    {...props}
  />
);

// ScrollView → div with overflow scroll
export const ScrollView = ({ style, children, horizontal, ...props }) => (
  <div
    style={{
      overflowX: horizontal ? "auto" : "hidden",
      overflowY: horizontal ? "hidden" : "auto",
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

// ActivityIndicator → simple spinner
export const ActivityIndicator = ({ color = "#00a860", size = 24 }) => (
  <div
    style={{
      width: size,
      height: size,
      border: `3px solid ${color}33`,
      borderTopColor: color,
      borderRadius: "50%",
      animation: "spin 0.75s linear infinite",
    }}
  />
);

export default { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator };
