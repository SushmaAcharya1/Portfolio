# Sushma Acharya Portfolio

The public pages are pre-rendered HTML and CSS and load the React bundle for interactive controls. The `/admin/` editor saves portfolio changes through GitHub’s API.

## Local preview

```sh
npm ci
npm run dev
```

## Architecture

The project is a modular monolith. Business areas live under `src/modules/` (`profile`, `projects`, `publications`, `experience`, `skills`, `blog`, `journey`, `achievements`, `home`, `site`, and `content`). Modules expose their public interface from `index.ts`; other modules import through that entry point. Experience records remain available to the home-page highlights, but there is no standalone Experience page. Cross-cutting UI, theme, hooks, and generic utilities live under `src/shared/` and are exported by `shared/index.ts`. The content editor is in `src/modules/admin/` and is copied to `/admin/` in the static build.

The app entry and provider wiring stay in `src/App.tsx`; route registration lives in the `site` module. The Vite app, build scripts, and GitHub Pages workflow run from the project root. The Pages build targets `/prot/`, and the admin editor saves to `Sushmaac777/prot` on `main`. There is no runtime backend; the admin editor saves content directly to GitHub’s API.

## Publish on GitHub Pages

The `Publish portfolio` workflow builds the HTML/CSS artifact and deploys it whenever `main` changes. The Pages source is GitHub Actions.

- Repository: <https://github.com/Sushmaac777/prot>
- Website: <https://sushmaac777.github.io/prot/>

Open the hosted website’s `/admin/` page to edit content. Create a fine-grained GitHub token scoped to this repository with **Contents: read and write**, then connect it in the editor. The token stays in memory until sign-out or closing the tab. Saving commits `src/modules/content/data/portfolio-public.json` to `main`; the Pages workflow rebuilds the site. The contact form opens an email draft.

## License & Usage

The source code and design structure of this portfolio are licensed under the [MIT License](LICENSE).

**Personal Content Exclusion:** All personal data, photographs, resume/CV files, biographical text, and project write-ups are **Copyright © 2026 Sushma Acharya. All Rights Reserved.** You may fork or adapt the code template for your own portfolio, provided you replace all personal content, images, and identifying information with your own.
