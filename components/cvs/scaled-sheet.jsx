/**
 * scaled-sheet.jsx
 * shows a full size sheet smaller. the sheet is drawn at its real size and shrunk with a css
 * transform, so what you see is the same markup that prints.
 *   fitWidth : scale so the sheet fills the width of the parent (the live preview)
 *   scale    : a fixed scale (thumbnails)
 * showPageGuides draws a dashed line where each printed page ends.
 */
import { useRef } from "react"
import { PIXELS_PER_MM } from "../../lib/constants/PAGE_SIZES.js"
import { useElementSize } from "../../lib/hooks/use-element-size.js"

/**
 * @param {{
 *   page: { widthMm: number, heightMm: number },
 *   fitWidth?: boolean,
 *   scale?: number,
 *   showPageGuides?: boolean,
 *   children: import("react").ReactNode
 * }} props
 */
export default function ScaledSheet({ page, fitWidth = false, scale = 0.2, showPageGuides = false, children }) {
    const frameRef = useRef(null)
    const sheetRef = useRef(null)
    const frameSize = useElementSize(frameRef)
    const sheetSize = useElementSize(sheetRef)

    const sheetWidthPx = page.widthMm * PIXELS_PER_MM
    const appliedScale = fitWidth ? (frameSize.width > 0 ? frameSize.width / sheetWidthPx : 0) : scale
    const pageHeightPx = page.heightMm * PIXELS_PER_MM

    return (
        <div
            ref={frameRef}
            style={{
                width: fitWidth ? "100%" : `${sheetWidthPx * scale}px`,
                height: `${sheetSize.height * appliedScale}px`,
                overflow: "hidden",
                position: "relative"
            }}
        >
            {/* the sheet at real size, shrunk from its top left corner */}
            <div
                ref={sheetRef}
                style={{
                    width: `${sheetWidthPx}px`,
                    transform: `scale(${appliedScale})`,
                    transformOrigin: "top left",
                    visibility: appliedScale > 0 ? "visible" : "hidden"
                }}
            >
                {children}
                {/* page end guides, only on screen */}
                {showPageGuides ? (
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            inset: 0,
                            pointerEvents: "none",
                            backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${pageHeightPx - 2}px, rgba(31,92,70,0.55) ${pageHeightPx - 2}px, rgba(31,92,70,0.55) ${pageHeightPx}px)`
                        }}
                    />
                ) : null}
            </div>
        </div>
    )
}
