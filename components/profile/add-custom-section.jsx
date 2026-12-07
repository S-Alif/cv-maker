/**
 * add-custom-section.jsx
 * the card at the end of the profile page for adding a section of your own:
 * a title and a kind (paragraph, bullet list, dated entries, label and value pairs).
 */
import { useId, useState } from "react"
import Button from "../ui/button.jsx"
import TextField from "../ui/text-field.jsx"
import { useProfile } from "./profile-provider.jsx"
import { CUSTOM_KIND_NAMES } from "../../lib/constants/SECTION_FIELDS.js"
import { addCustomSection } from "../../lib/profile/profile-edits.js"

/**
 * @param {{ onAdded: (sectionId: string) => void }} props - called with the id of the new section
 */
export default function AddCustomSection({ onAdded }) {
    const { edit } = useProfile()
    const [title, setTitle] = useState("")
    const [kind, setKind] = useState("text")
    const kindId = useId()

    /**
     * adds the section and clears the form
     * @param {import("react").FormEvent} event
     */
    function handleSubmit(event) {
        event.preventDefault()
        const trimmedTitle = title.trim()
        if (trimmedTitle === "") return
        const sectionId = crypto.randomUUID()
        edit((profile) => addCustomSection(profile, sectionId, trimmedTitle, kind))
        setTitle("")
        onAdded(sectionId)
    }

    return (
        <section id="profile-section-add" aria-labelledby="add-section-title" className="scroll-mt-4 rounded-xl border border-dashed border-edge bg-panel p-5">
            {/* heading */}
            <h2 id="add-section-title" className="text-lg font-medium">Add your own section</h2>
            <p className="mt-1 text-ink-2">For anything the standard sections do not cover, such as hobbies, courses or talks.</p>
            {/* form */}
            <form onSubmit={handleSubmit} className="mt-4 grid gap-5 sm:grid-cols-2">
                <TextField
                    label="Section title"
                    value={title}
                    onChange={setTitle}
                />
                <div className="flex flex-col gap-2">
                    <label htmlFor={kindId} className="font-medium">What it holds</label>
                    <select
                        id={kindId}
                        value={kind}
                        onChange={(event) => setKind(event.target.value)}
                        className="min-h-11 rounded-lg border border-edge bg-panel px-3"
                    >
                        {Object.entries(CUSTOM_KIND_NAMES).map(([value, name]) => (
                            <option key={value} value={value}>{name}</option>
                        ))}
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <Button type="submit">Add section</Button>
                </div>
            </form>
        </section>
    )
}
