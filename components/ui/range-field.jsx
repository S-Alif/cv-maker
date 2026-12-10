/**
 * range-field.jsx
 * a labelled slider that also shows its current value. keyboard and touch friendly.
 */
import { useId } from "react"

/**
 * @param {{
 *   label: string,
 *   value: number,
 *   min: number,
 *   max: number,
 *   step: number,
 *   unit?: string,
 *   onChange: (value: number) => void
 * }} props
 */
export default function RangeField({ label, value, min, max, step, unit = "", onChange }) {
    const inputId = useId()
    return (
        <div className="flex flex-col gap-2">
            {/* label and value */}
            <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={inputId} className="font-medium">{label}</label>
                <span className="text-ink-2">{value}{unit}</span>
            </div>
            {/* slider */}
            <input
                id={inputId}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
                className="h-11 w-full accent-accent"
            />
        </div>
    )
}
