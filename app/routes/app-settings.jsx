/**
 * app-settings.jsx
 * app page "Settings": where the data lives, backup and restore, and data care.
 */
import BackupCard from "../../components/settings/backup-card.jsx"
import DataCareCard from "../../components/settings/data-care-card.jsx"
import StorageCard from "../../components/settings/storage-card.jsx"

/**
 * page title for the browser tab, app pages are not indexed by search engines
 */
export function meta() {
    return [
        { title: "Settings" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppSettings page
 */
export default function AppSettings() {
    return (
        <div className="mx-auto max-w-3xl px-6 py-8 lg:py-10">
            {/* page heading */}
            <h1 className="text-3xl font-medium">Settings</h1>
            <div className="mt-8 flex flex-col gap-6">
                {/* where the data lives */}
                <StorageCard />
                {/* backup and restore */}
                <BackupCard />
                {/* raw data, unused photos, delete everything */}
                <DataCareCard />
            </div>
        </div>
    )
}
