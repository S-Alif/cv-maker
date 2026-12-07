/**
 * text-area-field.jsx
 * a labelled multi line text box for descriptions, summaries and bullet lists.
 */
import { useId } from "react"

/**
 * @param {{
 *   label: string,
 *   value: string,
 *   onChange: (value: string) => void,
 *   hint?: string,
 *   rows?: number,
 *   maxLength?: number
 * }} props
 */
export default function TextAreaField({ label, value, onChange, hint, rows = 4, maxLength = 10000 }) {
    const inputId = useId()
    const hintId = `${inputId}-hint`
    return (
        <div className="flex flex-col gap-2">
            {/* label */}
            <label htmlFor={inputId} className="font-medium">{label}</label>
            {/* text box */}
            <textarea
                id={inputId}
                value={value}
                rows={rows}
                maxLength={maxLength}
                onChange={(event) => onChange(event.target.value)}
                aria-describedby={hint ? hintId : undefined}
                className="w-full rounded-lg border border-edge bg-panel px-3 py-2 text-ink"
            />
            {/* hint */}
            {hint ? <p id={hintId} className="text-sm text-ink-3">{hint}</p> : null}
        </div>
    )
}
