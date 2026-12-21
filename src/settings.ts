/**
 * Theme settings: the whole customizer state, and how it round-trips through
 * the URL. Only values that differ from DEFAULTS are stored, under short keys,
 * so links stay short and old links keep working when new settings are added.
 *
 * URL format: https://ui.kaileow.com/#1.<base64url(JSON)>
 */

export type NeutralStyle = 'neutral' | 'warm' | 'cool';
export type GreyHue = 'warm' | 'neutral' | 'cool';
export type Contrast = 'standard' | 'high';
export type Weight = 'normal' | 'medium' | 'semibold' | 'bold';
export type Character = 'crisp' | 'standard' | 'expressive';
export type ButtonShape = 'default' | 'pill' | 'square';

export interface Settings {
  name: string;
  accentLight: string;
  accentDark: string;
  /** '' = let the generator derive the page background. */
  bodyLight: string;
  bodyDark: string;
  /** Derive the grey ramp (surfaces, borders, text) from the accent hue. */
  tintNeutrals: boolean;
  /** Grey temperature when not tinting from the accent. */
  greyHue: GreyHue;
  /** Astryx's neutralStyle: only sets tint STRENGTH (neutral 3, cool 5, warm 7 chroma). */
  neutralStyle: NeutralStyle;
  contrast: Contrast;
  bodyFont: string;
  headingFont: string;
  codeFont: string;
  headingWeight: Weight;
  typeBase: number;
  typeRatio: number;
  radiusBase: number;
  radiusMultiplier: number;
  tempo: number;
  character: Character;
  buttonShape: ButtonShape;
}

export const DEFAULTS: Settings = {
  name: 'My theme',
  accentLight: '#0064E0',
  accentDark: '#3B8BFF',
  bodyLight: '',
  bodyDark: '',
  tintNeutrals: true,
  greyHue: 'neutral',
  neutralStyle: 'neutral',
  contrast: 'standard',
  bodyFont: 'Inter',
  headingFont: 'Inter',
  codeFont: 'JetBrains Mono',
  headingWeight: 'semibold',
  typeBase: 16,
  typeRatio: 1.2,
  radiusBase: 4,
  radiusMultiplier: 1,
  tempo: 1,
  character: 'standard',
  buttonShape: 'default',
};

/** Short URL keys. Never reuse or rename a key: old links depend on them. */
const KEYS: Record<keyof Settings, string> = {
  name: 'n',
  accentLight: 'a',
  accentDark: 'A',
  bodyLight: 'b',
  bodyDark: 'B',
  tintNeutrals: 'u',
  greyHue: 'e',
  neutralStyle: 'g',
  contrast: 'c',
  bodyFont: 'f',
  headingFont: 'h',
  codeFont: 'm',
  headingWeight: 'w',
  typeBase: 's',
  typeRatio: 'r',
  radiusBase: 'o',
  radiusMultiplier: 'O',
  tempo: 't',
  character: 'k',
  buttonShape: 'p',
};

const VERSION = '1';

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(text: string): string {
  const b64 = text.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

export function encodeSettings(s: Settings): string {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(KEYS) as (keyof Settings)[]) {
    if (s[k] !== DEFAULTS[k]) out[KEYS[k]] = s[k];
  }
  if (Object.keys(out).length === 0) return '';
  return `${VERSION}.${toBase64Url(JSON.stringify(out))}`;
}

/** Decodes a hash string. Unknown keys and wrongly typed values are ignored. */
export function decodeSettings(code: string): Settings {
  const s: Settings = {...DEFAULTS};
  const raw = code.replace(/^#/, '');
  if (!raw) return s;
  const [version, payload] = raw.split('.', 2);
  if (version !== VERSION || !payload) return s;
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(fromBase64Url(payload));
  } catch {
    return s;
  }
  const mutable = s as unknown as Record<string, unknown>;
  for (const k of Object.keys(KEYS) as (keyof Settings)[]) {
    const v = data[KEYS[k]];
    if (v !== undefined && typeof v === typeof DEFAULTS[k]) mutable[k] = v;
  }
  return s;
}
