import {defineConfig} from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: false, // dist/ also holds the astryx theme build output
  external: ['@astryxdesign/core', '@astryxdesign/theme-neutral', 'react'],
});
