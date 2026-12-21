/** Curated Google Fonts. Loaded on demand when picked. */
export const SANS = [
  'Inter', 'DM Sans', 'Manrope', 'Plus Jakarta Sans', 'Figtree', 'Outfit', 'Geist',
  'Work Sans', 'IBM Plex Sans', 'Space Grotesk', 'Poppins', 'Montserrat', 'Nunito',
  'Roboto', 'Open Sans', 'Lato', 'Source Sans 3',
];
export const SERIF = [
  'Fraunces', 'Playfair Display', 'DM Serif Display', 'Instrument Serif', 'Lora',
  'Merriweather', 'Libre Baskerville', 'Source Serif 4',
];
export const MONO = [
  'JetBrains Mono', 'Geist Mono', 'Fira Code', 'IBM Plex Mono', 'Source Code Pro',
  'Roboto Mono', 'Space Mono',
];

export function fallbacksFor(family: string): string {
  if (MONO.includes(family)) return '"SF Mono", ui-monospace, Menlo, monospace';
  if (SERIF.includes(family)) return 'Georgia, "Times New Roman", serif';
  return '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
}

export function googleFontsUrl(families: string[]): string {
  const unique = [...new Set(families)];
  const params = unique
    .map((f) => {
      const name = f.replace(/ /g, '+');
      // Instrument Serif and DM Serif Display ship one weight only.
      if (f === 'Instrument Serif' || f === 'DM Serif Display') return `family=${name}`;
      return `family=${name}:wght@400;500;600;700`;
    })
    .join('&');
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

/** Keeps one <link> in <head> pointing at the fonts currently in use. */
export function loadFonts(families: string[]): void {
  const id = 'customizer-fonts';
  let link = document.getElementById(id) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  const href = googleFontsUrl(families);
  if (link.href !== href) link.href = href;
}
