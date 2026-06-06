export const theme = {
  colors: {
    navy: "#061E42",
    deepNavy: "#031225",
    royalNavy: "#082F63",
    teal: "#00A6A6",
    aqua: "#28D4D4",
    ice: "#F4FAFB",
    white: "#FFFFFF",
    gold: "#C9A646",
    sand: "#E9DFC9",
    charcoal: "#0B172A",
    muted: "#64748B",
    border: "#DDE7EE",
  },
  gradients: {
    navyToTeal: "linear-gradient(135deg, #031225 0%, #061E42 50%, #00A6A6 100%)",
    deepOcean: "linear-gradient(180deg, #031225 0%, #061E42 60%, #082F63 100%)",
    glassLight:
      "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
    goldLine: "linear-gradient(90deg, transparent, #C9A646, transparent)",
    radialTealGlow: "radial-gradient(ellipse at center, rgba(0,166,166,0.25) 0%, transparent 70%)",
    heroDarkLuxury:
      "linear-gradient(160deg, #031225 0%, #061E42 40%, #082F63 75%, #031225 100%)",
  },
  fonts: {
    heading: "var(--font-heading)",
    body: "var(--font-body)",
    accent: "var(--font-accent)",
  },
} as const;
