function luminance(hex: string): number {
  const m = hex.replace('#', '');
  const full = m.length === 3 ? m.split('').map((c) => c + c).join('') : m;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** White or near-black, whichever reads better on the given fill. */
export function onColor(fill: string): string {
  return contrastRatio(fill, '#FFFFFF') >= contrastRatio(fill, '#111111') ? '#FFFFFF' : '#111111';
}

export function isHex(v: string): boolean {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v);
}

function toRgb(hex: string): [number, number, number] {
  const m = hex.replace('#', '');
  const full = m.length === 3 ? m.split('').map((c) => c + c).join('') : m;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as [number, number, number];
}

function toHex([r, g, b]: [number, number, number]): string {
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
}

/**
 * The accent, shifted toward black (on light backgrounds) or white (on dark)
 * just far enough to read as text: >= `target` contrast against `background`.
 * Returns the accent unchanged when it already passes.
 */
export function readableOn(color: string, background: string, target = 4.5): string {
  if (contrastRatio(color, background) >= target) return color;
  const towardBlack = luminance(background) > 0.18;
  const [r, g, b] = toRgb(color);
  const end = towardBlack ? 0 : 255;
  for (let t = 0.02; t <= 1; t += 0.02) {
    const mixed = toHex([r + (end - r) * t, g + (end - g) * t, b + (end - b) * t]);
    if (contrastRatio(mixed, background) >= target) return mixed;
  }
  return towardBlack ? '#000000' : '#FFFFFF';
}

/**
 * Conservative stand-ins for the generated page backgrounds: a little darker
 * (light mode) and lighter (dark mode) than any body or card tone the theme
 * generator produces, so text that passes here passes on the real surfaces.
 */
export const REFERENCE_BG = {light: '#EBEBEB', dark: '#2E2E2E'} as const;
