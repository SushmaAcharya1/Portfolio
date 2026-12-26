# Sushma Acharya Portfolio

The GitHub Pages site is the HTML and CSS rendering of the React/Vite design used on the local site. The build writes complete pages for each route and removes the JavaScript bundle before deployment.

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

To update public content, edit `frontend/src/data/portfolio-public.json`, commit the change, and push to `main`. The contact form opens an email draft. The backend admin editor is not part of the Pages site.

The old CMS renderer and local backend files remain in the repository but are not used by the GitHub Pages workflow.
