/**
 * cv-card.jsx
 * one card of the My CVs grid: a large thumbnail of the real CV on a desk backdrop, then name,
 * kind (linked or fixed copy), last change and its actions. rename happens in place.
 * actions: Open on its own full width row, then the other actions in a two column grid,
 * every one with a visible text label.
 */
import { useState } from "react"
import { Link } from "react-router"
import { Clock, Copy, LayoutTemplate, Link2, Lock, Pencil, Trash2 } from "lucide-react"
import Button from "../ui/button.jsx"
import LinkButton from "../ui/link-button.jsx"
import TextField from "../ui/text-field.jsx"
import CvThumbnail from "./cv-thumbnail.jsx"
import { TEMPLATE_CATALOG } from "../../lib/constants/TEMPLATE_CATALOG.js"

// shared look of the small action buttons: icon and text side by side
const actionClass = "inline-flex items-center justify-center gap-2 px-2"

/**
 * @param {number} time - milliseconds since 1970
 * @returns {string} date and time in the person's language
 */
function formatTime(time) {
    return new Date(time).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
    })
}

/**
 * @param {{
 *   cv: object,
 *   profile: object | null,
 *   onRename: (cv: object, name: string) => void,
 *   onDuplicate: (cv: object) => void,
 *   onFix: (cv: object) => void,
 *   onDelete: (cv: object) => void
 * }} props
 */
export default function CvCard({ cv, profile, onRename, onDuplicate, onFix, onDelete }) {
    const [isRenaming, setIsRenaming] = useState(false)
    const [draftName, setDraftName] = useState(cv.name)
    const templateName = TEMPLATE_CATALOG.find((template) => template.id === cv.templateId)?.name ?? "Ledger"

    return (
        <li className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-panel">
            {/* thumbnail made from the real template and data, clicking it opens the CV */}
            <Link
                to={`/app/cvs/${cv.id}`}
                tabIndex={-1}
                aria-hidden="true"
                className="block bg-desk px-6 pt-6 sm:px-8 sm:pt-8"
            >
                <CvThumbnail
                    cv={cv}
                    profile={profile}
                    isFluid
                />
            </Link>
            <div className="flex flex-1 flex-col gap-4 p-5">
                {/* name and kind */}
                {isRenaming ? (
                    <form
                        className="flex flex-col gap-3"
                        onSubmit={(event) => {
                            event.preventDefault()
                            onRename(cv, draftName)
                            setIsRenaming(false)
                        }}
                    >
                        <TextField
                            label="CV name"
                            value={draftName}
                            onChange={setDraftName}
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <Button type="submit">Save name</Button>
                            <Button variant="secondary" onClick={() => setIsRenaming(false)}>Cancel</Button>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col gap-2">
                        <h2 className="m-0 break-words text-lg font-semibold leading-snug">
                            <Link to={`/app/cvs/${cv.id}`} className="text-ink hover:underline">{cv.name}</Link>
                        </h2>
                        {/* details, each with an icon */}
                        <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-sm text-ink-2">
                            <li className={`flex items-center gap-2 ${cv.isFixed ? "text-note-ink" : "text-accent-dark"}`}>
                                {cv.isFixed ? <Lock aria-hidden="true" size={16} className="shrink-0" /> : <Link2 aria-hidden="true" size={16} className="shrink-0" />}
                                {cv.isFixed ? "Fixed copy" : "Linked to master profile"}
                            </li>
                            <li className="flex items-center gap-2">
                                <LayoutTemplate aria-hidden="true" size={16} className="shrink-0" />
                                {templateName} template
                            </li>
                            <li className="flex items-center gap-2">
                                <Clock aria-hidden="true" size={16} className="shrink-0" />
                                {cv.isFixed ? `Fixed ${formatTime(cv.fixedAt)}, changed ` : "Changed "}
                                {formatTime(cv.updatedAt)}
                            </li>
                        </ul>
                    </div>
                )}
                {/* actions */}
                <div className="mt-auto flex flex-col gap-2">
                    <LinkButton
                        to={`/app/cvs/${cv.id}`}
                        className="w-full justify-center"
                    >
                        Open
                    </LinkButton>
                    <div className="grid grid-cols-2 gap-2">
                        <Button
                            variant="secondary"
                            className={actionClass}
                            onClick={() => {
                                setDraftName(cv.name)
                                setIsRenaming(true)
                            }}
                        >
                            <Pencil aria-hidden="true" size={16} />
                            Rename
                        </Button>
                        <Button
                            variant="secondary"
                            className={actionClass}
                            onClick={() => onDuplicate(cv)}
                        >
                            <Copy aria-hidden="true" size={16} />
                            Duplicate
                        </Button>
                        {cv.isFixed ? null : (
                            <Button
                                variant="secondary"
                                className={actionClass}
                                title="Save a copy that no longer follows the master profile"
                                aria-label="Save fixed copy"
                                onClick={() => onFix(cv)}
                            >
                                <Lock aria-hidden="true" size={16} />
                                Fixed copy
                            </Button>
                        )}
                        <Button
                            variant="secondary"
                            className={`${actionClass} text-error`}
                            onClick={() => onDelete(cv)}
                        >
                            <Trash2 aria-hidden="true" size={16} />
                            Delete
                        </Button>
                    </div>
                </div>
            </div>
        </li>
    )
}
