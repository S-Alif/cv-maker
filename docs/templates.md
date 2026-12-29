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
| `item` | `title`, `subtitle`, `location`, `dates`, `link` (already checked), `blocks`, `label`, `value`, `level` (a skill level from 1 to 4, or 0 for none) |
| `block` | a paragraph, or a bullets list. A line starting with `- ` in a description is a bullet |

The summary section hides its version name. Dates follow the section's `dateMode`.

## Files

| Path | What it is |
|---|---|
| `lib/constants/TEMPLATE_CATALOG.js` | the facts and wording of every template |
| `components/templates/template-registry.jsx` | the catalog plus components, and `getTemplate` |
| `components/templates/ledger-template.jsx` | Ledger: serif, centered header, double rule. For application systems |
| `components/templates/plain-template.jsx` | Plain: sans, headline and headings in the accent color. For application systems |
| `components/templates/dense-template.jsx` | Dense: smaller type, accent bar on every page, title and company on one line. For application systems |
| `components/templates/sidebar-template.jsx` | Sidebar: full height colored column with photo, contacts and skill meters |
| `components/templates/banner-template.jsx` | Banner: colored header card with contact chips, tinted card for skills |
| `components/templates/timeline-template.jsx` | Timeline: work and education on a vertical line, skills as chips |
| `components/templates/editorial-template.jsx` | Editorial: large serif name, offset photo, italic section labels |
| `components/templates/template-parts.jsx` | shared pieces: sheet style, entry, section, contact line, text blocks, photo frame |
| `components/templates/contact-parts.jsx` | a contact with an icon (mail, phone, pin or globe) chosen from its label and value |
| `components/templates/skill-parts.jsx` | the level meter, skill rows and skill chips |
| `lib/constants/TEMPLATE_FONTS.js` | the two font stacks templates use, serif and sans |
| `lib/templates/template-theme.js` | turns the CV style into values for inline styles (no fonts) |
| `lib/utils/color.js` | picks white or dark text for a colored background, mixes with white, makes rgba text |
| `lib/constants/PAGE_SIZES.js` | A4 and Letter in millimetres |
| `components/cvs/cv-sheet.jsx` | builds the document and draws the chosen template |
| `components/cvs/scaled-sheet.jsx` | shows a real size sheet smaller, with optional page end guides |
| `components/cvs/cv-thumbnail.jsx` | a small CV picture from the real template and data |
| `components/cvs/cv-preview-panel.jsx` | template choice, paper size, live preview, print button |
| `components/cvs/cv-print-button.jsx` | draws a print copy, opens the print dialog |
| `lib/hooks/use-element-size.js` | measures an element, used to scale the preview |

## Adding a template

1. Create `components/templates/your-name-template.jsx`. Props: `doc`, `style`, `page`. Use `createTheme(style)` for color and sizes, `createSheetStyle` from `template-parts.jsx` for the outer box, a stack from `FONT_STACKS` for the fonts, and the other parts from `template-parts.jsx`.
2. Add its facts (permanent `id`, name, type, wording) to `lib/constants/TEMPLATE_CATALOG.js` and its component to `components` in `template-registry.jsx`. The id is saved inside CVs and used in the page address, so never rename it. The public page `/templates/<id>` appears on its own.
3. Print it and check the rules below.

## Styling hooks in the shared parts

`SectionBlock` passes `entryProps` to every `EntryItem` and `pairProps` to every `PairList`, so a template can style them without its own copy.

| Prop | Where | Effect |
|---|---|---|
| `layout="stacked"` | `entryLayout` or `EntryItem` | title, subtitle, then location and dates on their own lines |
| `isDatesPill` | `entryProps` | in the stacked layout, dates become a small pill |
| `isJoined` | `entryProps` | title and company share one line, dates at the right |
| `gutterRuleColor` | `entryProps` | thin vertical line between the date gutter and the text |
| `titleStyle`, `subtitleStyle`, `datesStyle` | `entryProps` | extra inline styles for those parts |
| `isAligned`, `labelWidthMm`, `ruleColor` | `pairProps` | labels in their own column with values lined up beside them |
| `isInline` | `pairProps` | all pairs on one wrapped line |

