/**
 * cv-card.jsx
 * one row of the My CVs list: name, kind (linked or fixed copy), last change and its actions.
 * rename happens in place.
 */
import { useState } from "react"
import { Link } from "react-router"
import Button from "../ui/button.jsx"
import LinkButton from "../ui/link-button.jsx"
import TextField from "../ui/text-field.jsx"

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
 *   onRename: (cv: object, name: string) => void,
 *   onDuplicate: (cv: object) => void,
 *   onFix: (cv: object) => void,
 *   onDelete: (cv: object) => void
 * }} props
 */
export default function CvCard({ cv, onRename, onDuplicate, onFix, onDelete }) {
    const [isRenaming, setIsRenaming] = useState(false)
    const [draftName, setDraftName] = useState(cv.name)

    return (
        <li className="flex flex-col gap-4 rounded-xl border border-hairline bg-panel p-5">
            {/* name and kind */}
            {isRenaming ? (
                <form
                    className="flex flex-wrap items-end gap-3"
                    onSubmit={(event) => {
                        event.preventDefault()
                        onRename(cv, draftName)
                        setIsRenaming(false)
                    }}
                >
                    <div className="min-w-60 flex-1">
                        <TextField
                            label="CV name"
                            value={draftName}
                            onChange={setDraftName}
                        />
                    </div>
                    <Button type="submit">Save name</Button>
                    <Button variant="secondary" onClick={() => setIsRenaming(false)}>Cancel</Button>
                </form>
            ) : (
                <div>
                    <h2 className="text-lg font-semibold">
                        <Link to={`/app/cvs/${cv.id}`} className="hover:underline">{cv.name}</Link>
                    </h2>
                    <p className="text-ink-2">
                        {cv.isFixed ? `Fixed copy from ${formatTime(cv.fixedAt)}` : "Linked to your master profile"}
                        {" · "}
                        Changed {formatTime(cv.updatedAt)}
                    </p>
                </div>
            )}
            {/* actions */}
            <div className="flex flex-wrap gap-3">
                <LinkButton to={`/app/cvs/${cv.id}`}>Open</LinkButton>
                <Button variant="secondary" onClick={() => { setDraftName(cv.name); setIsRenaming(true) }}>Rename</Button>
                <Button variant="secondary" onClick={() => onDuplicate(cv)}>Duplicate</Button>
                {cv.isFixed ? null : <Button variant="secondary" onClick={() => onFix(cv)}>Save fixed copy</Button>}
                <Button variant="secondary" onClick={() => onDelete(cv)}>Delete</Button>
            </div>
        </li>
    )
}
