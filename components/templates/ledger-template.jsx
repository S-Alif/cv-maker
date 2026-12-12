/**
 * ledger-template.jsx
 * "Ledger": the classic serif CV. centered name, headline and contacts, a double rule,
 * small spaced capital headings with a rule under each. one column in reading order,
 * no icons, tables or text boxes, so application systems read it cleanly.
 * main sections come first, then the side sections. font: Gelasio for everything.
 */
import { FONT_STACKS } from "../../lib/constants/TEMPLATE_FONTS.js"
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactLine, PhotoFrame, SectionBlock, createSheetStyle } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#18201B"
const MUTED_COLOR = "#55605A"

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function LedgerTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.serif, color: INK_COLOR }),
                padding: `${theme.marginMm}mm`
            }}
        >
            {/* header: photo, name, headline, contacts, all centered */}
            {hasHeader ? (
                <header style={{ textAlign: "center", marginBottom: "5mm" }}>
                    {/* photo */}
                    {doc.photo ? (
                        <div style={{ display: "flex", justifyContent: "center", marginBottom: "3mm" }}>
                            <PhotoFrame photo={doc.photo} />
                        </div>
                    ) : null}
                    {/* name */}
                    {header.name ? <h1 style={{ margin: 0, fontWeight: 700, fontSize: "2.6em", lineHeight: 1.15 }}>{header.name}</h1> : null}
                    {/* headline */}
                    {header.headline ? <div style={{ marginTop: "1mm", fontSize: "1.1em" }}>{header.headline}</div> : null}
                    {/* contacts */}
                    {header.contacts.length > 0 ? (
                        <div style={{ marginTop: "2mm", color: MUTED_COLOR, fontSize: "0.85em", lineHeight: 1.5 }}>
                            <ContactLine
                                contacts={header.contacts}
                                separator=" | "
                            />
                        </div>
                    ) : null}
                    {/* double rule: a heavy line over a hairline */}
                    <div style={{ marginTop: "4mm", borderTop: `0.7mm solid ${theme.accent}`, borderBottom: `0.2mm solid ${theme.accent}`, height: "1.4mm" }} />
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
                        fontSize: "0.92em",
                        fontWeight: 700,
                        letterSpacing: "0.17em",
                        textTransform: "uppercase",
                        borderBottom: `0.3mm solid ${INK_COLOR}`,
                        paddingBottom: "1.2mm",
                        marginBottom: "3mm"
                    }}
                    entryProps={{
                        titleStyle: { fontWeight: 700 },
                        subtitleStyle: { fontStyle: "italic" }
                    }}
                    pairProps={{ labelStyle: { fontWeight: 700 } }}
                />
            ))}
        </div>
    )
}
