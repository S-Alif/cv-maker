/**
 * skill-parts.jsx
 * how designed templates draw skills: rows with a level meter, or chips.
 * a skill entry is a label (the skill or a group name), an optional value and an optional
 * level from 1 to 4 (0 means no level, see toLevel in lib/cv/cv-document.js).
 * entries without a level show plain text, so a CV never shows an empty meter.
 */

/**
 * four small bars, the first `level` of them filled
 * @param {{
 *   level: number,
 *   onColor: string,
 *   offColor: string,
 *   segmentWidthMm?: number
 * }} props
 */
export function LevelMeter({ level, onColor, offColor, segmentWidthMm = 2.4 }) {
    return (
        <span
            role="img"
            aria-label={`Level ${level} of 4`}
            style={{ display: "inline-flex", gap: "0.7mm", flex: "none" }}
        >
            {[1, 2, 3, 4].map((step) => (
                <i
                    key={step}
                    style={{
                        display: "block",
                        width: `${segmentWidthMm}mm`,
                        height: "1.3mm",
                        borderRadius: "1mm",
                        background: step <= level ? onColor : offColor
                    }}
                />
            ))}
        </span>
    )
}

/**
 * one row per skill: name on the left, meter on the right, value as a smaller line below
 * @param {{
 *   items: object[],
 *   mutedColor: string,
 *   onColor: string,
 *   offColor: string,
 *   gapMm?: number
 * }} props
 */
export function SkillRows({ items, mutedColor, onColor, offColor, gapMm = 1.2 }) {
    return items.map((item, index) => (
        <div
            key={index}
            style={{ breakInside: "avoid", marginBottom: `${gapMm}mm` }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "3mm" }}>
                <span style={{ fontWeight: item.level === 0 && item.value ? 600 : 400 }}>{item.label}</span>
                {item.level > 0 ? (
                    <LevelMeter
                        level={item.level}
                        onColor={onColor}
                        offColor={offColor}
                    />
                ) : null}
            </div>
            {item.value ? <div style={{ color: mutedColor, fontSize: "0.94em" }}>{item.value}</div> : null}
        </div>
    ))
}

/**
 * skills as rounded chips. a skill with a level is one chip with its meter.
 * an entry with no level and a comma separated value is a group: its label, then one chip per value.
 * @param {{
 *   items: object[],
 *   accent: string,
 *   tint: string,
 *   offColor: string
 * }} props
 */
export function SkillChips({ items, accent, tint, offColor }) {
    const chipStyle = {
        display: "inline-flex",
        alignItems: "center",
        gap: "2mm",
        border: `0.3mm solid ${accent}`,
        background: tint,
        borderRadius: "5mm",
        padding: "0.6mm 3mm",
        fontSize: "0.92em"
    }
    // consecutive single skills share one wrapping row, a group gets its own label and row
    const rows = []
    for (const item of items) {
        const isGroup = item.level === 0 && item.value.includes(",")
        if (isGroup) {
            rows.push({
                heading: item.label,
                chips: item.value.split(",").map((text) => ({ text: text.trim(), level: 0 })).filter((chip) => chip.text)
            })
            continue
        }
        const chip = { text: item.value ? `${item.label}: ${item.value}` : item.label, level: item.level }
        const last = rows[rows.length - 1]
        if (last && !last.heading) last.chips.push(chip)
        else rows.push({ heading: "", chips: [chip] })
    }
    return rows.map((row, index) => (
        <div
            key={index}
            style={{ breakInside: "avoid", marginBottom: "2.4mm" }}
        >
            {row.heading ? <div style={{ fontWeight: 600, margin: "0 0 1.4mm" }}>{row.heading}</div> : null}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.6mm" }}>
                {row.chips.map((chip, chipIndex) => (
                    <span
                        key={chipIndex}
                        style={chipStyle}
                    >
                        {chip.text}
                        {chip.level > 0 ? (
                            <LevelMeter
                                level={chip.level}
                                onColor={accent}
                                offColor={offColor}
                                segmentWidthMm={2}
                            />
                        ) : null}
                    </span>
                ))}
            </div>
        </div>
    ))
}
