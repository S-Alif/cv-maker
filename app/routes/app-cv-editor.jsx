/**
 * app-cv-editor.jsx
 * app page "CV editor". empty for now
 */

/**
 * page title for the browser tab
 */
export function meta() {
    return [
        { title: "CV editor" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppCvEditor page
 */
export default function AppCvEditor() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8">
            {/* page heading */}
            <h1 className="text-2xl font-medium">CV editor</h1>
        </div>
    )
}
