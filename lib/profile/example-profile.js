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
        ["Full name", "Nadia Rahman"],
        ["Headline", "Frontend developer"],
        ["Email", "nadia@example.com"],
        ["City", "Dhaka"],
        ["Phone", "+880 1700 000000"],
        ["Website", "nadia.example.com"]
    ]
    for (const [label, value] of personalFields) {
        profile = addEntry(profile, "personal", "pair", { label, value })
    }
    profile = addEntry(profile, "summary", "text", {
        title: "Developer roles",
        text: "Frontend developer who builds fast, accessible web interfaces and enjoys working closely with designers. Four years of shipping dashboards, design systems and marketing sites used by real customers."
    })

    // work history, newest first
    const jobs = [
        {
            title: "Frontend developer",
            subtitle: "Example Studio",
            location: "Dhaka",
            startDate: "March 2024",
            endDate: "Present",
            description: "- Built the customer dashboard in React\n- Cut page load time by a third\n- Mentored two junior developers through their first releases"
        },
        {
            title: "Web developer",
            subtitle: "Sample Software Ltd",
            location: "Dhaka",
            startDate: "June 2022",
            endDate: "February 2024",
            description: "- Moved a legacy jQuery storefront to React with no downtime\n- Wrote the shared component library used by five teams\n- Raised the Lighthouse accessibility score from 71 to 98"
        },
        {
            title: "Junior developer",
            subtitle: "Demo Agency",
            location: "Remote",
            startDate: "January 2021",
            endDate: "May 2022",
            description: "- Delivered 12 client websites from design handoff to launch\n- Set up automated tests and deploys for the whole team"
        }
    ]
    for (const job of jobs) profile = addEntry(profile, "experience", "dated", job)

    profile = addEntry(profile, "projects", "dated", {
        title: "Open source form builder",
        subtitle: "Personal project",
        startDate: "2023",
        endDate: "Present",
        link: "https://github.com/example/form-builder",
        description: "A drag and drop form builder with keyboard support and 1,200 GitHub stars."
    })
    profile = addEntry(profile, "education", "dated", {
        title: "BSc in Computer Science",
        subtitle: "Example University",
        location: "Dhaka",
        startDate: "2016",
        endDate: "2020",
        description: "Graduated with first class honours. Final year project on accessible interfaces."
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "JavaScript",
        level: 4
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "React",
        level: 4
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "Tailwind CSS",
        level: 3
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "Accessibility",
        level: 3
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "Playwright",
        level: 2
    })
    profile = addEntry(profile, "skills", "pair", {
        label: "Figma",
        level: 2
    })
    profile = addEntry(profile, "languages", "pair", {
        label: "English",
        value: "Fluent"
    })
    profile = addEntry(profile, "languages", "pair", {
        label: "Bengali",
        value: "Native"
    })
    profile = addEntry(profile, "certificates", "dated", {
        title: "Web Accessibility Specialist",
        subtitle: "Example Institute",
        startDate: "2023"
    })
    return profile
}

export { createExampleProfile }
