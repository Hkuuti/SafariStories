import { defineConfig } from "vite";
import path from "path";

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    "BASE_PATH environment variable is required but was not provided.",
  );
}

export default defineConfig({
  base: basePath,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: path.resolve(import.meta.dirname, "index.html"),
        community: path.resolve(import.meta.dirname, "community.html"),
        acrossSevenLands: path.resolve(import.meta.dirname, "across-seven-lands.html"),
        storyFeatured: path.resolve(import.meta.dirname, "story-featured.html"),
        story1: path.resolve(import.meta.dirname, "story-1.html"),
        story2: path.resolve(import.meta.dirname, "story-2.html"),
        story3: path.resolve(import.meta.dirname, "story-3.html"),
        story4: path.resolve(import.meta.dirname, "story-4.html"),
        story5: path.resolve(import.meta.dirname, "story-5.html"),
        story6: path.resolve(import.meta.dirname, "story-6.html"),
      },
    },
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
