import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => {
  const environment = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env;
  const repositoryName = environment?.GITHUB_REPOSITORY?.split("/")[1] || "prot";
  return {
    base: command === "build" ? `/${repositoryName}/` : "/",
    plugins: [react()],
    build: { manifest: true },
    server: {
      port: 5173,
    },
  };
});

