"use client";

import { ThemeProvider } from "styled-components";

const theme = {
  colors: {
    primary: "#99bd5c",
    secondary: "#4e88b1",
    white: "#ffffff",
    lightBg: "#f7f9fc",
    darkBg: "#071120",
    dark: "#1a1a1a",
    darkText: "#1a1a1a",
    medium: "#666666",
    grayText: "#666666",
    border: "#e0e0e0",
    danger: "#dc3545",
    lightText: "#ffffff",
  },
  fonts: {
    heading: "var(--font-barlow), Arial, sans-serif",
    body: "var(--font-barlow), Arial, sans-serif",
  },
  breakpoints: {
    mobile: "576px",
    tablet: "768px",
    laptop: "992px",
  },
  shadows: {
    light: "0 4px 10px rgba(0,0,0,0.08)",
  },
  transition: "0.3s ease",
};

export default function AppProviders({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
