# Sushma Acharya Portfolio

The public pages are pre-rendered HTML and CSS from the React/Vite design used on the local site. The separate `/admin/` page uses JavaScript to save content through GitHub’s API; Pages does not run a Python backend.

## Local preview

```sh
cd frontend
npm ci
npm run dev
```

The local preview is available at <http://localhost:5173/>. Public content is stored in [`frontend/src/data/portfolio-public.json`](frontend/src/data/portfolio-public.json), so the preview does not need the FastAPI service.

## Publish on GitHub Pages

The `Publish portfolio` workflow builds the HTML/CSS artifact and deploys it whenever `main` changes. The Pages source is GitHub Actions.

- Repository: <https://github.com/Sushmaac777/prot>
- Website: <https://sushmaac777.github.io/prot/>

Open the hosted website’s `/admin/` page to edit content. Create a fine-grained GitHub token scoped to this repository with **Contents: read and write**, then connect it in the editor. The token stays in memory until sign-out or closing the tab. Saving commits `frontend/src/data/portfolio-public.json` to `main`; the Pages workflow rebuilds the site. The contact form opens an email draft.

The old CMS renderer and local backend files remain in the repository but are not used by the GitHub Pages workflow.
