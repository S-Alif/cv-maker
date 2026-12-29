/**
 * section-info.js
 * looks up what a section id means: its title, entry kind, form labels and entries.
 * works on built in sections and on the custom sections of a profile (or a fixed copy's snapshot).
 */
import { CUSTOM_KIND_FIELDS, SECTION_FIELDS } from "../constants/SECTION_FIELDS.js"
import { CUSTOM_SECTION_KINDS, SECTION_TYPES } from "../constants/SECTION_TYPES.js"
import { getEntries, isBuiltInSection } from "../profile/profile-edits.js"

/**
 * @param {object} source - a profile, or the snapshot of a fixed copy
 * @param {string} sectionId
 * @returns {{ id: string, title: string, kind: "text" | "dated" | "pair", config: object, entries: object[] } | null} null when the section does not exist
 */
function getSectionInfo(source, sectionId) {
    if (isBuiltInSection(sectionId)) {
        const sectionType = SECTION_TYPES.find((type) => type.id === sectionId)
        return {
            id: sectionId,
            title: sectionType.title,
            kind: sectionType.kind,
            config: SECTION_FIELDS[sectionId],
            entries: getEntries(source, sectionId)
        }
    }
    const custom = source.customSections.find((section) => section.id === sectionId)
    if (!custom) return null
    return {
        id: sectionId,
        title: custom.title || "Untitled section",
        kind: CUSTOM_SECTION_KINDS[custom.kind],
        config: CUSTOM_KIND_FIELDS[custom.kind],
        entries: custom.entries
    }
}

/**
 * every section id of a source, built in first
 * @param {object} source
 * @returns {string[]}
 */
function listSectionIds(source) {
    return [...SECTION_TYPES.map((type) => type.id), ...source.customSections.map((section) => section.id)]
}

/**
 * the name shown for one field of an entry, taken from the section's form labels
 * @param {"text" | "dated" | "pair"} kind
 * @param {object} config - form labels of the section
 * @param {string} field - field name such as "startDate"
 * @returns {string}
 */
function getFieldLabel(kind, config, field) {
    const labels = {
        text: {
            title: config.title,
            text: config.text
        },
        pair: {
            label: config.label,
            value: config.value,
            level: "Level"
        },
        dated: {
            title: config.title,
            subtitle: config.subtitle,
            location: "Place",
            startDate: config.dateMode === "single" ? "Date" : "Start",
            endDate: "End",
            description: config.description,
            link: "Link"
        }
    }
    return labels[kind][field] ?? field
}

export { getSectionInfo, listSectionIds, getFieldLabel }
