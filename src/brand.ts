/**
 * Kai brand: the one source of truth for how every site looks.
 *
 * Designed at, and still editable at:
 * https://ui.kaileow.com/#1.eyJhIjoiI0ZCN0MwMCIsIkEiOiIjRkZBNTdEIiwiZyI6Indhcm0iLCJjIjoiaGlnaCIsImYiOiJJQk0gUGxleCBTYW5zIiwiaCI6IkZyYXVuY2VzIiwibSI6IklCTSBQbGV4IE1vbm8iLCJ3IjoiYm9sZCIsInIiOjEuMjc1LCJvIjo2LCJPIjowLjc1LCJrIjoiZXhwcmVzc2l2ZSJ9
 *
 * To change it: open that link, adjust, copy the new link, then run
 *   npm run brand:import -- "<link>" && npm run build
 * Editing values here by hand works too; the link above will then be stale.
 */
import type {Settings} from './settings';

export const BRAND_LINK = 'https://ui.kaileow.com/#1.eyJhIjoiI0ZCN0MwMCIsIkEiOiIjRkZBNTdEIiwiZyI6Indhcm0iLCJjIjoiaGlnaCIsImYiOiJJQk0gUGxleCBTYW5zIiwiaCI6IkZyYXVuY2VzIiwibSI6IklCTSBQbGV4IE1vbm8iLCJ3IjoiYm9sZCIsInIiOjEuMjc1LCJvIjo2LCJPIjowLjc1LCJrIjoiZXhwcmVzc2l2ZSJ9';

export const brand: Settings = {
  name: 'My theme',
  accentLight: '#FB7C00',
  accentDark: '#FFA57D',
  bodyLight: '',
  bodyDark: '',
  tintNeutrals: true,
  greyHue: 'neutral',
  neutralStyle: 'warm',
  contrast: 'high',
  bodyFont: 'IBM Plex Sans',
  headingFont: 'Fraunces',
  codeFont: 'IBM Plex Mono',
  headingWeight: 'bold',
  typeBase: 16,
  typeRatio: 1.275,
  radiusBase: 6,
  radiusMultiplier: 0.75,
  tempo: 1,
  character: 'expressive',
  buttonShape: 'default',
};