`ContactLine` writes contacts on one line, `ContactStack` writes one per line, `ContactItem` writes one with its icon. A skills section where no entry has a value is drawn as one comma separated line by `PairList`.

## Rules every template keeps

- Inline styles only. A class from Tailwind or a stylesheet would not match when the sheet is shrunk or printed.
- The sheet width is `page.widthMm` and its minimum height is `page.heightMm`. Margins use `style.marginMm`.
- `boxDecorationBreak: "clone"` on every padded column, so the margin repeats on each printed page.
- Entries use `breakInside: "avoid"` and headings use `breakAfter: "avoid"` (already done by `template-parts.jsx`).
- A colored side column is a hard stop gradient on the sheet, with `printColorAdjust: "exact"`, so it repeats on every page.
- Text on a colored background uses `pickReadableColor`, because the accent color can be anything.
- Keep the reading order sensible for software: heading before its entries, an entry's text before its dates. When the layout needs a different visual order, place items with grid columns instead of reordering the markup (`template-parts.jsx` does this for the gutter and label column layouts).
- Links are drawn only when the document marks them safe. Do not read raw values.

## Printing

`CvPrintButton` draws one full size copy in a layer on the page body, sets the page to the CV's paper size with no browser margin, counts the pages the CV needs and makes the copy exactly that many pages tall, so a colored side column, band tint or edge strip runs to the end of the last page. Then it opens the print dialog and removes the copy afterwards. Print styles hide everything else. The CV name becomes the page title, which most browsers use as the PDF file name. See `docs/print-testing.md` for the checks.

## Style and photo

The Style tab of the editor (`components/cvs/cv-style-panel.jsx`) changes `cv.style` (accent color, text size, line spacing, margin, side column width) and `cv.photo` (shape, size, crop, hidden). Every change goes through the CV's undo history.

- `createTheme(style)` turns the style into the values templates use. Fonts are not part of it.
- The document has `photo`, which is null when there is no photo or it is hidden. Templates draw it with `PhotoFrame` from `template-parts.jsx`, which can add a border inside the photo size. The photo defaults to a rounded square.
- `usePhotoUrl(imageId)` turns a saved photo into an address the browser can draw. Pass the result to `CvSheet` as `photoUrl`.
- The side column width setting applies to Sidebar and Banner.

### Fonts

Each template carries its own fonts, so every design keeps the pairing it was drawn with. `lib/constants/TEMPLATE_FONTS.js` holds two stacks: serif (Gelasio, a metric match for Georgia) and sans (Ubuntu Sans). Ledger is all serif, Plain, Dense, Sidebar, Banner and Timeline are all sans, and Editorial uses serif for the name, headings and titles with sans text.

Both are self hosted with Fontsource and imported in `app/app.css`: `@fontsource/gelasio` (400, 400 italic, 700) and `@fontsource-variable/ubuntu-sans`. The browser downloads a font file only when a CV uses it. To change a font, change the stack in `TEMPLATE_FONTS.js` and the `@import` lines.

The saved style still has `headingFont` and `bodyFont` fields, kept so older CVs and backups load. Templates ignore them.

### Skill levels

A skill entry can have a `level` from 1 to 4, set with the four dot picker in the Skills section of the profile. Sidebar and Banner draw skills as rows with a four step meter, and Timeline draws chips with a small meter inside. A skill with no level shows as plain text, and the plain templates never show a level.

## Photos

A photo chosen from the device is shrunk in the browser (`lib/utils/image-resize.js`, longest side 800 px, saved as JPEG) and stored in the `images` store. The original file is never kept, which also drops any location data inside it. The first photo chosen in a linked CV also becomes the master profile default photo, which linked CVs without their own photo use. A fixed copy keeps the photo it had when it was fixed.

Replacing or removing a photo does not delete the old image from the store. Settings has a "Remove unused photos" button that deletes photos nothing uses.
