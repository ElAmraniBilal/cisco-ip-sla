import { createContext, useContext } from "react";

/** Palette with fixed meanings (FINAL_PROMPT §5). Never reuse a color for another meaning. */
export const C = {
  bg0: "#000000", // pure black (decision 2026-11-28)
  bg1: "#050507", // near-black, max
  teal: "#2EE6C5", // Provider A / active path / OK
  violet: "#8F7CFF", // Provider B / backup path
  cyan: "#5CC8FF", // probes
  gold: "#FFD36E", // Dave's voice
  amber: "#FFB547", // over threshold / warning
  red: "#FF4D6D", // down / timeout / loss / flood
  text: "#E8ECF7",
  muted: "#7C86A8",
  yellow: "#FFFF00", // epigraph attribution only
  // neutrals (not meanings): glass, lines, character bodies
  ink: "#060914",
  line: "#2A3360",
  pingBody: "#DCE4FA",
  echoBody: "#DCD4FF",
} as const;

export const FONT = {
  ui: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
  serif: "'CMU Serif', serif",
} as const;

/** Minimum readable sizes at 1080p (FINAL_PROMPT §11). */
export const SIZE = { body: 30, mono: 24, small: 22, headline: 64, eyebrow: 22 } as const;

export const alpha = (hex: string, a: number) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/** Two candidate art directions for the step-2 style frames. */
export type Look = "night" | "blueprint";
export const LookContext = createContext<Look>("night");
export const useLook = () => useContext(LookContext);

/** Per-look rendering knobs. Same palette, different treatment. */
export const LOOK = {
  night: { glow: 1, glass: 0.07, glassBorder: 0.14, grid: 0.1, fill: true, blur: 14 },
  blueprint: { glow: 0.35, glass: 0.0, glassBorder: 0.5, grid: 0.22, fill: false, blur: 0 },
} as const;
export const useLookCfg = () => LOOK[useLook()];
