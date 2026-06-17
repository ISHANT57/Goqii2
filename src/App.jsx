/**
 * src/App.jsx
 *
 * Root application component.
 * Wraps everything in MUI ThemeProvider + React Router.
 */
import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import muiTheme from "./themes/muiTheme";
import AppRouter from "./navigation/AppRouter";

export default function App() {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <AppRouter />
    </ThemeProvider>
  );
}
