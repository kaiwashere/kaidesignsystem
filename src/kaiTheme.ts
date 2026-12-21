/**
 * Kai theme: built from src/brand.ts by the same code the ui.kaileow.com
 * customizer uses, so it matches what you saw there exactly.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {brand} from './brand';
import {themeInputFromSettings} from './themeFromSettings';

export const colorModes = ['light', 'dark'] as const;

const input = themeInputFromSettings(brand);

// Fields are listed one by one (not spread) so `astryx theme build` can read the file.
export const kaiTheme = defineTheme({
  name: 'kai',
  extends: neutralTheme,
  color: input.color,
  typography: input.typography,
  radius: input.radius,
  motion: input.motion,
  tokens: input.tokens,
  components: input.components,
});
