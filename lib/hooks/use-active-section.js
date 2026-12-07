/**
 * use-active-section.js
 * tells which section of the profile page is on screen, so the menu can highlight it.
 */
import { useEffect, useState } from "react"

/**
 * @param {string[]} sectionIds - ids of the sections, in page order
 * @returns {[string, (id: string) => void]} the active id and a setter for when a menu item is clicked
 */
export function useActiveSection(sectionIds) {
    const [activeId, setActiveId] = useState(sectionIds[0] ?? "")
    const idsKey = sectionIds.join("|")

    // watch each section, the one crossing the upper part of the screen is the active one
    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return undefined
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((entry) => entry.isIntersecting)
                if (visible.length > 0) setActiveId(visible[0].target.id.replace("profile-section-", ""))
            },
            { rootMargin: "0px 0px -70% 0px" }
        )
        for (const id of idsKey.split("|")) {
            const element = document.getElementById(`profile-section-${id}`)
            if (element) observer.observe(element)
        }
        return () => observer.disconnect()
    }, [idsKey])

    return [activeId, setActiveId]
}
