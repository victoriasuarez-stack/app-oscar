import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

const icon = (size: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#0f766e"/><text x="50%" y="52%" font-size="${size * 0.5}" text-anchor="middle" dominant-baseline="central">💪</text></svg>`
  )}`;

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [],
      manifest: {
        name: "Mi Entrenamiento",
        short_name: "Entreno",
        description: "Plan de fuerza y cardio de 6 meses, con progreso y guía.",
        lang: "es-AR",
        display: "standalone",
        background_color: "#f1f5f9",
        theme_color: "#0f766e",
        start_url: ".",
        icons: [
          { src: icon(192), sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
          { src: icon(512), sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" },
        ],
      },
      workbox: {
        navigateFallback: "index.html",
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
      },
    }),
  ],
});
