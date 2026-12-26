# Sushma Acharya Portfolio

The public pages are pre-rendered HTML and CSS from the React/Vite design used on the local site. The separate `/admin/` page uses JavaScript to save content through GitHub’s API; Pages does not run a Python backend.

## Local preview

```sh
cd frontend
npm ci
npm run dev
```

The local preview is available at <http://localhost:5173/>. Public content is stored in [`frontend/src/modules/content/data/portfolio-public.json`](frontend/src/modules/content/data/portfolio-public.json).

## Architecture

The frontend is a modular monolith. Business areas live under `frontend/src/modules/` (`profile`, `projects`, `publications`, `experience`, `skills`, `blog`, `journey`, `achievements`, `home`, `site`, and `content`). Each module exposes its supported API, types, and pages from `index.ts`; other modules import through that public entry point. Cross-cutting UI, theme, hooks, and generic utilities live under `frontend/src/shared/` and are exported by `shared/index.ts`.

The app entry and provider wiring stay in `frontend/src/App.tsx`; route registration lives in the `site` module. The build and GitHub Pages workflow remain rooted in `frontend/`.

## Publish on GitHub Pages

The `Publish portfolio` workflow builds the HTML/CSS artifact and deploys it whenever `main` changes. The Pages source is GitHub Actions.

- Repository: <https://github.com/Sushmaac777/prot>
- Website: <https://sushmaac777.github.io/prot/>

Open the hosted website’s `/admin/` page to edit content. Create a fine-grained GitHub token scoped to this repository with **Contents: read and write**, then connect it in the editor. The token stays in memory until sign-out or closing the tab. Saving commits `frontend/src/modules/content/data/portfolio-public.json` to `main`; the Pages workflow rebuilds the site. The contact form opens an email draft.
