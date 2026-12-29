/**
 * app-settings.jsx
 * app page "Settings": where the data lives, backup and restore, and data care.
 */
import AppPage from "../../components/layout/app-page.jsx"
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
        <AppPage>
            {/* page heading */}
            <h1 className="m-0 font-display text-4xl font-medium">Settings</h1>
            {/* cards: two columns on wide screens, the data care card spans both */}
            <div className="mt-8 grid items-start gap-6 xl:grid-cols-2">
                {/* where the data lives */}
                <StorageCard />
                {/* backup and restore */}
                <BackupCard />
                {/* raw data, unused photos, delete everything */}
                <div className="xl:col-span-2">
                    <DataCareCard />
                </div>
            </div>
        </AppPage>
    )
}
