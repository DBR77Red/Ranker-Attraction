import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// Injects the Search Atlas OTTO pixel only where OTTO_UUID is set, so local and
// preview builds stay clean and each environment can use its own OTTO project.
// Read at build time: changing the variable requires a redeploy.
function ottoPixel(): Plugin {
  const uuid = process.env.OTTO_UUID?.trim();
  return {
    name: "otto-pixel",
    transformIndexHtml: () =>
      uuid
        ? [
            {
              tag: "script",
              injectTo: "head",
              attrs: {
                nowprocket: true,
                "nitro-exclude": true,
                type: "text/javascript",
                id: "sa-dynamic-optimization",
                "data-uuid": uuid,
                src: "https://dashboard.searchatlas.com/scripts/dynamic_optimization.js",
              },
            },
          ]
        : [],
  };
}

export default defineConfig({
  plugins: [
    react(),
    ottoPixel(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
