/**
 * rail-template.jsx
 * "Rail": a thin colored strip down the left edge, and section headings placed in a label column
 * beside their entries, like a printed editorial page. a single flow: main sections, then side sections.
 * the strip is a hard stop gradient on the sheet, so it repeats on every printed page.
 */
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactLine, PhotoFrame, SectionBlock } from "./template-parts.jsx"

// colors that do not depend on the accent
const TEXT_COLOR = "#1A211D"
const MUTED_COLOR = "#424D47"

// width of the colored strip
const RAIL_MM = 7

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function RailTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    return (
        <div
            style={{
                width: `${page.widthMm}mm`,
                minHeight: `${page.heightMm}mm`,
                boxSizing: "border-box",
                padding: `${theme.marginMm}mm ${theme.marginMm}mm ${theme.marginMm}mm ${RAIL_MM + theme.marginMm * 0.8}mm`,
                boxDecorationBreak: "clone",
                WebkitBoxDecorationBreak: "clone",
                background: `linear-gradient(to right, ${theme.accent} 0 ${RAIL_MM}mm, #FFFFFF ${RAIL_MM}mm 100%)`,
                color: TEXT_COLOR,
                fontFamily: theme.bodyFont,
                fontSize: theme.fontSize,
                lineHeight: theme.lineHeight,
                WebkitPrintColorAdjust: "exact",
                printColorAdjust: "exact"
            }}
        >
            {/* header */}
            {header.name || header.headline || header.contacts.length > 0 || doc.photo ? (
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "6mm", marginBottom: "8mm" }}>
                    <div>
                        {header.name ? <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 500, fontSize: "2.5em", lineHeight: 1.05, color: theme.accent }}>{header.name}</h1> : null}
                        {header.headline ? <div style={{ fontSize: "1.2em" }}>{header.headline}</div> : null}
                        <div style={{ marginTop: "2mm", color: MUTED_COLOR }}>
                            <ContactLine contacts={header.contacts} />
                        </div>
                    </div>
                    {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                </header>
            ) : null}
            {/* sections with headings in a label column */}
            {[...doc.main, ...doc.side].map((section) => (
                <SectionBlock
                    key={section.id}
                    section={section}
                    mutedColor={MUTED_COLOR}
                    headingPlacement="left"
                    labelWidthMm={34}
                    sectionGapMm={6}
                    headingStyle={{
                        fontFamily: theme.headingFont,
                        fontSize: "1.15em",
                        color: theme.accent
                    }}
                />
            ))}
        </div>
    )
}
