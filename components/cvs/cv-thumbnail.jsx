/**
 * cv-thumbnail.jsx
 * a small picture of a CV made by drawing the real template at a small scale.
 * it is decoration for a CV that already has a name next to it, so it is hidden from screen readers.
 */
import CvSheet from "./cv-sheet.jsx"
import ScaledSheet from "./scaled-sheet.jsx"
import { getPhotoImageId } from "../../lib/cv/cv-resolve.js"
import { usePhotoUrl } from "../../lib/hooks/use-photo-url.js"
import { PAGE_SIZES } from "../../lib/constants/PAGE_SIZES.js"

// how much of the paper is shown: the top of the first page only
const VISIBLE_HEIGHT_RATIO = 0.75

/**
 * @param {{
 *   cv: object,
 *   profile: object | null,
 *   templateId?: string,
 *   scale?: number,
 *   isFluid?: boolean
 * }} props - isFluid fills the width of the parent and shows the top of the first page (My CVs cards)
 */
export default function CvThumbnail({ cv, profile, templateId, scale = 0.16, isFluid = false }) {
    const photoUrl = usePhotoUrl(getPhotoImageId(cv, profile))

    // a linked CV cannot be drawn until the profile has loaded
    if (!cv.isFixed && !profile) return null
    const page = PAGE_SIZES[cv.style.pageSize]
    if (isFluid) {
        return (
            <div
                aria-hidden="true"
                className="pointer-events-none aspect-[4/5] w-full overflow-hidden bg-white shadow-md"
            >
                <ScaledSheet
                    page={page}
                    fitWidth
                >
                    <CvSheet
                        cv={cv}
                        profile={profile}
                        templateId={templateId}
                        photoUrl={photoUrl}
                    />
                </ScaledSheet>
            </div>
        )
    }
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none shrink-0 overflow-hidden rounded border border-hairline bg-white shadow-sm"
            style={{ maxHeight: `${page.heightMm * 3.7795 * scale * VISIBLE_HEIGHT_RATIO}px` }}
        >
            <ScaledSheet
                page={page}
                scale={scale}
            >
                <CvSheet
                    cv={cv}
                    profile={profile}
                    templateId={templateId}
                    photoUrl={photoUrl}
                />
            </ScaledSheet>
        </div>
    )
}
