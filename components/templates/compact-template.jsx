/**
 * compact-template.jsx
 * "Compact": one column for application systems, with tight spacing and skills on one line,
 * so a long career fits in fewer pages. header is a single row: name left, contacts right.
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
export default function CompactTemplate({ doc, style, page }) {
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
                lineHeight: Math.max(1, theme.lineHeight - 0.1),
                WebkitPrintColorAdjust: "exact",
                printColorAdjust: "exact"
            }}
        >
            {/* header, one row */}
            {header.name || header.headline || header.contacts.length > 0 || doc.photo ? (
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "6mm", marginBottom: "4mm" }}>
                    <div>
                        {header.name ? <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 500, fontSize: "1.9em", lineHeight: 1.1, color: theme.accent }}>{header.name}</h1> : null}
                        {header.headline ? <div>{header.headline}</div> : null}
                    </div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: "5mm" }}>
                        <div style={{ textAlign: "right", color: MUTED_COLOR }}>
                            <ContactLine
                                contacts={header.contacts}
                                separator=" | "
                            />
                        </div>
                        {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                    </div>
                </header>
            ) : null}
            {/* sections */}
            {[...doc.main, ...doc.side].map((section) => (
                <SectionBlock
                    key={section.id}
                    section={section}
                    mutedColor={MUTED_COLOR}
                    entryGapMm={1.8}
                    sectionGapMm={3}
                    isPairInline
                    headingStyle={{
                        fontFamily: theme.bodyFont,
                        fontWeight: 700,
                        fontSize: "0.9em",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: theme.accent,
                        borderBottom: `0.3mm solid ${theme.accent}`,
                        paddingBottom: "0.5mm",
                        marginBottom: "1.5mm"
                    }}
                />
            ))}
        </div>
    )
}
