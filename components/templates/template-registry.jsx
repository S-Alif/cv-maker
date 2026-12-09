/**
 * template-registry.jsx
 * every built in template. to add one: create the component in this folder and add a line here.
 * `id` is saved inside CVs, never change it after release.
 *   type "ats"      : plain structure that applicant tracking systems read cleanly
 *   type "designed" : colors and layout for people reading it
 */
import LedgerTemplate from "./ledger-template.jsx"
import MarginTemplate from "./margin-template.jsx"
import { DEFAULT_TEMPLATE_ID } from "../../lib/constants/CV_DEFAULTS.js"

/**
 * @type {{ id: string, name: string, type: "ats" | "designed", description: string, component: Function }[]}
 */
export const TEMPLATES = [
    {
        id: "ledger",
        name: "Ledger",
        type: "ats",
        description: "One column, no graphics. Safe for application systems.",
        component: LedgerTemplate
    },
    {
        id: "margin",
        name: "Margin",
        type: "designed",
        description: "Colored side column for contact details, skills and languages.",
        component: MarginTemplate
    }
]

/**
 * @param {string} templateId
 * @returns {object} the template, or the default one when the id is unknown
 */
export function getTemplate(templateId) {
    return TEMPLATES.find((template) => template.id === templateId) ?? TEMPLATES.find((template) => template.id === DEFAULT_TEMPLATE_ID)
}
