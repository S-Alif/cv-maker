/**
 * banner-template.jsx
 * "Banner": a colored band across the top with the name, headline, contacts and photo,
 * then two columns: main sections wide on the left, side sections narrow on the right
 * on a light tint of the accent color. the tint repeats on every printed page.
 */
import { createTheme } from "../../lib/templates/template-theme.js"
import { mixWithWhite, pickReadableColor } from "../../lib/utils/color.js"
import { ContactLine, PhotoFrame, SectionBlock } from "./template-parts.jsx"

// text colors on white
const TEXT_COLOR = "#1A211D"
const MUTED_COLOR = "#424D47"

// repeats the padding on every printed page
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
export default function BannerTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const bandText = pickReadableColor(theme.accent)
    const tint = mixWithWhite(theme.accent, 0.9)
    const headingStyle = {
        fontFamily: theme.headingFont,
        fontSize: "1.2em",
        color: theme.accent
    }
    return (
        <div
            style={{
                width: `${page.widthMm}mm`,
                minHeight: `${page.heightMm}mm`,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                background: "#FFFFFF",
                color: TEXT_COLOR,
                fontFamily: theme.bodyFont,
                fontSize: theme.fontSize,
                lineHeight: theme.lineHeight,
                WebkitPrintColorAdjust: "exact",
                printColorAdjust: "exact"
            }}
        >
            {/* band, first page only */}
            {header.name || header.headline || header.contacts.length > 0 || doc.photo ? (
                <header
                    style={{
                        background: theme.accent,
                        color: bandText,
                        padding: `${theme.marginMm}mm`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "6mm"
                    }}
                >
                    <div>
                        {header.name ? <h1 style={{ margin: 0, fontFamily: theme.headingFont, fontWeight: 500, fontSize: "2.4em", lineHeight: 1.1 }}>{header.name}</h1> : null}
                        {header.headline ? <div style={{ fontSize: "1.2em" }}>{header.headline}</div> : null}
                        <div style={{ marginTop: "2mm" }}>
                            <ContactLine contacts={header.contacts} />
                        </div>
                    </div>
                    {doc.photo ? <PhotoFrame photo={doc.photo} /> : null}
                </header>
            ) : null}
            {/* two columns */}
            <div
                style={{
                    display: "flex",
                    flex: 1,
                    background: `linear-gradient(to left, ${tint} 0 ${theme.sidePercent}%, #FFFFFF ${theme.sidePercent}% 100%)`
                }}
            >
                {/* main column */}
                <main
                    style={{
                        ...cloneBreak,
                        flex: 1,
                        boxSizing: "border-box",
                        padding: `${theme.marginMm * 0.7}mm ${theme.marginMm * 0.7}mm ${theme.marginMm}mm ${theme.marginMm}mm`
                    }}
                >
                    {doc.main.map((section) => (
                        <SectionBlock
                            key={section.id}
                            section={section}
                            mutedColor={MUTED_COLOR}
                            headingStyle={{ ...headingStyle, borderBottom: `0.3mm solid ${theme.accent}`, paddingBottom: "0.6mm" }}
                        />
                    ))}
                </main>
                {/* side column */}
                <aside
                    style={{
                        ...cloneBreak,
                        width: `${theme.sidePercent}%`,
                        boxSizing: "border-box",
                        padding: `${theme.marginMm * 0.7}mm ${theme.marginMm * 0.7}mm ${theme.marginMm}mm`
                    }}
                >
                    {doc.side.map((section) => (
                        <SectionBlock
                            key={section.id}
                            section={section}
                            mutedColor={MUTED_COLOR}
                            headingStyle={headingStyle}
                        />
                    ))}
                </aside>
            </div>
        </div>
    )
}
