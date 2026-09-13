import { createTheme } from "@mui/material/styles";
import type { ColorMode } from "./ColorModeContext";

export function createAppTheme(mode: ColorMode) {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: "#7C6CFF",
        light: "#A99BFF",
        dark: "#5B4BDB",
      },
      secondary: {
        main: "#2EE6D6",
        light: "#7AF3E8",
        dark: "#14B8A6",
      },
      background: {
        default: isDark ? "#05060C" : "#F4F6FB",
        paper: isDark ? "#0C1020" : "#FFFFFF",
      },
      text: {
        primary: isDark ? "#F4F6FF" : "#0B1220",
        secondary: isDark ? "rgba(226, 232, 255, 0.68)" : "rgba(15, 23, 42, 0.68)",
      },
      divider: isDark ? "rgba(140, 160, 255, 0.12)" : "rgba(15, 23, 42, 0.08)",
    },
    typography: {
      fontFamily: "var(--font-sans), sans-serif",
      h1: { fontWeight: 800, letterSpacing: "-0.04em" },
      h2: { fontWeight: 800, letterSpacing: "-0.03em" },
      h3: { fontWeight: 800, letterSpacing: "-0.03em" },
      h4: { fontWeight: 700, letterSpacing: "-0.02em" },
      button: { fontWeight: 700, letterSpacing: "0.02em" },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            borderRadius: 999,
            paddingInline: 22,
            paddingBlock: 10,
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: "smooth",
            scrollPaddingTop: "88px",
          },
          body: {
            backgroundColor: isDark ? "#05060C" : "#F4F6FB",
          },
        },
      },
    },
  });
}
