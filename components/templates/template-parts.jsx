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
 * @param {{ item: object, mutedColor: string }} props
 */
export function EntryItem({ item, mutedColor }) {
    const secondLine = [item.subtitle, item.location].filter(Boolean).join(" · ")
    return (
        <div style={{ breakInside: "avoid", marginBottom: "3mm" }}>
            {/* title and dates */}
            {item.title || item.dates ? (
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
        </div>
    )
}

/**
 * label and value lines for skills, languages and similar sections
 * @param {{ items: object[], mutedColor: string }} props
 */
export function PairList({ items, mutedColor }) {
    return items.map((item, index) => (
        <div
            key={index}
            style={{ breakInside: "avoid", marginBottom: "1.5mm" }}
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
 *   mutedColor: string
 * }} props
 */
export function SectionBlock({ section, headingStyle, mutedColor }) {
    return (
        <section style={{ marginBottom: "5mm" }}>
            {/* section heading */}
            <h2 style={{ margin: "0 0 2mm", fontWeight: 500, breakAfter: "avoid", ...headingStyle }}>{section.title}</h2>
            {/* section content */}
            {section.kind === "pair" ? (
                <PairList
                    items={section.items}
                    mutedColor={mutedColor}
                />
            ) : (
                section.items.map((item, index) => (
                    <EntryItem
                        key={index}
                        item={item}
                        mutedColor={mutedColor}
                    />
                ))
            )}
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
