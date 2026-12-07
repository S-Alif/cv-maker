/**
 * storage-notices.jsx
 * messages about the saved profile: unreadable data (with a raw data download),
 * a profile that cannot be loaded, and a profile changed in another tab.
 * returns the notice for the current state, or nothing when all is well.
 */
import Button from "../ui/button.jsx"
import { useProfile } from "./profile-provider.jsx"
import { exportRawDataText } from "../../lib/storage/backup.js"
import { downloadTextFile } from "../../lib/utils/download-file.js"

export default function StorageNotices() {
    const { state } = useProfile()

    /**
     * saves the unchecked saved data as a file so nothing is lost
     */
    async function downloadRawData() {
        downloadTextFile("cv-maker-raw-data.json", await exportRawDataText())
    }

    // saved data could not be read, editing is off so nothing gets overwritten
    if (state.status === "damaged") {
        return (
            <div role="alert" className="flex flex-col items-start gap-3 rounded-xl bg-note p-5 text-note-ink">
                <p className="font-semibold">{state.message}</p>
                <p>Your saved data has not been touched. Download a copy first, then ask for help or restore from a backup in Settings.</p>
                <Button variant="secondary" onClick={downloadRawData}>Download raw data</Button>
            </div>
        )
    }

    // storage is not available
    if (state.status === "error") {
        return (
            <div role="alert" className="rounded-xl bg-note p-5 text-note-ink">
                <p className="font-semibold">{state.message}</p>
            </div>
        )
    }

    // another tab saved a newer profile
    if (state.externalChange) {
        return (
            <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl bg-note p-5 text-note-ink">
                <p className="flex-1 font-semibold">Your profile was changed in another tab. Reload to see the latest version before editing here.</p>
                <Button variant="secondary" onClick={() => window.location.reload()}>Reload</Button>
            </div>
        )
    }
    return null
}
