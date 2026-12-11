# Public pages

The pages anyone can open without using the editor. They are prerendered to HTML at build time so search engines can read them, and they use the warm color ramp (`warm-*` colors in `app/app.css`) through `components/layout/public-layout.jsx`.

## Pages

| Page | Route | File |
|---|---|---|
| Home | `/` | `app/routes/home.jsx` |
| Templates gallery | `/templates` | `app/routes/templates.jsx` |
| One template | `/templates/:slug` | `app/routes/template-detail.jsx` |
| About | `/about` | `app/routes/about.jsx` |
| Privacy | `/privacy` | `app/routes/privacy.jsx` |

Guides (`/guides`, `/guides/:slug`) are not written yet.

## Shared pieces

| Path | What it is |
|---|---|
| `components/public/template-example.jsx` | a real template drawn with example details, scaled to its parent's width |
| `components/public/template-card.jsx` | one card of the gallery, links to the template page |
| `components/public/page-shell.jsx` | reading column with a large heading, used by About and Privacy. Also exports `TextSection` |
| `lib/constants/TEMPLATE_CATALOG.js` | id, name, type and wording of every template |
| `lib/templates/example-cv.js` | `createExampleCv(templateId)`, a CV using the example profile |

## Template pages

The slug in `/templates/:slug` is the template id. `PRERENDER_PATHS` in `lib/constants/ROUTES.js` adds one path for every template in the catalog, so a new template gets its page without any other change. The "Start a CV with this template" button links to `/app/cvs?template=<id>`, which opens the New CV dialog with that template chosen. An unknown slug shows a "Template not found" message and is marked `noindex`.

The examples on these pages use the same template components as the editor, so a template that changes in the editor changes here too.

## Changing wording

- Product name, GitHub and site addresses: `lib/constants/SITE.js`. Pages read from it.
- Template wording (description, best for, details): `TEMPLATE_CATALOG.js`.
- Home, About and Privacy text: the route files.
- The Privacy page must stay true to the code. If the app ever sends data anywhere, change that page first.

The examples are drawn at their real size and scaled with a css transform, so in the prerendered HTML they are empty frames until the page loads in the browser.
