/**
 * backup-card.jsx
 * the "Backup" card of Settings: download a backup file, or restore from one.
 * restore shows what the file contains first, then asks for confirmation, because it replaces
 * everything saved in this browser. the page reloads after a restore so every screen reads the new data.
 */
import { useId, useState } from "react"
import { Download } from "lucide-react"
import Button from "../ui/button.jsx"
import ConfirmDialog from "../ui/confirm-dialog.jsx"
import { parseBackupText, summarizeBackup } from "../../lib/storage/backup-format.js"
import { exportBackup, restoreBackup } from "../../lib/storage/backup.js"
import { downloadTextFile } from "../../lib/utils/download-file.js"

export default function BackupCard() {
    const fileId = useId()
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")

    // a checked backup waiting for the person's confirmation
    const [pending, setPending] = useState(null)
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)

    /** saves the backup file to the device */
    async function handleDownload() {
        setError("")
        try {
            const { filename, text } = await exportBackup()
            downloadTextFile(filename, text)
            setMessage("Backup downloaded. Keep it somewhere safe, such as your cloud drive.")
        } catch (caught) {
            setError(caught.message)
        }
    }

    /**
     * reads and checks the chosen file, nothing is saved yet
     * @param {File | undefined} file
     */
    async function handleFile(file) {
        if (!file) return
        setError("")
        setMessage("")
        setPending(null)
        const result = parseBackupText(await file.text())
        if (!result.ok) {
            setError(result.error)
            return
        }
        setPending({
            fileName: file.name,
            backup: result.backup,
            warnings: result.warnings,
            summary: summarizeBackup(result.backup)
        })
    }

    /** replaces everything with the pending backup, then reloads */
    async function handleRestore() {
        setIsConfirmOpen(false)
        try {
            await restoreBackup(pending.backup)
            window.location.reload()
        } catch (caught) {
            setError(caught.message)
        }
    }

    const summary = pending?.summary

    return (
        <section className="flex flex-col gap-5 rounded-xl border border-hairline bg-panel p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Download aria-hidden="true" size={20} />
                Backup
            </h2>
            {/* download */}
            <div className="flex flex-col items-start gap-2">
                <p className="text-ink-2">One file with your master profile, every CV and your photos.</p>
                <Button onClick={handleDownload}>Download backup</Button>
            </div>
            {/* restore */}
            <div className="flex flex-col items-start gap-2 border-t border-hairline pt-5">
                <p className="text-ink-2">Restoring replaces everything saved in this browser with the contents of a backup file.</p>
                <label htmlFor={fileId} className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-edge bg-panel px-5 font-semibold hover:bg-soft">Choose backup file</label>
                <input
                    id={fileId}
                    type="file"
                    accept="application/json,.json"
                    onChange={(event) => {
                        handleFile(event.target.files[0])
                        event.target.value = ""
                    }}
                    className="sr-only"
                />
            </div>
            {/* messages */}
            {message ? <p role="status" className="rounded-lg bg-tint p-3 text-accent-dark">{message}</p> : null}
            {error ? <p role="alert" className="rounded-lg bg-note p-3 text-note-ink">{error}</p> : null}
            {/* preview of the chosen file */}
            {pending ? (
                <div className="flex flex-col items-start gap-3 rounded-lg bg-soft p-4">
                    <p className="font-medium">{pending.fileName}</p>
                    <p>
                        Made {new Date(summary.exportedAt).toLocaleString()}. Contains {summary.hasProfile ? "a master profile, " : "no master profile, "}
                        {summary.cvCount} CV{summary.cvCount === 1 ? "" : "s"} ({summary.fixedCopyCount} fixed) and {summary.imageCount} photo{summary.imageCount === 1 ? "" : "s"}.
                    </p>
                    {pending.warnings.map((warning) => (
                        <p key={warning} className="text-note-ink">{warning}</p>
                    ))}
                    <Button onClick={() => setIsConfirmOpen(true)}>Replace my data with this backup</Button>
                </div>
            ) : null}
            <ConfirmDialog
                isOpen={isConfirmOpen}
                title="Replace all your data?"
                confirmLabel="Replace"
                onCancel={() => setIsConfirmOpen(false)}
                onConfirm={handleRestore}
            >
                Your current profile, CVs and photos will be removed and replaced. Download a backup of the current data first if you might need it.
            </ConfirmDialog>
        </section>
    )
}
