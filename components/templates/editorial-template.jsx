/**
 * editorial-template.jsx
 * "Editorial": a large serif name with an italic headline, a photo with an offset accent block, contacts with
 * icons under a heavy rule, then one row per section with its italic title in a left label column.
 * one reading order. main sections first, then the side sections.
 * fonts: Gelasio for the name, headings and titles, Ubuntu Sans for text.
 */
import { FONT_STACKS } from "../../lib/constants/TEMPLATE_FONTS.js"
import { createTheme } from "../../lib/templates/template-theme.js"
import { ContactItem } from "./contact-parts.jsx"
import { PairList, PhotoFrame, RichBlocks, createSheetStyle } from "./template-parts.jsx"

// colors that do not depend on the accent
const INK_COLOR = "#18201B"
const MUTED_COLOR = "#55605A"
const HAIRLINE_COLOR = "#D6DDD8"

// width of the label column
const LABEL_WIDTH_MM = 36

/**
 * one entry: dates in small capitals, a serif title, the details, link and description
 * @param {{ item: object, accent: string }} props
 */
function EditorialEntry({ item, accent }) {
    const detailLine = [item.subtitle, item.location].filter(Boolean).join(" · ")
    return (
        <div style={{ breakInside: "avoid", marginBottom: "3.4mm" }}>
            {item.dates ? <div style={{ fontSize: "0.8em", letterSpacing: "0.16em", textTransform: "uppercase", color: accent, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{item.dates}</div> : null}
            {item.title ? <div style={{ marginTop: "0.4mm", fontFamily: FONT_STACKS.serif, fontWeight: 700, fontSize: "1.22em", lineHeight: 1.25 }}>{item.title}</div> : null}
            {detailLine ? <div style={{ color: MUTED_COLOR, fontSize: "0.92em" }}>{detailLine}</div> : null}
            {item.link ? (
                <div style={{ color: MUTED_COLOR, fontSize: "0.92em" }}>
                    <a
                        href={item.link}
                        rel="noopener noreferrer"
                        style={{ color: "inherit" }}
                    >
                        {item.link.replace(/^(https?:\/\/|mailto:|tel:)/, "")}
                    </a>
                </div>
            ) : null}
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
export default function EditorialTemplate({ doc, style, page }) {
    const theme = createTheme(style)
    const { header } = doc
    const hasHeader = header.name || header.headline || header.contacts.length > 0 || doc.photo
    return (
        <div
            style={{
                ...createSheetStyle({ page, theme, fontFamily: FONT_STACKS.sans, color: INK_COLOR }),
                padding: `${theme.marginMm - 2}mm ${theme.marginMm - 1}mm`
            }}
        >
            {/* header: name and headline, photo with an offset block */}
            {hasHeader ? (
                <header>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "8mm" }}>
                        <div>
                            {header.name ? <h1 style={{ margin: 0, fontFamily: FONT_STACKS.serif, fontWeight: 700, fontSize: "3.6em", lineHeight: 1.05 }}>{header.name}</h1> : null}
                            {header.headline ? <div style={{ marginTop: "3mm", fontFamily: FONT_STACKS.serif, fontStyle: "italic", fontSize: "1.3em", color: MUTED_COLOR }}>{header.headline}</div> : null}
                        </div>
                        {doc.photo ? (
                            <div style={{ position: "relative", flex: "none", margin: "0 2.5mm 2.5mm 0" }}>
                                <i style={{ position: "absolute", inset: "2.5mm -2.5mm -2.5mm 2.5mm", borderRadius: "3mm", background: theme.accent }} />
                                <div style={{ position: "relative" }}>
                                    <PhotoFrame photo={doc.photo} />
                                </div>
                            </div>
                        ) : null}
                    </div>
                    {/* contacts under a heavy rule */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "1.4mm 7mm", marginTop: "6mm", paddingTop: "3mm", borderTop: `0.7mm solid ${INK_COLOR}`, color: MUTED_COLOR, fontSize: "0.87em" }}>
                        {header.contacts.map((contact, index) => (
                            <ContactItem
                                key={index}
                                contact={contact}
                                iconColor={theme.accent}
                                sizeMm={2.8}
                            />
                        ))}
                    </div>
                </header>
            ) : null}
            {/* one row per section, the title in the label column */}
            {[...doc.main, ...doc.side].map((section) => (
                <section
                    key={section.id}
                    style={{ display: "grid", gridTemplateColumns: `${LABEL_WIDTH_MM}mm 1fr`, columnGap: "6mm", marginTop: "5mm", paddingTop: "4mm", borderTop: `0.2mm solid ${HAIRLINE_COLOR}` }}
                >
                    <h2 style={{ margin: 0, fontFamily: FONT_STACKS.serif, fontStyle: "italic", fontWeight: 400, fontSize: "1.25em", color: theme.accent, breakAfter: "avoid" }}>{section.title}</h2>
                    <div>
                        {section.kind === "pair" ? (
                            <PairList
                                items={section.items}
                                mutedColor={MUTED_COLOR}
                                labelStyle={{ fontWeight: 600 }}
                            />
                        ) : (
                            section.items.map((item, index) => (
                                <EditorialEntry
                                    key={index}
                                    item={item}
                                    accent={theme.accent}
                                />
                            ))
                        )}
                    </div>
                </section>
            ))}
        </div>
    )
}
