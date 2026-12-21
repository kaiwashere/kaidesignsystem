import * as _astryxdesign_core_theme from '@astryxdesign/core/theme';

declare const colorModes: readonly ["light", "dark"];
declare const kaiTheme: _astryxdesign_core_theme.ResolvedDefinedTheme<never>;

/**
 * Kai brand values: the ONLY file you should need to edit to restyle every site.
 *
 * Every value below is a placeholder (close to Astryx's neutral defaults) until
 * the real brand is filled in. Colors take a single hex for both modes or a
 * [light, dark] pair.
 */
declare const brand: {
    /** Primary brand color (buttons, links, focus rings). */
    readonly accent: [string, string];
    /** Text/icon color that sits on top of the accent fill. */
    readonly onAccent: [string, string];
    /** Page background. */
    readonly body: [string, string];
    /** Grey temperature for the generated neutral ramp. */
    readonly neutralStyle: "warm" | "cool" | "neutral";
    readonly fonts: {
        readonly body: {
            readonly family: "Inter";
            readonly fallbacks: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif";
        };
        readonly heading: {
            readonly family: "Inter";
            readonly fallbacks: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif";
        };
        readonly code: {
            readonly family: "JetBrains Mono";
            readonly fallbacks: "\"SF Mono\", ui-monospace, Menlo, monospace";
        };
    };
    /** Type scale: base px and step ratio (1.125 dense, 1.2 default, 1.333 dramatic). */
    readonly typeScale: {
        readonly base: 16;
        readonly ratio: 1.2;
    };
    /** Corner rounding: base px x multiplier (0 = square, 2 = very soft). */
    readonly radius: {
        readonly base: 4;
        readonly multiplier: 1.5;
    };
    /** Motion tempo: 0.75 quickest, 1 default, 1.5 slowest. */
    readonly motion: {
        readonly tempo: 1;
        readonly character: "crisp" | "standard" | "expressive";
    };
};

export { brand, colorModes, kaiTheme };
