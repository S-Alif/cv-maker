/**
 * margin-template.jsx
 * "Margin": two columns with a colored side column on the left holding the contact details
 * and the side sections, and the name and main sections on the right.
 * the side color is a hard stop gradient on the sheet so it repeats on every printed page.
 */
import { createTheme } from "../../lib/templates/template-theme.js"
import { pickReadableColor } from "../../lib/utils/color.js"
import { ContactLine, PhotoFrame, SectionBlock } from "./template-parts.jsx"

// main column colors
const TEXT_COLOR = "#1A211D"
const MUTED_COLOR = "#424D47"

// repeats the padding on every printed page, so text never touches the paper edge
const cloneBreak = {
    boxDecorationBreak: "clone",
    WebkitBoxDecorationBreak: "clone"
}

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function MarginTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const sideText = pickReadableColor(theme.accent)
    return (
        <div
            style={{
                display: "flex",
                width: `${page.widthMm}mm`,
                minHeight: `${page.heightMm}mm`,
                boxSizing: "border-box",
                background: `linear-gradient(to right, ${theme.accent} 0 ${theme.sidePercent}%, #FFFFFF ${theme.sidePercent}% 100%)`,
                color: TEXT_COLOR,
                fontFamily: theme.bodyFont,
                fontSize: theme.fontSize,
                lineHeight: theme.lineHeight,
                WebkitPrintColorAdjust: "exact",
                printColorAdjust: "exact"
            }}
        >
            {/* side column */}
            <aside
                style={{
                    ...cloneBreak,
                    width: `${theme.sidePercent}%`,
                    boxSizing: "border-box",
                    padding: `${theme.marginMm}mm ${theme.marginMm * 0.6}mm`,
                    color: sideText
                }}
            >
                {doc.photo ? (
                    <div style={{ marginBottom: "6mm" }}>
                        <PhotoFrame photo={doc.photo} />
                    </div>
                ) : null}
                {header.contacts.length > 0 ? (
                    <section style={{ marginBottom: "5mm" }}>
                        <h2 style={{ margin: "0 0 2mm", fontFamily: theme.headingFont, fontWeight: 500, fontSize: "1.2em", breakAfter: "avoid" }}>Contact</h2>
                        {header.contacts.map((contact, index) => (
                            <div
                                key={index}
                                style={{ marginBottom: "1.5mm", overflowWrap: "anywhere" }}
                            >
                                <ContactLine contacts={[contact]} />
                            </div>
                        ))}
                    </section>
                ) : null}
                {doc.side.map((section) => (
                    <SectionBlock
                        key={section.id}
                        section={section}
                        mutedColor={sideText}
                        headingStyle={{
                            fontFamily: theme.headingFont,
                            fontSize: "1.2em"
                        }}
                    />
                ))}
            </aside>
            {/* main column */}
            <main
                style={{
                    ...cloneBreak,
                    flex: 1,
                    boxSizing: "border-box",
                    padding: `${theme.marginMm}mm ${theme.marginMm}mm ${theme.marginMm}mm ${theme.marginMm * 0.8}mm`
                }}
            >
                {header.name || header.headline ? (
                    <header style={{ marginBottom: "6mm" }}>
                        {header.name ? (
                            <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 500, fontSize: "2.1em", lineHeight: 1.15, color: theme.accent }}>{header.name}</h1>
                        ) : null}
                        {header.headline ? <div style={{ fontSize: "1.15em" }}>{header.headline}</div> : null}
                    </header>
                ) : null}
                {doc.main.map((section) => (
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
            </main>
        </div>
    )
}
