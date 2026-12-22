// Bundles Astryx's reset + base CSS with the compiled Kai theme into one file,
// so a site that is not React 19 can use the whole token system with one <link>.
//   node scripts/build-standalone.mjs           write dist/kai.standalone.css
//   node scripts/build-standalone.mjs --check   fail if it is out of date
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const parts = [
  require.resolve("@astryxdesign/core/reset.css"),
  require.resolve("@astryxdesign/core/astryx.css"),
  new URL("../dist/kai.css", import.meta.url).pathname,
];
const header =
  "/* Kai theme, standalone build: Astryx reset + base + kai theme. Generated, do not edit. */\n";
const output = header + parts.map((p) => readFileSync(p, "utf8")).join("\n");
const target = new URL("../dist/kai.standalone.css", import.meta.url);

if (process.argv.includes("--check")) {
  if (!existsSync(target) || readFileSync(target, "utf8") !== output) {
    console.error(
      "[stale] dist/kai.standalone.css is out of date: run npm run build",
    );
    process.exit(1);
  }
  console.log("[ok] dist/kai.standalone.css is up to date");
} else {
  writeFileSync(target, output);
  console.log("[ok] dist/kai.standalone.css");
}
