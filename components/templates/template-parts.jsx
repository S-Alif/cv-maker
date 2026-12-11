/**
 * template-parts.jsx
 * pieces shared by every template: description text, one entry, a section, the contact line.
 * everything uses inline styles so the preview, the thumbnail and the printed page are identical.
 * print rules kept here: entries never split across pages (breakInside), headings never sit
 * alone at the bottom of a page (breakAfter). see docs/templates.md.
 */

// corner rounding for each photo shape
const photoRadius = {
    circle: "50%",
    square: "0",
    rounded: "12%",
    arch: "50% 50% 0 0"
}

/**
 * the photo, cropped to a square frame. cropXPercent and cropYPercent choose which part of
 * a photo that is not square stays visible. alt is empty because the photo is decoration.
 * @param {{ photo: { url: string, shape: string, sizeMm: number, cropXPercent: number, cropYPercent: number } }} props
 */
export function PhotoFrame({ photo }) {
    return (
        <img
            src={photo.url}
            alt=""
            style={{
                display: "block",
                width: `${photo.sizeMm}mm`,
                height: `${photo.sizeMm}mm`,
                objectFit: "cover",
                objectPosition: `${photo.cropXPercent}% ${photo.cropYPercent}%`,
                borderRadius: photoRadius[photo.shape] ?? "0"
            }}
        />
    )
}

/**
 * paragraphs and bullet lists of an entry
 * @param {{ blocks: object[] }} props
 */
export function RichBlocks({ blocks }) {
    return blocks.map((block, index) =>
        block.type === "bullets" ? (
            <ul
                key={index}
                style={{ margin: "0 0 1mm", paddingLeft: "5mm" }}
            >
                {block.items.map((text, itemIndex) => (
                    <li key={itemIndex}>{text}</li>
                ))}
            </ul>
        ) : (
            <p
                key={index}
                style={{ margin: "0 0 1mm" }}
            >
                {block.text}
            </p>
        )
    )
}

/**
 * one dated or text entry: title and dates, subtitle line, link, description
 *   layout "inline" : dates at the right end of the title line
 *   layout "gutter" : dates in a column on the left, everything else on the right.
 *                     the text comes first in the markup, so software reads title before dates
 * @param {{
 *   item: object,
 *   mutedColor: string,
 *   layout?: "inline" | "gutter",
 *   gapMm?: number,
 *   datesWidthMm?: number
 * }} props
 */
export function EntryItem({ item, mutedColor, layout = "inline", gapMm = 3, datesWidthMm = 30 }) {
    const secondLine = [item.subtitle, item.location].filter(Boolean).join(" · ")
    const isGutter = layout === "gutter"
    const details = (
        <>
            {/* title and dates */}
            {isGutter ? (
                item.title ? <strong>{item.title}</strong> : null
            ) : item.title || item.dates ? (
                <div style={{ display: "flex", justifyContent: "space-between", gap: "4mm" }}>
                    <strong>{item.title}</strong>
                    <span style={{ color: mutedColor, whiteSpace: "nowrap" }}>{item.dates}</span>
                </div>
            ) : null}
            {/* subtitle and location */}
            {secondLine ? <div style={{ color: mutedColor }}>{secondLine}</div> : null}
            {/* link, only drawn when it passed the safe link check */}
            {item.link ? (
                <div>
                    <a
                        href={item.link}
                        rel="noopener noreferrer"
                        style={{ color: "inherit" }}
                    >
                        {item.link.replace(/^(https?:\/\/|mailto:|tel:)/, "")}
                    </a>
                </div>
            ) : null}
            {/* description */}
            <RichBlocks blocks={item.blocks} />
        </>
    )
    if (!isGutter) return <div style={{ breakInside: "avoid", marginBottom: `${gapMm}mm` }}>{details}</div>
    return (
        <div style={{ breakInside: "avoid", marginBottom: `${gapMm}mm`, display: "grid", gridTemplateColumns: `${datesWidthMm}mm 1fr`, columnGap: "4mm" }}>
            <div style={{ gridColumn: 2, gridRow: 1 }}>{details}</div>
            <div style={{ gridColumn: 1, gridRow: 1, color: mutedColor }}>{item.dates}</div>
        </div>
    )
}

