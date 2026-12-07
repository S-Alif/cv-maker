/**
 * CV_DEFAULTS.js
 * what a new CV starts with: the template, the starting points and where sections sit by default.
 * a starting point only decides which sections a new CV includes and in what order.
 * the person can change all of it afterwards.
 */

// template given to a new CV
const DEFAULT_TEMPLATE_ID = "ledger"

/**
 * starting points offered when creating a CV.
 * sections without any filled entry in the master profile are left out of the new CV.
 * @type {{ id: string, name: string, description: string, sectionIds: string[] }[]}
 */
const STARTING_POINTS = [
    {
        id: "beginner",
        name: "Beginner",
        description: "Education and projects first, for people with little or no work history.",
        sectionIds: ["personal", "summary", "education", "projects", "skills", "languages", "certificates", "awards", "volunteering", "interests"]
    },
    {
        id: "experienced",
        name: "Experienced",
        description: "Work experience first, then projects and education.",
        sectionIds: ["personal", "summary", "experience", "projects", "education", "skills", "languages", "certificates", "awards", "publications", "volunteering"]
    },
    {
        id: "blank",
        name: "Blank",
        description: "No sections. You choose every section yourself.",
        sectionIds: []
    }
]

// sections that start in the side column, everything else starts in the main column
const SIDE_COLUMN_SECTION_IDS = ["skills", "languages", "interests"]

// sections where a CV shows one entry at a time (several versions exist, each CV picks one)
const SINGLE_ENTRY_SECTION_IDS = ["summary"]

export { 
    DEFAULT_TEMPLATE_ID, 
    STARTING_POINTS, 
    SIDE_COLUMN_SECTION_IDS, 
    SINGLE_ENTRY_SECTION_IDS 
}
