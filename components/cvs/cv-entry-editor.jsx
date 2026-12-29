/**
 * cv-entry-editor.jsx
 * edits the text of one entry from inside a CV.
 * where an edit goes depends on the CV (see chooseEditTarget in lib/cv/cv-edits.js):
 * the master profile by default, this CV only when "Only this CV" is on or the field is already
 * reworded here, and the copy's own text in a fixed copy.
 * fields reworded for this CV are listed with a Reset button.
 */
import { useState } from "react"
import EntryFields from "../profile/entry-fields.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { useCv } from "./cv-provider.jsx"
import { chooseEditTarget, resetOverride, setOverride, updateSnapshotField } from "../../lib/cv/cv-edits.js"
import { listOverriddenFields } from "../../lib/cv/cv-resolve.js"
import { getFieldLabel } from "../../lib/cv/section-info.js"
import { updateEntryField } from "../../lib/profile/profile-edits.js"

/**
 * @param {{
 *   sectionId: string,
 *   kind: "text" | "dated" | "pair",
 *   config: object,
 *   entry: object
 * }} props - entry is the version with this CV's overrides applied
 */
export default function CvEntryEditor({ sectionId, kind, config, entry }) {
    const { state: cvState, edit: editCv } = useCv()
    const { edit: editProfile } = useProfile()
    const cv = cvState.cv

    // the "Only this CV" switch for this entry
    const [isOnlyThisCv, setIsOnlyThisCv] = useState(false)

    const overriddenFields = listOverriddenFields(cv, entry.id)

    /**
     * sends a text change to the right place
     * @param {string} field
     * @param {string | number} value - a level is a number, overrides keep text so it is converted there
     */
    function handleChange(field, value) {
        const target = chooseEditTarget(cv, entry.id, field, isOnlyThisCv)
        const groupKey = `${entry.id}.${field}`
        if (target === "snapshot") editCv((current) => updateSnapshotField(current, sectionId, entry.id, field, value), groupKey)
        else if (target === "override") editCv((current) => setOverride(current, entry.id, field, String(value)), groupKey)
        else editProfile((profile) => updateEntryField(profile, sectionId, entry.id, field, value), groupKey)
    }

    return (
        <div className="flex flex-col gap-4">
            {/* only this CV switch, not for fixed copies because their text already belongs to the copy */}
            {cv.isFixed ? (
                <p className="text-ink-2">This is a fixed copy. Changes here stay in this copy.</p>
            ) : (
                <label className="flex min-h-11 items-center gap-3">
                    <input
                        type="checkbox"
                        checked={isOnlyThisCv}
                        onChange={(event) => setIsOnlyThisCv(event.target.checked)}
                        className="size-5 accent-accent"
                    />
                    <span>
                        <span className="font-medium">Only this CV</span>
                        <span className="block text-sm text-ink-3">{isOnlyThisCv ? "Changes stay in this CV." : "Changes update the master profile and every linked CV."}</span>
                    </span>
                </label>
            )}
            {/* fields */}
            <EntryFields
                kind={kind}
                config={config}
                entry={entry}
                onChange={handleChange}
            />
            {/* fields reworded for this CV */}
            {overriddenFields.length > 0 ? (
                <div className="rounded-lg bg-note p-3 text-note-ink">
                    <p className="font-medium">Reworded in this CV</p>
                    <ul className="m-0 mt-2 flex list-none flex-col gap-1 p-0">
                        {overriddenFields.map((field) => (
                            <li key={field} className="flex items-center gap-3">
                                <span className="flex-1">{getFieldLabel(kind, config, field)}</span>
                                <button
                                    type="button"
                                    onClick={() => editCv((current) => resetOverride(current, entry.id, field))}
                                    className="min-h-11 rounded-lg border border-note-ink bg-panel px-4 font-medium text-note-ink"
                                >
                                    Reset {getFieldLabel(kind, config, field)}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </div>
    )
}
