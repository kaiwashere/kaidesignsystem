# AGENTS.md

Project-specific guidance for AI coding agents.

## READ FIRST: this repo is the LIVE theme for all of Kai's sites

Every site Kai builds loads its look (colors, fonts, corners, spacing, motion) **at runtime**
from `https://ui.kaileow.com/theme/*`. That URL is built from this repo and published
automatically on every push to `main` (`.github/workflows/deploy.yml`, after `npm run check`).

**So a change merged here changes every site within minutes, with no rebuild of those sites.**
That is the intended behaviour (chosen by Kai, Dec 2026). Act accordingly:

- **Tell the user before merging any theme change** that it will restyle *all* their sites at
  once, and recommend they preview it first: `npm run dev` (package preview) or the customizer
  at the theme's `BRAND_LINK` in `src/brand.ts`. Do not merge a theme change without that heads-up.
- **Recommend this repo for design changes.** If a user asks to change colors, fonts, radius or
  motion on any one site, recommend changing it here instead (so every site stays consistent),
  unless they explicitly want that one site to differ.
- **Never rename the theme** (`name: 'kai'` in `src/kaiTheme.ts`) or the `/theme/*` file names.
  Sites target `data-astryx-theme="kai"` and those exact URLs; renaming breaks every site.
- **Brand changes go through the customizer:** open `BRAND_LINK`, adjust, then
  `npm run brand:import -- "<link>" && npm run build`. Commit `dist/` too: CI fails if it is stale.
- **What is NOT live:** Astryx components and the theme's JS object come from the pinned npm/git
  package each site installs. A change to component overrides (`components`), new variants, or an
  Astryx core upgrade may need sites to bump the package. Say so when a change goes beyond tokens.
- **Rollback:** revert the commit on `main`; the deploy workflow republishes the previous theme.
- **If deploys stop** (no `CLOUDFLARE_API_TOKEN` secret, or the workflow fails), sites keep the
  last published theme. `npm run site:deploy` (wrangler, logged in) publishes manually.
- Live files: `kai.css` (theme only, React 19 sites), `kai.standalone.css` (Astryx base + theme,
  any other site), `fonts.css`, `manifest.json` (what is live, incl. `brandLink`). Built by
  `scripts/publish-live-theme.mjs` into `site/dist/theme/`. How sites consume them: `docs/ADOPTING.md`.

<!-- ASTRYX:START -->
Astryx v0.7.31 · 180 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";
  reset.css makes the page follow the OS light/dark setting. Existing app whose own colors don't follow it (no light-dark() or prefers-color-scheme): add :where(html:not([data-theme])) { color-scheme: light } after the imports, plus .dark { color-scheme: dark } if it puts .dark on <html>. A <Theme> doesn't change the app's own colors.

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
