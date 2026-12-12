/**
 * cv-document.js
 * turns a CV and its content source into one plain document that templates draw:
 * a header (name, headline, contact lines) and the visible sections split into main and side.
 * templates never read the profile or the CV directly, so they only have one shape to learn.
 *
 * document shape
 *   header   { name, headline, contacts: [{ label, value, href }] }
 *   photo    null, or { url, shape, sizeMm, cropXPercent, cropYPercent }
 *   main     sections in the main column
 *   side     sections in the side column
 *   section  { id, title, kind, items }
 *   item     { title, subtitle, location, dates, link, blocks, label, value, level }
 *            level is a skill level from 1 to 4, or 0 when the entry has none
 *   block    { type: "paragraph", text } or { type: "bullets", items: [text] }
 */
import { isBlankEntry } from "../profile/section-summary.js"
import { safeUrl } from "../utils/safe-url.js"
import { resolveCvSections } from "./cv-resolve.js"

// personal fields with a special place in the header, matched by label ignoring case
const NAME_LABEL = "full name"
const HEADLINE_LABEL = "headline"

// characters that start a bullet line
const BULLET_PATTERN = /^\s*[-•]\s+/

/**
 * splits description text into paragraphs and bullet lists. a line starting with "- " is a bullet.
 * @param {string} text
 * @returns {({ type: "paragraph", text: string } | { type: "bullets", items: string[] })[]}
 */
function parseBlocks(text) {
    const blocks = []
    for (const line of text.split("\n")) {
        const trimmed = line.trim()
        if (trimmed === "") continue
        if (BULLET_PATTERN.test(line)) {
            const bulletText = line.replace(BULLET_PATTERN, "").trim()
            const last = blocks[blocks.length - 1]
            if (last?.type === "bullets") last.items.push(bulletText)
            else blocks.push({ type: "bullets", items: [bulletText] })
        } else {
            blocks.push({ type: "paragraph", text: trimmed })
        }
    }
    return blocks
}

/**
 * the date text of a dated entry
 * @param {object} entry
 * @param {"range" | "single" | "none" | undefined} dateMode
 * @returns {string}
 */
function formatDates(entry, dateMode) {
    if (dateMode === "single") return entry.startDate ?? ""
    if (dateMode !== "range") return ""
    return [entry.startDate, entry.endDate].filter(Boolean).join(" – ")
}

/**
 * a link for a contact value: email becomes mailto, a safe url stays as is, anything else has no link
 * @param {string} value
 * @returns {string} href or empty text
 */
function getContactHref(value) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `mailto:${value}`
    return safeUrl(value)
}

/**
 * a skill level as a whole number from 0 to 4
 * @param {unknown} value
 * @returns {number} 0 when there is no usable level
 */
function toLevel(value) {
    const level = Math.round(Number(value))
    return level >= 1 && level <= 4 ? level : 0
}

/**
 * one entry in the shape templates use
 * @param {object} entry - entry with overrides applied
 * @param {object} section - resolved section (kind, config)
 * @returns {object}
 */
function toItem(entry, section) {
    const isSummary = section.sectionId === "summary"
    return {
        title: isSummary ? "" : (entry.title ?? ""),
        subtitle: entry.subtitle ?? "",
        location: entry.location ?? "",
        dates: formatDates(entry, section.config.dateMode),
        link: safeUrl(entry.link ?? ""),
        blocks: parseBlocks(entry.text ?? entry.description ?? ""),
        label: entry.label ?? "",
        value: entry.value ?? "",
        level: toLevel(entry.level)
    }
}

/**
 * the header from the personal section
 * @param {{ entries: object[], isHidden: boolean } | undefined} personal
 * @returns {{ name: string, headline: string, contacts: { label: string, value: string, href: string }[] }}
 */
function buildHeader(personal) {
    const fields = personal && !personal.isHidden ? personal.entries.filter((entry) => !isBlankEntry(entry)) : []
    const findValue = (wanted) => fields.find((field) => field.label.trim().toLowerCase() === wanted)?.value ?? ""
    const isSpecial = (field) => [NAME_LABEL, HEADLINE_LABEL].includes(field.label.trim().toLowerCase())
    return {
        name: findValue(NAME_LABEL),
        headline: findValue(HEADLINE_LABEL),
        contacts: fields
            .filter((field) => !isSpecial(field) && field.value.trim() !== "")
            .map((field) => ({
                label: field.label,
                value: field.value,
                href: getContactHref(field.value)
            }))
    }
}

/**
 * @param {object} cv
 * @param {object | null} profile - the master profile
 * @param {string} [photoUrl] - address of the photo image, empty when there is none
 * @returns {{ header: object, photo: object | null, main: object[], side: object[] }}
 */
function buildCvDocument(cv, profile, photoUrl = "") {
    const resolved = resolveCvSections(cv, profile)
    const sections = resolved
        .filter((section) => section.sectionId !== "personal" && !section.isHidden)
        .map((section) => ({
            id: section.sectionId,
            title: section.title,
            kind: section.kind,
            column: section.column,
            items: section.entries.filter((entry) => !isBlankEntry(entry)).map((entry) => toItem(entry, section))
        }))
        .filter((section) => section.items.length > 0)
    const { isHidden, imageId, ...photoLook } = cv.photo
    return {
        photo: photoUrl && !isHidden ? { url: photoUrl, ...photoLook } : null,
        header: buildHeader(resolved.find((section) => section.sectionId === "personal")),
        main: sections.filter((section) => section.column === "main"),
        side: sections.filter((section) => section.column === "side")
    }
}

export { buildCvDocument, toLevel, parseBlocks, formatDates, getContactHref }
