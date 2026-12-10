/**
 * cv-preview-panel.jsx
 * the preview side of the CV editor: template choice with real thumbnails, paper size,
 * the live preview with page end guides, and the print button.
 * a linked CV reads the master profile, so edits made in the profile dialog show here at once.
 */
import { useId } from "react"
import CvPrintButton from "./cv-print-button.jsx"
import CvSheet from "./cv-sheet.jsx"
import CvThumbnail from "./cv-thumbnail.jsx"
import { usePhotoUrl } from "../../lib/hooks/use-photo-url.js"
import ScaledSheet from "./scaled-sheet.jsx"
import { useCv } from "./cv-provider.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { TEMPLATES } from "../templates/template-registry.jsx"
import { PAGE_SIZES } from "../../lib/constants/PAGE_SIZES.js"
import { setPageSize, setTemplate } from "../../lib/cv/cv-edits.js"
import { getPhotoImageId } from "../../lib/cv/cv-resolve.js"

export default function CvPreviewPanel() {
    const { state, edit } = useCv()
    const { state: profileState } = useProfile()
    const paperId = useId()
    const cv = state.cv
    const profile = profileState.profile
    const photoUrl = usePhotoUrl(getPhotoImageId(cv, profile))

    // a linked CV cannot be drawn until the master profile has loaded
    if (!cv.isFixed && !profile) return <p role="status" className="text-ink-3">Loading preview</p>

    return (
        <div className="flex flex-col gap-6">
            {/* template choice */}
            <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
                <legend className="mb-2 font-medium">Template</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                    {TEMPLATES.map((template) => (
                        <label
                            key={template.id}
                            className={`flex cursor-pointer gap-3 rounded-xl border p-3 ${cv.templateId === template.id ? "border-accent bg-tint" : "border-hairline bg-panel"}`}
                        >
                            <input
                                type="radio"
                                name="template"
                                value={template.id}
                                checked={cv.templateId === template.id}
                                onChange={() => edit((current) => setTemplate(current, template.id))}
                                className="mt-1 size-5 shrink-0 accent-accent"
                            />
                            <span className="flex flex-col gap-2">
                                <CvThumbnail
                                    cv={cv}
                                    profile={profile}
                                    templateId={template.id}
                                    scale={0.15}
                                />
                                <span className="font-medium">{template.name}{template.type === "ats" ? " (for application systems)" : ""}</span>
                                <span className="text-ink-2">{template.description}</span>
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>
            {/* paper size and print */}
            <div className="flex flex-wrap items-end gap-3">
                <div className="flex flex-col gap-2">
                    <label htmlFor={paperId} className="font-medium">Paper</label>
                    <select
                        id={paperId}
                        value={cv.style.pageSize}
                        onChange={(event) => edit((current) => setPageSize(current, event.target.value))}
                        className="min-h-11 rounded-lg border border-edge bg-panel px-3"
                    >
                        <option value="A4">A4</option>
                        <option value="Letter">Letter</option>
                    </select>
                </div>
                <div className="flex-1" />
                <CvPrintButton
                    cv={cv}
                    profile={profile}
                    photoUrl={photoUrl}
                />
            </div>
            {/* live preview */}
            <div
                aria-label="CV preview"
                role="img"
                className="overflow-hidden rounded-2xl border border-hairline bg-desk p-4 lg:p-8"
            >
                <div className="bg-white shadow-lg">
                    <ScaledSheet
                        page={PAGE_SIZES[cv.style.pageSize]}
                        fitWidth
                        showPageGuides
                    >
                        <CvSheet
                            cv={cv}
                            profile={profile}
                            photoUrl={photoUrl}
                        />
                    </ScaledSheet>
                </div>
            </div>
            <p className="text-ink-3">The green lines show where a printed page ends.</p>
        </div>
    )
}
