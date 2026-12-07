/**
 * cv-section-card.jsx
 * one section placed in the CV: its title in this CV, hide switch, column, move and remove buttons,
 * and the entry chooser. collapsed by default, the summary line shows how many entries are chosen.
 */
import { useId } from "react"
import { ArrowDown, ArrowUp } from "lucide-react"
import Button from "../ui/button.jsx"
import TextField from "../ui/text-field.jsx"
import CvEntryChooser from "./cv-entry-chooser.jsx"
import { useCv } from "./cv-provider.jsx"
import { moveSection, removeSection, setSectionColumn, setSectionHidden, setSectionTitle } from "../../lib/cv/cv-edits.js"

// shared look of the small icon buttons
const iconButtonClass = "inline-flex size-11 items-center justify-center rounded-lg bg-soft text-ink hover:bg-hairline disabled:opacity-40"

/**
 * @param {{
 *   cvSection: object,
 *   info: { id: string, title: string, kind: "text" | "dated" | "pair", config: object, entries: object[] },
 *   source: object,
 *   isFirst: boolean,
 *   isLast: boolean
 * }} props - cvSection is the CV's placement of the section, info is the section in the content source
 */
export default function CvSectionCard({ cvSection, info, source, isFirst, isLast }) {
    const { edit } = useCv()
    const columnId = useId()
    const shownTitle = cvSection.titleOverride ?? info.title
    const sectionId = cvSection.sectionId

    return (
        <details className="rounded-xl border border-hairline bg-panel">
            {/* collapsed line */}
            <summary className="flex min-h-14 cursor-pointer items-center gap-3 px-5">
                <span className={`flex-1 text-lg font-medium ${cvSection.isHidden ? "text-ink-3 line-through" : ""}`}>{shownTitle}</span>
                <span className="text-ink-3">
                    {cvSection.isHidden ? "Hidden, " : ""}
                    {cvSection.entryIds.length} of {info.entries.length} chosen
                </span>
            </summary>
            {/* section settings and entries */}
            <div className="flex flex-col gap-5 border-t border-hairline p-5">
                <div className="grid gap-5 sm:grid-cols-2">
                    <TextField
                        label="Title in this CV"
                        value={cvSection.titleOverride ?? ""}
                        hint={`Leave empty to use "${info.title}"`}
                        onChange={(title) => edit((cv) => setSectionTitle(cv, sectionId, title), `${sectionId}.title`)}
                    />
                    <div className="flex flex-col gap-2">
                        <label htmlFor={columnId} className="font-medium">Column</label>
                        <select
                            id={columnId}
                            value={cvSection.column}
                            onChange={(event) => edit((cv) => setSectionColumn(cv, sectionId, event.target.value))}
                            className="min-h-11 rounded-lg border border-edge bg-panel px-3"
                        >
                            <option value="main">Main</option>
                            <option value="side">Side</option>
                        </select>
                        <p className="text-sm text-ink-3">Templates with one column show the main column first, then the side column.</p>
                    </div>
                </div>
                {/* hide, move and remove */}
                <div className="flex flex-wrap items-center gap-3">
                    <label className="flex min-h-11 flex-1 items-center gap-3">
                        <input
                            type="checkbox"
                            checked={cvSection.isHidden}
                            onChange={(event) => edit((cv) => setSectionHidden(cv, sectionId, event.target.checked))}
                            className="size-5 accent-accent"
                        />
                        Hide this section in this CV
                    </label>
                    <button
                        type="button"
                        aria-label={`Move ${shownTitle} up`}
                        disabled={isFirst}
                        onClick={() => edit((cv) => moveSection(cv, sectionId, -1))}
                        className={iconButtonClass}
                    >
                        <ArrowUp aria-hidden="true" size={18} />
                    </button>
                    <button
                        type="button"
                        aria-label={`Move ${shownTitle} down`}
                        disabled={isLast}
                        onClick={() => edit((cv) => moveSection(cv, sectionId, 1))}
                        className={iconButtonClass}
                    >
                        <ArrowDown aria-hidden="true" size={18} />
                    </button>
                    <Button variant="secondary" onClick={() => edit((cv) => removeSection(cv, sectionId))}>Remove from CV</Button>
                </div>
                {/* entries */}
                <CvEntryChooser
                    sectionId={sectionId}
                    info={info}
                    source={source}
                    chosenIds={cvSection.entryIds}
                />
            </div>
        </details>
    )
}
