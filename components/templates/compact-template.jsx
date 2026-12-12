/**
 * compact-template.jsx
 * "Compact": a dense one column layout for people with a lot to say. a colored bar tops every page,
 * the name sits left with contacts stacked on the right, entries use one line for title and company.
 * no tables or text boxes. aims to fit more on one page without looking crowded.
 */
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactStack, PhotoFrame, SectionBlock } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#17201B"
const MUTED_COLOR = "#59645D"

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
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                width: `${page.widthMm}mm`,
                minHeight: `${page.heightMm}mm`,
                boxSizing: "border-box",
                padding: `${Math.max(theme.marginMm - 10, 5)}mm ${theme.marginMm}mm ${theme.marginMm}mm`,
                borderTop: `3mm solid ${theme.accent}`,
                boxDecorationBreak: "clone",
                WebkitBoxDecorationBreak: "clone",
                background: "#FFFFFF",
                color: INK_COLOR,
                fontFamily: theme.bodyFont,
                // a little smaller than the chosen size, this layout is meant to be dense
                fontSize: `calc(${theme.fontSize} * 0.95)`,
                lineHeight: Math.max(theme.lineHeight - 0.1, 1.2),
                WebkitPrintColorAdjust: "exact",
                printColorAdjust: "exact"
            }}
        >
            {/* header: photo and name on the left, contacts stacked on the right */}
            {hasHeader ? (
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "8mm", marginBottom: "6mm", paddingTop: "4mm" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "5mm" }}>
                        {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                        <div>
                            {/* name */}
                            {header.name ? (
                                <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 600, fontSize: "2.3em", lineHeight: 1.05 }}>{header.name}</h1>
                            ) : null}
                            {/* headline */}
                            {header.headline ? <div style={{ marginTop: "1mm", fontSize: "1.1em", fontWeight: 500, color: theme.accent }}>{header.headline}</div> : null}
                        </div>
                    </div>
                    {/* contacts */}
                    {header.contacts.length > 0 ? (
                        <div style={{ color: MUTED_COLOR, fontSize: "0.94em", lineHeight: 1.45 }}>
                            <ContactStack
                                contacts={header.contacts}
                                align="right"
                            />
                        </div>
                    ) : null}
                </header>
            ) : null}
            {/* sections */}
            {[...doc.main, ...doc.side].map((section) => (
                <SectionBlock
                    key={section.id}
                    section={section}
                    mutedColor={MUTED_COLOR}
                    sectionGapMm={4.2}
                    entryGapMm={2.4}
                    isPairInline={section.id === "languages"}
                    headingStyle={{
                        fontSize: "0.8em",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        borderLeft: `1.1mm solid ${theme.accent}`,
                        paddingLeft: "2.4mm",
                        marginBottom: "2.2mm"
                    }}
                    entryProps={{
                        isJoined: true,
                        subtitleStyle: { color: MUTED_COLOR }
                    }}
                    pairProps={{
                        isAligned: true,
                        labelWidthMm: 28,
                        gapMm: 0.8
                    }}
                />
            ))}
        </div>
    )
}
