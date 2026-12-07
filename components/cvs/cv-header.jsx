/**
 * cv-header.jsx
 * the top of the CV editor: back link, CV name, save status, undo and redo,
 * and the button that opens the master profile in a dialog.
 */
import { ArrowLeft, Redo2, Undo2 } from "lucide-react"
import { Link } from "react-router"
import Button from "../ui/button.jsx"
import TextField from "../ui/text-field.jsx"
import { useCv } from "./cv-provider.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { renameCv } from "../../lib/cv/cv-edits.js"

// shared look of the undo and redo buttons
const iconButtonClass = "inline-flex size-11 items-center justify-center rounded-lg border border-edge bg-panel disabled:opacity-40"

/**
 * @param {object} state - CV editor state
 * @returns {string} short text about saving
 */
function describeSaveState(state) {
    if (state.saveError) return state.saveError
    if (state.isSaving) return "Saving"
    if (state.cv !== state.savedCv) return "Unsaved changes"
    return "Saved in this browser"
}

/**
 * @param {{ onOpenProfile: () => void }} props
 */
export default function CvHeader({ onOpenProfile }) {
    const { state, edit, undo, redo, retrySave, canUndo, canRedo } = useCv()
    const cv = state.cv

    return (
        <div className="flex flex-col gap-4">
            {/* back link */}
            <Link to={ROUTES.appCvs} className="inline-flex min-h-11 items-center gap-2 text-accent">
                <ArrowLeft aria-hidden="true" size={18} />
                My CVs
            </Link>
            {/* name */}
            <div className="max-w-md">
                <TextField
                    label="CV name"
                    value={cv.name}
                    hint={cv.isFixed ? "Fixed copy. It keeps its own text and ignores later master profile changes." : "Linked to your master profile."}
                    onChange={(name) => edit((current) => renameCv(current, name), "name")}
                />
            </div>
            {/* status, undo, redo, master profile */}
            <div className="flex flex-wrap items-center gap-3">
                <p role="status" className={`flex-1 ${state.saveError ? "text-error" : "text-ink-3"}`}>{describeSaveState(state)}</p>
                {state.saveError ? <Button variant="secondary" onClick={retrySave}>Try again</Button> : null}
                <button
                    type="button"
                    aria-label="Undo CV change"
                    disabled={!canUndo}
                    onClick={undo}
                    className={iconButtonClass}
                >
                    <Undo2 aria-hidden="true" size={18} />
                </button>
                <button
                    type="button"
                    aria-label="Redo CV change"
                    disabled={!canRedo}
                    onClick={redo}
                    className={iconButtonClass}
                >
                    <Redo2 aria-hidden="true" size={18} />
                </button>
                {cv.isFixed ? null : <Button variant="secondary" onClick={onOpenProfile}>Edit master profile</Button>}
            </div>
        </div>
    )
}
