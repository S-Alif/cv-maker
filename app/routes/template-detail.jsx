/**
 * template-detail.jsx
 * public page "CV template". empty for now
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "CV template" },
        { name: "description", content: "Preview of one CV template." }
    ]
}

/**
 * TemplateDetail page
 */
export default function TemplateDetail() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">CV template</h1>
        </div>
    )
}
