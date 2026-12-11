/**
 * example-cv.js
 * a CV with example details for a template, used by the public pages to show
 * what a template looks like. nothing here is saved anywhere.
 */
import { createCv } from "../cv/cv-factory.js"
import { createExampleProfile } from "../profile/example-profile.js"

// built once, the example profile never changes
const exampleProfile = createExampleProfile()

/**
 * @param {string} templateId - id of a template in the catalog
 * @returns {{ cv: object, profile: object }} a linked CV using the example profile
 */
function createExampleCv(templateId) {
    const cv = createCv(exampleProfile, {
        id: `example-${templateId}`,
        name: "Example",
        startingPointId: "experienced",
        now: 0
    })
    return {
        cv: {
            ...cv,
            templateId
        },
        profile: exampleProfile
    }
}

export { createExampleCv }
