/**
 * cv-entry-chooser.jsx
 * lists every entry of a section from the CV's content source and lets the person tick the ones
 * this CV shows. summary versions use radio buttons because a CV shows one at a time.
 * each ticked entry has an "Edit text" part that opens the entry editor.
 */
import { useCv } from "./cv-provider.jsx"
import CvEntryEditor from "./cv-entry-editor.jsx"
import { setEntrySelected } from "../../lib/cv/cv-edits.js"
import { SINGLE_ENTRY_SECTION_IDS } from "../../lib/constants/CV_DEFAULTS.js"
import { getEntryName } from "../../lib/profile/section-summary.js"

/**
 * @param {{
 *   sectionId: string,
 *   info: { kind: "text" | "dated" | "pair", config: object, entries: object[] },
 *   source: object,
 *   chosenIds: string[]
 * }} props - source is the profile, or the snapshot of a fixed copy
 */
export default function CvEntryChooser({ sectionId, info, source, chosenIds }) {
    const { state, edit } = useCv()
    const cv = state.cv
    const isSingle = SINGLE_ENTRY_SECTION_IDS.includes(sectionId)

    if (info.entries.length === 0) {
        return <p className="text-ink-2">Nothing here yet. Add entries in your master profile.</p>
    }

    return (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {info.entries.map((entry) => {
                const isChosen = chosenIds.includes(entry.id)
                const shownEntry = cv.isFixed ? entry : { ...entry, ...cv.overrides[entry.id] }
                return (
                    <li key={entry.id} className="rounded-lg border border-hairline p-3">
                        {/* choose this entry */}
                        <label className="flex min-h-11 items-center gap-3">
                            <input
                                type={isSingle ? "radio" : "checkbox"}
                                name={`${sectionId}-choice`}
                                checked={isChosen}
                                onChange={(event) => edit((current) => setEntrySelected(current, source, sectionId, entry.id, isSingle ? true : event.target.checked))}
                                className="size-5 accent-accent"
                            />
                            <span className="font-medium">{getEntryName(shownEntry)}</span>
                        </label>
                        {/* edit the text of a chosen entry */}
                        {isChosen ? (
                            <details className="mt-2">
                                <summary className="flex min-h-11 cursor-pointer items-center font-medium text-accent">Edit text</summary>
                                <div className="pt-3">
                                    <CvEntryEditor
                                        sectionId={sectionId}
                                        kind={info.kind}
                                        config={info.config}
                                        entry={shownEntry}
                                    />
                                </div>
                            </details>
                        ) : null}
                    </li>
                )
            })}
        </ul>
    )
}
