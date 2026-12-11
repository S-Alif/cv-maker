/**
 * template-example.jsx
 * the real template drawn with example details, scaled to the width of its parent.
 * used on the public pages. needs no saved data.
 */
import CvSheet from "../cvs/cv-sheet.jsx"
import ScaledSheet from "../cvs/scaled-sheet.jsx"
import { PAGE_SIZES } from "../../lib/constants/PAGE_SIZES.js"
import { createExampleCv } from "../../lib/templates/example-cv.js"

/**
 * @param {{ templateId: string, maxHeightRatio?: number }} props - maxHeightRatio shows only the top part of the page, 1 is the whole page
 */
export default function TemplateExample({ templateId, maxHeightRatio = 1 }) {
    const { cv, profile } = createExampleCv(templateId)
    return (
        <div
            aria-hidden="true"
            className="w-full overflow-hidden bg-white shadow-lg"
            style={{ aspectRatio: `${PAGE_SIZES.A4.widthMm} / ${PAGE_SIZES.A4.heightMm * maxHeightRatio}` }}
        >
            <ScaledSheet
                page={PAGE_SIZES[cv.style.pageSize]}
                fitWidth
            >
                <CvSheet
                    cv={cv}
                    profile={profile}
                />
            </ScaledSheet>
        </div>
    )
}
