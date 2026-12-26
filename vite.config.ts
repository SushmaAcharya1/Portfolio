import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/prot/" : "/",
  plugins: [react()],
  build: { manifest: true },
  server: {
    port: 5173,
  },
}));

