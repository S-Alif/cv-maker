/**
 * app-cvs.jsx
 * app page "My CVs". empty for now
 */

/**
 * page title for the browser tab
 */
export function meta() {
    return [
        { title: "My CVs" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppCvs page
 */
export default function AppCvs() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8">
            {/* page heading */}
            <h1 className="text-2xl font-medium">My CVs</h1>
        </div>
    )
}
