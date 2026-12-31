/**
 * profile-form.jsx
 * the whole master profile editor: section menu, every section, add your own section.
 * used by the /app/profile page and by the profile dialog, so it never has its own page chrome.
 * needs ProfileProvider above it.
 */
import { useState } from "react"
import AddCustomSection from "./add-custom-section.jsx"
import CustomSectionControls from "./custom-section-controls.jsx"
import ProfileSection from "./profile-section.jsx"
import ProfileToolbar from "./profile-toolbar.jsx"
import SectionEntries from "./section-entries.jsx"
import SectionMenu from "./section-menu.jsx"
import StorageNotices from "./storage-notices.jsx"
import { useProfile } from "./profile-provider.jsx"
import { CUSTOM_KIND_FIELDS, SECTION_FIELDS } from "../../lib/constants/SECTION_FIELDS.js"
import { CUSTOM_SECTION_KINDS, SECTION_TYPES } from "../../lib/constants/SECTION_TYPES.js"
import { useActiveSection } from "../../lib/hooks/use-active-section.js"
import { getEntries } from "../../lib/profile/profile-edits.js"
import { summarizeSection } from "../../lib/profile/section-summary.js"

/**
 * every section the form shows: built in ones first, then the person's own
 * @param {object} profile
 * @returns {{ id: string, title: string, kind: string, config: object, isCustom: boolean, custom?: object }[]}
 */
function listSections(profile) {
    const builtIn = SECTION_TYPES.map((sectionType) => ({
        id: sectionType.id,
        title: sectionType.title,
        kind: sectionType.kind,
        config: SECTION_FIELDS[sectionType.id],
        isCustom: false
    }))
    const custom = profile.customSections.map((section) => ({
        id: section.id,
        title: section.title || "Untitled section",
        kind: CUSTOM_SECTION_KINDS[section.kind],
        config: CUSTOM_KIND_FIELDS[section.kind],
        isCustom: true,
        custom: section
    }))
    return [...builtIn, ...custom]
}

/**
 * scrolls to an element of the page once it has been drawn
 * @param {string} elementId
 */
function scrollToElement(elementId) {
    requestAnimationFrame(() => document.getElementById(elementId)?.scrollIntoView({ behavior: "smooth", block: "start" }))
}

/**
 * @param {{ showTitle?: boolean }} props - showTitle is false when a dialog already has a title
 */
export default function ProfileForm({ showTitle = true }) {
    const { state } = useProfile()
    const sections = state.profile ? listSections(state.profile) : []
    const [activeId, setActiveId] = useActiveSection(sections.map((section) => section.id))

    // ids of sections the person collapsed
    const [closedIds, setClosedIds] = useState(new Set())

    /**
     * opens a section and scrolls to it
     * @param {string} sectionId
     */
    function goToSection(sectionId) {
        setClosedIds((previous) => {
            const next = new Set(previous)
            next.delete(sectionId)
            return next
        })
        setActiveId(sectionId)
        scrollToElement(`profile-section-${sectionId}`)
    }

    /**
     * @param {string} sectionId
     */
    function toggleSection(sectionId) {
        setClosedIds((previous) => {
            const next = new Set(previous)
            if (next.has(sectionId)) next.delete(sectionId)
            else next.add(sectionId)
            return next
        })
    }

    // not ready: loading text, or the notice that explains why editing is off
    if (state.status !== "ready") {
        return state.status === "loading" ? <p className="p-6 text-ink-2">Loading your profile</p> : <StorageNotices />
    }

    const menuItems = sections.map((section) => {
        const summary = summarizeSection(getEntries(state.profile, section.id))
        return {
            id: section.id,
            title: section.title,
            label: summary.label,
            isFilled: summary.isFilled
        }
    })

    return (
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
            {/* section menu */}
            <SectionMenu
                items={menuItems}
                activeId={activeId}
                onPick={goToSection}
                onAdd={() => scrollToElement("profile-section-add")}
            />
            {/* profile content */}
            <div className="flex min-w-0 flex-1 flex-col gap-4">
                <StorageNotices />
                {/* title and toolbar, side by side on wide screens */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    {showTitle ? (
                        <div>
                            <h1 className="m-0 font-display text-4xl font-medium">Master profile</h1>
                            <p className="mt-1 text-ink-2">Fill this in once. Your CVs pick from it, and changes here update every linked CV.</p>
                        </div>
                    ) : null}
                    <div className="lg:min-w-96 lg:flex-1 lg:max-w-xl">
                        <ProfileToolbar />
                    </div>
                </div>
                {sections.map((section, index) => (
                    <ProfileSection
                        key={section.id}
                        id={section.id}
                        title={section.title}
                        summaryLabel={menuItems[index].label}
                        isFilled={menuItems[index].isFilled}
                        isOpen={!closedIds.has(section.id)}
                        onToggle={() => toggleSection(section.id)}
                    >
                        {section.isCustom ? <CustomSectionControls section={section.custom} /> : null}
                        <SectionEntries
                            sectionId={section.id}
                            kind={section.kind}
                            config={section.config}
                        />
                    </ProfileSection>
                ))}
                {/* add your own section */}
                <AddCustomSection onAdded={goToSection} />
            </div>
        </div>
    )
}
