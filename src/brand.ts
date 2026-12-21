/**
 * Kai brand values: the ONLY file you should need to edit to restyle every site.
 *
 * Every value below is a placeholder (close to Astryx's neutral defaults) until
 * the real brand is filled in. Colors take a single hex for both modes or a
 * [light, dark] pair.
 */
export const brand = {
  /** Primary brand color (buttons, links, focus rings). */
  accent: ['#0064E0', '#3B8BFF'] as [string, string],
  /** Text/icon color that sits on top of the accent fill. */
  onAccent: ['#FFFFFF', '#FFFFFF'] as [string, string],
  /** Page background. */
  body: ['#F7F7F8', '#111112'] as [string, string],

  /** Grey temperature for the generated neutral ramp. */
  neutralStyle: 'neutral' as 'warm' | 'cool' | 'neutral',

  fonts: {
    body: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", ui-monospace, Menlo, monospace',
    },
  },

  /** Type scale: base px and step ratio (1.125 dense, 1.2 default, 1.333 dramatic). */
  typeScale: {base: 16, ratio: 1.2},

  /** Corner rounding: base px x multiplier (0 = square, 2 = very soft). */
  radius: {base: 4, multiplier: 1.5},

  /** Motion tempo: 0.75 quickest, 1 default, 1.5 slowest. */
  motion: {tempo: 1, character: 'standard' as 'crisp' | 'standard' | 'expressive'},
} as const;
