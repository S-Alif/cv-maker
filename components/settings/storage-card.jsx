/**
 * storage-card.jsx
 * the "Your data" card of Settings: where data lives, whether the browser promised to keep it,
 * how much space is used and when the last backup was made.
 */
import { useEffect, useState } from "react"
import { HardDrive } from "lucide-react"
import { META_KEYS } from "../../lib/constants/STORAGE.js"
import { getMeta } from "../../lib/storage/meta-store.js"
import { getStorageStatus } from "../../lib/storage/persistence.js"

/**
 * @param {number | null} bytes
 * @returns {string} size in MB with one decimal, or a dash when unknown
 */
function formatMegabytes(bytes) {
    return bytes === null ? "unknown" : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export default function StorageCard() {
    const [status, setStatus] = useState(null)
    const [lastBackupAt, setLastBackupAt] = useState(null)

    // read the numbers once when the page opens
    useEffect(() => {
        getStorageStatus().then(setStatus)
        getMeta(META_KEYS.lastBackupAt).then((time) => setLastBackupAt(time ?? null)).catch(() => setLastBackupAt(null))
    }, [])

    return (
        <section className="flex flex-col gap-4 rounded-xl border border-hairline bg-panel p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
                <HardDrive aria-hidden="true" size={20} />
                Your data
            </h2>
            <p className="text-ink-2">Everything you enter is saved in this browser on this device. There is no account and nothing is sent to a server, so nobody else can recover it for you. Make backups.</p>
            {/* numbers */}
            <dl className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-soft p-4">
                    <dt className="text-ink-3">Last backup</dt>
                    <dd className="mt-1 text-lg font-medium">{lastBackupAt ? new Date(lastBackupAt).toLocaleString() : "Never"}</dd>
                </div>
                <div className="rounded-lg bg-soft p-4">
                    <dt className="text-ink-3">Space used</dt>
                    <dd className="mt-1 text-lg font-medium">{status ? `${formatMegabytes(status.usageBytes)} of ${formatMegabytes(status.quotaBytes)}` : "Checking"}</dd>
                </div>
                <div className="rounded-lg bg-soft p-4">
                    <dt className="text-ink-3">Kept by the browser</dt>
                    <dd className="mt-1 text-lg font-medium">{status ? (status.isPersistent ? "Yes" : "Not guaranteed") : "Checking"}</dd>
                </div>
            </dl>
            {status && !status.isPersistent ? (
                <p className="rounded-lg bg-note p-3 text-note-ink">Your browser may clear this data if the device runs low on space or you do not visit for a long time. A backup file protects you from that.</p>
            ) : null}
        </section>
    )
}
