import {googleFontsUrl} from '../../src/fonts';

export {MONO, SANS, SERIF, fallbacksFor, googleFontsUrl} from '../../src/fonts';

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
