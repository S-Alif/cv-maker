/**
 * profile-edits.js
 * pure functions that change a profile and return a new one. they never modify their input,
 * so undo and redo can keep old versions. sections are addressed by `sectionId`:
 * a built in id such as "experience", or the id of a custom section.
 */
import { SECTION_TYPES } from "../constants/SECTION_TYPES.js"
import { entrySchemaByKind } from "../validators/profile-schema.js"

// built in section ids, for telling them apart from custom section ids
const builtInIds = new Map(SECTION_TYPES.map((sectionType) => [sectionType.id, sectionType.kind]))

/**
 * @param {string} sectionId
 * @returns {boolean} true for experience, skills and the other built in sections
 */
function isBuiltInSection(sectionId) {
    return builtInIds.has(sectionId)
}

/**
 * @param {object} profile
 * @param {string} sectionId
 * @returns {object[]} the entries of that section, empty when the section does not exist
 */
function getEntries(profile, sectionId) {
    if (isBuiltInSection(sectionId)) return profile[sectionId]
    return profile.customSections.find((section) => section.id === sectionId)?.entries ?? []
}

/**
 * @param {object} profile
 * @param {string} sectionId
 * @param {object[]} entries - the new entries
 * @returns {object} new profile
 */
function setEntries(profile, sectionId, entries) {
    if (isBuiltInSection(sectionId)) {
        return {
            ...profile,
            [sectionId]: entries
        }
    }
    return {
        ...profile,
        customSections: profile.customSections.map((section) => (section.id === sectionId ? { ...section, entries } : section))
    }
}

/**
 * creates a new entry with every field empty, or with the given values
 * @param {"text" | "dated" | "pair"} kind - entry kind
 * @param {object} [values] - field values to start with
 * @returns {object}
 */
function createEntry(kind, values = {}) {
    return {
        ...entrySchemaByKind[kind].parse({ id: crypto.randomUUID() }),
        ...values
    }
}

/**
 * adds an empty entry at the end of a section
 * @param {object} profile
 * @param {string} sectionId
 * @param {"text" | "dated" | "pair"} kind - entry kind of that section
 * @param {object} [values] - field values for the new entry
 * @returns {object} new profile
 */
function addEntry(profile, sectionId, kind, values = {}) {
    return setEntries(profile, sectionId, [...getEntries(profile, sectionId), createEntry(kind, values)])
}

/**
 * changes one field of one entry
 * @param {object} profile
 * @param {string} sectionId
 * @param {string} entryId
 * @param {string} field - field name such as "title" or "value"
 * @param {string} value - new text
 * @returns {object} new profile
 */
function updateEntryField(profile, sectionId, entryId, field, value) {
    const entries = getEntries(profile, sectionId).map((entry) => (entry.id === entryId ? { ...entry, [field]: value } : entry))
    return setEntries(profile, sectionId, entries)
}

/**
 * @param {object} profile
 * @param {string} sectionId
 * @param {string} entryId
 * @returns {object} new profile without that entry
 */
function removeEntry(profile, sectionId, entryId) {
    return setEntries(
        profile,
        sectionId,
        getEntries(profile, sectionId).filter((entry) => entry.id !== entryId)
    )
}

/**
 * moves an entry one place up or down. does nothing at the ends.
 * @param {object} profile
 * @param {string} sectionId
 * @param {string} entryId
 * @param {-1 | 1} direction - -1 moves up, 1 moves down
 * @returns {object} new profile
 */
function moveEntry(profile, sectionId, entryId, direction) {
    const entries = [...getEntries(profile, sectionId)]
    const from = entries.findIndex((entry) => entry.id === entryId)
    const to = from + direction
    if (from === -1 || to < 0 || to >= entries.length) return profile
    const movedEntry = entries[from]
    entries[from] = entries[to]
    entries[to] = movedEntry
    return setEntries(profile, sectionId, entries)
}

/**
 * adds a custom section at the end
 * @param {object} profile
 * @param {string} sectionId - id for the new section
 * @param {string} title - section title
 * @param {"text" | "bullets" | "dated" | "pair"} kind
 * @returns {object} new profile
 */
function addCustomSection(profile, sectionId, title, kind) {
    return {
        ...profile,
        customSections: [
            ...profile.customSections,
            {
                id: sectionId,
                title,
                kind,
                entries: []
            }
        ]
    }
}

/**
 * @param {object} profile
 * @param {string} sectionId - id of a custom section
 * @param {string} title - new title
 * @returns {object} new profile
 */
function renameCustomSection(profile, sectionId, title) {
    return {
        ...profile,
        customSections: profile.customSections.map((section) => (section.id === sectionId ? { ...section, title } : section))
    }
}

/**
 * @param {object} profile
 * @param {string} sectionId - id of a custom section
 * @returns {object} new profile without that section and its entries
 */
function removeCustomSection(profile, sectionId) {
    return {
        ...profile,
        customSections: profile.customSections.filter((section) => section.id !== sectionId)
    }
}

/**
 * sets the photo new CVs start with
 * @param {object} profile
 * @param {string | null} imageId - id in the images store, or null for no photo
 * @returns {object}
 */
function setDefaultPhoto(profile, imageId) {
    return {
        ...profile,
        defaultPhotoId: imageId
    }
}

export {
    setDefaultPhoto,
    isBuiltInSection,
    getEntries,
    createEntry,
    addEntry,
    updateEntryField,
    removeEntry,
    moveEntry,
    addCustomSection,
    renameCustomSection,
    removeCustomSection
}
