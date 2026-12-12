# Storage and backup

Everything the app saves lives in IndexedDB in the person's own browser. Nothing is sent to a server. The code is in `lib/storage/`, the schemas in `lib/validators/`.

## Files

| Path | What it is |
|---|---|
| `lib/constants/STORAGE.js` | database name, store names, limits, schema version |
| `lib/constants/SECTION_TYPES.js` | built in sections and their entry kinds |
| `lib/validators/` | Zod schemas for the profile, CVs, templates, photos and the backup file |
| `lib/storage/db.js` | opens the database, and `deleteAllData()` |
| `lib/storage/collection-store.js` | builds list, get, put, remove and clear for one store |
| `lib/storage/stores.js` | `profileStore`, `cvStore`, `templateStore`, `imageStore` |
| `lib/storage/meta-store.js` | `getMeta(key)` and `setMeta(key, value)` |
| `lib/storage/with-storage.js` | `StorageError` and the `withStorage` wrapper |
| `lib/storage/backup-format.js` | builds, reads, checks and summarizes a backup file. No database access |
| `lib/storage/backup.js` | `exportBackup()`, `restoreBackup(backup)`, `exportRawDataText()` |
| `lib/storage/unused-images.js` | `findUnusedImageIds(profile, cvs, images)`, photos nothing points to |
| `lib/storage/broadcast.js` | tells other open tabs that something was saved |
| `lib/storage/persistence.js` | asks the browser to keep the data, and reports usage |
| `lib/utils/` | `safe-url.js`, `base64.js`, `download-file.js` |

## What is saved

- **Profile** (store `profile`, id `"main"`): one array per built in section (`experience`, `skills`, and so on), plus `customSections` and `defaultPhotoId`. `createEmptyProfile()` returns a valid empty one.
- **CV** (store `cvs`): the template, the sections with their order, column, visibility and chosen entries, per-CV text `overrides`, `photo` options and `style`. A fixed copy also has `isFixed`, `fixedAt` and `snapshot`, a full copy of the profile. A fixed copy must have a snapshot and a linked CV must not.
- **Template** (store `templates`): only templates the person saved. Built in templates live in code.
- **Photo** (store `images`): details plus the image data. A photo kept only as a link has `sourceUrl` (https only) and no image data.
- **Meta** (store `meta`): `schemaVersion` and `lastBackupAt`.

Entry kinds:

| Kind | Fields | Used by |
|---|---|---|
| `text` | title, text | summary, paragraph and bullet custom sections |
| `dated` | title, subtitle, location, startDate, endDate, description, link | experience, education, projects, certificates, awards, publications, volunteering, references |
| `pair` | label, value | personal information, skills, languages, interests |

Fields have defaults, so a record missing a field is filled in when read. Array and object defaults are written as functions, such as `.default(() => [])`. A plain `[]` default would be shared by every parsed record, and one `push` would change them all.

`defaultStyle` and `defaultPhoto` in `cv-schema.js` are ready made defaults for a new CV.

## Using the stores

```js
import { profileStore, cvStore } from "../lib/storage/stores.js"

const profile = await profileStore.get("main")      // null when nothing is saved yet
await cvStore.put(cv)                                // checks, saves, and tells other tabs
const { items, damaged } = await cvStore.list()      // damaged records are returned, never deleted
```

Every call can throw a `StorageError`. Its `code` is one of `quota`, `unavailable`, `damaged`, `invalid` or `unknown`, and its `message` is safe to show to the person. Catch it, show the message, and keep the person's work on screen.

Saved data that fails its schema is never overwritten by these functions. If `profileStore.get` throws `damaged`, do not save a new profile over it. Offer `exportRawDataText()` as a download first.

## Backup

A backup is one JSON file with photos included as base64.

| Function | What it does |
|---|---|
| `exportBackup()` | returns `{ filename, text }` and records the backup time. Pass the text to `downloadTextFile` |
| `parseBackupText(text)` | checks a chosen file. Returns `{ ok: true, backup, warnings }` or `{ ok: false, error }`. Saves nothing |
| `summarizeBackup(backup)` | counts to show in a "this will replace your data" preview |
| `restoreBackup(backup)` | replaces the profile, CVs, templates and photos in one transaction. If it fails, the old data stays |

Files over 60 million characters are refused. Every field is length checked by the schemas. Files from a newer version of the app are refused with a clear message.

## Settings page

`app/routes/app-settings.jsx` shows three cards from `components/settings/`:

| Card | What it does |
|---|---|
| `storage-card.jsx` | last backup time, space used, whether the browser promised to keep the data |
| `backup-card.jsx` | download a backup, or choose a file. A chosen file is checked and summarized first, then a confirmation replaces all data and the page reloads |
| `data-care-card.jsx` | download raw data, remove unused photos, delete all data (with confirmation, then reload) |

Unused photos are never offered for removal while any saved CV or photo is unreadable, because unreadable data might still use them.

## Other tabs and storage space

- `subscribeToChanges(callback)` in `broadcast.js` runs when another tab saves. Show a "reload" notice. Do not try to merge.
- Call `requestPersistentStorage()` when the app starts. Safari can still clear data from sites that were not visited for a while, so show the last backup date in Settings. `getStorageStatus()` gives the numbers for that page.

## Links

Links must pass `isSafeUrl` (https, http, mailto or tel only). The schemas enforce this on `link` fields and when importing a backup. Text overrides are free text, so always render link values through `safeUrl()`.

## Defaults and limits

| Setting | Value |
|---|---|
| Database name | `cv-maker`. Fixed, so renaming the product never hides saved data |
| Accent color | `#1F5C46` |
| Fonts | not chosen by the person, each template has its own. `headingFont` and `bodyFont` stay in the saved style for older CVs |
| Page | A4, 16 mm margin, 9.5 pt text, line spacing 1.4, side column 34 percent |
| Entries per section | 200 |
| Custom sections | 50 |
| CVs and photos in one backup | 500 each |
| Text length | 300 characters for short text, 10000 for long text |

A saved template's `style` is loose key and value pairs for now. It is checked when a template is applied.

## Tests

`npm test` runs `schemas.test.js`, `backup-format.test.js` and `storage-stores.test.js`. The first two need nothing extra. `storage-stores.test.js` uses `fake-indexeddb` and is skipped if it is not installed. It covers the database code, which has not been run outside that test file yet.
