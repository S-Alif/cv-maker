/**
 * cv-factory.js
 * creates CV records: from a starting point, as a duplicate, or as a fixed copy.
 */
import { DEFAULT_TEMPLATE_ID, SIDE_COLUMN_SECTION_IDS, SINGLE_ENTRY_SECTION_IDS, STARTING_POINTS } from "../constants/CV_DEFAULTS.js"
import { isBlankEntry } from "../profile/section-summary.js"
import { defaultPhoto, defaultStyle } from "../validators/cv-schema.js"
import { getSectionInfo, listSectionIds } from "./section-info.js"

/**
 * the column a section starts in
 * @param {string} sectionId
 * @returns {"main" | "side"}
 */
function getDefaultColumn(sectionId) {
    return SIDE_COLUMN_SECTION_IDS.includes(sectionId) ? "side" : "main"
}

/**
 * ids of the entries a new section starts with: every filled entry, or the first one for single entry sections
 * @param {string} sectionId
 * @param {object[]} entries - entries of the section in the source
 * @returns {string[]}
 */
function pickStartingEntryIds(sectionId, entries) {
    const filledIds = entries.filter((entry) => !isBlankEntry(entry)).map((entry) => entry.id)
    return SINGLE_ENTRY_SECTION_IDS.includes(sectionId) ? filledIds.slice(0, 1) : filledIds
}

/**
 * a new CV placed from a starting point. sections with nothing filled are left out.
 * the person's own custom sections are added at the end.
 * @param {object} profile - the master profile
 * @param {{ id: string, name: string, startingPointId: string, templateId?: string, now: number }} options - templateId is the default template when left out
 * @returns {object} a valid CV record
 */
function createCv(profile, { id, name, startingPointId, templateId = DEFAULT_TEMPLATE_ID, now }) {
    const startingPoint = STARTING_POINTS.find((point) => point.id === startingPointId)
    const sectionIds = startingPoint.id === "blank" ? [] : [...startingPoint.sectionIds, ...profile.customSections.map((section) => section.id)]
    const sections = sectionIds.flatMap((sectionId) => {
        const info = getSectionInfo(profile, sectionId)
        const entryIds = info ? pickStartingEntryIds(sectionId, info.entries) : []
        if (entryIds.length === 0) return []
        return [
            {
                sectionId,
                column: getDefaultColumn(sectionId),
                isHidden: false,
                titleOverride: null,
                entryIds
            }
        ]
    })
    return {
        id,
        name,
        isFixed: false,
        fixedAt: null,
        createdAt: now,
        updatedAt: now,
        templateId,
        sections,
        overrides: {},
        photo: defaultPhoto,
        style: defaultStyle,
        snapshot: null
    }
}

/**
 * a copy of a CV with a new id and name. a fixed copy stays fixed.
 * @param {object} cv
 * @param {{ id: string, name: string, now: number }} options
 * @returns {object}
 */
function duplicateCv(cv, { id, name, now }) {
    return {
        ...cv,
        id,
        name,
        createdAt: now,
        updatedAt: now
    }
}

/**
 * copies the profile with a CV's text overrides written into the entries
 * @param {object} profile
 * @param {Record<string, Record<string, string>>} overrides
 * @returns {object}
 */
function bakeOverrides(profile, overrides) {
    const bake = (entries) => entries.map((entry) => ({ ...entry, ...overrides[entry.id] }))
    const baked = { ...profile }
    for (const sectionId of listSectionIds(profile)) {
        if (profile[sectionId]) baked[sectionId] = bake(profile[sectionId])
    }
    baked.customSections = profile.customSections.map((section) => ({
        ...section,
        entries: bake(section.entries)
    }))
    return baked
}

/**
 * a fixed copy: the CV exactly as it is now, with its own copy of the text.
 * later changes to the master profile never reach it. the original CV stays linked.
 * @param {object} cv - a linked CV
 * @param {object} profile - the master profile
 * @param {{ id: string, name: string, now: number }} options
 * @returns {object}
 */
function createFixedCopy(cv, profile, { id, name, now }) {
    return {
        ...cv,
        id,
        name,
        isFixed: true,
        fixedAt: now,
        createdAt: now,
        updatedAt: now,
        overrides: {},
        photo: {
            ...cv.photo,
            imageId: cv.photo.imageId ?? profile.defaultPhotoId
        },
        snapshot: bakeOverrides(profile, cv.overrides)
    }
}

export { createCv, duplicateCv, createFixedCopy, getDefaultColumn, pickStartingEntryIds }
