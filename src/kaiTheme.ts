/**
 * Kai theme. Extends Astryx's neutral theme and applies the values in brand.ts.
 * Component-level styling lives in `components` below.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {brand} from './brand';

export const colorModes = ['light', 'dark'] as const;

export const kaiTheme = defineTheme({
  name: 'kai',
  extends: neutralTheme,

  color: {
    accent: [brand.accent[0], brand.accent[1]],
    neutralStyle: brand.neutralStyle,
    contrast: 'standard',
  },

  typography: {
    scale: brand.typeScale,
    body: brand.fonts.body,
    heading: {...brand.fonts.heading, weight: 'semibold'},
    code: brand.fonts.code,
  },

  radius: brand.radius,

  motion: brand.motion,

  tokens: {
    '--color-accent': [brand.accent[0], brand.accent[1]],
    '--color-on-accent': [brand.onAccent[0], brand.onAccent[1]],
    '--color-background-body': [brand.body[0], brand.body[1]],
    '--focus-outline-color': 'var(--color-accent)',
  },

  components: {
    // Per-component overrides go here, e.g.:
    // button: {base: {borderRadius: 'var(--radius-full)'}},
  },
});
