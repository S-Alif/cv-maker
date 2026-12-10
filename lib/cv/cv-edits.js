/**
 * cv-edits.js
 * pure functions that change a CV and return a new one. they never modify their input.
 * a CV holds choices (sections, order, columns, chosen entries) and text overrides.
 * the text itself lives in the master profile, or in the snapshot of a fixed copy.
 */
import { SINGLE_ENTRY_SECTION_IDS } from "../constants/CV_DEFAULTS.js"
import { defaultStyle } from "../validators/cv-schema.js"
import { updateEntryField } from "../profile/profile-edits.js"
import { getDefaultColumn, pickStartingEntryIds } from "./cv-factory.js"
import { getSectionInfo } from "./section-info.js"

/**
 * @param {object} cv
 * @param {string} name
 * @returns {object}
 */
function renameCv(cv, name) {
    return {
        ...cv,
        name
    }
}

/**
 * applies a change to one placed section
 * @param {object} cv
 * @param {string} sectionId
 * @param {(section: object) => object} change
 * @returns {object}
 */
function changeSection(cv, sectionId, change) {
    return {
        ...cv,
        sections: cv.sections.map((section) => (section.sectionId === sectionId ? change(section) : section))
    }
}

/**
 * @param {object} cv
 * @param {string} sectionId
 * @param {boolean} isHidden
 * @returns {object}
 */
function setSectionHidden(cv, sectionId, isHidden) {
    return changeSection(cv, sectionId, (section) => ({
        ...section,
        isHidden
    }))
}

/**
 * @param {object} cv
 * @param {string} sectionId
 * @param {"main" | "side"} column
 * @returns {object}
 */
function setSectionColumn(cv, sectionId, column) {
    return changeSection(cv, sectionId, (section) => ({
        ...section,
        column
    }))
}

/**
 * a title for this CV only. an empty title goes back to the section's own title.
 * @param {object} cv
 * @param {string} sectionId
 * @param {string} title
 * @returns {object}
 */
function setSectionTitle(cv, sectionId, title) {
    return changeSection(cv, sectionId, (section) => ({
        ...section,
        titleOverride: title === "" ? null : title
    }))
}

/**
 * moves a section one place up or down. does nothing at the ends.
 * @param {object} cv
 * @param {string} sectionId
 * @param {-1 | 1} direction
 * @returns {object}
 */
function moveSection(cv, sectionId, direction) {
    const sections = [...cv.sections]
    const from = sections.findIndex((section) => section.sectionId === sectionId)
    const to = from + direction
    if (from === -1 || to < 0 || to >= sections.length) return cv
    const moved = sections[from]
    sections[from] = sections[to]
    sections[to] = moved
    return {
        ...cv,
        sections
    }
}

/**
 * places a section that is not in the CV yet, with its filled entries
 * @param {object} cv
 * @param {object} source - profile or snapshot the CV reads from
 * @param {string} sectionId
 * @returns {object}
 */
function addSection(cv, source, sectionId) {
    const info = getSectionInfo(source, sectionId)
    if (!info || cv.sections.some((section) => section.sectionId === sectionId)) return cv
    return {
        ...cv,
        sections: [
            ...cv.sections,
            {
                sectionId,
                column: getDefaultColumn(sectionId),
                isHidden: false,
                titleOverride: null,
                entryIds: pickStartingEntryIds(sectionId, info.entries)
            }
        ]
    }
}

/**
 * takes a section out of the CV. the master profile is not touched.
 * @param {object} cv
 * @param {string} sectionId
 * @returns {object}
 */
function removeSection(cv, sectionId) {
    return {
        ...cv,
        sections: cv.sections.filter((section) => section.sectionId !== sectionId)
    }
}

/**
 * ticks or unticks an entry for a section. chosen entries keep the order of the source.
 * in single entry sections (summary) choosing one replaces the previous choice.
 * @param {object} cv
 * @param {object} source - profile or snapshot the CV reads from
 * @param {string} sectionId
 * @param {string} entryId
 * @param {boolean} isSelected
 * @returns {object}
 */
