/**
 * column-template.jsx
 * "Column": a timeline layout. dates sit in a left gutter, a thin vertical line separates them
 * from the text, and each section opens with a rule and a small capital heading.
 * still one column in reading order: the text of an entry comes before its dates in the markup.
 */
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactLine, PhotoFrame, SectionBlock } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#17201B"
const MUTED_COLOR = "#59645D"
const HAIRLINE_COLOR = "#CED5D0"

// width of the date gutter, also the width of the label column for skills
const GUTTER_MM = 34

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
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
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
                color: INK_COLOR,
                fontFamily: theme.bodyFont,
                fontSize: theme.fontSize,
                lineHeight: theme.lineHeight,
                WebkitPrintColorAdjust: "exact",
                printColorAdjust: "exact"
            }}
        >
            {/* header: name and headline on the left, photo on the right, contacts below */}
            {hasHeader ? (
                <header style={{ marginBottom: "8mm" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8mm" }}>
                        <div>
                            {/* name */}
                            {header.name ? (
                                <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 600, fontSize: "2.9em", lineHeight: 1.05, letterSpacing: "-0.01em" }}>{header.name}</h1>
                            ) : null}
                            {/* headline */}
                            {header.headline ? <div style={{ marginTop: "1.5mm", fontSize: "1.25em", color: theme.accent, fontWeight: 500 }}>{header.headline}</div> : null}
                        </div>
                        {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                    </div>
                    {/* contacts */}
                    {header.contacts.length > 0 ? (
                        <div style={{ marginTop: "4mm", paddingTop: "3mm", borderTop: `0.25mm solid ${HAIRLINE_COLOR}`, color: MUTED_COLOR, fontSize: "0.94em" }}>
                            <ContactLine
                                contacts={header.contacts}
                                separator="    ·    "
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
                    entryLayout="gutter"
                    datesWidthMm={GUTTER_MM}
                    sectionGapMm={4}
                    entryGapMm={3.6}
                    headingStyle={{
                        fontSize: "0.78em",
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: theme.accent,
                        borderTop: `0.5mm solid ${INK_COLOR}`,
                        paddingTop: "1.8mm",
                        marginBottom: "3.2mm"
                    }}
                    entryProps={{
                        gutterRuleColor: HAIRLINE_COLOR,
                        subtitleStyle: { color: INK_COLOR }
                    }}
                    pairProps={{
                        isAligned: true,
                        labelWidthMm: GUTTER_MM,
                        ruleColor: HAIRLINE_COLOR
                    }}
                />
            ))}
        </div>
    )
}
