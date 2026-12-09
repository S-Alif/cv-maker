/**
 * cv-sheet.jsx
 * draws a CV on a sheet of paper at its real size, using the template the CV has chosen.
 * needs the master profile for linked CVs. wrap it in ScaledSheet to show it smaller.
 */
import { useMemo } from "react"
import { getTemplate } from "../templates/template-registry.jsx"
import { PAGE_SIZES } from "../../lib/constants/PAGE_SIZES.js"
import { buildCvDocument } from "../../lib/cv/cv-document.js"

/**
 * @param {{
 *   cv: object,
 *   profile: object | null,
 *   templateId?: string
 * }} props - templateId shows another template than the one the CV uses (template picker)
 */
export default function CvSheet({ cv, profile, templateId }) {
    const doc = useMemo(() => buildCvDocument(cv, profile), [cv, profile])
    const Template = getTemplate(templateId ?? cv.templateId).component
    return (
        <Template
            doc={doc}
            style={cv.style}
            page={PAGE_SIZES[cv.style.pageSize]}
        />
    )
}
