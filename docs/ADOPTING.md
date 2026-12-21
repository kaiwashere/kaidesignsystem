# Adding the Kai theme to a site

## 1. Install

The package is installed straight from this GitHub repo (`dist/` is committed). Pin a tag:

```bash
npm i github:kaiwashere/kaidesignsystem#v0.1.0
```

The repo is private, so the machine or CI doing the install needs GitHub access
(SSH key or a token). Later we can publish to GitHub Packages or npm instead.

## 2a. React 19 sites: full Astryx components

```bash
npm i @astryxdesign/core @stylexjs/stylex
```

In the app entry (e.g. `main.tsx`, or `app/layout.tsx` in Next.js):

```tsx
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@kaiwashere/theme/theme.css';
import '@kaiwashere/theme/fonts.css';
import {Theme} from '@astryxdesign/core/theme';
import {kaiTheme} from '@kaiwashere/theme/built';

export function Root({children}) {
  return <Theme theme={kaiTheme} mode="system">{children}</Theme>;
}
```

Then build with Astryx components (`import {Button} from '@astryxdesign/core/Button'`).
Run `npx @astryxdesign/cli init` in the site once so AI agents there know Astryx too.

## 2b. Any other site: CSS variables only

Static HTML, Astro, Vue, Svelte, WordPress, React older than 19, etc.
Astryx components won't run here, but every design token will.

```html
<html data-astryx-theme="kai">
  <head>
    <link rel="stylesheet" href="node_modules/@kaiwashere/theme/fonts.css" />
    <link rel="stylesheet" href="node_modules/@kaiwashere/theme/dist/kai.standalone.css" />
  </head>
```

Or with a bundler: `import '@kaiwashere/theme/standalone.css'`.

Then style with the tokens: `var(--color-accent)`, `var(--color-background-body)`,
`var(--color-text-primary)`, `var(--spacing-4)`, `var(--radius-element)`,
`var(--font-family-heading)`, and so on. See `examples/plain-html.html`.
Color mode follows the OS; set `data-theme="light"` or `"dark"` on `<html>` to force one.

## 3. Migrating an existing site

1. Install as above and add the stylesheets.
2. Replace hard-coded colors, fonts, radii and spacing with the tokens.
3. On React 19 sites, swap hand-built buttons, inputs, cards, etc. for Astryx components.
4. Check light and dark mode.

## Staying in sync

When the theme changes here, bump the tag in each site (`npm i github:kaiwashere/kaidesignsystem#v0.2.0`).
