// src/kaiTheme.ts
import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

// src/brand.ts
var brand = {
  /** Primary brand color (buttons, links, focus rings). */
  accent: ["#0064E0", "#3B8BFF"],
  /** Text/icon color that sits on top of the accent fill. */
  onAccent: ["#FFFFFF", "#FFFFFF"],
  /** Page background. */
  body: ["#F7F7F8", "#111112"],
  /** Grey temperature for the generated neutral ramp. */
  neutralStyle: "neutral",
  fonts: {
    body: {
      family: "Inter",
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    heading: {
      family: "Inter",
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    code: {
      family: "JetBrains Mono",
      fallbacks: '"SF Mono", ui-monospace, Menlo, monospace'
    }
  },
  /** Type scale: base px and step ratio (1.125 dense, 1.2 default, 1.333 dramatic). */
  typeScale: { base: 16, ratio: 1.2 },
  /** Corner rounding: base px x multiplier (0 = square, 2 = very soft). */
  radius: { base: 4, multiplier: 1.5 },
  /** Motion tempo: 0.75 quickest, 1 default, 1.5 slowest. */
  motion: { tempo: 1, character: "standard" }
};

// src/kaiTheme.ts
var colorModes = ["light", "dark"];
var kaiTheme = defineTheme({
  name: "kai",
  extends: neutralTheme,
  color: {
    accent: [brand.accent[0], brand.accent[1]],
    neutralStyle: brand.neutralStyle,
    contrast: "standard"
  },
  typography: {
    scale: brand.typeScale,
    body: brand.fonts.body,
    heading: { ...brand.fonts.heading, weight: "semibold" },
    code: brand.fonts.code
  },
  radius: brand.radius,
  motion: brand.motion,
  tokens: {
    "--color-accent": [brand.accent[0], brand.accent[1]],
    "--color-on-accent": [brand.onAccent[0], brand.onAccent[1]],
    "--color-background-body": [brand.body[0], brand.body[1]],
    "--focus-outline-color": "var(--color-accent)"
  },
  components: {
    // Per-component overrides go here, e.g.:
    // button: {base: {borderRadius: 'var(--radius-full)'}},
  }
});
export {
  brand,
  colorModes,
  kaiTheme
};
