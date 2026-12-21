# Kai design system

My theme for [Astryx](https://github.com/meta/astryx), Meta's open-source React design system.
One package, used by every site I build.

Astryx itself is **not forked**. Sites install `@astryxdesign/core` from npm, and this repo
supplies the theme that makes it look like mine. Upgrading Astryx is a version bump.

## Change the look

The brand is designed visually at **[ui.kaileow.com](https://ui.kaileow.com)** and stored as a link.
`src/brand.ts` holds the current one (`BRAND_LINK`); open it to see and tweak the live theme.

1. Open `BRAND_LINK`, adjust anything, and copy the new link.
2. Import it. This rewrites `src/brand.ts` and `fonts.css`:
   ```bash
   npm run brand:import -- "https://ui.kaileow.com/#1...."
   ```
3. `npm run build`, check `npm run dev`, then commit (including `dist/`) and tag a version.

The package and the customizer build the theme with the same code (`src/themeFromSettings.ts`),
so sites look exactly like the customizer did. For component-specific tweaks beyond the
customizer's controls, add `components` overrides in `src/kaiTheme.ts`
(`npx astryx component Button --detail full` lists what each component exposes).

**Accessibility:** a light accent (like orange) can't be read as text. The builder keeps the
exact accent for fills such as buttons, and derives a darker shade of the same hue for
`--color-text-accent` (links, accent copy) so it meets WCAG AA 4.5:1.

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
