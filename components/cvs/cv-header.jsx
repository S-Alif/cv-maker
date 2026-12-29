/**
 * cv-header.jsx
 * the top bar of the CV editor, one compact row on wide screens (two on a phone):
 * back to My CVs, the CV name, linked or fixed badge, save status, undo and redo,
 * and the button that opens the master profile in a dialog.
 * it stays small so the preview below it is on screen straight away.
 */
import { useId } from "react"
import { ArrowLeft, Check, Link2, Lock, Redo2, Undo2, UserRound } from "lucide-react"
import { Link } from "react-router"
import Button from "../ui/button.jsx"
import { useCv } from "./cv-provider.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { renameCv } from "../../lib/cv/cv-edits.js"

// shared look of the undo and redo buttons
const iconButtonClass = "inline-flex size-11 items-center justify-center rounded-lg border border-edge bg-panel hover:bg-soft disabled:opacity-40"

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
    const nameId = useId()
    const cv = state.cv
    const isSaved = !state.saveError && !state.isSaving && state.cv === state.savedCv

    return (
        <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-hairline bg-panel px-4 py-3 xl:px-6">
            {/* back link, the text is hidden on small screens but the name stays for screen readers */}
            <Link
                to={ROUTES.appCvs}
                aria-label="Back to My CVs"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg pr-2 text-accent no-underline hover:underline"
            >
                <ArrowLeft aria-hidden="true" size={20} />
                <span className="hidden sm:inline">My CVs</span>
            </Link>
            {/* name, edited in place */}
            <div className="min-w-0 flex-1 basis-48">
                <label htmlFor={nameId} className="sr-only">CV name</label>
                <input
                    id={nameId}
                    type="text"
                    value={cv.name}
                    maxLength={300}
                    onChange={(event) => edit((current) => renameCv(current, event.target.value), "name")}
                    className="min-h-11 w-full rounded-lg border border-transparent bg-transparent px-3 font-display text-2xl font-medium text-ink hover:border-edge focus:border-edge focus:bg-panel"
                />
            </div>
            {/* linked or fixed badge */}
            <p
                className={`m-0 hidden items-center gap-1.5 rounded-full px-3 py-1 text-sm sm:inline-flex ${cv.isFixed ? "bg-note text-note-ink" : "bg-tint text-accent-dark"}`}
                title={cv.isFixed ? "It keeps its own text and ignores later master profile changes." : "Text comes from your master profile."}
            >
                {cv.isFixed ? <Lock aria-hidden="true" size={14} /> : <Link2 aria-hidden="true" size={14} />}
                {cv.isFixed ? "Fixed copy" : "Linked to master profile"}
            </p>
            {/* save status */}
            <p
                role="status"
                className={`m-0 inline-flex flex-1 items-center gap-1.5 whitespace-nowrap text-sm sm:flex-none ${state.saveError ? "text-error" : "text-ink-3"}`}
            >
                {isSaved ? <Check aria-hidden="true" size={16} /> : null}
                {describeSaveState(state)}
            </p>
            {state.saveError ? <Button variant="secondary" onClick={retrySave}>Try again</Button> : null}
            {/* undo, redo, master profile */}
            <div className="flex items-center gap-2 sm:ml-auto">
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
                {cv.isFixed ? null : (
                    <Button
                        variant="secondary"
                        aria-label="Edit master profile"
                        className="inline-flex items-center gap-2 px-3 sm:px-5"
                        onClick={onOpenProfile}
                    >
                        <UserRound aria-hidden="true" size={18} />
                        <span className="hidden sm:inline">Edit master profile</span>
                    </Button>
                )}
            </div>
        </header>
    )
}
