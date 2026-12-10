/**
 * cv-print-button.jsx
 * the "Print or save as PDF" button. on click it draws one full size copy of the CV in a layer
 * attached to the page body, opens the browser print dialog, and removes the copy afterwards.
 * print styles hide everything except that copy. the PDF is made by the browser, so the
 * text stays selectable. the CV name is used as the file name by most browsers.
 */
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Button from "../ui/button.jsx"
import CvSheet from "./cv-sheet.jsx"
import { PAGE_SIZES } from "../../lib/constants/PAGE_SIZES.js"

/**
 * @param {{ cv: object, profile: object | null, photoUrl?: string }} props
 */
export default function CvPrintButton({ cv, profile, photoUrl = "" }) {
    const [isPrinting, setIsPrinting] = useState(false)
    const page = PAGE_SIZES[cv.style.pageSize]

    // once the print copy is drawn: set the file name, wait for the photo to be ready, print, then clean up
    useEffect(() => {
        if (!isPrinting) return
        const previousTitle = document.title
        const finish = () => {
            document.title = previousTitle
            setIsPrinting(false)
        }
        document.title = cv.name
        window.addEventListener("afterprint", finish, { once: true })
        const photos = [...document.querySelectorAll(".cv-print-root img")]
        Promise.all(photos.map((photo) => photo.decode().catch(() => {}))).then(() => window.print())
        return () => window.removeEventListener("afterprint", finish)
    }, [isPrinting, cv.name])

    return (
        <>
            <Button onClick={() => setIsPrinting(true)}>Print or save as PDF</Button>
            {/* print copy, only exists while printing */}
            {isPrinting
                ? createPortal(
                      <div className="cv-print-root">
                          <style>{`
                              @page { size: ${cv.style.pageSize}; margin: 0 }
                              .cv-print-root { display: none }
                              @media print {
                                  body > *:not(.cv-print-root) { display: none !important }
                                  .cv-print-root { display: block }
                                  body { background: #FFFFFF !important }
                              }
                              @media screen { .cv-print-root { display: none !important } }
                          `}</style>
                          <div style={{ width: `${page.widthMm}mm` }}>
                              <CvSheet
                                  cv={cv}
                                  profile={profile}
                                  photoUrl={photoUrl}
                              />
                          </div>
                      </div>,
                      document.body
                  )
                : null}
        </>
    )
}
