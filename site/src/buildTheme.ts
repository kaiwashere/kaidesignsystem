import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import type {Settings} from './settings';
import {fallbacksFor} from './fonts';
import {onColor} from './color';

/** Seed colors whose hue sets the grey temperature when not tinting from the accent. */
export const GREY_SEEDS = {warm: '#A0785A', neutral: '#6E7681', cool: '#5A7AA0'} as const;

const BUTTON_RADIUS = {
  default: undefined,
  pill: 'var(--radius-full)',
  square: 'var(--radius-none)',
} as const;

/**
 * Turns settings into an Astryx theme. Each distinct settings object gets its
 * own theme name, because <Theme> keys its injected stylesheet by name.
 */
export function buildTheme(s: Settings, key: string) {
  const tokens: Record<string, string | [string, string]> = {
    '--color-accent': [s.accentLight, s.accentDark],
    '--color-on-accent': [onColor(s.accentLight), onColor(s.accentDark)],
    '--focus-outline-color': 'var(--color-accent)',
  };
  if (s.bodyLight && s.bodyDark) tokens['--color-background-body'] = [s.bodyLight, s.bodyDark];

  const buttonRadius = BUTTON_RADIUS[s.buttonShape];

  return defineTheme({
    name: `custom-${key}`,
    extends: neutralTheme,
    color: s.tintNeutrals
      ? {accent: [s.accentLight, s.accentDark], neutralStyle: s.neutralStyle, contrast: s.contrast}
      : {
          accent: [GREY_SEEDS[s.greyHue], GREY_SEEDS[s.greyHue]],
          neutralStyle: s.neutralStyle,
          contrast: s.contrast,
        },
    typography: {
      scale: {base: s.typeBase, ratio: s.typeRatio},
      body: {family: s.bodyFont, fallbacks: fallbacksFor(s.bodyFont)},
      heading: {
        family: s.headingFont,
        fallbacks: fallbacksFor(s.headingFont),
        weight: s.headingWeight,
      },
      code: {family: s.codeFont, fallbacks: fallbacksFor(s.codeFont)},
    },
    radius: {base: s.radiusBase, multiplier: s.radiusMultiplier},
    motion: {tempo: s.tempo, character: s.character},
    tokens,
    components: buttonRadius
      ? {
          button: {base: {borderRadius: buttonRadius}},
          'icon-button': {base: {borderRadius: buttonRadius}},
        }
      : {},
  });
}
