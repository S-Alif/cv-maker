/**
 * sample-data.js
 * small valid records shared by the storage tests.
 */
import { defaultPhoto, defaultStyle } from "../../lib/validators/cv-schema.js"
import { createEmptyProfile } from "../../lib/validators/profile-schema.js"

/**
 * a profile with one experience entry
 * @returns {object}
 */
function createSampleProfile() {
    const profile = createEmptyProfile()
    profile.experience.push({
        id: "exp-1",
        title: "Frontend developer",
        subtitle: "Example Studio",
        location: "Dhaka",
        startDate: "2024-01",
        endDate: "",
        description: "Built interfaces",
        link: "https://example.com"
    })
    return profile
}

/**
 * a linked CV that uses the sample profile's experience entry
 * @param {string} [photoId] - image id used by the CV photo
 * @returns {object}
 */
function createSampleCv(photoId = null) {
    return {
        id: "cv-1",
        name: "Frontend developer",
        isFixed: false,
        fixedAt: null,
        createdAt: 1,
        updatedAt: 2,
        templateId: "ledger",
        sections: [
            {
                sectionId: "experience",
                column: "main",
                isHidden: false,
                titleOverride: null,
                entryIds: ["exp-1"]
            }
        ],
        overrides: {},
        photo: {
            ...defaultPhoto,
            imageId: photoId
        },
        style: defaultStyle,
        snapshot: null
    }
}

/**
 * a stored photo of four bytes
 * @returns {object}
 */
function createSampleImage() {
    return {
        id: "img-1",
        mimeType: "image/png",
        width: 10,
        height: 10,
        source: "device",
        sourceUrl: "",
        createdAt: 3,
        blob: new Blob([new Uint8Array([1, 2, 3, 4])], { type: "image/png" })
    }
}

export { createSampleProfile, createSampleCv, createSampleImage }
