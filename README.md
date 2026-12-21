# Kai design system

My theme for [Astryx](https://github.com/meta/astryx), Meta's open-source React design system.
One package, used by every site I build.

Astryx itself is **not forked**. Sites install `@astryxdesign/core` from npm, and this repo
supplies the theme that makes it look like mine. Upgrading Astryx is a version bump.

## Change the look

1. Edit **`src/brand.ts`**: accent, page background, fonts, type scale, corner radius, motion.
2. If you changed fonts, update the Google Fonts URL in **`fonts.css`**.
3. For component-specific tweaks (e.g. pill buttons), use `components` in `src/kaiTheme.ts`.
   `npx astryx component Button --detail full` lists what each component exposes.
4. `npm run dev` opens the preview: light and dark side by side, hot-reloading.
5. `npm run build`, commit (including `dist/`), and tag a version.

## What gets shipped

| Export | Use it for |
| --- | --- |
| `@kaiwashere/theme/built` + `@kaiwashere/theme/theme.css` | React 19 sites (production, SSR-safe) |
| `@kaiwashere/theme` | The theme source object (dev, or to extend it again) |
| `@kaiwashere/theme/standalone.css` | Any non-React-19 site: all tokens as CSS variables in one file |
| `@kaiwashere/theme/fonts.css` | Loads the brand fonts |

See **[docs/ADOPTING.md](docs/ADOPTING.md)** for how to add it to a site.

## Theme customizer (ui.kaileow.com)

`site/` is a public web app for designing a theme visually and sharing it as a link.
See [site/README.md](site/README.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Preview app at localhost:5173 |
| `npm run build` | Compile theme CSS/JS, source types, and standalone CSS into `dist/` |
| `npm run check` | Fail if `dist/` is stale or types break (runs in CI) |
| `npm run site:dev` | Theme customizer at localhost:5173 |
| `npm run site:build` | Build the customizer into `site/dist/` |

## Upgrading Astryx

```bash
npm i -D @astryxdesign/core@latest @astryxdesign/cli@latest && npm i @astryxdesign/theme-neutral@latest
```

Then `npm run build`, look at the preview, and bump this package's version.
