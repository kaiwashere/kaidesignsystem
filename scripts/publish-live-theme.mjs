// Copies the compiled theme into the ui.kaileow.com build so it is served at
// stable URLs that every site loads at runtime ("live theme"):
//
//   https://ui.kaileow.com/theme/kai.css             theme only (React 19 sites)
//   https://ui.kaileow.com/theme/kai.standalone.css  Astryx base + theme (any other site)
//   https://ui.kaileow.com/theme/fonts.css           brand fonts
//   https://ui.kaileow.com/theme/manifest.json       what is live, for humans and agents
//
// Run after `vite build` (npm run site:build does both).
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const out = new URL("site/dist/theme/", root);
mkdirSync(out, { recursive: true });

const files = {
  "kai.css": "dist/kai.css",
  "kai.standalone.css": "dist/kai.standalone.css",
  "fonts.css": "fonts.css",
};
for (const [name, src] of Object.entries(files))
  copyFileSync(new URL(src, root), new URL(name, out));

const brandSource = readFileSync(new URL("src/brand.ts", root), "utf8");
const brandLink = brandSource.match(/BRAND_LINK = '([^']+)'/)?.[1] ?? null;
const pkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
const corePkg = JSON.parse(
  readFileSync(
    new URL("node_modules/@astryxdesign/core/package.json", root),
    "utf8",
  ),
);

writeFileSync(
  new URL("manifest.json", out),
  JSON.stringify(
    {
      theme: "kai",
      attribute: 'data-astryx-theme="kai"',
      packageVersion: pkg.version,
      astryxCore: corePkg.version,
      brandLink,
      files: Object.keys(files).map((f) => `https://ui.kaileow.com/theme/${f}`),
    },
    null,
    2,
  ) + "\n",
);

// Cloudflare static-asset headers. Short cache so a published change shows up
// on every site within minutes; CORS open because any of Kai's sites may load it.
writeFileSync(
  new URL("site/dist/_headers", root),
  `/theme/*
  Cache-Control: public, max-age=300, stale-while-revalidate=86400
  Access-Control-Allow-Origin: *
  X-Content-Type-Options: nosniff
`,
);

console.log(
  "[ok] live theme copied to site/dist/theme/ (kai.css, kai.standalone.css, fonts.css, manifest.json)",
);
