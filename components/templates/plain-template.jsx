/**
 * plain-template.jsx
 * "Plain": a sans serif CV for application systems. left aligned name, the headline in the accent
 * color, small spaced capital headings in the accent color with a hairline under each.
 * one column in reading order, no tables or text boxes. font: Ubuntu Sans for everything.
 */
import { FONT_STACKS } from "../../lib/constants/TEMPLATE_FONTS.js"
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactLine, PhotoFrame, SectionBlock, createSheetStyle } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#18201B"
const MUTED_COLOR = "#55605A"
const HAIRLINE_COLOR = "#D6DDD8"

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function PlainTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.sans, color: INK_COLOR }),
                padding: `${theme.marginMm}mm`
            }}
        >
            {/* header: name, headline and contacts on the left, photo on the right */}
            {hasHeader ? (
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8mm", marginBottom: "2mm" }}>
                    <div>
                        {/* name */}
                        {header.name ? <h1 style={{ margin: 0, fontWeight: 600, fontSize: "2.7em", lineHeight: 1.1 }}>{header.name}</h1> : null}
                        {/* headline */}
                        {header.headline ? <div style={{ marginTop: "1.5mm", fontSize: "1.25em", fontWeight: 500, color: theme.accent }}>{header.headline}</div> : null}
                        {/* contacts */}
                        {header.contacts.length > 0 ? (
                            <div style={{ marginTop: "2.6mm", color: MUTED_COLOR, fontSize: "0.87em", lineHeight: 1.55 }}>
                                <ContactLine
                                    contacts={header.contacts}
                                    separator=" | "
                                />
                            </div>
                        ) : null}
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
                    sectionGapMm={5}
                    entryGapMm={3}
                    headingStyle={{
                        fontSize: "0.88em",
                        fontWeight: 500,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: theme.accent,
                        borderBottom: `0.25mm solid ${HAIRLINE_COLOR}`,
                        paddingBottom: "1.4mm",
                        marginTop: "1.5mm",
                        marginBottom: "3.2mm"
                    }}
                    entryProps={{ titleStyle: { fontWeight: 600 } }}
                    pairProps={{ labelStyle: { fontWeight: 500 } }}
                />
            ))}
        </div>
    )
}
