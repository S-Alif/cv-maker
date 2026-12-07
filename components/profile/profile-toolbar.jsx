/**
 * profile-toolbar.jsx
 * the strip above the profile form: save status, undo and redo, and the example data button
 * (only while the profile is completely empty).
 */
import { Redo2, Undo2 } from "lucide-react"
import Button from "../ui/button.jsx"
import { useProfile } from "./profile-provider.jsx"
import { createExampleProfile } from "../../lib/profile/example-profile.js"
import { summarizeSection } from "../../lib/profile/section-summary.js"
import { SECTION_TYPES } from "../../lib/constants/SECTION_TYPES.js"

/**
 * @param {object} state - profile editor state
 * @returns {string} short text about saving
 */
function describeSaveState(state) {
    if (state.saveError) return state.saveError
    if (state.isSaving) return "Saving"
    if (state.profile !== state.savedProfile) return "Unsaved changes"
    return "Saved in this browser"
}

export default function ProfileToolbar() {
    const { state, edit, undo, redo, retrySave, canUndo, canRedo } = useProfile()
    const isEmpty =
        SECTION_TYPES.every((sectionType) => !summarizeSection(state.profile[sectionType.id]).isFilled) && state.profile.customSections.length === 0

    return (
        <div className="flex flex-wrap items-center gap-3">
            {/* save status */}
            <p role="status" className={`flex-1 ${state.saveError ? "text-error" : "text-ink-3"}`}>{describeSaveState(state)}</p>
            {state.saveError ? <Button variant="secondary" onClick={retrySave}>Try again</Button> : null}
            {/* example data, only for an empty profile */}
            {isEmpty ? (
                <Button variant="secondary" onClick={() => edit(createExampleProfile)}>Fill with example details</Button>
            ) : null}
            {/* undo and redo */}
            <button
                type="button"
                aria-label="Undo"
                disabled={!canUndo}
                onClick={undo}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-edge bg-panel disabled:opacity-40"
            >
                <Undo2 aria-hidden="true" size={18} />
            </button>
            <button
                type="button"
                aria-label="Redo"
                disabled={!canRedo}
                onClick={redo}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-edge bg-panel disabled:opacity-40"
            >
                <Redo2 aria-hidden="true" size={18} />
            </button>
        </div>
    )
}
