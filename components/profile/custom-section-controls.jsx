/**
 * custom-section-controls.jsx
 * rename and delete controls shown at the top of a custom section.
 * deleting lists the CVs that use the section before asking to confirm.
 */
import { useState } from "react"
import Button from "../ui/button.jsx"
import ConfirmDialog from "../ui/confirm-dialog.jsx"
import TextField from "../ui/text-field.jsx"
import { useProfile } from "./profile-provider.jsx"
import { removeCustomSection, renameCustomSection } from "../../lib/profile/profile-edits.js"
import { findCvsUsingSection } from "../../lib/profile/section-summary.js"
import { cvStore } from "../../lib/storage/stores.js"

/**
 * @param {{ section: { id: string, title: string } }} props
 */
export default function CustomSectionControls({ section }) {
    const { edit } = useProfile()

    // CV names while the delete confirm box is open, null when closed
    const [usedBy, setUsedBy] = useState(null)

    /**
     * looks up the CVs that use this section, then opens the confirm box
     */
    async function askToDelete() {
        let names = []
        try {
            names = findCvsUsingSection((await cvStore.list()).items, section.id)
        } catch {
            // the lookup is only extra information, deleting still works without it
        }
        setUsedBy(names)
    }

    return (
        <div className="mb-5 flex flex-wrap items-end gap-4">
            {/* rename */}
            <div className="min-w-60 flex-1">
                <TextField
                    label="Section title"
                    value={section.title}
                    onChange={(title) => edit((profile) => renameCustomSection(profile, section.id, title), `${section.id}.title`)}
                />
            </div>
            <Button variant="secondary" onClick={askToDelete}>Delete section</Button>
            {/* delete confirmation */}
            <ConfirmDialog
                isOpen={usedBy !== null}
                title={`Delete "${section.title}"?`}
                confirmLabel="Delete section"
                onCancel={() => setUsedBy(null)}
                onConfirm={() => {
                    edit((profile) => removeCustomSection(profile, section.id))
                    setUsedBy(null)
                }}
            >
                <p>
                    {usedBy && usedBy.length > 0
                        ? `This section and everything in it will disappear from these CVs: ${usedBy.join(", ")}. You can undo this right after.`
                        : "This section and everything in it will be removed. You can undo this right after."}
                </p>
            </ConfirmDialog>
        </div>
    )
}
