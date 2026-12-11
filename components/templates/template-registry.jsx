/**
 * template-registry.jsx
 * every built in template with its component. the facts (name, type, wording) are in
 * lib/constants/TEMPLATE_CATALOG.js. to add one: create the component in this folder,
 * add its facts to the catalog, and add one line to `components` below.
 */
import LedgerTemplate from "./ledger-template.jsx"
import MarginTemplate from "./margin-template.jsx"
import BannerTemplate from "./banner-template.jsx"
import ColumnTemplate from "./column-template.jsx"
import CompactTemplate from "./compact-template.jsx"
import RailTemplate from "./rail-template.jsx"
import { DEFAULT_TEMPLATE_ID } from "../../lib/constants/CV_DEFAULTS.js"
import { TEMPLATE_CATALOG } from "../../lib/constants/TEMPLATE_CATALOG.js"

// template component by id
const components = {
    ledger: LedgerTemplate,
    margin: MarginTemplate,
    column: ColumnTemplate,
    compact: CompactTemplate,
    banner: BannerTemplate,
    rail: RailTemplate
}

/**
 * every template: the catalog facts plus the component
 * @type {{ id: string, name: string, type: "ats" | "designed", description: string, bestFor: string, details: string[], component: Function }[]}
 */
export const TEMPLATES = TEMPLATE_CATALOG.map((template) => ({
    ...template,
    component: components[template.id]
}))

/**
 * @param {string} templateId
 * @returns {object} the template, or the default one when the id is unknown
 */
export function getTemplate(templateId) {
    return TEMPLATES.find((template) => template.id === templateId) ?? TEMPLATES.find((template) => template.id === DEFAULT_TEMPLATE_ID)
}
