/**
 * text-field.jsx
 * a labelled single line text input. the label is always visible, the hint sits under the input
 * and is read out by screen readers. maxLength matches the limits in the schemas.
 */
import { useId } from "react"

/**
 * @param {{
 *   label: string,
 *   value: string,
 *   onChange: (value: string) => void,
 *   hint?: string,
 *   error?: string,
 *   maxLength?: number,
 *   type?: string
 * }} props
 */
export default function TextField({ label, value, onChange, hint, error, maxLength = 300, type = "text" }) {
    const inputId = useId()
    const noteId = `${inputId}-note`
    const note = error || hint
    return (
        <div className="flex flex-col gap-2">
            {/* label */}
            <label htmlFor={inputId} className="font-medium">{label}</label>
            {/* input */}
            <input
                id={inputId}
                type={type}
                value={value}
                maxLength={maxLength}
                onChange={(event) => onChange(event.target.value)}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={note ? noteId : undefined}
                className={`min-h-11 w-full rounded-lg border bg-panel px-3 text-ink ${error ? "border-error" : "border-edge"}`}
            />
            {/* hint or error */}
            {note ? (
                <p id={noteId} role={error ? "alert" : undefined} className={`text-sm ${error ? "text-error" : "text-ink-3"}`}>{note}</p>
            ) : null}
        </div>
    )
}
