// src/kaiTheme.ts
import { defineTheme as defineTheme2 } from "@astryxdesign/core/theme";
import { neutralTheme as neutralTheme2 } from "@astryxdesign/theme-neutral";

// src/brand.ts
var BRAND_LINK = "https://ui.kaileow.com/#1.eyJhIjoiI0ZCN0MwMCIsIkEiOiIjRkZBNTdEIiwiZyI6Indhcm0iLCJjIjoiaGlnaCIsImYiOiJJQk0gUGxleCBTYW5zIiwiaCI6IkZyYXVuY2VzIiwibSI6IklCTSBQbGV4IE1vbm8iLCJ3IjoiYm9sZCIsInIiOjEuMjc1LCJvIjo2LCJPIjowLjc1LCJrIjoiZXhwcmVzc2l2ZSJ9";
var brand = {
  name: "My theme",
  accentLight: "#FB7C00",
  accentDark: "#FFA57D",
  bodyLight: "",
  bodyDark: "",
  tintNeutrals: true,
  greyHue: "neutral",
  neutralStyle: "warm",
  contrast: "high",
  bodyFont: "IBM Plex Sans",
  headingFont: "Fraunces",
  codeFont: "IBM Plex Mono",
  headingWeight: "bold",
  typeBase: 16,
  typeRatio: 1.275,
  radiusBase: 6,
  radiusMultiplier: 0.75,
  tempo: 1,
  character: "expressive",
  buttonShape: "default"
};

// src/themeFromSettings.ts
import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

// src/fonts.ts
var SERIF = [
  "Fraunces",
  "Playfair Display",
  "DM Serif Display",
  "Instrument Serif",
  "Lora",
  "Merriweather",
  "Libre Baskerville",
  "Source Serif 4"
];
var MONO = [
  "JetBrains Mono",
  "Geist Mono",
  "Fira Code",
  "IBM Plex Mono",
  "Source Code Pro",
  "Roboto Mono",
  "Space Mono"
];
function fallbacksFor(family) {
  if (MONO.includes(family)) return '"SF Mono", ui-monospace, Menlo, monospace';
  if (SERIF.includes(family)) return 'Georgia, "Times New Roman", serif';
  return '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
}

