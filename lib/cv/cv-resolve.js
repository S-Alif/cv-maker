/**
 * cv-resolve.js
 * builds what a CV shows by combining the CV's choices with its content source.
 * a linked CV reads the master profile and applies its own text overrides.
 * a fixed copy reads its own snapshot and has no overrides.
 */
import { getSectionInfo, listSectionIds } from "./section-info.js"

/**
 * @param {object} cv
 * @param {object} profile - the master profile
 * @returns {object} where the CV's content comes from
 */
function getContentSource(cv, profile) {
    return cv.isFixed ? cv.snapshot : profile
}

/**
 * the photo a CV shows: its own, or the master profile default for a linked CV
 * @param {object} cv
 * @param {object | null} profile - the master profile
 * @returns {string | null} id in the images store
 */
function getPhotoImageId(cv, profile) {
    return cv.photo.imageId ?? (cv.isFixed ? null : (profile?.defaultPhotoId ?? null))
}

/**
 * an entry with this CV's text overrides applied
 * @param {object} cv
 * @param {object} entry
 * @returns {object}
 */
function applyOverrides(cv, entry) {
    return cv.isFixed ? entry : { ...entry, ...cv.overrides[entry.id] }
}

/**
 * the sections of a CV ready to show, in CV order. entries or sections that no longer exist in the source are dropped.
 * @param {object} cv
 * @param {object} profile - the master profile
 * @returns {{
 *   sectionId: string,
 *   title: string,
 *   hasTitleOverride: boolean,
 *   kind: "text" | "dated" | "pair",
 *   config: object,
 *   column: "main" | "side",
 *   isHidden: boolean,
 *   entries: object[]
 * }[]}
 */
function resolveCvSections(cv, profile) {
    const source = getContentSource(cv, profile)
    return cv.sections.flatMap((cvSection) => {
        const info = getSectionInfo(source, cvSection.sectionId)
        if (!info) return []
        const entriesById = new Map(info.entries.map((entry) => [entry.id, entry]))
        return [
            {
                sectionId: cvSection.sectionId,
                title: cvSection.titleOverride ?? info.title,
                hasTitleOverride: cvSection.titleOverride !== null,
                kind: info.kind,
                config: info.config,
                column: cvSection.column,
                isHidden: cvSection.isHidden,
                entries: cvSection.entryIds.filter((id) => entriesById.has(id)).map((id) => applyOverrides(cv, entriesById.get(id)))
            }
        ]
    })
}

/**
 * ids of sections that exist in the source but are not placed in the CV yet
 * @param {object} cv
 * @param {object} profile - the master profile
 * @returns {{ id: string, title: string }[]}
 */
function listUnusedSections(cv, profile) {
    const source = getContentSource(cv, profile)
    const usedIds = new Set(cv.sections.map((section) => section.sectionId))
    return listSectionIds(source)
        .filter((id) => !usedIds.has(id))
        .map((id) => ({
            id,
            title: getSectionInfo(source, id).title
        }))
}

/**
 * field names of an entry that this CV has reworded
 * @param {object} cv
 * @param {string} entryId
 * @returns {string[]}
 */
function listOverriddenFields(cv, entryId) {
    return Object.keys(cv.overrides[entryId] ?? {})
}

export {
    getPhotoImageId, getContentSource, resolveCvSections, listUnusedSections, listOverriddenFields }
