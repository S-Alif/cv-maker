# CvMaker

A free, open source CV maker that runs entirely in your browser. You fill in your details once, build as many CVs as you like, and print them to PDF. There is no account, no server and no database. Everything you enter stays on your device.

CvMaker is free to use. If you find it offered anywhere for money, it did not come from the author. The free notice in the footer is part of the app on purpose.

## Contents

- [Status](#status)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Settings you need to edit](#settings-you-need-to-edit)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Pages and routes](#pages-and-routes)
- [Colors and fonts](#colors-and-fonts)
- [Adding a page](#adding-a-page)
- [Hosting](#hosting)
- [Code style](#code-style)
- [More documentation](#more-documentation)
- [License](#license)

## Status

The app is under development. What exists today:

- the app shell: public and app layouts, route table, design colors, free notice
- an empty page for every route not listed below
- the data layer: schemas, browser storage, backup export and restore
- the master profile page, with every section type, autosave and undo
- My CVs: create from a starting point, rename, duplicate, save a fixed copy, delete
- the CV editor: choose sections and entries, order them, reword text for one CV
- live preview, seven templates (Ledger, Plain, Dense, Sidebar, Banner, Timeline, Editorial), thumbnails and print to PDF
- public pages: Home, Templates gallery with real examples, a page for each template, About, Privacy
- Settings: storage status, backup and restore, raw data download, remove unused photos, delete all data
- the Style tab: accent color, size and spacing, photo upload. Every template has its own fonts
- a print test that checks PDF output

## Requirements

- Node 22.22.0 or newer
- npm
- For the print test only, Chromium for Playwright (`npx playwright install chromium`). The `pdftoppm` and `pdftotext` tools make it check more, and it skips those checks without them.

## Getting started

```
git clone <your repo url>
cd cv-maker
npm install
npm run dev
```

The app opens at http://localhost:5173. Run `npm test` to check everything is working.

## Settings you need to edit

Open `lib/constants/SITE.js` and fill in:

| Setting | What to put |
|---|---|
| `githubUrl` | the address of your GitHub repository. The footer notice links to it |
| `siteUrl` | the address of your live site. Used for canonical links and the sitemap |
| `name` | the product name. Change it here and the notice and titles follow |

While `githubUrl` is empty, the notice shows "Get it on GitHub" as plain text instead of a broken link.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | starts the development server |
| `npm run build` | builds the static site into `build/client` |
| `npm test` | runs the unit tests |
| `npm run test:print` | prints a sample CV to PDF in Chromium and checks the result |

## Project structure

```
app/                 pages and routing
    root.jsx             html shell, skip link, error screen
    routes.js            the route table
    app.css              Tailwind, fonts and color tokens
    routes/              one file per page
components/          interface pieces, grouped by feature
    cvs/                 My CVs list and the CV editor (content, preview, print)
    public/              pieces of the public pages (template examples, page frame)
    settings/            the cards on the Settings page
    templates/           the CV templates and the pieces they share
    layout/              public layout, app layout, free notice
    profile/             the master profile editor and its dialog
    ui/                  buttons, text fields, confirm dialog
lib/                 logic with no screens
    constants/           SITE, ROUTES, SECTION_TYPES, SECTION_FIELDS, STORAGE, CV_DEFAULTS
    cv/                  CV creation, edits, resolving a CV, the document templates draw, undo state
    templates/           theme values for templates
    hooks/               React hooks
    profile/             profile editing logic, undo state, example data
    validators/          Zod schemas for all saved data
    storage/             browser storage and backup
    utils/               small helpers: safe links, base64, file download
tests/               unit tests and the print test
docs/                detailed documentation
```

Rules for where things go:

- No `src` folder.
- Pages and components are `.jsx`. Everything else is `.js`.
- File names are lowercase with dashes, such as `app-layout.jsx`. Constants files are UPPER_SNAKE_CASE, such as `SITE.js`.

## Pages and routes

Public pages are prerendered to HTML so search engines can read them. App pages run only in the browser and are marked `noindex`.

| Page | Route | Rendering |
|---|---|---|
| Home | `/` | prerendered |
| Templates | `/templates` and `/templates/:slug` | prerendered |
| About | `/about` | prerendered |
| Privacy | `/privacy` | prerendered |
| Profile | `/app/profile` | browser only |
| My CVs | `/app/cvs` | browser only |
| CV editor | `/app/cvs/:cvId` | browser only |
| Settings | `/app/settings` | browser only |
| Not found | any other address | browser only |

All path strings live in `lib/constants/ROUTES.js`.

## Colors and fonts

Every color is defined once in `app/app.css` and becomes a Tailwind class. The app is light only.

| Class | Use |
|---|---|
| `bg-page`, `bg-panel`, `bg-soft`, `bg-desk` | backgrounds: page, cards, quiet areas, the desk behind the CV |
| `border-hairline`, `border-edge` | dividers and form control borders |
| `text-ink`, `text-ink-2`, `text-ink-3` | text, from strongest to quietest |
| `bg-accent`, `bg-accent-dark`, `bg-tint` | the green accent, its hover state and its light tint |
| `text-error`, `bg-note`, `text-note-ink` | errors and notes |
| `bg-warm-page`, `text-warm-ink`, `text-warm-soft`, `border-warm-hairline` | the warmer set used on public pages |

The interface uses Instrument Sans, and the home page headline uses Newsreader. CV templates use Gelasio and Ubuntu Sans, see `docs/templates.md`. Fonts are installed from Fontsource and served from your own site, so no request goes to Google.

## Adding a page

1. Create `app/routes/my-page.jsx` with a default component and a `meta` function.
2. Add one line to `app/routes.js`, inside the public or the app layout.
3. Add the path to `lib/constants/ROUTES.js`. A public page with a fixed address also goes in `PRERENDER_PATHS`.
4. Pages under `/app` must return `{ name: "robots", content: "noindex" }` from `meta`.

## Hosting

### GitHub Pages

The repository has a workflow (`.github/workflows/deploy.yml`) that tests, builds and publishes the site on every push to `main`.

1. Push the project to GitHub, on the `main` branch.
2. Open the repository, then Settings, Pages. Under Build and deployment, set Source to GitHub Actions.
3. Push a commit, or run the workflow by hand from the Actions tab. When it finishes, the site is at `https://<your-user>.github.io/<repository-name>/`.

The workflow builds with `BASE_PATH` set to `/<repository-name>/`, because GitHub serves a project from that folder. With a custom domain, or a repository called `<your-user>.github.io`, remove that variable from the workflow so the site builds for the root. It also copies `__spa-fallback.html` to `404.html`, which is how GitHub Pages opens an address such as `/app/cvs/some-id` after a refresh.

### Other static hosts

`public/robots.txt` lets search engines index the public pages and keeps them out of `/app`. Add a `Sitemap:` line to it once `siteUrl` in `lib/constants/SITE.js` is set.

The site builds to plain static files, so any static host works.

1. Run `npm run build`.
2. Upload the contents of `build/client`.
3. Set the host's "not found" rule to serve `__spa-fallback.html`. Without it, refreshing an address such as `/app/cvs/some-id` shows a 404.

## Code style

- JavaScript only, no TypeScript.
- 4 space indent, double quotes, no semicolons, no trailing commas.
- A component with more than two props puts one prop per line. An object with more than one key puts one key per line.
- Every file, function and component has a comment. In `.jsx` files, short comments mark the parts of a screen, such as "app bar" or "page content".

## More documentation

| Document | What it covers |
|---|---|
| [docs/public-pages.md](docs/public-pages.md) | the public pages, template pages, where to change wording |
| [docs/templates.md](docs/templates.md) | how a CV becomes a page, the document templates read, adding a template, print rules |
| [docs/cvs.md](docs/cvs.md) | how a CV is stored, linked and fixed copies, text edits, undo, and how to change the editor |
| [docs/profile.md](docs/profile.md) | the master profile editor: how it saves, undo, text rules, and how to change the form |
| [docs/storage.md](docs/storage.md) | what is saved in the browser, how to read and write it, and the backup file |
| [docs/print-testing.md](docs/print-testing.md) | the PDF print test, its rules, and what to check by hand |

## License

MIT, see [LICENSE](LICENSE).
