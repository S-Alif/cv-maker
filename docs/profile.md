# Master profile

The master profile is where a person enters every detail once. CVs pick from it. The editor is one component, `ProfileForm`, used by the `/app/profile` page and by `ProfileDialog`, so both edit the same data.

## Files

| Path | What it is |
|---|---|
| `components/profile/profile-provider.jsx` | loads the profile, keeps it in state, autosaves. `useProfile()` gives access |
| `components/profile/profile-form.jsx` | the editor: menu, sections, add your own section |
| `components/profile/profile-dialog.jsx` | the same editor as a dialog, for use over other screens |
| `components/profile/section-menu.jsx` | section menu with completion dots. A sticky column on wide screens (it scrolls on its own if the window is short). On phones a "Sections" bar sticks to the top and opens the list over the form, closing when you pick a section |
| `components/profile/profile-section.jsx` | one collapsible section |
| `components/profile/section-entries.jsx` | the entries of a section: add, move, delete |
| `components/profile/entry-fields.jsx` | the input fields of one entry |
| `components/profile/level-picker.jsx` | the four dot skill level picker |
| `components/profile/entry-card.jsx` | frame around one entry with move and delete buttons |
| `components/profile/custom-section-controls.jsx` | rename and delete for custom sections |
| `components/profile/add-custom-section.jsx` | the form for adding a custom section |
| `components/profile/profile-toolbar.jsx` | save status, undo, redo, example details button |
| `components/profile/storage-notices.jsx` | messages for unreadable data and changes from another tab |
| `lib/profile/profile-edits.js` | pure functions that change a profile |
| `lib/profile/profile-reducer.js` | editor state, undo and redo, save status |
| `lib/profile/section-summary.js` | filled counts, entry names, which CVs use an entry or section |
| `lib/profile/example-profile.js` | the made up profile behind "Fill with example details" |
| `lib/constants/SECTION_FIELDS.js` | labels and field choices for every section |
| `lib/hooks/use-active-section.js` | highlights the section that is on screen |

## How it works

- `ProfileProvider` sits in `components/layout/app-layout.jsx`, so every `/app` page shares one loaded profile.
- Every change goes through `edit(apply, groupKey)`. `apply` is a function from the old profile to the new one, usually from `profile-edits.js`. The profile is never changed in place.
- Typing in the same field within 1.5 seconds is one undo step. Undo keeps 50 steps and is cleared on reload. Undo and redo are buttons only, so the browser's own undo inside a text box still works.
- Autosave runs 800 ms after the last change, and at once when the tab is hidden or closed. The toolbar shows "Saving", "Unsaved changes" or "Saved in this browser". A failed save shows the reason and a "Try again" button, and is not retried in a loop.
- If another tab saves the profile, a notice asks the person to reload. Nothing is merged.
- If saved data cannot be read, editing is switched off and nothing is overwritten. The notice offers a download of the raw data.
- An empty profile is not written to the browser until the first edit.

## Text and links

- Descriptions hold paragraphs and bullet lines only. A line starting with `- ` is a bullet, other lines are paragraphs. There is no bold or italic.
- A link is only saved when it is empty or starts with https, http, mailto or tel. While it is invalid the field shows an error and keeps what was typed, so one bad link never blocks saving the rest.

## Deleting

Deleting an entry or a custom section first looks up the linked CVs that use it and names them in the confirm box. Fixed copies hold their own text and are not listed. The delete can be undone.

## Change the form

- **Rename a label or hide a field** for a built in section: edit `lib/constants/SECTION_FIELDS.js`. Dated sections can show a Start and End range, a single Date, or no date, and can hide Place and Link.
- **Skill levels**: every skill is its own entry with a name, an optional detail and an optional level from 1 to 4 (`level` on the entry, 0 means none). The picker shows for sections whose settings have `hasLevel: true`, which is only Skills. Old skill groups, such as a Tools entry with a comma list, keep working and just have no level. In a CV, a level changed with "Only this CV" is saved as text in the overrides and read back as a number.
- **Add a quick add button** in Personal information: add the label to `PERSONAL_SUGGESTIONS` in the same file.
- **Add a new built in section type**: add it to `SECTION_TYPES.js`, add its settings to `SECTION_FIELDS.js`, and it appears in the profile, the menu and the schema. Saved profiles gain the new empty section automatically.
- **Use the dialog** on another screen:

```jsx
<ProfileDialog
    isOpen={isProfileOpen}
    onClose={() => setIsProfileOpen(false)}
/>
```

It must be inside `ProfileProvider`, and the form is only drawn while the dialog is open.

## Tests

`tests/profile-edits.test.js` covers the edit functions, the example profile and the helpers. `tests/profile-reducer.test.js` covers undo, redo, grouping and save status. The React components have no automated tests yet. They were checked by rendering them on the server, not in a real browser.
