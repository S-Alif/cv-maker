/**
 * example-profile.js
 * a made up profile the person can load to see how the app works.
 * it is only offered while the profile is empty, so it never replaces real details.
 */
import { addEntry } from "./profile-edits.js"
import { createEmptyProfile } from "../validators/profile-schema.js"

/**
 * builds the example profile
 * @returns {object} a valid profile with example details
 */
function createExampleProfile() {
    let profile = createEmptyProfile()
    const personalFields = [
        ["Full name", "Jane Doe"],
        ["Headline", "Frontend developer"],
        ["Email", "janethedoe@example.com"],
        ["City", "London"]
    ]
    for (const [label, value] of personalFields) {
        profile = addEntry(profile, "personal", "pair", { label, value })
    }
    profile = addEntry(profile, "summary", "text", {
        title: "Developer roles",
        text: "Frontend developer who builds fast, accessible web interfaces and enjoys working closely with designers."
    })
    profile = addEntry(profile, "experience", "dated", {
        title: "Frontend developer",
        subtitle: "Example Studio",
        location: "London",
        startDate: "March 2024",
        endDate: "Present",
        description: "- Built the customer dashboard in React\n- Cut page load time by a third"
    })
    profile = addEntry(profile, "education", "dated", {
        title: "BSc in Computer Science",
        subtitle: "Example University",
        startDate: "2020",
        endDate: "2024"
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "Languages and tools",
        value: "Python, Django, JavaScript, React, CSS, Git"
    })
    profile = addEntry(profile, "languages", "pair", {
        label: "English",
        value: "Fluent"
    })
    return profile
}

export { createExampleProfile }
