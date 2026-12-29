# CVs

A CV does not hold its own copy of your details. It holds choices that point into the master profile: which sections, in what order, which entries, and any text reworded for that CV only. `lib/cv/cv-document.js` combines these choices with the content to make what templates draw, see `docs/templates.md`.

## Files

| Path | What it is |
|---|---|
| `app/routes/app-cvs.jsx` | the My CVs page |
| `app/routes/app-cv-editor.jsx` | the editor page. `CvProvider` is keyed by id so each CV starts clean |
| `components/cvs/cv-list.jsx` | loads all CVs, create, rename, duplicate, fixed copy, delete, notices |
| `components/cvs/cv-card.jsx` | one card of the grid: large thumbnail, name, kind, then Open on its own row and Rename, Duplicate, Fixed copy and Delete as labeled buttons below |
| `components/cvs/new-cv-dialog.jsx` | name, starting point and a template choice with real previews. Full screen on phones, a wide window on desktop. `/app/cvs?template=<id>` opens it with a template chosen |
| `components/cvs/cv-provider.jsx` | loads one CV, autosaves, `useCv()` gives access |
| `components/cvs/cv-editor-screen.jsx` | loading and error states, the top bar, the tabs (Content, Style, Template, Preview), the panels, the preview and the profile dialog. On `xl` screens it fills the window with a 32rem left column and the preview on the right, each scrolling on its own. Below `xl` the page scrolls and the tab bar sticks to the top |
| `components/cvs/cv-header.jsx` | the compact top bar: back, name (edited in place), linked or fixed badge, save status, undo, redo, "Edit master profile" |
| `components/cvs/cv-template-panel.jsx` | the Template tab: every template as a card with a thumbnail of this CV |
| `components/cvs/cv-preview-panel.jsx` | the preview side: paper size, print button and the live preview (never wider than 52rem), see `docs/templates.md` |
| `components/cvs/cv-style-panel.jsx` | the Style tab: color, spacing, photo, see `docs/templates.md` |
| `components/cvs/cv-content-panel.jsx` | the placed sections and "Add a section" |
| `components/cvs/cv-section-card.jsx` | one section: title, column, hide, move, remove |
| `components/cvs/cv-entry-chooser.jsx` | tick the entries a CV shows (radio for summary) |
| `components/cvs/cv-entry-editor.jsx` | edit the text of a chosen entry |
| `lib/cv/cv-factory.js` | creates a CV, a duplicate and a fixed copy |
| `lib/cv/cv-edits.js` | pure functions that change a CV |
| `lib/cv/cv-resolve.js` | turns a CV plus its source into sections with text applied |
| `lib/cv/section-info.js` | reads one section from a profile or snapshot |
| `lib/cv/cv-reducer.js` | editor state, undo and redo, save status |
| `lib/constants/CV_DEFAULTS.js` | starting points, default columns, single entry sections |

## Linked CVs and fixed copies

- A linked CV reads the master profile. Changing the profile changes the CV.
- A fixed copy has a `snapshot`: a full copy of the profile with the CV's rewording already written in. It never changes when the profile changes. Use it for a CV you have already sent.
- "Save fixed copy" makes a new fixed CV and leaves the original linked.
- A linked CV must not have a snapshot, and a fixed copy must have one. The schema checks this.

## Where an edit goes

`chooseEditTarget` in `lib/cv/cv-edits.js` decides:

| Case | Written to |
|---|---|
| fixed copy | the snapshot |
| "Only this CV" is on, or the field is already reworded | `overrides` of this CV |
| otherwise | the master profile |

Reworded fields are listed under the entry with a Reset button.

## Starting points

Beginner, Experienced and Blank are defined in `CV_DEFAULTS.js`. A section with no filled entry is left out, your own sections are added at the end, and a summary picks one entry. Skills, languages, interests and certificates start in the side column.

## Undo

Undo and redo here cover changes to this CV only, including the template, paper size, style and photo choices (50 steps, typing grouped). Text edits made through the master profile dialog use the profile's own undo.

## Saving

Autosave runs 800 ms after the last change and at once when the tab is hidden. If another tab saves CVs, a notice asks you to reload instead of overwriting.

## Changing things

- New starting point: add it to `STARTING_POINTS`.
- New CV action: add a pure function in `cv-edits.js`, test it in `tests/cv-logic.test.js`, call it with `edit(...)` from `useCv()`.
- Damaged saved CVs are hidden from the list, never changed or deleted. See `docs/storage.md`.

## Page widths

The signed in screens sit in `components/layout/app-layout.jsx`: a left sidebar on desktop (`lg` and up, 16rem wide, with the three main pages, the save status and the free notice), and on phones a slim top bar plus a tab bar fixed at the bottom. The layout sets no content width. `components/layout/app-page.jsx` is the one container for My CVs, the master profile and Settings: full width next to the sidebar with the same side space, so the pages line up. The CV editor has no container and fills the whole window. To change the side space of every page, edit `app-page.jsx`. The base text size is 16px (`app/app.css`), and motion is turned off for people who ask their system for less motion.