// src/color.ts
function luminance(hex) {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrastRatio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
function onColor(fill) {
  return contrastRatio(fill, "#FFFFFF") >= contrastRatio(fill, "#111111") ? "#FFFFFF" : "#111111";
}
function toRgb(hex) {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}
function toHex([r, g, b]) {
  return "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function readableOn(color, background, target = 4.5) {
  if (contrastRatio(color, background) >= target) return color;
  const towardBlack = luminance(background) > 0.18;
  const [r, g, b] = toRgb(color);
  const end = towardBlack ? 0 : 255;
  for (let t = 0.02; t <= 1; t += 0.02) {
    const mixed = toHex([r + (end - r) * t, g + (end - g) * t, b + (end - b) * t]);
    if (contrastRatio(mixed, background) >= target) return mixed;
  }
  return towardBlack ? "#000000" : "#FFFFFF";
}
var REFERENCE_BG = { light: "#EBEBEB", dark: "#2E2E2E" };

// src/themeFromSettings.ts
var GREY_SEEDS = { warm: "#A0785A", neutral: "#6E7681", cool: "#5A7AA0" };
var BUTTON_RADIUS = {
  default: void 0,
  pill: "var(--radius-full)",
  square: "var(--radius-none)"
};
function themeInputFromSettings(s) {
  const tokens = {
    "--color-accent": [s.accentLight, s.accentDark],
    "--color-on-accent": [onColor(s.accentLight), onColor(s.accentDark)],
    "--focus-outline-color": "var(--color-accent)"
  };
  if (s.bodyLight && s.bodyDark) tokens["--color-background-body"] = [s.bodyLight, s.bodyDark];
  const textBgLight = s.bodyLight || REFERENCE_BG.light;
  const textBgDark = s.bodyDark || REFERENCE_BG.dark;
  tokens["--color-text-accent"] = [readableOn(s.accentLight, textBgLight), readableOn(s.accentDark, textBgDark)];
  const buttonRadius = BUTTON_RADIUS[s.buttonShape];
  const seed = s.tintNeutrals ? s.accentLight : GREY_SEEDS[s.greyHue];
  const seedDark = s.tintNeutrals ? s.accentDark : GREY_SEEDS[s.greyHue];
  return {
    color: { accent: [seed, seedDark], neutralStyle: s.neutralStyle, contrast: s.contrast },
    typography: {
      scale: { base: s.typeBase, ratio: s.typeRatio },
      body: { family: s.bodyFont, fallbacks: fallbacksFor(s.bodyFont) },
      heading: { family: s.headingFont, fallbacks: fallbacksFor(s.headingFont), weight: s.headingWeight },
      code: { family: s.codeFont, fallbacks: fallbacksFor(s.codeFont) }
    },
    radius: { base: s.radiusBase, multiplier: s.radiusMultiplier },
    motion: { tempo: s.tempo, character: s.character },
    tokens,
    components: buttonRadius ? {
      button: { base: { borderRadius: buttonRadius } },
      "icon-button": { base: { borderRadius: buttonRadius } }
    } : {}
  };
}
function themeFromSettings(s, name) {
  return defineTheme({ ...themeInputFromSettings(s), name, extends: neutralTheme });
}

// src/kaiTheme.ts
var colorModes = ["light", "dark"];
var input = themeInputFromSettings(brand);
var kaiTheme = defineTheme2({
  name: "kai",
  extends: neutralTheme2,
  color: input.color,
  typography: input.typography,
  radius: input.radius,
  motion: input.motion,
  tokens: input.tokens,
  components: input.components
});

// src/settings.ts
var DEFAULTS = {
  name: "My theme",
  accentLight: "#0064E0",
  accentDark: "#3B8BFF",
  bodyLight: "",
  bodyDark: "",
  tintNeutrals: true,
  greyHue: "neutral",
  neutralStyle: "neutral",
  contrast: "standard",
  bodyFont: "Inter",
  headingFont: "Inter",
  codeFont: "JetBrains Mono",
  headingWeight: "semibold",
  typeBase: 16,
  typeRatio: 1.2,
  radiusBase: 4,
  radiusMultiplier: 1,
  tempo: 1,
  character: "standard",
  buttonShape: "default"
};
var KEYS = {
  name: "n",
  accentLight: "a",
  accentDark: "A",
  bodyLight: "b",
  bodyDark: "B",
  tintNeutrals: "u",
  greyHue: "e",
  neutralStyle: "g",
  contrast: "c",
  bodyFont: "f",
  headingFont: "h",
  codeFont: "m",
  headingWeight: "w",
  typeBase: "s",
  typeRatio: "r",
  radiusBase: "o",
  radiusMultiplier: "O",
  tempo: "t",
  character: "k",
  buttonShape: "p"
};
var VERSION = "1";
function toBase64Url(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromBase64Url(text) {
  const b64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "=".repeat((4 - b64.length % 4) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function encodeSettings(s) {
  const out = {};
  for (const k of Object.keys(KEYS)) {
    if (s[k] !== DEFAULTS[k]) out[KEYS[k]] = s[k];
  }
  if (Object.keys(out).length === 0) return "";
  return `${VERSION}.${toBase64Url(JSON.stringify(out))}`;
}
function decodeSettings(code) {
  const s = { ...DEFAULTS };
  const raw = code.replace(/^#/, "");
  if (!raw) return s;
  const [version, payload] = raw.split(".", 2);
  if (version !== VERSION || !payload) return s;
  let data;
  try {
    data = JSON.parse(fromBase64Url(payload));
  } catch {
    return s;
  }
  const mutable = s;
  for (const k of Object.keys(KEYS)) {
    const v = data[KEYS[k]];
    if (v !== void 0 && typeof v === typeof DEFAULTS[k]) mutable[k] = v;
  }
  return s;
}
export {
  BRAND_LINK,
  DEFAULTS,
  brand,
  colorModes,
  decodeSettings,
  encodeSettings,
  kaiTheme,
  themeFromSettings,
  themeInputFromSettings
};
