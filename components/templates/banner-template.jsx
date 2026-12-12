/**
 * banner-template.jsx
 * "Banner": a colored header card with the name, headline, contact chips and photo, then two columns:
 * main sections on the left, a tinted card on the right for skills and the other side sections.
 * headings have a thin vertical accent bar in front. the side column width is the "side column width" setting.
 * font: Ubuntu Sans for everything.
 */
import { FONT_STACKS } from "../../lib/constants/TEMPLATE_FONTS.js"
import { createTheme } from "../../lib/templates/template-theme.js"
import { mixWithWhite, pickReadableColor, withAlpha } from "../../lib/utils/color.js"
import { ContactItem } from "./contact-parts.jsx"
import { SkillRows } from "./skill-parts.jsx"
import { EntryItem, PairList, PhotoFrame, SectionBlock, createSheetStyle } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#18201B"
const MUTED_COLOR = "#55605A"

/**
 * heading style with a thin vertical bar in front, drawn as a left border
 * @param {string} accent
 * @returns {object} inline style
 */
function createBarHeading(accent) {
    return {
        borderLeft: `1.1mm solid ${accent}`,
        padding: "0.2mm 0 0.2mm 2.4mm",
        fontSize: "0.94em",
        fontWeight: 500,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        lineHeight: 1.2,
        margin: "0 0 3mm"
    }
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
    const bannerText = pickReadableColor(theme.accent)
    const tint = mixWithWhite(theme.accent, 0.9)
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.sans, color: INK_COLOR }),
                padding: `${theme.marginMm - 6}mm`
            }}
        >
            {/* header card */}
            {hasHeader ? (
                <header
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8mm",
                        padding: "9mm 10mm",
                        borderRadius: "4mm",
                        background: theme.accent,
                        color: bannerText
                    }}
                >
                    <div>
                        {/* name */}
                        {header.name ? <h1 style={{ margin: 0, fontSize: "2.7em", fontWeight: 600, lineHeight: 1.1 }}>{header.name}</h1> : null}
                        {/* headline */}
                        {header.headline ? <div style={{ margin: "2mm 0 4mm", fontSize: "1.2em", opacity: 0.92 }}>{header.headline}</div> : null}
                        {/* contact chips */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.6mm" }}>
                            {header.contacts.map((contact, index) => (
                                <span
                                    key={index}
                                    style={{ padding: "1mm 3mm", borderRadius: "5mm", background: withAlpha(bannerText, 0.16), fontSize: "0.84em" }}
                                >
                                    <ContactItem
                                        contact={contact}
                                        iconColor={bannerText}
                                        sizeMm={2.8}
                                    />
                                </span>
                            ))}
                        </div>
                    </div>
                    {doc.photo ? (
                        <div style={{ flex: "none" }}>
                            <PhotoFrame
                                photo={doc.photo}
                                borderColor={bannerText}
                            />
                        </div>
                    ) : null}
                </header>
            ) : null}
            {/* two columns */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: "9mm", padding: "8mm 3mm 0" }}>
                {/* main sections */}
                <main style={{ flex: 1, minWidth: 0 }}>
                    {doc.main.map((section) => (
                        <SectionBlock
                            key={section.id}
                            section={section}
                            mutedColor={MUTED_COLOR}
                            entryLayout="stacked"
                            sectionGapMm={5}
                            entryGapMm={3.4}
                            headingStyle={createBarHeading(theme.accent)}
                            entryProps={{
                                titleStyle: { fontWeight: 600, fontSize: "1.06em" },
                                subtitleStyle: { color: theme.accent, fontWeight: 500 }
                            }}
                        />
                    ))}
                </main>
                {/* tinted side card */}
                {doc.side.length > 0 ? (
                    <aside
                        style={{
                            width: `${theme.sidePercent * 0.9}%`,
                            flex: "none",
                            boxSizing: "border-box",
                            padding: "6mm 6mm 3mm",
                            borderRadius: "3.5mm",
                            background: tint
                        }}
                    >
                        {doc.side.map((section) => (
                            <section
                                key={section.id}
                                style={{ marginBottom: "5mm" }}
                            >
                                <h2 style={{ ...createBarHeading(theme.accent), breakAfter: "avoid" }}>{section.title}</h2>
                                {section.kind === "pair" ? (
                                    section.id === "skills" || section.items.some((item) => item.level > 0) ? (
                                        <SkillRows
                                            items={section.items}
                                            mutedColor={MUTED_COLOR}
                                            onColor={theme.accent}
                                            offColor={withAlpha(theme.accent, 0.2)}
                                        />
                                    ) : (
                                        <PairList
                                            items={section.items}
                                            mutedColor={MUTED_COLOR}
                                        />
                                    )
                                ) : (
                                    section.items.map((item, index) => (
                                        <EntryItem
                                            key={index}
                                            item={item}
                                            mutedColor={MUTED_COLOR}
                                            layout="stacked"
                                            gapMm={2}
                                        />
                                    ))
                                )}
                            </section>
                        ))}
                    </aside>
                ) : null}
            </div>
        </div>
    )
}
