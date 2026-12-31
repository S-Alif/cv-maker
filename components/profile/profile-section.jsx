/**
 * profile-section.jsx
 * one collapsible section of the profile page: a heading button with a completion mark
 * and entry count, and the section content below it when open.
 */
import { Check, ChevronDown } from "lucide-react"

/**
 * @param {{
 *   id: string,
 *   title: string,
 *   summaryLabel: string,
 *   isFilled: boolean,
 *   isOpen: boolean,
 *   onToggle: () => void,
 *   children: import("react").ReactNode
 * }} props
 */
export default function ProfileSection({ id, title, summaryLabel, isFilled, isOpen, onToggle, children }) {
    const contentId = `profile-section-content-${id}`
    return (
        <section
            id={`profile-section-${id}`}
            aria-labelledby={`profile-section-title-${id}`}
            className="scroll-mt-20 rounded-xl md:scroll-mt-4 border border-hairline bg-panel"
        >
            {/* section heading */}
            <h2 id={`profile-section-title-${id}`} className="m-0">
                <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={onToggle}
                    className="flex min-h-14 w-full items-center gap-3 rounded-xl px-5 text-left"
                >
                    <span
                        aria-hidden="true"
                        className={`inline-flex size-6 items-center justify-center rounded-full border-2 border-accent ${isFilled ? "bg-accent text-white" : "text-transparent"}`}
                    >
                        <Check size={14} />
                    </span>
                    <span className="flex-1 font-display text-xl font-medium">{title}</span>
                    <span className="text-ink-3">{summaryLabel}</span>
                    <ChevronDown aria-hidden="true" size={20} className={isOpen ? "rotate-180" : ""} />
                </button>
            </h2>
            {/* section content */}
            <div id={contentId} hidden={!isOpen} className="border-t border-hairline p-5">
                {children}
            </div>
        </section>
    )
}
