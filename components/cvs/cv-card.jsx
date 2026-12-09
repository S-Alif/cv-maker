/**
 * cv-card.jsx
 * one card of the My CVs grid: a large thumbnail of the real CV on a desk backdrop, then name,
 * kind (linked or fixed copy), last change and its actions. rename happens in place.
 */
import { useState } from "react"
import { Link } from "react-router"
import Button from "../ui/button.jsx"
import LinkButton from "../ui/link-button.jsx"
import TextField from "../ui/text-field.jsx"
import CvThumbnail from "./cv-thumbnail.jsx"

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

    return (
        <li className="flex flex-col overflow-hidden rounded-2xl border border-hairline bg-panel">
            {/* thumbnail made from the real template and data, clicking it opens the CV */}
            <Link
                to={`/app/cvs/${cv.id}`}
                tabIndex={-1}
                aria-hidden="true"
                className="block bg-desk px-8 pt-8"
            >
                <CvThumbnail
                    cv={cv}
                    profile={profile}
                    isFluid
                />
            </Link>
            <div className="flex flex-1 flex-col gap-5 p-6">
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
                        <div className="flex gap-3">
                            <Button type="submit">Save name</Button>
                            <Button variant="secondary" onClick={() => setIsRenaming(false)}>Cancel</Button>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col gap-2">
                        <h2 className="text-xl font-semibold">
                            <Link to={`/app/cvs/${cv.id}`} className="hover:underline">{cv.name}</Link>
                        </h2>
                        <p>
                            <span className={`inline-block rounded-full px-3 py-1 ${cv.isFixed ? "bg-note text-note-ink" : "bg-tint text-accent-dark"}`}>
                                {cv.isFixed ? "Fixed copy" : "Linked to master profile"}
                            </span>
                        </p>
                        <p className="text-ink-3">
                            {cv.isFixed ? `Fixed on ${formatTime(cv.fixedAt)}. ` : ""}
                            Changed {formatTime(cv.updatedAt)}
                        </p>
                    </div>
                )}
                {/* actions */}
                <div className="mt-auto flex flex-wrap gap-3">
                    <LinkButton to={`/app/cvs/${cv.id}`}>Open</LinkButton>
                    <Button variant="secondary" onClick={() => { setDraftName(cv.name); setIsRenaming(true) }}>Rename</Button>
                    <Button variant="secondary" onClick={() => onDuplicate(cv)}>Duplicate</Button>
                    {cv.isFixed ? null : <Button variant="secondary" onClick={() => onFix(cv)}>Save fixed copy</Button>}
                    <Button variant="secondary" onClick={() => onDelete(cv)}>Delete</Button>
                </div>
            </div>
        </li>
    )
}
