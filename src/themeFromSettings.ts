/**
 * Turns customizer settings (see settings.ts) into an Astryx theme.
 * Shared by the theme package (kaiTheme) and the ui.kaileow.com customizer,
 * so a theme looks the same in both.
 */
import {defineTheme, type ComponentStyleMap, type DefineThemeInput} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import type {Settings} from './settings';
import {fallbacksFor} from './fonts';
import {REFERENCE_BG, onColor, readableOn} from './color';

/** Seed colors whose hue sets the grey temperature when not tinting from the accent. */
export const GREY_SEEDS = {warm: '#A0785A', neutral: '#6E7681', cool: '#5A7AA0'} as const;

const BUTTON_RADIUS = {
  default: undefined,
  pill: 'var(--radius-full)',
  square: 'var(--radius-none)',
} as const;

/**
 * The defineTheme() input for these settings, minus `name` and `extends`.
 * Theme files spread it into a literal defineTheme({...}) call, which is the
 * shape `astryx theme build` can follow.
 */
export function themeInputFromSettings(s: Settings) {
  const tokens: Record<string, string | [string, string]> = {
    '--color-accent': [s.accentLight, s.accentDark],
    '--color-on-accent': [onColor(s.accentLight), onColor(s.accentDark)],
    '--focus-outline-color': 'var(--color-accent)',
  };
  if (s.bodyLight && s.bodyDark) tokens['--color-background-body'] = [s.bodyLight, s.bodyDark];

  // Accent used AS TEXT (links, accent copy) must meet WCAG AA 4.5:1. A light
  // accent such as orange can't, so text gets a darker shade of the same hue;
  // fills like buttons keep the exact accent.
  const textBgLight = s.bodyLight || REFERENCE_BG.light;
  const textBgDark = s.bodyDark || REFERENCE_BG.dark;
  tokens['--color-text-accent'] = [readableOn(s.accentLight, textBgLight), readableOn(s.accentDark, textBgDark)];

  const buttonRadius = BUTTON_RADIUS[s.buttonShape];
  const seed = s.tintNeutrals ? s.accentLight : GREY_SEEDS[s.greyHue];
  const seedDark = s.tintNeutrals ? s.accentDark : GREY_SEEDS[s.greyHue];

  return {
    color: {accent: [seed, seedDark], neutralStyle: s.neutralStyle, contrast: s.contrast},
    typography: {
      scale: {base: s.typeBase, ratio: s.typeRatio},
      body: {family: s.bodyFont, fallbacks: fallbacksFor(s.bodyFont)},
      heading: {family: s.headingFont, fallbacks: fallbacksFor(s.headingFont), weight: s.headingWeight},
      code: {family: s.codeFont, fallbacks: fallbacksFor(s.codeFont)},
    },
    radius: {base: s.radiusBase, multiplier: s.radiusMultiplier},
    motion: {tempo: s.tempo, character: s.character},
    tokens,
    components: (buttonRadius
      ? {
          button: {base: {borderRadius: buttonRadius}},
          'icon-button': {base: {borderRadius: buttonRadius}},
        }
      : {}) as ComponentStyleMap,
  } satisfies Omit<DefineThemeInput, 'name' | 'extends'>;
}

/** A complete theme from settings (the customizer uses this at runtime). */
export function themeFromSettings(s: Settings, name: string) {
  return defineTheme({...themeInputFromSettings(s), name, extends: neutralTheme});
}
