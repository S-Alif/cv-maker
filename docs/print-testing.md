# Print testing

CVs become PDFs through the browser's print dialog, so the printed page has to match the preview. The print test checks that a long, two column CV with a colored sidebar prints correctly.

## Run it

```
npx playwright install chromium
npm run test:print
```

The test lives in `tests/print-test/`. `print-test.html` is the sample CV, and `run-print-test.js` prints it to PDF in Chromium on A4 and Letter.

## What it checks

For each paper size:

1. The PDF has exactly 2 pages.
2. The sidebar color shows on every page. This needs `pdftoppm` and is skipped with a message if it is missing.
3. The text is real text, not an image, and the last entry is complete. This needs `pdftotext` and is skipped with a message if it is missing.

The command exits with 0 only when every check that ran passed.

## Print rules the templates must keep

- `@page { margin: 0 }`, so the sidebar color reaches the edge of the paper.
- `print-color-adjust: exact`, so backgrounds are printed.
- The sidebar is a hard stop gradient on the CV sheet, so it repeats on every page.
- `break-inside: avoid` on each entry, so no entry is cut across two pages.
- `break-after: avoid` on section headings, so a heading never sits alone at the bottom of a page.

## Last result

On 2026-12-06 in headless Chromium: A4 passed and Letter passed.

## Check by hand

The script only runs Chromium. Open `tests/print-test/print-test.html` in each of these browsers, print to PDF, and confirm there are 2 pages with the green sidebar on both:

- Firefox
- Safari
- Edge

Phone browsers are also worth a look. Record any problem you find here.
