import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";

const root = process.cwd();
const output = path.join(root, "dist");
const githubRepository = process.env.GITHUB_REPOSITORY;
const repositoryName = githubRepository?.split("/")[1] || "prot";
const base = `/${repositoryName}`;
const snapshot = JSON.parse(await readFile(path.join(root, "src/modules/content/data/portfolio-public.json"), "utf8"));
const routes = [
  "/",
  "/about",
  "/journey",
  "/projects",
  ...snapshot.projects.map((project) => `/projects/${project.slug}`),
  "/research",
  "/publications",
  "/experience",
  "/skills",
  "/achievements",
  "/blog",
  ...snapshot.blogs.map((blog) => `/blog/${blog.slug}`),
  "/contact",
];

const vite = await createServer({
  configFile: false,
  plugins: [react()],
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const builtTemplate = await readFile(path.join(output, "index.html"), "utf8");
  const description = snapshot.profile.summary.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
  const template = builtTemplate
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "")
    .replace(/<html([^>]*)>/i, '<html$1 data-theme="sunrise">')
    .replace(/<title>[^<]*<\/title>/i, `<title>${snapshot.profile.name} | Portfolio</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`);

  async function writeRoute(route, destination = route) {
    const location = route === "/about" ? "/" : route;
    const markup = renderToStaticMarkup(
      createElement(StaticRouter, { basename: base, location: `${base}${location}` }, createElement(App)),
    );
    const html = template
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
      .replaceAll('src="/', `src="${base}/`);
    const filePath = destination.endsWith(".html")
      ? path.join(output, destination.slice(1))
      : path.join(destination === "/" ? output : path.join(output, destination.slice(1)), "index.html");
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, html);
  }

  for (const route of routes) {
    await writeRoute(route);
  }
  await writeRoute("/missing-page", "/404.html");
  const adminOutput = path.join(output, "admin");
  await cp(path.resolve(root, "src/modules/admin"), adminOutput, { recursive: true, force: true });
  if (githubRepository) {
    const configPath = path.join(adminOutput, "config.json");
    const config = JSON.parse(await readFile(configPath, "utf8"));
    config.repository = githubRepository;
    config.branch = process.env.GITHUB_REF_NAME || config.branch;
    await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
  }

  const assets = path.join(output, "assets");
  for (const file of await readdir(assets)) {
    if (/\.(?:m?js|map)$/i.test(file)) {
      await rm(path.join(assets, file), { force: true });
    }
  }
  await rm(path.join(output, ".vite"), { recursive: true, force: true });
  console.log(`Prerendered ${routes.length} public routes as HTML and CSS.`);
} finally {
  await vite.close();
}
