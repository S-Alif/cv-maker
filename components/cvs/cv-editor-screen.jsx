/**
 * cv-editor-screen.jsx
 * the CV editor body, drawn inside CvProvider. shows the state of loading (missing, unreadable
 * or another tab changed it) or the header and content panel, plus the master profile dialog.
 */
import { useState } from "react"
import Button from "../ui/button.jsx"
import LinkButton from "../ui/link-button.jsx"
import ProfileDialog from "../profile/profile-dialog.jsx"
import CvContentPanel from "./cv-content-panel.jsx"
import CvHeader from "./cv-header.jsx"
import { useCv } from "./cv-provider.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"

export default function CvEditorScreen() {
    const { state } = useCv()
    const [isProfileOpen, setIsProfileOpen] = useState(false)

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
        <div className="flex flex-col gap-6">
            {/* header */}
            <CvHeader onOpenProfile={() => setIsProfileOpen(true)} />
            {/* changed in another tab */}
            {state.externalChange ? (
                <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl bg-note p-5 text-note-ink">
                    <p className="flex-1 font-semibold">CVs were changed in another tab. Reload to see the latest version before editing here.</p>
                    <Button variant="secondary" onClick={() => window.location.reload()}>Reload</Button>
                </div>
            ) : null}
            {/* content panel */}
            <CvContentPanel />
            {/* master profile dialog */}
            <ProfileDialog
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
            />
        </div>
    )
}
