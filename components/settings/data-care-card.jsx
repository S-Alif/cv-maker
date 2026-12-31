/**
 * data-care-card.jsx
 * the "Data care" card of Settings: download raw data (for damaged data), remove unused photos,
 * and delete everything. deleting asks for confirmation and reloads the page afterwards.
 */
import { Wrench } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import Button from "../ui/button.jsx"
import ConfirmDialog from "../ui/confirm-dialog.jsx"
import { PROFILE_ID } from "../../lib/constants/STORAGE.js"
import { exportRawDataText } from "../../lib/storage/backup.js"
import { deleteAllData } from "../../lib/storage/db.js"
import { cvStore, imageStore, profileStore } from "../../lib/storage/stores.js"
import { findUnusedImageIds } from "../../lib/storage/unused-images.js"
import { downloadTextFile } from "../../lib/utils/download-file.js"

export default function DataCareCard() {
    // ids of photos nothing uses, or null when they cannot be worked out safely
    const [unusedIds, setUnusedIds] = useState([])
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)

    // finds unused photos. when any saved data cannot be read, nothing is offered for removal
    // because the unreadable data might still use a photo
    const refresh = useCallback(async () => {
        try {
            const [profile, cvs, images] = await Promise.all([profileStore.get(PROFILE_ID), cvStore.list(), imageStore.list()])
            setUnusedIds(cvs.damaged.length > 0 || images.damaged.length > 0 ? null : findUnusedImageIds(profile, cvs.items, images.items))
        } catch {
            setUnusedIds(null)
        }
    }, [])

    useEffect(() => {
        refresh()
    }, [refresh])

    /**
     * runs one action and shows its error, if any
     * @param {() => Promise<void>} action
     */
    async function run(action) {
        setError("")
        setMessage("")
        try {
            await action()
        } catch (caught) {
            setError(caught.message)
        }
    }

    return (
        <section className="flex flex-col gap-5 rounded-xl border border-hairline bg-panel p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
                <Wrench aria-hidden="true" size={20} />
                Data care
            </h2>
            {/* raw data */}
            <div className="flex flex-col items-start gap-2">
                <p className="text-ink-2">If the app says some saved data cannot be read, download the raw data before doing anything else. Photos are not included.</p>
                <Button
                    variant="secondary"
                    onClick={() => run(async () => downloadTextFile("cv-maker-raw-data.json", await exportRawDataText()))}
                >
                    Download raw data
                </Button>
            </div>
            {/* unused photos */}
            <div className="flex flex-col items-start gap-2 border-t border-hairline pt-5">
                <p className="text-ink-2">
                    {unusedIds === null
                        ? "Unused photos cannot be checked while some saved data is unreadable."
                        : unusedIds.length === 0
                          ? "There are no unused photos."
                          : `${unusedIds.length} saved photo${unusedIds.length === 1 ? " is" : "s are"} not used by your profile or CVs.`}
                </p>
                <Button
                    variant="secondary"
                    isDisabled={!unusedIds || unusedIds.length === 0}
                    onClick={() =>
                        run(async () => {
                            for (const id of unusedIds) await imageStore.remove(id)
                            setMessage("Unused photos removed.")
                            await refresh()
                        })
                    }
                >
                    Remove unused photos
                </Button>
            </div>
            {/* delete everything */}
            <div className="flex flex-col items-start gap-2 border-t border-hairline pt-5">
                <p className="text-ink-2">Removes your profile, CVs and photos from this browser. This cannot be undone.</p>
                <Button
                    variant="secondary"
                    onClick={() => setIsDeleteOpen(true)}
                >
                    Delete all my data
                </Button>
            </div>
            {message ? <p role="status" className="rounded-lg bg-tint p-3 text-accent-dark">{message}</p> : null}
            {error ? <p role="alert" className="rounded-lg bg-note p-3 text-note-ink">{error}</p> : null}
            <ConfirmDialog
                isOpen={isDeleteOpen}
                title="Delete all your data?"
                confirmLabel="Delete everything"
                onCancel={() => setIsDeleteOpen(false)}
                onConfirm={() =>
                    run(async () => {
                        setIsDeleteOpen(false)
                        await deleteAllData()
                        window.location.reload()
                    })
                }
            >
                Your master profile, every CV and all photos will be removed from this browser. Download a backup first if you want to keep them.
            </ConfirmDialog>
        </section>
    )
}
