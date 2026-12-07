/**
 * app-profile.jsx
 * app page "Master profile".
 */

/**
 * page title for the browser tab
 */
export function meta() {
    return [
        { title: "Master profile" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppProfile page
 */
export default function AppProfile() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8">
            {/* page heading */}
            <h1 className="text-2xl font-medium">Master profile</h1>
        </div>
    )
}
