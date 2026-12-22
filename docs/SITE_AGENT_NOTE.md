<!-- Paste this section into the site's AGENTS.md. Source: kaiwashere/kaidesignsystem docs/SITE_AGENT_NOTE.md -->
## Design system: this site uses the LIVE Kai theme

This site's look (colors, fonts, corners, spacing, motion) is **not defined in this repo**. It loads
at runtime from `https://ui.kaileow.com/theme/*`, which is published from the
`kaiwashere/kaidesignsystem` repo. Every one of Kai's sites shares it.

- **To change the look, change it in `kaiwashere/kaidesignsystem`, not here.** Recommend that to the
  user. A change there restyles all of Kai's sites at once, which is intended. Only make a
  site-specific override here if the user explicitly wants this site to differ, and keep it small.
- **Never hard-code colors, fonts, radii or spacing.** Use the theme's tokens (`var(--color-accent)`,
  `var(--color-text-accent)`, `var(--spacing-4)`, `var(--radius-element)`, ...) or Astryx component
  props, so the site keeps following theme updates.
- **Don't remove or self-host** the `ui.kaileow.com/theme/*` stylesheet links, and don't add a local
  copy of the theme CSS (e.g. `@kaiwashere/theme/theme.css`): a frozen copy stops updates.
- Keep `data-astryx-theme="kai"` (plain sites) or `<Theme theme={kaiTheme}>` (React) in place.
- What's live right now: `https://ui.kaileow.com/theme/manifest.json`. Setup details:
  `docs/ADOPTING.md` in `kaiwashere/kaidesignsystem`.
