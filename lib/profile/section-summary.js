/**
 * section-summary.js
 * small read-only helpers for the profile form: is an entry blank, how filled is a section,
 * which CVs use an entry or section.
 */

/**
 * @param {object} entry - any profile entry
 * @returns {boolean} true when every field except the id is empty
 */
function isBlankEntry(entry) {
    return Object.entries(entry).every(([field, value]) => field === "id" || String(value).trim() === "")
}

/**
 * counts and wording for the section menu
 * @param {object[]} entries - entries of one section
 * @returns {{ filledCount: number, isFilled: boolean, label: string }}
 */
function summarizeSection(entries) {
    const filledCount = entries.filter((entry) => !isBlankEntry(entry)).length
    const noun = filledCount === 1 ? "entry" : "entries"
    return {
        filledCount,
        isFilled: filledCount > 0,
        label: filledCount === 0 ? "Empty" : `${filledCount} ${noun}`
    }
}

/**
 * short text that names an entry in lists and buttons
 * @param {object} entry
 * @returns {string}
 */
function getEntryName(entry) {
    return [entry.title, entry.label, entry.subtitle, entry.value, entry.text].find((text) => text && text.trim() !== "")?.trim() || "Untitled"
}

/**
 * names of linked CVs that use an entry. fixed copies hold their own text, so they are never listed.
 * @param {object[]} cvs - all saved CVs
 * @param {string} entryId
 * @returns {string[]}
 */
function findCvsUsingEntry(cvs, entryId) {
    return cvs.filter((cv) => !cv.isFixed && cv.sections.some((section) => section.entryIds.includes(entryId))).map((cv) => cv.name)
}

/**
 * names of linked CVs that place a section
 * @param {object[]} cvs - all saved CVs
 * @param {string} sectionId
 * @returns {string[]}
 */
function findCvsUsingSection(cvs, sectionId) {
    return cvs.filter((cv) => !cv.isFixed && cv.sections.some((section) => section.sectionId === sectionId)).map((cv) => cv.name)
}

export { 
    isBlankEntry, 
    summarizeSection, 
    getEntryName, 
    findCvsUsingEntry, 
    findCvsUsingSection 
}
