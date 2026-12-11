/**
 * column-template.jsx
 * "Column": one column for application systems, with dates in a left gutter and quiet
 * uppercase headings. no rules, no graphics. the text comes before the dates in the markup.
 */
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactLine, PhotoFrame, SectionBlock } from "./template-parts.jsx"

// colors that do not depend on the accent
const TEXT_COLOR = "#1A211D"
const MUTED_COLOR = "#424D47"

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function ColumnTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    return (
        <div
            style={{
                width: `${page.widthMm}mm`,
                minHeight: `${page.heightMm}mm`,
                boxSizing: "border-box",
                padding: `${theme.marginMm}mm`,
                boxDecorationBreak: "clone",
                WebkitBoxDecorationBreak: "clone",
                background: "#FFFFFF",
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
                        {header.name ? <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 500, fontSize: "2.3em", lineHeight: 1.1 }}>{header.name}</h1> : null}
                        {header.headline ? <div style={{ fontSize: "1.15em", color: theme.accent }}>{header.headline}</div> : null}
                        <div style={{ marginTop: "2mm", color: MUTED_COLOR }}>
                            <ContactLine contacts={header.contacts} />
                        </div>
                    </div>
                    {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                </header>
            ) : null}
            {/* sections */}
            {[...doc.main, ...doc.side].map((section) => (
                <SectionBlock
                    key={section.id}
                    section={section}
                    mutedColor={MUTED_COLOR}
                    entryLayout="gutter"
                    datesWidthMm={32}
                    sectionGapMm={6}
                    headingStyle={{
                        fontFamily: theme.bodyFont,
                        fontWeight: 600,
                        fontSize: "0.85em",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: theme.accent,
                        marginBottom: "3mm"
                    }}
                />
            ))}
        </div>
    )
}
