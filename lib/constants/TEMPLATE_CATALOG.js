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
        description: "The classic serif CV: centered name, double rule, spaced capital headings.",
        bestFor: "Online job applications and traditional fields, where software reads your CV before a person does.",
        details: [
            "A single column in reading order, with your name and contact details centered at the top.",
            "A double rule under the header, and small spaced capital headings with a rule under each.",
            "Set in Gelasio, a close match for Georgia, with italic company names.",
            "No icons, tables or text boxes in the body, which is what application systems read best.",
            "An optional photo sits above your name, and can be hidden."
        ]
    },
    {
        id: "plain",
        name: "Plain",
        type: "ats",
        description: "A clean sans serif CV with the headline and headings in your accent color.",
        bestFor: "Online applications when you want a modern look that software still reads cleanly.",
        details: [
            "A single column in reading order. Name and contact details sit on the left, the photo on the right.",
            "The headline and small spaced capital headings use your accent color, with a hairline under each heading.",
            "Set in Ubuntu Sans.",
            "No icons, tables or text boxes in the body."
        ]
    },
    {
        id: "dense",
        name: "Dense",
        type: "ats",
        description: "The plain layout in a smaller size, with an accent bar on every page.",
        bestFor: "People with a lot to say who want to stay within one or two pages.",
        details: [
            "A single column with tighter spacing and slightly smaller text, so more fits on each page.",
            "Title and company share one line, with the dates at the far right.",
            "Headings carry a short accent bar, and a bar of the same color tops every page.",
            "Set in Ubuntu Sans. No icons, tables or text boxes in the body."
        ]
    },
    {
        id: "sidebar",
        name: "Sidebar",
        type: "designed",
        description: "A colored column with your photo, contacts and skills, and your experience beside it.",
        bestFor: "Sending to a person directly, or handing over in print.",
        details: [
            "A colored column runs the full height of every page and holds the photo, name, contact details, skills and certificates.",
            "Skills show a four step level meter when you give them a level.",
            "The main column has your experience, projects and education, with dates in small pills.",
            "Text on the colored column switches between white and dark to stay readable. The column width can be changed.",
            "Set in Ubuntu Sans."
        ]
    },
    {
        id: "banner",
        name: "Banner",
        type: "designed",
        description: "A colored header card with contact chips, and a tinted card for skills.",
        bestFor: "Standing out when a person reads your CV, especially for creative and technical roles.",
        details: [
            "A rounded colored header holds your name, headline, contact chips with icons, and photo.",
            "Experience, education and projects fill the main column. Skills and certificates sit in a tinted card.",
            "Skills show a four step level meter when you give them a level.",
            "Set in Ubuntu Sans."
        ]
    },
    {
        id: "timeline",
        name: "Timeline",
        type: "designed",
        description: "Work and education on a vertical line, skills as rounded chips.",
        bestFor: "Showing a clear path through jobs and studies.",
        details: [
            "Your photo sits in a double frame beside the name, with contact details and icons below.",
            "Experience and education hang on a vertical line with a node for each entry.",
            "Skills are rounded chips, with a level meter inside when the skill has a level.",
            "Set in Ubuntu Sans."
        ]
    },
    {
        id: "editorial",
        name: "Editorial",
        type: "designed",
        description: "A large serif name, an offset photo and an italic title for every section.",
        bestFor: "Writers, designers and anyone who wants a CV with a strong voice.",
        details: [
            "A large serif name with an italic headline, and a photo with an offset color block.",
            "Contact details with icons sit under a heavy rule.",
            "Every section is a row, with its italic title in a column on the left.",
            "Names and titles are set in Gelasio, text in Ubuntu Sans."
        ]
    }
]

export { TEMPLATE_CATALOG }
