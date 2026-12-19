# ArchTect documentation site

The source of [archstudio.io](https://archstudio.io), built with [Astro Starlight](https://starlight.astro.build).

## Run it locally

You need Node.js 22.12 or later. From this folder:

| Command | What it does |
|---|---|
| `npm install` | Installs the dependencies |
| `npm run dev` | Starts the site at `localhost:4321` |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |

## Publish

Pushing to `main` publishes the site to GitHub Pages when the push changes `docs/`. The workflow is [deploy.yml](../.github/workflows/deploy.yml).

## Where things are

| Path | Content |
|---|---|
| `src/content/docs/` | The pages; each file becomes a route |
| `src/components/HeroDiagram.astro` | The diagram on the home page |
| `src/styles/custom.css` | Colours and home page styles |
| `astro.config.mjs` | Sidebar and site settings |
| `public/images/screenshots/` | Screenshots used in the pages |
| `public/assets/themes/`, `public/assets/icons/` | Published themes and icons |

## Update the home page diagram

It shows SVG exports of the **Basic Web App** example, Landscape view, from [archstudio.dev](https://archstudio.dev). Export it as animated and static SVG, with the canvas both dark and light, and replace the four files in `public/assets/hero/`.

## Published themes and icons

Diagrams load these files by address, so do not change or remove a published version. Add a new version folder instead.

The icons belong to their owners. When you add third-party material, update `../THIRD-PARTY-NOTICES.md` and its copy in `public/`.
