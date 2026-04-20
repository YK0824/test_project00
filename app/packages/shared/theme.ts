// Design system tokens shared by every package component via inline styles.

export const colors = {
  bg: "#f8f8f8",
  surface: "#ffffff",
  ink: "#111111",
  inkSoft: "#2f2f2f",
  muted: "#6b6b6b",
  line: "#e6e6e6",
  accent: "#8cff2e",
  accentDeep: "#73e01d",
} as const;

export const radii = {
  md: "18px",
  lg: "28px",
  xl: "40px",
  pill: "999px",
} as const;

export const space = {
  section: "120px",
} as const;

export const fonts = {
  display: '"Manrope", "Inter", system-ui, sans-serif',
  body: '"Inter", "Manrope", system-ui, sans-serif',
  mono: '"JetBrains Mono", "SFMono-Regular", Menlo, monospace',
} as const;

export const easings = {
  standard: "cubic-bezier(0.22, 1, 0.36, 1)",
  emphasized: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

export const CONTENT_MAX = 1200;
