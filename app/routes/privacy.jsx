/**
 * privacy.jsx
 * public page "Privacy".
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "Privacy" },
        { name: "description", content: "Your data stays in your browser. Nothing is sent to a server." }
    ]
}

/**
 * Privacy page
 */
export default function Privacy() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">Privacy</h1>
        </div>
    )
}
