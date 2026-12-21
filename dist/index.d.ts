import * as _astryxdesign_core_theme from '@astryxdesign/core/theme';
import { ComponentStyleMap } from '@astryxdesign/core/theme';

declare const colorModes: readonly ["light", "dark"];
declare const kaiTheme: _astryxdesign_core_theme.ResolvedDefinedTheme<never>;

/**
 * Theme settings: the whole customizer state, and how it round-trips through
 * the URL. Only values that differ from DEFAULTS are stored, under short keys,
 * so links stay short and old links keep working when new settings are added.
 *
 * URL format: https://ui.kaileow.com/#1.<base64url(JSON)>
 */
type NeutralStyle = 'neutral' | 'warm' | 'cool';
type GreyHue = 'warm' | 'neutral' | 'cool';
type Contrast = 'standard' | 'high';
type Weight = 'normal' | 'medium' | 'semibold' | 'bold';
type Character = 'crisp' | 'standard' | 'expressive';
type ButtonShape = 'default' | 'pill' | 'square';
interface Settings {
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
declare const DEFAULTS: Settings;
declare function encodeSettings(s: Settings): string;
/** Decodes a hash string. Unknown keys and wrongly typed values are ignored. */
declare function decodeSettings(code: string): Settings;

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

declare const BRAND_LINK = "https://ui.kaileow.com/#1.eyJhIjoiI0ZCN0MwMCIsIkEiOiIjRkZBNTdEIiwiZyI6Indhcm0iLCJjIjoiaGlnaCIsImYiOiJJQk0gUGxleCBTYW5zIiwiaCI6IkZyYXVuY2VzIiwibSI6IklCTSBQbGV4IE1vbm8iLCJ3IjoiYm9sZCIsInIiOjEuMjc1LCJvIjo2LCJPIjowLjc1LCJrIjoiZXhwcmVzc2l2ZSJ9";
declare const brand: Settings;

/**
 * The defineTheme() input for these settings, minus `name` and `extends`.
 * Theme files spread it into a literal defineTheme({...}) call, which is the
 * shape `astryx theme build` can follow.
 */
declare function themeInputFromSettings(s: Settings): {
    color: {
        accent: [string, string];
        neutralStyle: NeutralStyle;
        contrast: Contrast;
    };
    typography: {
        scale: {
            base: number;
            ratio: number;
        };
        body: {
            family: string;
            fallbacks: string;
        };
        heading: {
            family: string;
            fallbacks: string;
            weight: Weight;
        };
        code: {
            family: string;
            fallbacks: string;
        };
    };
    radius: {
        base: number;
        multiplier: number;
    };
    motion: {
        tempo: number;
        character: Character;
    };
    tokens: Record<string, string | [string, string]>;
    components: ComponentStyleMap;
};
/** A complete theme from settings (the customizer uses this at runtime). */
declare function themeFromSettings(s: Settings, name: string): _astryxdesign_core_theme.ResolvedDefinedTheme<never>;

export { BRAND_LINK, DEFAULTS, brand, colorModes, decodeSettings, encodeSettings, kaiTheme, themeFromSettings, themeInputFromSettings };
export type { Settings };
