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
 * the outer box every template draws: page size, base text, white paper, exact colors in print.
 * boxDecorationBreak "clone" repeats the padding on every printed page.
 * @param {{
 *   page: { widthMm: number, heightMm: number },
 *   theme: object,
 *   fontFamily: string,
 *   color: string,
 *   scale?: number
 * }} options - scale shrinks the base text size (1 keeps the size chosen in the style panel)
 * @returns {object} inline style
 */
export function createSheetStyle({ page, theme, fontFamily, color, scale = 1 }) {
    return {
        width: `${page.widthMm}mm`,
        minHeight: `${page.heightMm}mm`,
        boxSizing: "border-box",
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
        background: "#FFFFFF",
        color,
        fontFamily,
        fontSize: scale === 1 ? theme.fontSize : `calc(${theme.fontSize} * ${scale})`,
        lineHeight: theme.lineHeight,
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact"
    }
}

/**
 * the photo, cropped to a square frame. cropXPercent and cropYPercent choose which part of
 * a photo that is not square stays visible. alt is empty because the photo is decoration.
 * @param {{
 *   photo: { url: string, shape: string, sizeMm: number, cropXPercent: number, cropYPercent: number },
 *   borderColor?: string,
 *   borderWidthMm?: number
 * }} props - borderColor draws a frame inside the photo size, so the photo never grows past sizeMm
 */
