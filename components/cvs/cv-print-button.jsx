/**
 * cv-print-button.jsx
 * the "Print or save as PDF" button. on click it draws one full size copy of the CV in a layer
 * attached to the page body, counts how many pages it needs, makes it exactly that tall (so colored
 * columns reach the end of the last page), opens the browser print dialog, and removes the copy afterwards.
 * print styles hide everything except that copy. the PDF is made by the browser, so the
 * text stays selectable. the CV name is used as the file name by most browsers.
 */
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Button from "../ui/button.jsx"
import CvSheet from "./cv-sheet.jsx"
import { PAGE_SIZES, PIXELS_PER_MM } from "../../lib/constants/PAGE_SIZES.js"

/**
 * @param {{ cv: object, profile: object | null, photoUrl?: string }} props
 */
export default function CvPrintButton({ cv, profile, photoUrl = "" }) {
    const [isPrinting, setIsPrinting] = useState(false)

    // number of printed pages, 0 until the print copy has been measured
    const [pageCount, setPageCount] = useState(0)
    const page = PAGE_SIZES[cv.style.pageSize]

    // once the print copy is drawn: measure its height to get the page count
    useEffect(() => {
        if (!isPrinting || pageCount > 0) return
        const sheet = document.querySelector(".cv-print-root > div > *")
        const heightMm = sheet.getBoundingClientRect().height / PIXELS_PER_MM
        setPageCount(Math.max(1, Math.ceil(heightMm / page.heightMm - 0.01)))
    }, [isPrinting, pageCount, page.heightMm])

    // once the print copy has its final height: set the file name, wait for the photo to be ready, print, then clean up
    useEffect(() => {
        if (!isPrinting || pageCount === 0) return
        const previousTitle = document.title
        const finish = () => {
            document.title = previousTitle
            setIsPrinting(false)
            setPageCount(0)
        }
        document.title = cv.name
        window.addEventListener("afterprint", finish, { once: true })
        const photos = [...document.querySelectorAll(".cv-print-root img")]
        Promise.all(photos.map((photo) => photo.decode().catch(() => {}))).then(() => window.print())
        return () => window.removeEventListener("afterprint", finish)
    }, [isPrinting, pageCount, cv.name])

    return (
        <>
            <Button onClick={() => setIsPrinting(true)}>Print or save as PDF</Button>
            {/* print copy, only exists while printing */}
            {isPrinting
                ? createPortal(
                      <div className="cv-print-root">
                          <style>{`
                              @page { size: ${cv.style.pageSize}; margin: 0 }
                              .cv-print-root { position: absolute; left: -99999px; top: 0; visibility: hidden }
                              @media print {
                                  body > *:not(.cv-print-root) { display: none !important }
                                  .cv-print-root { position: static; visibility: visible }
                                  body { background: #FFFFFF !important }
                              }
                          `}</style>
                          <div style={{ width: `${page.widthMm}mm` }}>
                              <CvSheet
                                  cv={cv}
                                  profile={profile}
                                  photoUrl={photoUrl}
                                  pageCount={Math.max(1, pageCount)}
                              />
                          </div>
                      </div>,
                      document.body
                  )
                : null}
        </>
    )
}
