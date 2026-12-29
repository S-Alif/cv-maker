/**
 * cv-editor-screen.jsx
 * the CV editor body, drawn inside CvProvider. shows the state of loading (missing, unreadable
 * or another tab changed it) or the editor itself.
 *
 * layout
 *   wide screens (xl and up): the screen is exactly as tall as the window and does not scroll.
 *     the top bar is on top, then a left column (tabs Content, Style, Template and the chosen panel,
 *     which scrolls on its own) and the preview on the right (which also scrolls on its own).
 *   smaller screens: the page scrolls normally. a tab bar sticks to the top with Content, Style,
 *     Template and Preview, so the preview is one tap away instead of far down the page.
 * also holds the master profile dialog.
 */
import { useState } from "react"
import { Eye, LayoutTemplate, ListChecks, Palette } from "lucide-react"
import Button from "../ui/button.jsx"
import LinkButton from "../ui/link-button.jsx"
import ProfileDialog from "../profile/profile-dialog.jsx"
import CvContentPanel from "./cv-content-panel.jsx"
import CvHeader from "./cv-header.jsx"
import CvPreviewPanel from "./cv-preview-panel.jsx"
import CvStylePanel from "./cv-style-panel.jsx"
import CvTemplatePanel from "./cv-template-panel.jsx"
import { useCv } from "./cv-provider.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"

// the tabs, in order. the preview tab exists on screens smaller than xl only
const VIEWS = [
    {
        id: "content",
        label: "Content",
        Icon: ListChecks
    },
    {
        id: "style",
        label: "Style",
        Icon: Palette
    },
    {
        id: "template",
        label: "Template",
        Icon: LayoutTemplate
    },
    {
        id: "preview",
        label: "Preview",
        Icon: Eye
    }
]

export default function CvEditorScreen() {
    const { state } = useCv()
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    // which tab is shown. on xl the preview is always visible, so the "preview" value shows the content panel there
    const [view, setView] = useState("content")

    // loading
    if (state.status === "loading") return <p role="status" className="p-6 text-ink-3">Loading your CV</p>

    // missing, unreadable or storage failure
    if (state.status !== "ready") {
        return (
            <div className="p-4 sm:p-6">
                <div role="alert" className="flex flex-col items-start gap-3 rounded-xl bg-note p-5 text-note-ink">
                    <p className="m-0 font-semibold">{state.message}</p>
                    <LinkButton to={ROUTES.appCvs} variant="secondary">Back to My CVs</LinkButton>
                </div>
            </div>
        )
    }

    // a panel is hidden, not removed, so its open sections and typed text survive a tab change
    const panelClass = (name) => ((view === "preview" ? "content" : view) === name ? "" : "hidden")

    return (
        <div className="flex flex-col xl:h-screen xl:overflow-hidden">
            {/* top bar */}
            <CvHeader onOpenProfile={() => setIsProfileOpen(true)} />
            {/* changed in another tab */}
            {state.externalChange ? (
                <div role="alert" className="flex flex-wrap items-center gap-3 border-b border-hairline bg-note px-4 py-3 text-note-ink xl:px-6">
                    <p className="m-0 flex-1 font-semibold">CVs were changed in another tab. Reload to see the latest version before editing here.</p>
                    <Button variant="secondary" onClick={() => window.location.reload()}>Reload</Button>
                </div>
            ) : null}
            {/* workspace: tabs, panels and preview. on xl a two column grid with its own scrolling */}
            <div className="xl:grid xl:min-h-0 xl:flex-1 xl:grid-cols-[32rem_minmax(0,1fr)] xl:grid-rows-[auto_minmax(0,1fr)]">
                {/* tabs */}
                <div
                    role="group"
                    aria-label="Editor view"
                    className="sticky top-0 z-30 flex gap-1.5 border-b border-hairline bg-panel p-2 xl:static xl:col-start-1 xl:row-start-1 xl:px-4"
                >
                    {VIEWS.map(({ id, label, Icon }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={view === id}
                            onClick={() => setView(id)}
                            className={`inline-flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg border px-1 text-xs font-medium sm:min-h-11 sm:flex-row sm:gap-2 sm:px-2 sm:text-base ${id === "preview" ? "xl:hidden" : ""} ${view === id ? "border-accent bg-accent text-white" : "border-edge bg-panel hover:bg-soft"}`}
                        >
                            <Icon aria-hidden="true" size={18} />
                            {label}
                        </button>
                    ))}
                </div>
                {/* the chosen panel, scrolls on its own on xl */}
                <div className={`${view === "preview" ? "hidden xl:block" : ""} p-4 xl:col-start-1 xl:row-start-2 xl:min-h-0 xl:overflow-y-auto xl:border-r xl:border-hairline xl:p-6`}>
                    <div className={panelClass("content")}>
                        <CvContentPanel />
                    </div>
                    <div className={panelClass("style")}>
                        <CvStylePanel />
                    </div>
                    <div className={panelClass("template")}>
                        <CvTemplatePanel />
                    </div>
                </div>
                {/* preview, always visible on xl */}
                <div className={`${view === "preview" ? "" : "hidden xl:block"} xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:min-h-0`}>
                    <CvPreviewPanel />
                </div>
            </div>
            {/* master profile dialog */}
            <ProfileDialog
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
            />
        </div>
    )
}