export function PhotoFrame({ photo, borderColor = "", borderWidthMm = 1 }) {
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
                borderRadius: photoRadius[photo.shape] ?? "0",
                boxSizing: "border-box",
                border: borderColor ? `${borderWidthMm}mm solid ${borderColor}` : "none"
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
                style={{ margin: "0.8mm 0 1mm", paddingLeft: "4.5mm" }}
            >
                {block.items.map((text, itemIndex) => (
                    <li
                        key={itemIndex}
                        style={{ marginBottom: "0.4mm" }}
                    >
                        {text}
                    </li>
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
 *   layout "stacked": title, then subtitle, then location and dates on their own lines.
 *                     isDatesPill turns the dates into a small pill under the subtitle line instead
 *   layout "gutter" : dates in a column on the left, everything else on the right. a range
 *                     like "2020 – 2024" breaks after the dash so it always wraps the same way.
 *                     the text comes first in the markup, so software reads title before dates
 * @param {{
 *   item: object,
 *   mutedColor: string,
 *   layout?: "inline" | "gutter" | "stacked",
 *   gapMm?: number,
 *   datesWidthMm?: number,
 *   isJoined?: boolean,
 *   isDatesPill?: boolean,
 *   gutterRuleColor?: string,
 *   titleStyle?: object,
 *   subtitleStyle?: object,
 *   datesStyle?: object
 * }} props
 *   isJoined        : title and subtitle share one line ("Title · Company"), inline layout only
 *   gutterRuleColor : draws a thin vertical line between the date column and the text
 *   titleStyle, subtitleStyle, datesStyle : extra inline styles for those three parts
 */
export function EntryItem({
    item,
    mutedColor,
    layout = "inline",
    gapMm = 3,
    datesWidthMm = 30,
    isJoined = false,
    isDatesPill = false,
    gutterRuleColor = "",
    titleStyle = {},
    subtitleStyle = {},
    datesStyle = {}
}) {
    const secondLine = [item.subtitle, item.location].filter(Boolean).join(" · ")
    const isGutter = layout === "gutter"
    const isStacked = layout === "stacked"
    const stackedSecondLine = isDatesPill ? secondLine : item.subtitle
    const stackedThirdLine = isDatesPill ? "" : [item.location, item.dates].filter(Boolean).join(" · ")
    const datesLook = { color: mutedColor, fontVariantNumeric: "tabular-nums", ...datesStyle }
    const secondLineLook = { color: mutedColor, ...subtitleStyle }
    const details = (
        <>
            {/* title and dates */}
            {isGutter || isStacked ? (
                item.title ? <div style={{ fontWeight: 600, ...titleStyle }}>{item.title}</div> : null
            ) : isJoined ? (
                item.title || item.dates ? (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "4mm" }}>
                        <span>
                            <strong style={titleStyle}>{item.title}</strong>
                            {secondLine ? <span style={secondLineLook}>{item.title ? " · " : ""}{secondLine}</span> : null}
                        </span>
                        <span style={{ ...datesLook, whiteSpace: "nowrap" }}>{item.dates}</span>
                    </div>
                ) : null
            ) : item.title || item.dates ? (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "4mm" }}>
                    <strong style={titleStyle}>{item.title}</strong>
                    <span style={{ ...datesLook, whiteSpace: "nowrap" }}>{item.dates}</span>
                </div>
            ) : null}
            {/* subtitle and location */}
            {isStacked ? (
                <>
                    {stackedSecondLine ? <div style={secondLineLook}>{stackedSecondLine}</div> : null}
                    {stackedThirdLine ? <div style={{ color: mutedColor, fontVariantNumeric: "tabular-nums" }}>{stackedThirdLine}</div> : null}
                    {isDatesPill && item.dates ? (
                        <span
                            style={{
                                display: "inline-block",
                                margin: "1.2mm 0 0.6mm",
                                padding: "0.5mm 2.4mm",
                                borderRadius: "1.2mm",
                                background: "#EEF1EE",
                                color: mutedColor,
                                fontSize: "0.84em",
                                fontVariantNumeric: "tabular-nums"
                            }}
                        >
                            {item.dates}
                        </span>
                    ) : null}
                </>
            ) : secondLine && !isJoined ? (
                <div style={secondLineLook}>{secondLine}</div>
            ) : null}
            {/* link, only drawn when it passed the safe link check */}
            {item.link ? (
                <div style={{ color: mutedColor }}>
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
        <div style={{ breakInside: "avoid", display: "grid", gridTemplateColumns: `${datesWidthMm}mm 1fr` }}>
            {/* text cell, first in the markup. the gap below the entry sits inside it so the rule has no breaks */}
            <div
                style={{
                    gridColumn: 2,
                    gridRow: 1,
                    paddingBottom: `${gapMm}mm`,
                    paddingLeft: gutterRuleColor ? "4mm" : 0,
                    borderLeft: gutterRuleColor ? `0.25mm solid ${gutterRuleColor}` : "none"
                }}
            >
                {details}
            </div>
            {/* dates cell */}
            <div style={{ gridColumn: 1, gridRow: 1, paddingRight: "3mm", ...datesLook }}>
                {item.dates.split(" – ").map((part, index, parts) => (
                    <span
                        key={index}
                        style={{ display: "block", whiteSpace: "nowrap" }}
                    >
                        {index < parts.length - 1 ? `${part} –` : part}
                    </span>
                ))}
            </div>
        </div>
    )
}

/**
 * label and value lines for skills, languages and similar sections
 *   isInline  : all pairs on one wrapped line
 *   a section where no entry has a value is drawn as one comma separated line of the labels.
 *   isAligned : labels in their own column of labelWidthMm, values lined up beside them.
 *               the label comes first in the markup. ruleColor draws a thin line between the columns
 * @param {{
 *   items: object[],
 *   mutedColor: string,
 *   isInline?: boolean,
 *   isAligned?: boolean,
 *   labelWidthMm?: number,
 *   ruleColor?: string,
 *   gapMm?: number,
 *   labelStyle?: object
 * }} props
 */
export function PairList({ items, mutedColor, isInline = false, isAligned = false, labelWidthMm = 30, ruleColor = "", gapMm = 1.5, labelStyle = {} }) {
    // single skills with no value are one short list, not one line each
    if (items.every((item) => !item.value)) return <p style={{ margin: 0 }}>{items.map((item) => item.label).join(", ")}</p>
    if (isInline) {
        return (
            <p style={{ margin: 0 }}>
                {items.map((item, index) => (
                    <span key={index}>
                        {index > 0 ? " · " : ""}
                        <strong style={labelStyle}>{item.label}</strong>
                        {item.value ? <span style={{ color: mutedColor }}>{item.label ? ": " : ""}{item.value}</span> : null}
                    </span>
                ))}
            </p>
        )
    }
    if (isAligned) {
        return items.map((item, index) => (
            <div
                key={index}
                style={{ breakInside: "avoid", display: "grid", gridTemplateColumns: `${labelWidthMm}mm 1fr` }}
            >
                {/* label */}
                <div style={{ paddingRight: "3mm", paddingBottom: `${gapMm}mm`, fontWeight: 600, ...labelStyle }}>{item.label}</div>
                {/* value */}
                <div
                    style={{
                        paddingBottom: `${gapMm}mm`,
                        paddingLeft: ruleColor ? "4mm" : 0,
                        borderLeft: ruleColor ? `0.25mm solid ${ruleColor}` : "none",
                        color: mutedColor
                    }}
                >
                    {item.value}
                </div>
            </div>
        ))
    }
    return items.map((item, index) => (
        <div
            key={index}
            style={{ breakInside: "avoid", marginBottom: `${gapMm}mm` }}
        >
            <strong style={labelStyle}>{item.label}</strong>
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
 *   entryLayout?: "inline" | "gutter" | "stacked",
 *   entryGapMm?: number,
 *   sectionGapMm?: number,
 *   datesWidthMm?: number,
 *   isPairInline?: boolean,
 *   entryProps?: object,
 *   pairProps?: object
 * }} props - headingPlacement "left" puts the heading in a label column beside the entries.
 *   entryProps and pairProps are passed on to EntryItem and PairList (extra styling options)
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
    isPairInline = false,
    entryProps = {},
    pairProps = {}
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
                        {...pairProps}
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
                            {...entryProps}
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

/**
 * contact values one per line, each a link when it has a safe one
 * @param {{ contacts: object[], align?: "left" | "right" }} props
 */
export function ContactStack({ contacts, align = "left" }) {
    return contacts.map((contact, index) => (
        <div
            key={index}
            style={{ textAlign: align }}
        >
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
        </div>
    ))
}
