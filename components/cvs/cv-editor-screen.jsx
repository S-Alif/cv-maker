/**
 * cv-editor-screen.jsx
 * the CV editor body, drawn inside CvProvider. shows the state of loading (missing, unreadable
 * or another tab changed it) or the header, then the content panel and live preview side by side
 * on wide screens, content or style about 40% and preview about 60% (a Content, Style and Preview switch on narrow ones; on wide screens the switch is Content and Style), plus the master profile dialog.
 */
import { useState } from "react"
import Button from "../ui/button.jsx"
import LinkButton from "../ui/link-button.jsx"
import ProfileDialog from "../profile/profile-dialog.jsx"
import CvContentPanel from "./cv-content-panel.jsx"
import CvHeader from "./cv-header.jsx"
import CvPreviewPanel from "./cv-preview-panel.jsx"
import CvStylePanel from "./cv-style-panel.jsx"
import { useCv } from "./cv-provider.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"

export default function CvEditorScreen() {
    const { state } = useCv()
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    // which tab is shown: content, style or preview. on wide screens the preview is always visible
    const [view, setView] = useState("content")

    // loading
    if (state.status === "loading") return <p role="status" className="text-ink-3">Loading your CV</p>

    // missing, unreadable or storage failure
    if (state.status !== "ready") {
        return (
            <div role="alert" className="flex flex-col items-start gap-3 rounded-xl bg-note p-5 text-note-ink">
                <p className="font-semibold">{state.message}</p>
                <LinkButton to={ROUTES.appCvs} variant="secondary">Back to My CVs</LinkButton>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-8">
            {/* header */}
            <CvHeader onOpenProfile={() => setIsProfileOpen(true)} />
            {/* changed in another tab */}
            {state.externalChange ? (
                <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl bg-note p-5 text-note-ink">
                    <p className="flex-1 font-semibold">CVs were changed in another tab. Reload to see the latest version before editing here.</p>
                    <Button variant="secondary" onClick={() => window.location.reload()}>Reload</Button>
                </div>
            ) : null}
            {/* tab switch, the preview tab exists on narrow screens only */}
            <div className="flex gap-2 lg:max-w-md">
                {["content", "style", "preview"].map((name) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={view === name}
                        onClick={() => setView(name)}
                        className={`min-h-11 flex-1 rounded-lg border px-4 font-medium capitalize ${name === "preview" ? "lg:hidden" : ""} ${view === name ? "border-accent bg-accent text-white" : "border-edge bg-panel"}`}
                    >
                        {name}
                    </button>
                ))}
            </div>
            {/* content panel and preview */}
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
                <div className={view === "content" ? "" : view === "preview" ? "hidden lg:block" : "hidden"}>
                    <CvContentPanel />
                </div>
                <div className={view === "style" ? "" : "hidden"}>
                    <CvStylePanel />
                </div>
                <div className={`${view === "preview" ? "" : "hidden lg:block"} lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-auto`}>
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
