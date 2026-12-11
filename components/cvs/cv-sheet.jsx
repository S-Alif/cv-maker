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
 *   templateId?: string,
 *   photoUrl?: string,
 *   pageCount?: number
 * }} props - pageCount makes the sheet exactly that many pages tall, so colored columns and strips run to the end of the last printed page. photoUrl is the address of the photo (see usePhotoUrl). templateId shows another template than the one the CV uses (template picker)
 */
export default function CvSheet({ cv, profile, templateId, photoUrl = "", pageCount = 1 }) {
    const doc = useMemo(() => buildCvDocument(cv, profile, photoUrl), [cv, profile, photoUrl])
    const Template = getTemplate(templateId ?? cv.templateId).component
    return (
        <Template
            doc={doc}
            style={cv.style}
            page={{ widthMm: PAGE_SIZES[cv.style.pageSize].widthMm, heightMm: PAGE_SIZES[cv.style.pageSize].heightMm * pageCount }}
        />
    )
}
