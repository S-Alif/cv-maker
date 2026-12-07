/**
 * SECTION_TYPES.js
 * the built in CV section types and the shape of their entries.
 * entry kinds
 *   "text"  : a title and a block of text (summary)
 *   "dated" : title, subtitle, place, dates, description, link (experience, education and similar)
 *   "pair"  : a label and a value (skills, languages, personal information fields)
 */

/**
 * built in sections in their default order
 * @type {{ id: string, title: string, kind: "text" | "dated" | "pair" }[]}
 */
const SECTION_TYPES = [
    {
        id: "personal",
        title: "Personal information",
        kind: "pair"
    },
    {
        id: "summary",
        title: "Summary",
        kind: "text"
    },
    {
        id: "experience",
        title: "Experience",
        kind: "dated"
    },
    {
        id: "education",
        title: "Education",
        kind: "dated"
    },
    {
        id: "projects",
        title: "Projects",
        kind: "dated"
    },
    {
        id: "skills",
        title: "Skills",
        kind: "pair"
    },
    {
        id: "languages",
        title: "Languages",
        kind: "pair"
    },
    {
        id: "certificates",
        title: "Certificates",
        kind: "dated"
    },
    {
        id: "awards",
        title: "Awards",
        kind: "dated"
    },
    {
        id: "publications",
        title: "Publications",
        kind: "dated"
    },
    {
        id: "volunteering",
        title: "Volunteering",
        kind: "dated"
    },
    {
        id: "references",
        title: "References",
        kind: "dated"
    },
    {
        id: "interests",
        title: "Interests",
        kind: "pair"
    }
]

/**
 * how a custom section stores its entries.
 * "bullets" is a text entry whose text is one bullet per line.
 * @type {Record<string, "text" | "dated" | "pair">}
 */
const CUSTOM_SECTION_KINDS = {
    text: "text",
    bullets: "text",
    dated: "dated",
    pair: "pair"
}

export { SECTION_TYPES, CUSTOM_SECTION_KINDS }
