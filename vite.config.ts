import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      filename: "service-worker.js",
      manifest: false,
      workbox: {
        navigateFallbackDenylist: [/^\/_/, /\/[^/?]+\.[^/]+$/],
        globPatterns: ["**/*.{js,css,html,ico,png,svg,mp3,wav}"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024
      }
    })
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});
