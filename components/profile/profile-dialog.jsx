/**
 * profile-dialog.jsx
 * the master profile editor as a dialog, so it can be opened over any screen (the CV editor)
 * without changing pages. it holds the same form as the profile page, so edits are the same edits.
 * needs ProfileProvider above it. built on the native <dialog> element: focus stays inside,
 * Escape closes it, and focus returns to the button that opened it.
 * the form is only drawn while the dialog is open.
 */
import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import ProfileForm from "./profile-form.jsx"

/**
 * @param {{
 *   isOpen: boolean,
 *   onClose: () => void
 * }} props
 */
export default function ProfileDialog({ isOpen, onClose }) {
    const dialogRef = useRef(null)

    // open or close the native dialog to match isOpen
    useEffect(() => {
        const dialog = dialogRef.current
        if (isOpen && !dialog.open) dialog.showModal()
        if (!isOpen && dialog.open) dialog.close()
    }, [isOpen])

    return (
        <dialog
            ref={dialogRef}
            aria-label="Master profile"
            onClose={onClose}
            className="m-auto h-[min(92vh,900px)] w-[min(1280px,96vw)] rounded-xl border border-hairline bg-page p-0 text-ink backdrop:bg-ink/50"
        >
            <div className="flex h-full flex-col">
                {/* dialog header */}
                <div className="flex items-center gap-3 border-b border-hairline bg-panel px-5 py-2">
                    <h2 className="flex-1 text-lg font-semibold">Master profile</h2>
                    <button
                        type="button"
                        aria-label="Close master profile"
                        onClick={onClose}
                        className="inline-flex size-11 items-center justify-center rounded-lg bg-soft hover:bg-hairline"
                    >
                        <X aria-hidden="true" size={18} />
                    </button>
                </div>
                {/* profile form, scrolls inside the dialog */}
                <div className="flex-1 overflow-auto p-5">
                    {isOpen ? <ProfileForm showTitle={false} /> : null}
                </div>
            </div>
        </dialog>
    )
}
