/**
 * new-cv-dialog.jsx
 * asks for a name, a starting point and a template, then hands them to the page to create the CV.
 * built on the native <dialog> element so focus stays inside and Escape closes it.
 * on a phone it fills the screen, on a wide screen it is a wide window: name and starting point on the left,
 * the template choice with real previews on the right. the buttons stay visible while the rest scrolls.
 */
import { useEffect, useRef, useState } from "react"
import Button from "../ui/button.jsx"
import TextField from "../ui/text-field.jsx"
import TemplateExample from "../public/template-example.jsx"
import { DEFAULT_TEMPLATE_ID, STARTING_POINTS } from "../../lib/constants/CV_DEFAULTS.js"
import { TEMPLATE_CATALOG } from "../../lib/constants/TEMPLATE_CATALOG.js"

/**
 * @param {{
 *   isOpen: boolean,
 *   initialTemplateId?: string,
 *   onCreate: (name: string, startingPointId: string, templateId: string) => void,
 *   onCancel: () => void
 * }} props - initialTemplateId is the template chosen when the dialog opens
 */
export default function NewCvDialog({ isOpen, initialTemplateId = DEFAULT_TEMPLATE_ID, onCreate, onCancel }) {
    const dialogRef = useRef(null)
    const [name, setName] = useState("")
    const [startingPointId, setStartingPointId] = useState("experienced")
    const [templateId, setTemplateId] = useState(initialTemplateId)

    // open or close the native dialog to match isOpen, and start each time with a clean name
    useEffect(() => {
        const dialog = dialogRef.current
        if (isOpen && !dialog.open) {
            setName("")
            setTemplateId(initialTemplateId)
            dialog.showModal()
        }
        if (!isOpen && dialog.open) dialog.close()
    }, [isOpen, initialTemplateId])

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="new-cv-title"
            onCancel={(event) => {
                event.preventDefault()
                onCancel()
            }}
            className="m-0 h-dvh max-h-none w-full max-w-none rounded-none border-0 bg-panel p-0 text-ink backdrop:bg-ink/50 open:flex open:flex-col sm:m-auto sm:h-auto sm:max-h-[90dvh] sm:max-w-5xl sm:rounded-2xl sm:border sm:border-hairline"
        >
            <form
                className="flex min-h-0 flex-1 flex-col"
                onSubmit={(event) => {
                    event.preventDefault()
                    onCreate(name.trim() || "Untitled CV", startingPointId, templateId)
                }}
            >
                {/* title */}
                <h2
                    id="new-cv-title"
                    className="m-0 border-b border-hairline px-5 py-4 font-display text-2xl font-medium sm:px-6"
                >
                    New CV
                </h2>
                {/* scrolling body: details on the left, templates on the right */}
                <div className="grid min-h-0 flex-1 gap-8 overflow-y-auto p-5 sm:p-6 lg:grid-cols-[22rem_1fr]">
                    {/* name and starting point */}
                    <div className="flex flex-col gap-6">
                        <TextField
                            label="CV name"
                            value={name}
                            hint="Only you see this, for example Backend jobs"
                            onChange={setName}
                        />
                        <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
                            <legend className="mb-2 p-0 font-medium">Starting point</legend>
                            {STARTING_POINTS.map((point) => (
                                <label
                                    key={point.id}
                                    className="flex items-start gap-3 rounded-lg border border-hairline p-3 has-checked:border-accent has-checked:bg-tint has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                                >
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
                    </div>
                    {/* template choice with previews, only drawn while the dialog is open */}
                    <fieldset className="m-0 min-w-0 border-0 p-0">
                        <legend className="mb-1 p-0 font-medium">Template</legend>
                        <p className="m-0 mb-3 text-ink-3">You can change it later.</p>
                        {isOpen ? (
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                                {TEMPLATE_CATALOG.map((template) => (
                                    <label
                                        key={template.id}
                                        className="flex cursor-pointer flex-col gap-2 rounded-xl border border-hairline bg-desk p-2 has-checked:border-accent has-checked:ring-2 has-checked:ring-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                                    >
                                        <input
                                            type="radio"
                                            name="template"
                                            value={template.id}
                                            checked={templateId === template.id}
                                            onChange={() => setTemplateId(template.id)}
                                            className="sr-only"
                                        />
                                        <TemplateExample
                                            templateId={template.id}
                                            maxHeightRatio={0.7}
                                        />
                                        <span className="px-1 pb-1">
                                            <span className="block font-medium">{template.name}</span>
                                            <span className="block text-sm text-ink-3">{template.type === "ats" ? "For application systems" : "Designed"}</span>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        ) : null}
                    </fieldset>
                </div>
                {/* answers, always visible */}
                <div className="flex justify-end gap-3 border-t border-hairline bg-panel px-5 py-4 sm:px-6">
                    <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                    <Button type="submit">Create CV</Button>
                </div>
            </form>
        </dialog>
    )
}
