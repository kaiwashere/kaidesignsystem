# Adding the Kai theme to a site

Every site loads the Kai theme **live** from ui.kaileow.com. When the theme changes in this repo
and merges to `main`, every site shows the new design on its next page load, with no rebuild or
redeploy of the site. (Browsers may keep the old file for up to 5 minutes.)

| Live URL | What it is | Who loads it |
| --- | --- | --- |
| `https://ui.kaileow.com/theme/kai.css` | The theme: tokens + component overrides | React 19 sites (they ship Astryx's base CSS themselves) |
| `https://ui.kaileow.com/theme/kai.standalone.css` | Astryx reset + base + theme in one file | Every other site |
| `https://ui.kaileow.com/theme/fonts.css` | The brand fonts | Every site |
| `https://ui.kaileow.com/theme/manifest.json` | What is live right now (versions, `brandLink`) | Humans and agents |

## React 19 sites: Astryx components + live look

```bash
npm i @astryxdesign/core @stylexjs/stylex github:kaiwashere/kaidesignsystem#v0.2.0
```

In the HTML `<head>` (in Next.js: `app/layout.tsx`):

```html
<link rel="stylesheet" href="https://ui.kaileow.com/theme/fonts.css" />
<link rel="stylesheet" href="https://ui.kaileow.com/theme/kai.css" />
```

In the app entry:

```tsx
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {kaiTheme} from '@kaiwashere/theme/built';
// Do NOT also import '@kaiwashere/theme/theme.css': that would be a frozen copy
// that can override the live one.

export function Root({children}) {
  return <Theme theme={kaiTheme} mode="system">{children}</Theme>;
}
```

The pinned package only provides the components and the theme's name and icons. The look comes
from the live CSS. Working example: `examples/react-live-theme/`. Run `npx @astryxdesign/cli init`
in the site once so agents there know Astryx.

## Any other site: CSS variables, live

Static HTML, Astro, Vue, Svelte, WordPress, React older than 19, etc. No install needed.

```html
<html data-astryx-theme="kai">
  <head>
    <link rel="stylesheet" href="https://ui.kaileow.com/theme/fonts.css" />
    <link rel="stylesheet" href="https://ui.kaileow.com/theme/kai.standalone.css" />
  </head>
```

Style with the tokens: `var(--color-accent)`, `var(--color-text-accent)` (accent as readable text),
`var(--color-background-body)`, `var(--color-text-primary)`, `var(--spacing-4)`,
`var(--radius-element)`, `var(--font-family-heading)`, and so on. Never hard-code colors or fonts,
or that part of the site won't follow theme updates. Example: `examples/plain-html-live.html`.
Color mode follows the OS; set `data-theme="light"` or `"dark"` on `<html>` to force one.

## Tell the site's agents

Paste [`docs/SITE_AGENT_NOTE.md`](SITE_AGENT_NOTE.md) into the site repo's `AGENTS.md` (and make sure
its `CLAUDE.md` loads it, e.g. a line `@AGENTS.md`). It tells coding agents working on that site
where its look comes from.

## Migrating an existing site

1. Add the live stylesheets (and, on React 19, the package + `<Theme>`).
2. Replace hard-coded colors, fonts, radii and spacing with the tokens.
3. On React 19 sites, swap hand-built buttons, inputs, cards, etc. for Astryx components.
4. Check light and dark mode.

## Trade-offs to know

- **One change, every site.** That's the point, but a mistake also reaches every site. Theme
  changes deploy only after CI passes, and reverting the commit on `main` rolls every site back.
- **Not live:** components, component variants and the Astryx core version come from each site's
  pinned package. Bump the tag (`#v0.3.0`) for those.
- **Offline or blocked ui.kaileow.com:** the site renders with Astryx defaults (unbranded) until it
  loads again.
