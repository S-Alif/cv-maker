/**
 * cv-content-panel.jsx
 * the content side of the CV editor: every section placed in the CV with its settings,
 * and a control for adding sections that are not placed yet.
 * a linked CV reads the master profile, a fixed copy reads its own snapshot.
 */
import { useId, useState } from "react"
import Button from "../ui/button.jsx"
import CvSectionCard from "./cv-section-card.jsx"
import { useCv } from "./cv-provider.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { addSection } from "../../lib/cv/cv-edits.js"
import { getContentSource, listUnusedSections } from "../../lib/cv/cv-resolve.js"
import { getSectionInfo } from "../../lib/cv/section-info.js"

export default function CvContentPanel() {
    const { state, edit } = useCv()
    const { state: profileState } = useProfile()
    const selectId = useId()

    // section chosen in the add section list
    const [sectionToAdd, setSectionToAdd] = useState("")

    const cv = state.cv
    const source = getContentSource(cv, profileState.profile)
    const unusedSections = listUnusedSections(cv, profileState.profile)

    return (
        <div className="flex flex-col gap-5">
            {/* placed sections */}
            {cv.sections.length === 0 ? <p className="text-ink-2">This CV has no sections yet. Add one below.</p> : null}
            {cv.sections.map((cvSection, index) => {
                const info = getSectionInfo(source, cvSection.sectionId)
                if (!info) return null
                return (
                    <CvSectionCard
                        key={cvSection.sectionId}
                        cvSection={cvSection}
                        info={info}
                        source={source}
                        isFirst={index === 0}
                        isLast={index === cv.sections.length - 1}
                    />
                )
            })}
            {/* add a section */}
            {unusedSections.length > 0 ? (
                <div className="flex flex-wrap items-end gap-3 rounded-xl border border-dashed border-edge bg-panel p-5">
                    <div className="flex min-w-60 flex-1 flex-col gap-2">
                        <label htmlFor={selectId} className="font-medium">Add a section</label>
                        <select
                            id={selectId}
                            value={sectionToAdd}
                            onChange={(event) => setSectionToAdd(event.target.value)}
                            className="min-h-11 rounded-lg border border-edge bg-panel px-3"
                        >
                            <option value="">Choose a section</option>
                            {unusedSections.map((section) => (
                                <option key={section.id} value={section.id}>{section.title}</option>
                            ))}
                        </select>
                    </div>
                    <Button
                        variant="secondary"
                        onClick={() => {
                            if (sectionToAdd === "") return
                            edit((current) => addSection(current, source, sectionToAdd))
                            setSectionToAdd("")
                        }}
                    >
                        Add section
                    </Button>
                </div>
            ) : null}
        </div>
    )
}
