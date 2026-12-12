/**
 * sidebar-template.jsx
 * "Sidebar": a colored column on the left, full page height, holding the photo, name, contact details,
 * skills with level meters and the other side sections. the main column on the right has the main sections
 * with a short accent bar before each heading and dates in small pills.
 * the column color is a hard stop gradient on the sheet, so it runs the full height of every printed page.
 * the column width is the "side column width" setting. font: Ubuntu Sans for everything.
 */
import { FONT_STACKS } from "../../lib/constants/TEMPLATE_FONTS.js"
import { createTheme } from "../../lib/templates/template-theme.js"
import { pickReadableColor, withAlpha } from "../../lib/utils/color.js"
import { ContactItem } from "./contact-parts.jsx"
import { SkillRows } from "./skill-parts.jsx"
import { EntryItem, PairList, PhotoFrame, SectionBlock, createSheetStyle } from "./template-parts.jsx"

// main column colors
const INK_COLOR = "#18201B"
const MUTED_COLOR = "#55605A"

/**
 * a small capital heading with a line under it, used in the colored column
 * @param {{ title: string, lineColor: string }} props
 */
function SideHeading({ title, lineColor }) {
    return (
        <h2
            style={{
                margin: "6mm 0 2.6mm",
                paddingBottom: "1.4mm",
                borderBottom: `0.2mm solid ${lineColor}`,
                fontSize: "0.82em",
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                breakAfter: "avoid"
            }}
        >
            {title}
        </h2>
    )
}

/**
 * @param {{
 *   doc: object,
 *   style: object,
 *   page: { widthMm: number, heightMm: number }
 * }} props - doc comes from buildCvDocument
 */
export default function SidebarTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const sideText = pickReadableColor(theme.accent)
    const softLine = withAlpha(sideText, 0.35)
    const sidePadding = `${theme.marginMm - 4}mm ${theme.marginMm / 2}mm`
    return (
        <div
            style={{
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.sans, color: INK_COLOR }),
                display: "flex",
                background: `linear-gradient(to right, ${theme.accent} 0 ${theme.sidePercent}%, #FFFFFF ${theme.sidePercent}% 100%)`
            }}
        >
            {/* colored side column */}
            <aside
                style={{
                    width: `${theme.sidePercent}%`,
                    boxSizing: "border-box",
                    padding: sidePadding,
                    color: sideText,
                    boxDecorationBreak: "clone",
                    WebkitBoxDecorationBreak: "clone"
                }}
            >
                {/* photo */}
                {doc.photo ? (
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: "5mm" }}>
                        <PhotoFrame
                            photo={doc.photo}
                            borderColor={sideText}
                        />
                    </div>
                ) : null}
                {/* name and headline */}
                {header.name ? <div style={{ textAlign: "center", fontSize: "1.8em", fontWeight: 600, lineHeight: 1.12 }}>{header.name}</div> : null}
                {header.headline ? <div style={{ textAlign: "center", marginTop: "2mm", opacity: 0.9, lineHeight: 1.4 }}>{header.headline}</div> : null}
                {/* contacts */}
                {header.contacts.length > 0 ? (
                    <section>
                        <SideHeading
                            title="Contact"
                            lineColor={softLine}
                        />
                        {header.contacts.map((contact, index) => (
                            <div
                                key={index}
                                style={{ marginBottom: "1.8mm", fontSize: "0.9em", lineHeight: 1.35 }}
                            >
                                <ContactItem
                                    contact={contact}
                                    iconColor={sideText}
                                />
                            </div>
                        ))}
                    </section>
                ) : null}
                {/* side sections */}
                {doc.side.map((section) => (
                    <section key={section.id}>
                        <SideHeading
                            title={section.title}
                            lineColor={softLine}
                        />
                        {section.kind === "pair" ? (
                            section.id === "skills" || section.items.some((item) => item.level > 0) ? (
                                <SkillRows
                                    items={section.items}
                                    mutedColor={sideText}
                                    onColor={sideText}
                                    offColor={softLine}
                                />
                            ) : (
                                <PairList
                                    items={section.items}
                                    mutedColor={sideText}
                                />
                            )
                        ) : (
                            section.items.map((item, index) => (
                                <EntryItem
                                    key={index}
                                    item={item}
                                    mutedColor={sideText}
                                    layout="stacked"
                                    gapMm={2}
                                />
                            ))
                        )}
                    </section>
                ))}
            </aside>
            {/* main column */}
            <main
                style={{
                    flex: 1,
                    boxSizing: "border-box",
                    padding: `${theme.marginMm - 2}mm ${theme.marginMm - 3}mm ${theme.marginMm - 4}mm ${theme.marginMm - 6}mm`,
                    boxDecorationBreak: "clone",
                    WebkitBoxDecorationBreak: "clone"
                }}
            >
                {doc.main.map((section) => (
                    <SectionBlock
                        key={section.id}
                        section={section}
                        mutedColor={MUTED_COLOR}
                        entryLayout="stacked"
                        sectionGapMm={6}
                        entryGapMm={3.4}
                        headingStyle={{
                            display: "flex",
                            alignItems: "center",
                            gap: "2.5mm",
                            fontSize: "0.94em",
                            fontWeight: 500,
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: theme.accent,
                            margin: "0 0 3.2mm"
                        }}
                        entryProps={{
                            isDatesPill: true,
                            titleStyle: { fontWeight: 600, fontSize: "1.06em" },
                            subtitleStyle: { color: theme.accent, fontWeight: 500 }
                        }}
                    />
                ))}
            </main>
        </div>
    )
}
