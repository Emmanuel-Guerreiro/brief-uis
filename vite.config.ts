import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
      "@music/shared-types": path.resolve(__dirname, "lib/shared-types.ts"),
    },
  },
  server: {
    port: 5173,
  },
});
