/**
 * TEMPLATE_CATALOG.js
 * the facts about every built in template: id, name, type and the wording shown on the public pages.
 * kept apart from the template components so the route list (react-router.config.js runs in node)
 * can read the ids without loading any React code.
 * the components are matched by `id` in components/templates/template-registry.jsx.
 *   type "ats"      : plain structure that applicant tracking systems read cleanly
 *   type "designed" : colors and layout for people reading it
 * `id` is saved inside CVs and used in the page address, never change it after release.
 */

/**
 * @type {{ id: string, name: string, type: "ats" | "designed", description: string, bestFor: string, details: string[] }[]}
 */
const TEMPLATE_CATALOG = [
    {
        id: "ledger",
        name: "Ledger",
        type: "ats",
        description: "One column, no graphics. Safe for application systems.",
        bestFor: "Online job applications, where software reads your CV before a person does.",
        details: [
            "A single column in reading order, with plain section headings.",
            "No icons, tables, text boxes or images in the body, which is what application systems read best.",
            "Accent color on the name and headings, dark text everywhere else.",
            "An optional photo sits in the header, and can be hidden."
        ]
    },
    {
        id: "margin",
        name: "Margin",
        type: "designed",
        description: "Colored side column for contact details, skills and languages.",
        bestFor: "Sending to a person directly, or handing over in print.",
        details: [
            "A colored side column holds the photo, contact details, skills and languages.",
            "Your name and the main sections sit on the right, so the eye lands on your experience first.",
            "The side color repeats on every printed page. Text on it switches between white and dark to stay readable.",
            "Side column width, color, fonts and spacing can all be changed."
        ]
    },
    {
        id: "column",
        name: "Column",
        type: "ats",
        description: "One column with dates in a left gutter and quiet headings.",
        bestFor: "Online applications when you want a calmer look than a plain list.",
        details: [
            "A single column. Dates sit in a left gutter, but the text of each entry comes first, so software reads the job before the dates.",
            "Small uppercase headings in your accent color, and no lines or graphics.",
            "Your name is in dark text, with the headline in the accent color.",
            "An optional photo sits at the top right."
        ]
    },
    {
        id: "compact",
        name: "Compact",
        type: "ats",
        description: "Tight spacing for a long career, skills on one line.",
        bestFor: "People with many jobs who want to stay within one or two pages.",
        details: [
            "A single column with small gaps, so more fits on each page.",
            "Name on the left and contact details on the right, in one row.",
            "Skills, languages and similar sections run on one wrapped line.",
            "Headings are underlined in your accent color."
        ]
    },
    {
        id: "banner",
        name: "Banner",
        type: "designed",
        description: "Colored band with your name, then two columns.",
        bestFor: "Creative and client facing roles, where a first impression counts.",
        details: [
            "A band of your accent color holds your name, headline, contact details and photo.",
            "Main sections on the left, skills and languages on the right on a light tint of the accent color.",
            "The tint repeats on every printed page. Text on the band switches between white and dark to stay readable.",
            "Side column width, color, fonts and spacing can all be changed."
        ]
    },
    {
        id: "rail",
        name: "Rail",
        type: "designed",
        description: "Colored strip on the edge, headings in a column beside the text.",
        bestFor: "A distinct, editorial look when a person reads your CV.",
        details: [
            "A thin strip of your accent color runs down the left edge of every page.",
            "Section headings sit in a column beside their entries, like a printed page.",
            "Large name at the top with an optional photo.",
            "Main sections come first, followed by skills and languages."
        ]
    }
]

export { TEMPLATE_CATALOG }
