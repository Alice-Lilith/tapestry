import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  root: "site",
  plugins: [react(), tailwindcss()],
  server: { host: true, allowedHosts: true },
  build: { outDir: "../dist", emptyOutDir: true },
  test: {
    root: ".",
    environment: "jsdom",
    setupFiles: ["@testing-library/jest-dom/vitest"],
  },
});
