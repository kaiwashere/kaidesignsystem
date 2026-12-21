import type {Settings} from '../../src/settings';
import {themeFromSettings} from '../../src/themeFromSettings';

export {GREY_SEEDS} from '../../src/themeFromSettings';

/** Each distinct settings object gets its own theme name: <Theme> keys its injected stylesheet by name. */
export function buildTheme(s: Settings, key: string) {
  return themeFromSettings(s, `custom-${key}`);
}
