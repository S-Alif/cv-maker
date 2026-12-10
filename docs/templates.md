# Templates and preview

A template is a React component that draws a CV on a sheet of paper. The preview, the thumbnails and the printed PDF all use the same component, so what you see is what prints.

## How a CV becomes a page

1. `lib/cv/cv-document.js` (`buildCvDocument`) combines the CV with its content source (the master profile, or the snapshot of a fixed copy) and returns one plain document: a header, plus visible sections split into `main` and `side`. Hidden sections, empty sections and the personal section are not in the section lists.
2. `components/cvs/cv-sheet.jsx` picks the template component with `getTemplate(cv.templateId)` and passes `doc`, `style` and `page`.
3. The template draws the sheet at real size in millimetres.

Templates only read the document. They never read the profile or the CV.

## The document

| Part | Meaning |
|---|---|
| `header.name` | the personal field labelled "Full name" (any case) |
| `header.headline` | the personal field labelled "Headline" |
| `header.contacts` | every other personal field with a value. `href` is a `mailto:` link for emails, the value for safe links, or empty |
| `section` | `{ id, title, kind, items }`, `kind` is `text`, `dated` or `pair` |
| `item` | `title`, `subtitle`, `location`, `dates`, `link` (already checked), `blocks`, `label`, `value` |
| `block` | a paragraph, or a bullets list. A line starting with `- ` in a description is a bullet |

The summary section hides its version name. Dates follow the section's `dateMode`.

## Files

| Path | What it is |
|---|---|
| `components/templates/template-registry.jsx` | the list of templates and `getTemplate` |
| `components/templates/ledger-template.jsx` | Ledger: one column, for application systems |
| `components/templates/margin-template.jsx` | Margin: colored side column |
| `components/templates/template-parts.jsx` | shared pieces: entry, section, contact line, text blocks |
| `lib/templates/template-theme.js` | turns the CV style into values for inline styles |
| `lib/utils/color.js` | picks white or dark text for a colored background |
| `lib/constants/PAGE_SIZES.js` | A4 and Letter in millimetres |
| `components/cvs/cv-sheet.jsx` | builds the document and draws the chosen template |
| `components/cvs/scaled-sheet.jsx` | shows a real size sheet smaller, with optional page end guides |
| `components/cvs/cv-thumbnail.jsx` | a small CV picture from the real template and data |
| `components/cvs/cv-preview-panel.jsx` | template choice, paper size, live preview, print button |
| `components/cvs/cv-print-button.jsx` | draws a print copy, opens the print dialog |
| `lib/hooks/use-element-size.js` | measures an element, used to scale the preview |

## Adding a template

1. Create `components/templates/your-name-template.jsx`. Props: `doc`, `style`, `page`. Use `createTheme(style)` for colors, fonts and sizes, and the parts from `template-parts.jsx`.
2. Add it to `TEMPLATES` in `template-registry.jsx` with a permanent `id`. The id is saved inside CVs, so never rename it.
3. Print it and check the rules below.

## Rules every template keeps

- Inline styles only. A class from Tailwind or a stylesheet would not match when the sheet is shrunk or printed.
- The sheet width is `page.widthMm` and its minimum height is `page.heightMm`. Margins use `style.marginMm`.
- `boxDecorationBreak: "clone"` on every padded column, so the margin repeats on each printed page.
- Entries use `breakInside: "avoid"` and headings use `breakAfter: "avoid"` (already done by `template-parts.jsx`).
- A colored side column is a hard stop gradient on the sheet, with `printColorAdjust: "exact"`, so it repeats on every page.
- Text on a colored background uses `pickReadableColor`, because the accent color can be anything.
- Links are drawn only when the document marks them safe. Do not read raw values.

## Printing

`CvPrintButton` draws one full size copy in a layer on the page body, sets the page to the CV's paper size with no browser margin, opens the print dialog and removes the copy afterwards. Print styles hide everything else. The CV name becomes the page title, which most browsers use as the PDF file name. See `docs/print-testing.md` for the checks.

## Style and photo

The Style tab of the editor (`components/cvs/cv-style-panel.jsx`) changes `cv.style` (accent color, heading and text fonts, text size, line spacing, margin, side column width) and `cv.photo` (shape, size, crop, hidden). Every change goes through the CV's undo history.

- `createTheme(style)` turns the style into the values templates use. Fonts come from `lib/constants/FONT_OPTIONS.js`.
- The document has `photo`, which is null when there is no photo or it is hidden. Templates draw it with `PhotoFrame` from `template-parts.jsx`. Ledger puts it at the top right of the header, Margin at the top of the side column.
- `usePhotoUrl(imageId)` turns a saved photo into an address the browser can draw. Pass the result to `CvSheet` as `photoUrl`.

### Fonts

Every font is self hosted with `@fontsource`. To add one: `npm install @fontsource/<name>`, add its `@import` lines in `app/app.css`, and add a line in `FONT_OPTIONS.js`. The browser downloads a font file only when a CV uses it.

## Photos

A photo chosen from the device is shrunk in the browser (`lib/utils/image-resize.js`, longest side 800 px, saved as JPEG) and stored in the `images` store. The original file is never kept, which also drops any location data inside it. The first photo chosen in a linked CV also becomes the master profile default photo, which linked CVs without their own photo use. A fixed copy keeps the photo it had when it was fixed.

Replacing or removing a photo does not delete the old image from the store. Settings has a "Remove unused photos" button that deletes photos nothing uses.
