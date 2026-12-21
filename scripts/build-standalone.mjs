// Bundles Astryx's reset + base CSS with the compiled Kai theme into one file,
// so a site that is not React 19 can use the whole token system with one <link>.
import {readFileSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const parts = [
  require.resolve('@astryxdesign/core/reset.css'),
  require.resolve('@astryxdesign/core/astryx.css'),
  new URL('../dist/kai.css', import.meta.url).pathname,
];
const header = '/* Kai theme, standalone build: Astryx reset + base + kai theme. Generated, do not edit. */\n';
writeFileSync(
  new URL('../dist/kai.standalone.css', import.meta.url),
  header + parts.map((p) => readFileSync(p, 'utf8')).join('\n'),
);
console.log('[ok] dist/kai.standalone.css');