function setEntrySelected(cv, source, sectionId, entryId, isSelected) {
    const info = getSectionInfo(source, sectionId)
    if (!info) return cv
    return changeSection(cv, sectionId, (section) => {
        const chosen = new Set(SINGLE_ENTRY_SECTION_IDS.includes(sectionId) ? [] : section.entryIds)
        if (isSelected) chosen.add(entryId)
        else chosen.delete(entryId)
        return {
            ...section,
            entryIds: info.entries.filter((entry) => chosen.has(entry.id)).map((entry) => entry.id)
        }
    })
}

/**
 * rewords one field of an entry for this CV only
 * @param {object} cv
 * @param {string} entryId
 * @param {string} field
 * @param {string} value
 * @returns {object}
 */
function setOverride(cv, entryId, field, value) {
    return {
        ...cv,
        overrides: {
            ...cv.overrides,
            [entryId]: {
                ...cv.overrides[entryId],
                [field]: value
            }
        }
    }
}

/**
 * removes an override so the field follows the master profile again
 * @param {object} cv
 * @param {string} entryId
 * @param {string} field
 * @returns {object}
 */
function resetOverride(cv, entryId, field) {
    const { [field]: removed, ...remaining } = cv.overrides[entryId] ?? {}
    const { [entryId]: oldEntry, ...otherEntries } = cv.overrides
    return {
        ...cv,
        overrides: Object.keys(remaining).length === 0 ? otherEntries : { ...otherEntries, [entryId]: remaining }
    }
}

/**
 * changes text inside a fixed copy's own snapshot
 * @param {object} cv - a fixed copy
 * @param {string} sectionId
 * @param {string} entryId
 * @param {string} field
 * @param {string} value
 * @returns {object}
 */
function updateSnapshotField(cv, sectionId, entryId, field, value) {
    return {
        ...cv,
        snapshot: updateEntryField(cv.snapshot, sectionId, entryId, field, value)
    }
}

/**
 * decides where a text edit made in the CV editor goes
 *   "snapshot" : the CV is a fixed copy, the text belongs to the copy
 *   "override" : the field is already reworded here, or the person chose "Only this CV"
 *   "profile"  : the master profile, so every linked CV changes
 * @param {object} cv
 * @param {string} entryId
 * @param {string} field
 * @param {boolean} isOnlyThisCv - the "Only this CV" switch
 * @returns {"snapshot" | "override" | "profile"}
 */
function chooseEditTarget(cv, entryId, field, isOnlyThisCv) {
    if (cv.isFixed) return "snapshot"
    if (isOnlyThisCv || field in (cv.overrides[entryId] ?? {})) return "override"
    return "profile"
}

/**
 * switches the template of a CV, content and choices stay as they are
 * @param {object} cv
 * @param {string} templateId
 * @returns {object}
 */
function setTemplate(cv, templateId) {
    return {
        ...cv,
        templateId
    }
}

/**
 * changes the paper size of a CV
 * @param {object} cv
 * @param {"A4" | "Letter"} pageSize
 * @returns {object}
 */
function setPageSize(cv, pageSize) {
    return {
        ...cv,
        style: {
            ...cv.style,
            pageSize
        }
    }
}

/**
 * changes one style value (accent color, font, margin and so on)
 * @param {object} cv
 * @param {string} field - a key of the style schema
 * @param {string | number} value
 * @returns {object}
 */
function setStyleField(cv, field, value) {
    return {
        ...cv,
        style: {
            ...cv.style,
            [field]: value
        }
    }
}

/**
 * puts the style back to the defaults, page size is kept
 * @param {object} cv
 * @returns {object}
 */
function resetStyle(cv) {
    return {
        ...cv,
        style: {
            ...defaultStyle,
            pageSize: cv.style.pageSize
        }
    }
}

/**
 * changes one photo value (image, shape, size, crop, hidden)
 * @param {object} cv
 * @param {string} field - a key of the photo schema
 * @param {string | number | boolean | null} value
 * @returns {object}
 */
function setPhotoField(cv, field, value) {
    return {
        ...cv,
        photo: {
            ...cv.photo,
            [field]: value
        }
    }
}

export {
    renameCv,
    setStyleField,
    resetStyle,
    setPhotoField,
    setTemplate,
    setPageSize,
    setSectionHidden,
    setSectionColumn,
    setSectionTitle,
    moveSection,
    addSection,
    removeSection,
    setEntrySelected,
    setOverride,
    resetOverride,
    updateSnapshotField,
    chooseEditTarget
}
