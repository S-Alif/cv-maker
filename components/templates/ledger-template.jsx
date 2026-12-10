/**
 * ledger-template.jsx
 * "Ledger": one column, plain structure, no graphics. built for applicant tracking systems.
 * the main column sections come first, then the side column sections.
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
export default function LedgerTemplate({ doc, style, page }) {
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
                <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "6mm", marginBottom: "6mm", borderBottom: `0.4mm solid ${theme.accent}`, paddingBottom: "3mm" }}>
                    <div>
                        {header.name ? (
                            <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 500, fontSize: "2.1em", lineHeight: 1.15, color: theme.accent }}>{header.name}</h1>
                        ) : null}
                        {header.headline ? <div style={{ fontSize: "1.15em" }}>{header.headline}</div> : null}
                        <div style={{ color: MUTED_COLOR }}>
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
                    headingStyle={{
                        fontFamily: theme.headingFont,
                        fontSize: "1.2em",
                        color: theme.accent,
                        borderBottom: "0.2mm solid #DCE2DC",
                        paddingBottom: "0.6mm"
                    }}
                />
            ))}
        </div>
    )
}
