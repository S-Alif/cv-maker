/**
 * guides.jsx
 * public page "CV guides". empty for now.
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "CV guides" },
        { name: "description", content: "Short guides for writing a better CV." }
    ]
}

/**
 * Guides page
 */
export default function Guides() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">CV guides</h1>
        </div>
    )
}
