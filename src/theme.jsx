import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";
import { grey } from "@mui/material/colors";

export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // palette values for light mode
          bg: {
            main: "#efefef7e",
          },
          text: {
            primary: "#b9b9b9ff",
            black: "#000000", 
          },
          neutral: {
            main: "#64748B",
          },
          favColor: {
            main: grey[300],
          },
          extraColor: {
            main: "#003", 
          },
        }
      : {
          // palette values for dark mode
          bg: {
            main: "#1D2012",
          },
          text: {
            primary: "#ffffff",
            black: "#ffffff", // بدل #000 يكون أبيض
          },
          neutral: {
            main: "#64748B",
          },
          favColor: {
            main: grey[600],
          },
          extraColor: {
            main: "#ffffff", // بدل #033 يكون أبيض
          },
        }),
  },
});

// context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState(
    localStorage.getItem("mode") ? localStorage.getItem("mode") : "light"
  );

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => {
          const newMode = prev === "light" ? "dark" : "light";
          localStorage.setItem("mode", newMode);
          return newMode;
        }),
    }),
    []
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);
  return [theme, colorMode];
};
