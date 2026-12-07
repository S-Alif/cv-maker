/**
 * templates.jsx
 * public page "CV templates".
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "CV templates" },
        { name: "description", content: "Plain ATS and designed CV templates you can change any time." }
    ]
}

/**
 * Templates page
 */
export default function Templates() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">CV templates</h1>
        </div>
    )
}