/**
 * label and value lines for skills, languages and similar sections
 * @param {{ items: object[], mutedColor: string, isInline?: boolean, gapMm?: number }} props - isInline puts all on one wrapped line
 */
export function PairList({ items, mutedColor, isInline = false, gapMm = 1.5 }) {
    if (isInline) {
        return (
            <p style={{ margin: 0 }}>
                {items.map((item, index) => (
                    <span key={index}>
                        {index > 0 ? " · " : ""}
                        <strong>{item.label}</strong>
                        {item.value ? <span style={{ color: mutedColor }}>{item.label ? ": " : ""}{item.value}</span> : null}
                    </span>
                ))}
            </p>
        )
    }
    return items.map((item, index) => (
        <div
            key={index}
            style={{ breakInside: "avoid", marginBottom: `${gapMm}mm` }}
        >
            <strong>{item.label}</strong>
            {item.value ? <span style={{ color: mutedColor }}>{item.label ? ": " : ""}{item.value}</span> : null}
        </div>
    ))
}

/**
 * a section: heading, then its entries
 * @param {{
 *   section: object,
 *   headingStyle: object,
 *   mutedColor: string,
 *   headingPlacement?: "top" | "left",
 *   labelWidthMm?: number,
 *   entryLayout?: "inline" | "gutter",
 *   entryGapMm?: number,
 *   sectionGapMm?: number,
 *   datesWidthMm?: number,
 *   isPairInline?: boolean
 * }} props - headingPlacement "left" puts the heading in a label column beside the entries
 */
export function SectionBlock({
    section,
    headingStyle,
    mutedColor,
    headingPlacement = "top",
    labelWidthMm = 30,
    entryLayout = "inline",
    entryGapMm = 3,
    sectionGapMm = 5,
    datesWidthMm = 30,
    isPairInline = false
}) {
    const isLeft = headingPlacement === "left"
    return (
        <section style={{ marginBottom: `${sectionGapMm}mm`, ...(isLeft ? { display: "grid", gridTemplateColumns: `${labelWidthMm}mm 1fr`, columnGap: "4mm" } : {}) }}>
            {/* heading in the label column, first in the markup so it is read before its entries */}
            {isLeft ? <h2 style={{ margin: 0, fontWeight: 500, gridColumn: 1, gridRow: 1, ...headingStyle }}>{section.title}</h2> : null}
            {/* section content */}
            <div style={{ gridColumn: isLeft ? 2 : "auto", gridRow: 1 }}>
                {isLeft ? null : <h2 style={{ margin: "0 0 2mm", fontWeight: 500, breakAfter: "avoid", ...headingStyle }}>{section.title}</h2>}
                {section.kind === "pair" ? (
                    <PairList
                        items={section.items}
                        mutedColor={mutedColor}
                        isInline={isPairInline}
                        gapMm={entryGapMm / 2}
                    />
                ) : (
                    section.items.map((item, index) => (
                        <EntryItem
                            key={index}
                            item={item}
                            mutedColor={mutedColor}
                            layout={entryLayout}
                            gapMm={entryGapMm}
                            datesWidthMm={datesWidthMm}
                        />
                    ))
                )}
            </div>
        </section>
    )
}

/**
 * contact values, each a link when it has a safe one
 * @param {{ contacts: object[], separator?: string }} props
 */
export function ContactLine({ contacts, separator = " · " }) {
    return contacts.map((contact, index) => (
        <span key={index}>
            {index > 0 ? separator : ""}
            {contact.href ? (
                <a
                    href={contact.href}
                    rel="noopener noreferrer"
                    style={{ color: "inherit" }}
                >
                    {contact.value}
                </a>
            ) : (
                contact.value
            )}
        </span>
    ))
}
