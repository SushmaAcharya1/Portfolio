import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";

const root = process.cwd();
const output = path.join(root, "dist");
const base = "/Portfolio";
const snapshot = JSON.parse(await readFile(path.join(root, "src/modules/content/data/portfolio-public.json"), "utf8"));
const routes = [
  "/",
  "/about",
  "/journey",
  "/projects",
  ...snapshot.projects.map((project) => `/projects/${project.slug}`),
  "/publications",
  "/achievements",
  "/blog",
  "/cv",
  ...snapshot.blogs.map((blog) => `/blog/${blog.slug}`),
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
  const homepageIntro = snapshot.content.aboutPage.heroParagraphs?.[0] ?? "";
  const description = homepageIntro
    .split(/(?<=[.!?])\s+/)[0]
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;");
  const template = builtTemplate
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "")
    .replace(/<html([^>]*)>/i, '<html$1 data-theme="sunrise">')
    .replace(/<title>[^<]*<\/title>/i, `<title>${snapshot.profile.name} | Portfolio</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`);

  async function writeRoute(route, destination = route) {
    const location = route === "/about" ? "/" : route;
    const markup = renderToStaticMarkup(
      createElement(StaticRouter, { basename: base, location: `${base}${location}` }, createElement(App)),
    );
    const routeMarkup = markup.replaceAll('src="/', `src="${base}/`);
    const html = template.replace('<div id="root"></div>', `<div id="root">${routeMarkup}</div>`);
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
  await cp(path.resolve(root, "src/modules/admin"), path.join(output, "admin"), { recursive: true, force: true });

  const assets = path.join(output, "assets");
  for (const file of await readdir(assets)) {
    if (/\.map$/i.test(file)) {
      await rm(path.join(assets, file), { force: true });
    }
  }
  await rm(path.join(output, ".vite"), { recursive: true, force: true });
  console.log(`Prerendered ${routes.length} public routes with interactive React assets.`);
} finally {
  await vite.close();
}
