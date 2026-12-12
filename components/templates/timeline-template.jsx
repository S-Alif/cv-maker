/**
 * timeline-template.jsx
 * "Timeline": photo in a double frame beside the name, contacts with icons, headings with a line running
 * to the page edge. work and education sit on a vertical line with a node for every entry.
 * skills are rounded chips, with a level meter when the skill has a level.
 * one column. main sections first, then the side sections. font: Ubuntu Sans for everything.
 */
import { FONT_STACKS } from "../../lib/constants/TEMPLATE_FONTS.js"
import { createTheme } from "../../lib/templates/template-theme.js"
import { mixWithWhite, withAlpha } from "../../lib/utils/color.js"
import { ContactItem } from "./contact-parts.jsx"
import { SkillChips } from "./skill-parts.jsx"
import { EntryItem, PairList, PhotoFrame, RichBlocks, createSheetStyle } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#18201B"
const MUTED_COLOR = "#55605A"
const HAIRLINE_COLOR = "#D6DDD8"

// sections drawn on the timeline line
const TIMELINE_SECTION_IDS = ["experience", "education", "volunteering"]

/**
 * one entry on the timeline: a node, the dates in small capitals, the title and the details
 * @param {{ item: object, accent: string, isLast: boolean }} props
 */
function TimelineEntry({ item, accent, isLast }) {
    const detailLine = [item.subtitle, item.location].filter(Boolean).join(" · ")
    return (
        <div
            style={{
                position: "relative",
                breakInside: "avoid",
                marginLeft: "1.6mm",
                padding: "0 0 3.6mm 5.4mm",
                borderLeft: `0.3mm solid ${isLast ? "transparent" : accent}`
            }}
        >
            {/* node */}
            <i
                style={{
                    position: "absolute",
                    left: "-1.9mm",
                    top: "0.5mm",
                    width: "3.4mm",
                    height: "3.4mm",
                    boxSizing: "border-box",
                    borderRadius: "50%",
                    border: `0.5mm solid ${accent}`,
                    background: "#FFFFFF"
                }}
            />
            {item.dates ? <div style={{ fontSize: "0.8em", letterSpacing: "0.14em", textTransform: "uppercase", color: accent, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{item.dates}</div> : null}
            {item.title ? <div style={{ fontSize: "1.08em", fontWeight: 600 }}>{item.title}</div> : null}
            {detailLine ? <div style={{ color: MUTED_COLOR, fontSize: "0.92em" }}>{detailLine}</div> : null}
            <RichBlocks blocks={item.blocks} />
        </div>
    )
}

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function TimelineTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const tint = mixWithWhite(theme.accent, 0.9)
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.sans, color: INK_COLOR }),
                padding: `${theme.marginMm - 3}mm ${theme.marginMm - 1}mm`
            }}
        >
            {/* header: double framed photo, name with a short accent line, headline, contacts */}
            {hasHeader ? (
                <header style={{ display: "flex", alignItems: "center", gap: "7mm", marginBottom: "2mm" }}>
                    {doc.photo ? (
                        <div style={{ flex: "none", padding: "1mm", borderRadius: "3.5mm", border: `0.7mm solid ${theme.accent}` }}>
                            <PhotoFrame photo={doc.photo} />
                        </div>
                    ) : null}
                    <div>
                        {header.name ? <h1 style={{ margin: 0, fontSize: "2.7em", fontWeight: 700, lineHeight: 1.1 }}>{header.name}</h1> : null}
                        <div style={{ width: "14mm", height: "0.9mm", margin: "2mm 0", background: theme.accent }} />
                        {header.headline ? <div style={{ fontSize: "1.1em", color: MUTED_COLOR }}>{header.headline}</div> : null}
                        {header.contacts.length > 0 ? (
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.2mm 6mm", marginTop: "3mm", color: MUTED_COLOR, fontSize: "0.85em" }}>
                                {header.contacts.map((contact, index) => (
                                    <ContactItem
                                        key={index}
                                        contact={contact}
                                        iconColor={theme.accent}
                                        sizeMm={2.8}
                                    />
                                ))}
                            </div>
                        ) : null}
                    </div>
                </header>
            ) : null}
            {/* sections */}
            {[...doc.main, ...doc.side].map((section) => (
                <section
                    key={section.id}
                    style={{ marginTop: "6mm" }}
                >
                    {/* heading with a line to the page edge */}
                    <h2
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4mm",
                            margin: "0 0 3.4mm",
                            fontSize: "0.94em",
                            fontWeight: 500,
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: theme.accent,
                            breakAfter: "avoid"
                        }}
                    >
                        {section.title}
                        <i style={{ flex: 1, borderTop: `0.2mm solid ${HAIRLINE_COLOR}` }} />
                    </h2>
                    {/* section content */}
                    {TIMELINE_SECTION_IDS.includes(section.id) ? (
                        section.items.map((item, index) => (
                            <TimelineEntry
                                key={index}
                                item={item}
                                accent={theme.accent}
                                isLast={index === section.items.length - 1}
                            />
                        ))
                    ) : section.kind === "pair" ? (
                        section.id === "skills" || section.items.some((item) => item.level > 0) ? (
                            <SkillChips
                                items={section.items}
                                accent={theme.accent}
                                tint={tint}
                                offColor={withAlpha(theme.accent, 0.2)}
                            />
                        ) : (
                            <PairList
                                items={section.items}
                                mutedColor={MUTED_COLOR}
                                isInline
                            />
                        )
                    ) : (
                        section.items.map((item, index) => (
                            <EntryItem
                                key={index}
                                item={item}
                                mutedColor={MUTED_COLOR}
                                gapMm={3}
                                titleStyle={{ fontWeight: 600 }}
                            />
                        ))
                    )}
                </section>
            ))}
        </div>
    )
}
