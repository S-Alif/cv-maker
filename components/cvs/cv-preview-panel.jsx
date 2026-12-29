/**
 * cv-preview-panel.jsx
 * the right side of the CV editor: a toolbar with the paper size and the print button,
 * then the live preview with page end guides. on wide screens the toolbar stays put and only
 * the preview scrolls, so the CV is on screen without scrolling down to it.
 * a linked CV reads the master profile, so edits made in the profile dialog show here at once.
 */
import { useId } from "react"
import CvPrintButton from "./cv-print-button.jsx"
import CvSheet from "./cv-sheet.jsx"
import ScaledSheet from "./scaled-sheet.jsx"
import { useCv } from "./cv-provider.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { usePhotoUrl } from "../../lib/hooks/use-photo-url.js"
import { PAGE_SIZES } from "../../lib/constants/PAGE_SIZES.js"
import { setPageSize } from "../../lib/cv/cv-edits.js"
import { getPhotoImageId } from "../../lib/cv/cv-resolve.js"

export default function CvPreviewPanel() {
    const { state, edit } = useCv()
    const { state: profileState } = useProfile()
    const paperId = useId()
    const cv = state.cv
    const profile = profileState.profile
    const photoUrl = usePhotoUrl(getPhotoImageId(cv, profile))

    // a linked CV cannot be drawn until the master profile has loaded
    if (!cv.isFixed && !profile) return <p role="status" className="p-6 text-ink-3">Loading preview</p>

    return (
        <div className="flex flex-col xl:h-full xl:min-h-0">
            {/* toolbar: paper size and print, below the tab bar on small screens */}
            <div className="sticky top-[4.5rem] z-20 flex flex-wrap items-center gap-3 border-b border-hairline bg-panel px-4 py-2 xl:static xl:shrink-0 xl:px-6">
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
                <div className="ml-auto">
                    <CvPrintButton
                        cv={cv}
                        profile={profile}
                        photoUrl={photoUrl}
                    />
                </div>
            </div>
            {/* live preview, the paper is never wider than 52rem so it stays readable on big screens */}
            <div className="flex-1 bg-desk p-4 xl:overflow-y-auto xl:p-8">
                <div
                    aria-label="CV preview"
                    role="img"
                    className="mx-auto max-w-[52rem] bg-white shadow-lg"
                >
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
                <p className="mx-auto mt-4 max-w-[52rem] text-center text-ink-3">The green lines show where a printed page ends.</p>
            </div>
        </div>
    )
}
