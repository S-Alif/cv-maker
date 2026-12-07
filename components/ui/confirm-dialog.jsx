/**
 * confirm-dialog.jsx
 * a modal question with Cancel and a confirm button, built on the native <dialog> element
 * so focus stays inside it and Escape closes it.
 */
import { useEffect, useRef } from "react"
import Button from "./button.jsx"

/**
 * @param {{
 *   isOpen: boolean,
 *   title: string,
 *   confirmLabel: string,
 *   onConfirm: () => void,
 *   onCancel: () => void,
 *   children?: import("react").ReactNode
 * }} props
 */
export default function ConfirmDialog({ isOpen, title, confirmLabel, onConfirm, onCancel, children }) {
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
            onCancel={(event) => {
                event.preventDefault()
                onCancel()
            }}
            className="m-auto w-full max-w-md rounded-xl border border-hairline bg-panel p-6 text-ink backdrop:bg-ink/50"
        >
            {/* question */}
            <h2 className="text-lg font-semibold">{title}</h2>
            <div className="mt-2 text-ink-2">{children}</div>
            {/* answers */}
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="secondary" onClick={onCancel}>Cancel</Button>
                <Button onClick={onConfirm}>{confirmLabel}</Button>
            </div>
        </dialog>
    )
}
