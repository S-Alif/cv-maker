/**
 * SECTION_FIELDS.js
 * the wording and field choices the profile form uses for each section.
 * to change a label, or hide the link or location field of a section, edit it here.
 *
 * dated sections
 *   title, subtitle, description : labels of those fields
 *   dateMode                     : "range" shows Start and End, "single" shows one Date, "none" hides dates
 *   hasLocation, hasLink         : show or hide those fields
 * pair sections use `label` and `value`, and `hasLevel` adds a 1 to 4 level picker (skills).
 * text sections use `title` and `text`.
 */

// shown under every description box
const TEXT_FORMAT_HINT = "Write short paragraphs. Start a line with - to make a bullet point."

/**
 * form settings for each built in section id
 * @type {Record<string, object>}
 */
const SECTION_FIELDS = {
    personal: {
        itemName: "field",
        addButton: "Add a field",
        label: "Field",
        value: "Value"
    },
    summary: {
        itemName: "summary",
        addButton: "Add a summary version",
        title: "Version name",
        text: "Summary"
    },
    experience: {
        itemName: "job",
        addButton: "Add a job",
        title: "Job title",
        subtitle: "Employer",
        description: "What you did",
        dateMode: "range",
        hasLocation: true,
        hasLink: true
    },
    education: {
        itemName: "education entry",
        addButton: "Add education",
        title: "Degree or course",
        subtitle: "School",
        description: "Details",
        dateMode: "range",
        hasLocation: true,
        hasLink: false
    },
    projects: {
        itemName: "project",
        addButton: "Add a project",
        title: "Project name",
        subtitle: "Your role",
        description: "What it is",
        dateMode: "range",
        hasLocation: false,
        hasLink: true
    },
    skills: {
        itemName: "skill",
        addButton: "Add a skill",
        label: "Skill",
        value: "Detail (optional)",
        hasLevel: true
    },
    languages: {
        itemName: "language",
        addButton: "Add a language",
        label: "Language",
        value: "Level"
    },
    certificates: {
        itemName: "certificate",
        addButton: "Add a certificate",
        title: "Certificate",
        subtitle: "Issued by",
        description: "Details",
        dateMode: "single",
        hasLocation: false,
        hasLink: true
    },
    awards: {
        itemName: "award",
        addButton: "Add an award",
        title: "Award",
        subtitle: "Awarded by",
        description: "Details",
        dateMode: "single",
        hasLocation: false,
        hasLink: false
    },
    publications: {
        itemName: "publication",
        addButton: "Add a publication",
        title: "Title",
        subtitle: "Publisher",
        description: "Details",
        dateMode: "single",
        hasLocation: false,
        hasLink: true
    },
    volunteering: {
        itemName: "volunteering role",
        addButton: "Add volunteering",
        title: "Role",
        subtitle: "Organization",
        description: "What you did",
        dateMode: "range",
        hasLocation: true,
        hasLink: false
    },
    references: {
        itemName: "reference",
        addButton: "Add a reference",
        title: "Name",
        subtitle: "Role and company",
        description: "Contact details",
        dateMode: "none",
        hasLocation: false,
        hasLink: false
    },
    interests: {
        itemName: "interest",
        addButton: "Add an interest",
        label: "Interest",
        value: "Detail (optional)"
    }
}

/**
 * form settings for each kind of custom section, keyed by the section's `kind`
 * @type {Record<string, object>}
 */
const CUSTOM_KIND_FIELDS = {
    text: {
        itemName: "paragraph",
        addButton: "Add a paragraph",
        title: "Heading (optional)",
        text: "Text"
    },
    bullets: {
        itemName: "list",
        addButton: "Add a list",
        title: "Heading (optional)",
        text: "Bullet points, one per line"
    },
    dated: {
        itemName: "entry",
        addButton: "Add an entry",
        title: "Title",
        subtitle: "Subtitle",
        description: "Details",
        dateMode: "range",
        hasLocation: true,
        hasLink: true
    },
    pair: {
        itemName: "item",
        addButton: "Add an item",
        label: "Label",
        value: "Value"
    }
}

// names shown when adding a custom section
const CUSTOM_KIND_NAMES = {
    text: "Paragraph",
    bullets: "Bullet list",
    dated: "Dated entries",
    pair: "Label and value pairs"
}

// quick add buttons in Personal information
const PERSONAL_SUGGESTIONS = [
    "Full name",
    "Headline",
    "Email",
    "Phone",
    "City",
    "Website",
    "LinkedIn",
    "GitHub",
    "Date of birth",
    "Nationality"
]

export { SECTION_FIELDS, CUSTOM_KIND_FIELDS, CUSTOM_KIND_NAMES, PERSONAL_SUGGESTIONS, TEXT_FORMAT_HINT }
