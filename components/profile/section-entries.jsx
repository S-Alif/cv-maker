/**
 * section-entries.jsx
 * the list of entries inside one profile section, with add, move and delete.
 * deleting first looks up which CVs use the entry and says so in the confirm box.
 * Personal information also shows quick add buttons for common fields.
 */
import { useState } from "react"
import { Plus } from "lucide-react"
import Button from "../ui/button.jsx"
import ConfirmDialog from "../ui/confirm-dialog.jsx"
import EntryCard from "./entry-card.jsx"
import EntryFields from "./entry-fields.jsx"
import { useProfile } from "./profile-provider.jsx"
import { PERSONAL_SUGGESTIONS } from "../../lib/constants/SECTION_FIELDS.js"
import { addEntry, getEntries, moveEntry, removeEntry, updateEntryField } from "../../lib/profile/profile-edits.js"
import { findCvsUsingEntry, getEntryName } from "../../lib/profile/section-summary.js"
import { cvStore } from "../../lib/storage/stores.js"

/**
 * @param {{
 *   sectionId: string,
 *   kind: "text" | "dated" | "pair",
 *   config: object
 * }} props
 */
export default function SectionEntries({ sectionId, kind, config }) {
    const { state, edit } = useProfile()
    const entries = getEntries(state.profile, sectionId)

    // entry waiting for delete confirmation, and the CVs that use it
    const [pendingDelete, setPendingDelete] = useState(null)

    /**
     * opens the confirm box, after looking up the CVs that use the entry
     * @param {object} entry
     */
    async function askToDelete(entry) {
        let usedBy = []
        try {
            usedBy = findCvsUsingEntry((await cvStore.list()).items, entry.id)
        } catch {
            // the lookup is only extra information, deleting still works without it
        }
        setPendingDelete({
            entry,
            usedBy
        })
    }

    // personal information fields not added yet, other sections have no quick add buttons
    const usedLabels = sectionId === "personal" ? entries.map((entry) => entry.label.trim().toLowerCase()) : []
    const suggestions = sectionId === "personal" ? PERSONAL_SUGGESTIONS.filter((label) => !usedLabels.includes(label.toLowerCase())) : []

    return (
        <div className="flex flex-col gap-4">
            {/* quick add buttons for personal information */}
            {suggestions.length > 0 ? (
                <div className="flex flex-wrap gap-2" role="group" aria-label="Quick add a field">
                    {suggestions.map((label) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() => edit((profile) => addEntry(profile, sectionId, kind, { label }))}
                            className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-edge bg-panel px-4 hover:bg-soft"
                        >
                            <Plus aria-hidden="true" size={16} />
                            {label}
                        </button>
                    ))}
                </div>
            ) : null}
            {/* entries */}
            {entries.length === 0 ? <p className="text-ink-2">Nothing here yet.</p> : null}
            {entries.map((entry, index) => (
                <EntryCard
                    key={entry.id}
                    name={getEntryName(entry)}
                    itemName={config.itemName}
                    isFirst={index === 0}
                    isLast={index === entries.length - 1}
                    onMoveUp={() => edit((profile) => moveEntry(profile, sectionId, entry.id, -1))}
                    onMoveDown={() => edit((profile) => moveEntry(profile, sectionId, entry.id, 1))}
                    onDelete={() => askToDelete(entry)}
                >
                    <EntryFields
                        kind={kind}
                        config={config}
                        entry={entry}
                        onChange={(field, value) => edit((profile) => updateEntryField(profile, sectionId, entry.id, field, value), `${entry.id}.${field}`)}
                    />
                </EntryCard>
            ))}
            {/* add button */}
            <div>
                <Button variant="secondary" onClick={() => edit((profile) => addEntry(profile, sectionId, kind))}>
                    {config.addButton}
                </Button>
            </div>
            {/* delete confirmation */}
            <ConfirmDialog
                isOpen={pendingDelete !== null}
                title={`Delete ${config.itemName}?`}
                confirmLabel="Delete"
                onCancel={() => setPendingDelete(null)}
                onConfirm={() => {
                    edit((profile) => removeEntry(profile, sectionId, pendingDelete.entry.id))
                    setPendingDelete(null)
                }}
            >
                {pendingDelete ? (
                    <p>
                        {pendingDelete.usedBy.length > 0
                            ? `"${getEntryName(pendingDelete.entry)}" is used by these CVs and will disappear from them: ${pendingDelete.usedBy.join(", ")}. You can undo this right after.`
                            : `"${getEntryName(pendingDelete.entry)}" is not used by any CV yet. You can undo this right after.`}
                    </p>
                ) : null}
            </ConfirmDialog>
        </div>
    )
}
