import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1A73E8", contrastText: "#FFFFFF" },
    secondary: { main: "#00BFA5" },
    error: { main: "#D32F2F" },
    warning: { main: "#F57C00" },
    info: { main: "#0288D1" },
    success: { main: "#388E3C" },
    background: { default: "#F5F7FA", paper: "#FFFFFF" },
    text: { primary: "#1A1A2E", secondary: "#5F6B7A" },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
          borderRadius: 16,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 600, borderRadius: 8 },
      },
    },
  },
});

export default theme;