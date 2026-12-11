import { defineConfig } from "vite";

export default defineConfig({
  build: {
    manifest: true,
    rollupOptions: { input: ["index.html", "workspace/index.html", "pricing/index.html"] },
  },
});
