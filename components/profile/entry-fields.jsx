/**
 * entry-fields.jsx
 * the input fields of one profile entry. which fields show, and what they are called,
 * comes from the section's settings in lib/constants/SECTION_FIELDS.js.
 * a link is only saved once it passes the safe link check, so a half typed link
 * can never block saving of the rest of the profile.
 */
import { useEffect, useState } from "react"
import TextAreaField from "../ui/text-area-field.jsx"
import TextField from "../ui/text-field.jsx"
import LevelPicker from "./level-picker.jsx"
import { TEXT_FORMAT_HINT } from "../../lib/constants/SECTION_FIELDS.js"
import { isSafeUrl } from "../../lib/utils/safe-url.js"

/**
 * a link input that keeps what is typed until it is a valid link
 * @param {{
 *   label: string,
 *   value: string,
 *   onChange: (value: string) => void
 * }} props
 */
function LinkField({ label, value, onChange }) {
    const [draft, setDraft] = useState(value)

    // follow changes that did not come from typing, such as undo
    useEffect(() => setDraft(value), [value])

    const isInvalid = draft !== "" && !isSafeUrl(draft)
    return (
        <TextField
            label={label}
            value={draft}
            maxLength={2000}
            hint="Starts with https://"
            error={isInvalid ? "Start the link with https://, http://, mailto: or tel:" : ""}
            onChange={(next) => {
                setDraft(next)
                if (next === "" || isSafeUrl(next)) onChange(next)
            }}
        />
    )
}

/**
 * @param {{
 *   kind: "text" | "dated" | "pair",
 *   config: object,
 *   entry: object,
 *   onChange: (field: string, value: string | number) => void
 * }} props
 */
export default function EntryFields({ kind, config, entry, onChange }) {
    // label and value pair
    if (kind === "pair") {
        return (
            <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                    label={config.label}
                    value={entry.label}
                    onChange={(value) => onChange("label", value)}
                />
                <TextField
                    label={config.value}
                    value={entry.value}
                    onChange={(value) => onChange("value", value)}
                />
                {/* skill level */}
                {config.hasLevel ? (
                    <div className="sm:col-span-2">
                        <LevelPicker
                            level={Number(entry.level) || 0}
                            onChange={(level) => onChange("level", level)}
                        />
                    </div>
                ) : null}
            </div>
        )
    }

    // title and a block of text
    if (kind === "text") {
        return (
            <div className="grid gap-5">
                <TextField
                    label={config.title}
                    value={entry.title}
                    onChange={(value) => onChange("title", value)}
                />
                <TextAreaField
                    label={config.text}
                    value={entry.text}
                    hint={TEXT_FORMAT_HINT}
                    onChange={(value) => onChange("text", value)}
                />
            </div>
        )
    }

    // dated entry: title, subtitle, place, dates, description, link
    return (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <TextField
                label={config.title}
                value={entry.title}
                onChange={(value) => onChange("title", value)}
            />
            <TextField
                label={config.subtitle}
                value={entry.subtitle}
                onChange={(value) => onChange("subtitle", value)}
            />
            {config.hasLocation ? (
                <TextField
                    label="Place"
                    value={entry.location}
                    onChange={(value) => onChange("location", value)}
                />
            ) : null}
            {config.dateMode === "range" ? (
                <>
                    <TextField
                        label="Start"
                        value={entry.startDate}
                        hint="For example March 2024"
                        onChange={(value) => onChange("startDate", value)}
                    />
                    <TextField
                        label="End"
                        value={entry.endDate}
                        hint="Write Present for a current one"
                        onChange={(value) => onChange("endDate", value)}
                    />
                </>
            ) : null}
            {config.dateMode === "single" ? (
                <TextField
                    label="Date"
                    value={entry.startDate}
                    onChange={(value) => onChange("startDate", value)}
                />
            ) : null}
            <div className="col-span-full">
                <TextAreaField
                    label={config.description}
                    value={entry.description}
                    hint={TEXT_FORMAT_HINT}
                    onChange={(value) => onChange("description", value)}
                />
            </div>
            {config.hasLink ? (
                <LinkField
                    label="Link"
                    value={entry.link}
                    onChange={(value) => onChange("link", value)}
                />
            ) : null}
        </div>
    )
}
