import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// KAI_THEME_ORIGIN lets a test point the live theme at a local server.
const origin = process.env.KAI_THEME_ORIGIN ?? "https://ui.kaileow.com";

export default defineConfig({
  root: __dirname,
  plugins: [
    react(),
    {
      name: "kai-theme-origin",
      transformIndexHtml: (html) =>
        html.replaceAll("%KAI_THEME_ORIGIN%", origin),
    },
  ],
  build: { outDir: "dist", emptyOutDir: true },
});
