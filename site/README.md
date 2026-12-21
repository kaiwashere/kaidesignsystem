# ui.kaileow.com: theme customizer

A public, static site for designing an Astryx theme by hand, previewing it on
common components in light and dark mode, and sharing it as a link.

## How saving works

There is no backend. All settings are encoded into the URL hash:

```
https://ui.kaileow.com/#1.eyJhIjoiI0UwNDU3QiIsInAiOiJwaWxsIn0
```

- Only values that differ from the defaults are stored, under short keys, so links stay short.
- `1.` is the format version. Never rename a key in `src/settings.ts`: old links depend on it.
- A broken or unknown link falls back to the defaults.
- Because it's a hash, any static host works with no rewrite rules.

## Develop

From the repo root:

```bash
npm run site:dev
```

```bash
npm run site:build
```

The build lands in `site/dist/`.

## Files

| File | What it does |
| --- | --- |
| `src/settings.ts` | The settings model, defaults, and URL encode/decode |
| `src/buildTheme.ts` | Settings to a live Astryx theme (`defineTheme`, extends neutral) |
| `src/Controls.tsx` | The customizer panel |
| `src/Preview.tsx` | The component showcase |
| `src/exportCode.ts` | "Export code": a ready-to-paste theme file |
| `src/fonts.ts` | Curated Google Fonts and on-demand loading |

## Deploy

Hosted on Cloudflare as a static-assets Worker (`wrangler.jsonc` at the repo root),
on the custom domain `ui.kaileow.com`. From the repo root, logged in to wrangler:

```bash
npm run site:deploy
```

That builds `site/dist` and runs `wrangler deploy`, which uploads the files and keeps
the `ui.kaileow.com` custom domain (and its DNS record) attached.
