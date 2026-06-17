/**
 * src/themes/muiTheme.js
 *
 * Material UI v6 theme override aligned to GOQii Pro design tokens.
 */
import { createTheme } from "@mui/material/styles";
import { colors, typography, radii } from "./tokens";

const muiTheme = createTheme({
  palette: {
    primary: {
      main:        colors.green,
      dark:        colors.greenActive,
      contrastText: colors.white,
    },
    secondary: {
      main:        colors.navy,
      contrastText: colors.white,
    },
    background: {
      default: colors.bgMain,
      paper:   colors.white,
    },
    text: {
      primary:   colors.dark,
      secondary: colors.muted,
      disabled:  colors.lightGrey,
    },
    divider: colors.border,
  },
  typography: {
    fontFamily: typography.fontOpenSans,
    h1: { fontFamily: typography.fontOpenSans, fontWeight: 700 },
    h2: { fontFamily: typography.fontOpenSans, fontWeight: 700 },
    h3: { fontFamily: typography.fontOpenSans, fontWeight: 600 },
    h4: { fontFamily: typography.fontOpenSans, fontWeight: 600 },
    h5: { fontFamily: typography.fontOpenSans, fontWeight: 600 },
    h6: { fontFamily: typography.fontOpenSans, fontWeight: 600 },
    body1: { fontFamily: typography.fontOpenSans, fontWeight: 400 },
    body2: { fontFamily: typography.fontOpenSans, fontWeight: 400 },
    button: { fontFamily: typography.fontOpenSans, fontWeight: 700, textTransform: "none" },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: radii.btn,
          fontFamily: typography.fontOpenSans,
          fontWeight: 700,
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        containedPrimary: {
          backgroundColor: colors.green,
          color: colors.white,
          "&:hover": { backgroundColor: colors.greenActive },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: radii.card,
          boxShadow: "0 2px 9px 5px rgba(14,14,14,0.03)",
        },
      },
    },
    MuiModal: {
      styleOverrides: {
        root: { fontFamily: typography.fontOpenSans },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: { backgroundColor: colors.white },
      },
    },
  },
});

export default muiTheme;
