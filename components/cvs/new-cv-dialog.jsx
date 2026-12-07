/**
 * new-cv-dialog.jsx
 * asks for a name and a starting point, then hands them to the page to create the CV.
 * built on the native <dialog> element so focus stays inside and Escape closes it.
 */
import { useEffect, useRef, useState } from "react"
import Button from "../ui/button.jsx"
import TextField from "../ui/text-field.jsx"
import { STARTING_POINTS } from "../../lib/constants/CV_DEFAULTS.js"

/**
 * @param {{
 *   isOpen: boolean,
 *   onCreate: (name: string, startingPointId: string) => void,
 *   onCancel: () => void
 * }} props
 */
export default function NewCvDialog({ isOpen, onCreate, onCancel }) {
    const dialogRef = useRef(null)
    const [name, setName] = useState("")
    const [startingPointId, setStartingPointId] = useState("experienced")

    // open or close the native dialog to match isOpen, and start each time with a clean name
    useEffect(() => {
        const dialog = dialogRef.current
        if (isOpen && !dialog.open) {
            setName("")
            dialog.showModal()
        }
        if (!isOpen && dialog.open) dialog.close()
    }, [isOpen])

    return (
        <dialog
            ref={dialogRef}
            aria-label="New CV"
            onCancel={(event) => {
                event.preventDefault()
                onCancel()
            }}
            className="m-auto w-full max-w-lg rounded-xl border border-hairline bg-panel p-6 text-ink backdrop:bg-ink/50"
        >
            <form
                className="flex flex-col gap-5"
                onSubmit={(event) => {
                    event.preventDefault()
                    onCreate(name.trim() || "Untitled CV", startingPointId)
                }}
            >
                <h2 className="text-lg font-semibold">New CV</h2>
                {/* name */}
                <TextField
                    label="CV name"
                    value={name}
                    hint="Only you see this, for example Backend jobs"
                    onChange={setName}
                />
                {/* starting points */}
                <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 font-medium">Starting point</legend>
                    {STARTING_POINTS.map((point) => (
                        <label key={point.id} className="flex items-start gap-3 rounded-lg border border-hairline p-3">
                            <input
                                type="radio"
                                name="starting-point"
                                value={point.id}
                                checked={startingPointId === point.id}
                                onChange={() => setStartingPointId(point.id)}
                                className="mt-1 size-5 accent-accent"
                            />
                            <span>
                                <span className="block font-medium">{point.name}</span>
                                <span className="block text-ink-2">{point.description}</span>
                            </span>
                        </label>
                    ))}
                </fieldset>
                {/* answers */}
                <div className="flex justify-end gap-3">
                    <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                    <Button type="submit">Create CV</Button>
                </div>
            </form>
        </dialog>
    )
}
