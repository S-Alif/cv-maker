/**
 * dense-template.jsx
 * "Dense": the plain layout in a smaller size for people with a lot to say. an accent bar tops
 * every page, headings carry a short accent bar, title and company share one line.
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
export default function DenseTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                // a little smaller than the size chosen in the style panel, this layout is meant to be dense
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.sans, color: INK_COLOR, scale: 0.92 }),
                padding: `${Math.max(theme.marginMm - 4, 8)}mm ${theme.marginMm - 2}mm`,
                borderTop: `2.6mm solid ${theme.accent}`
            }}
        >
            {/* header: photo, name and headline, contacts below */}
            {hasHeader ? (
                <header style={{ marginBottom: "1mm", paddingTop: "2mm" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "5mm" }}>
                        {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                        <div>
                            {/* name */}
                            {header.name ? <h1 style={{ margin: 0, fontWeight: 600, fontSize: "2.4em", lineHeight: 1.1 }}>{header.name}</h1> : null}
                            {/* headline */}
                            {header.headline ? <div style={{ marginTop: "1mm", fontSize: "1.2em", color: MUTED_COLOR }}>{header.headline}</div> : null}
                        </div>
                    </div>
                    {/* contacts */}
                    {header.contacts.length > 0 ? (
                        <div style={{ marginTop: "2mm", color: MUTED_COLOR, fontSize: "0.9em", lineHeight: 1.5 }}>
                            <ContactLine
                                contacts={header.contacts}
                                separator=" | "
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
                    sectionGapMm={4}
                    entryGapMm={2.4}
                    headingStyle={{
                        fontSize: "0.9em",
                        fontWeight: 600,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        borderLeft: `1mm solid ${theme.accent}`,
                        borderBottom: `0.2mm solid ${HAIRLINE_COLOR}`,
                        padding: "0 0 1.2mm 2.4mm",
                        lineHeight: 1.2,
                        marginTop: "1.5mm",
                        marginBottom: "2.6mm"
                    }}
                    entryProps={{
                        isJoined: true,
                        titleStyle: { fontWeight: 600 },
                        subtitleStyle: { color: INK_COLOR }
                    }}
                    pairProps={{ labelStyle: { fontWeight: 500 } }}
                />
            ))}
        </div>
    )
}
