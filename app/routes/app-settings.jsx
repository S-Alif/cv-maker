/**
 * app-settings.jsx
 * app page "Settings". empty for now
 */

/**
 * page title for the browser tab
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
        <div className="mx-auto max-w-5xl px-6 py-8">
            {/* page heading */}
            <h1 className="text-2xl font-medium">Settings</h1>
        </div>
    )
}
