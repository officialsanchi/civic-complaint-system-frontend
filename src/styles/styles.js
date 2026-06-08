import { C } from "./colors";

export const styles = {
  page: {
    minHeight: "100vh",
    background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 55%, ${C.navyLight} 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 16px",
    fontFamily: "'Sora', 'Inter', sans-serif",
  },
  wrap: { width: "100%", maxWidth: 448 },
  // ... keep everything else same
};